// Manual, temporary CPU-only rehearsal control. No source-site or email I/O,
// no billing change, and no deletion of Workers. The only mutations are a
// pinned Wrangler deploy of the previously absent sandbox and its cron stop.
import assert from "node:assert/strict";
import {Buffer} from "node:buffer";
import {spawnSync} from "node:child_process";
import {existsSync,readFileSync,writeFileSync,unlinkSync} from "node:fs";
import {join,isAbsolute} from "node:path";
import {pathToFileURL} from "node:url";
import process from "node:process";

export const TARGET="calendar-source-monitoring-watchdog-sandbox";
export const CONFIG="scripts/evidence/source-monitoring-watchdog-sandbox.wrangler.jsonc";
export const INVENTORY="/workers/workers?page=1&per_page=20";
export const SCRIPT="/workers/scripts/"+TARGET;
const ACCOUNT="1e56a052f57d3fa14654726d1c9684ee";
const REPO="SachinKainth/greater-london-markets-events-calendar";
const CRON="*/15 * * * *",INTERVAL=900000;
const sha=/^[0-9a-f]{40}$/,uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const need=(ok,message)=>{if(!ok)throw Error(message);};

export function checkConfig(config){
 assert.deepEqual(config,{
  name:TARGET,main:"sourceMonitoringWatchdogSandboxWorker.js",
  compatibility_date:"2026-11-27",compatibility_flags:["nodejs_compat","fetch_redirect_error"],
  workers_dev:false,preview_urls:false,observability:{enabled:true},triggers:{crons:[CRON]},
  vars:{SOURCE_MONITORING_SANDBOX_ENABLED:"false",SOURCE_MONITORING_SANDBOX_SCENARIO:"healthy"}
 },"Unexpected dedicated sandbox configuration");
}
export function rehearsalWindow(now){
 need(Number.isSafeInteger(now)&&now>0,"Invalid clock");
 const start=Math.ceil((now+INTERVAL)/INTERVAL)*INTERVAL;
 return {startUtc:new Date(start).toISOString(),endUtc:new Date(start+4*INTERVAL).toISOString()};
}
export function checkDispatch(env){
 need(env.GITHUB_ACTIONS==="true"&&env.GITHUB_EVENT_NAME==="workflow_dispatch"&&env.GITHUB_REF==="refs/heads/main"&&env.GITHUB_REPOSITORY===REPO&&env.GITHUB_ACTOR==="SachinKainth","Untrusted rehearsal dispatch");
 need(env.REHEARSAL_APPROVED==="true"&&sha.test(env.GITHUB_SHA)&&env.REVIEWED_SHA===env.GITHUB_SHA,"Missing exact-revision approval");
 need(["run","stop"].includes(env.REHEARSAL_OPERATION)&&/^[1-9][0-9]{0,15}$/.test(env.GITHUB_RUN_ID)&&/^[1-9][0-9]{0,15}$/.test(env.GITHUB_RUN_ATTEMPT)&&isAbsolute(env.RUNNER_TEMP??""),"Invalid rehearsal operation");
 if(env.REHEARSAL_OPERATION==="run")need(!env.EXPECTED_VERSION,"Unexpected version for a fresh rehearsal");
 else need(uuid.test(env.EXPECTED_VERSION),"Exact disposable Worker version required to stop");
}
function namesFrom(response){
 const names=response?.result?.map?.(row=>row?.name),meta=response?.result_info;
 need(Array.isArray(names)&&meta&&Number.isInteger(meta.total_count)&&meta.total_count===names.length&&names.length<=20&&
  (meta.page===undefined||meta.page===1)&&(meta.total_pages===undefined||meta.total_pages===1||names.length===0&&meta.total_pages===0)&&
  (meta.per_page===undefined||meta.per_page>=names.length)&&names.every(n=>typeof n==="string"&&/^[a-z0-9][a-z0-9_-]{0,127}$/.test(n))&&new Set(names).size===names.length,
 "Incomplete or inconsistent Worker inventory");
 return names.sort();
}
function schedulesFrom(response){
 const rows=response?.result?.schedules;
 need(Array.isArray(rows)&&rows.length<=5&&rows.every(row=>typeof row?.cron==="string"&&row.cron.length>0),"Unconfirmed Cron Trigger inventory");
 return rows.map(row=>row.cron);
}
export async function checkInventory(api){
 const names=namesFrom(await api.get(INVENTORY));
 need(!names.includes(TARGET)&&names.length<100,"Sandbox already exists or Worker budget exhausted");
 let cronCount=0;
 for(const name of names)cronCount+=schedulesFrom(await api.get("/workers/scripts/"+name+"/schedules")).length;
 need(cronCount<5,"No available free-plan Cron Trigger slot");
 const confirmed=namesFrom(await api.get(INVENTORY));
 need(JSON.stringify(confirmed)===JSON.stringify(names),"Worker inventory changed");
 return {visibleWorkers:names.length,visibleCronTriggers:cronCount};
}
export function parseDeployRecord(text){
 const records=text.trim().split("\n").filter(Boolean).map(line=>JSON.parse(line));
 const deployments=records.filter(row=>row?.type==="deploy");
 need(deployments.length===1&&!records.some(row=>row?.type==="command-failed"),"Unconfirmed Wrangler deployment");
 const row=deployments[0];
 need(row.worker_name===TARGET&&row.worker_name_overridden===false&&uuid.test(row.version_id),"Unexpected Wrangler deployment identity");
 return row.version_id;
}
async function verifyVersion(api,version){
 need(uuid.test(version),"Invalid sandbox version");
 const entries=(await api.get(SCRIPT+"/deployments"))?.result?.deployments;
 const latest=entries?.[0];
 need(Array.isArray(entries)&&Array.isArray(latest?.versions)&&latest.versions.length===1&&latest.versions[0]?.version_id===version&&latest.versions[0]?.percentage===100,"Sandbox active version changed or unavailable");
}
export async function confirmDeployment(api,version){
 await verifyVersion(api,version);
 const domain=(await api.get(SCRIPT+"/subdomain"))?.result;
 need(domain?.enabled===false&&domain?.previews_enabled===false,"Sandbox domain or previews not confirmed disabled");
 assert.deepEqual(schedulesFrom(await api.get(SCRIPT+"/schedules")),[CRON],"Unexpected sandbox Cron Trigger");
}
export async function stopSchedule(api,version){
 await verifyVersion(api,version);
 const current=schedulesFrom(await api.get(SCRIPT+"/schedules"));
 if(current.length===0)return "already-stopped";
 assert.deepEqual(current,[CRON],"Unexpected sandbox Cron Trigger; no mutation");
 await verifyVersion(api,version);
 await api.stop();
 assert.deepEqual(schedulesFrom(await api.get(SCRIPT+"/schedules")),[],"Sandbox Cron Trigger removal not confirmed");
 return "stopped";
}
export function createApi(token,fetchImpl=globalThis.fetch){
 need(typeof token==="string"&&token.length>0&&token.length<=1024&&!/\s/.test(token),"Missing Cloudflare deployment token");
 let calls=0;
 const root="https://api.cloudflare.com/client/v4/accounts/"+ACCOUNT;
 async function request(path,method){
  const read=path===INVENTORY||path===SCRIPT+"/deployments"||path===SCRIPT+"/subdomain"||/^\/workers\/scripts\/[a-z0-9][a-z0-9_-]{0,127}\/schedules$/.test(path);
  need((method==="GET"&&read||method==="PUT"&&path===SCRIPT+"/schedules")&&calls++<40,"Cloudflare request outside sandbox control budget");
  const headers={Authorization:"Bearer "+token,Accept:"application/json"};
  if(method==="PUT")headers["Content-Type"]="application/json";
  const response=await fetchImpl(root+path,{method,headers,redirect:"error",signal:AbortSignal.timeout(15000),...(method==="PUT"?{body:"[]"}:{})});
  need(response.ok,"Cloudflare sandbox control HTTP "+response.status);
  const raw=await response.text();
  need(Buffer.byteLength(raw)<=2*1024*1024,"Cloudflare response exceeds bound");
  const data=JSON.parse(raw);
  need(data?.success===true,"Cloudflare sandbox control failure");
  return data;
 }
 return {get:path=>request(path,"GET"),stop:()=>request(SCRIPT+"/schedules","PUT")};
}
const reportPath=env=>join(env.RUNNER_TEMP,"source-monitoring-cpu-rehearsal.json");
const writeReport=(env,report)=>writeFileSync(reportPath(env),JSON.stringify(report,null,2)+"\n");
async function deploy(env){
 checkDispatch(env);
 need(env.REHEARSAL_OPERATION==="run","Wrong deploy operation");
 const api=createApi(env.CLOUDFLARE_API_TOKEN),config=JSON.parse(readFileSync(CONFIG,"utf8"));
 checkConfig(config);
 const inventory=await checkInventory(api);
 const window=rehearsalWindow(Date.now());
 const report={schemaVersion:1,commit:env.GITHUB_SHA,runId:env.GITHUB_RUN_ID,attempt:env.GITHUB_RUN_ATTEMPT,worker:TARGET,
  ...inventory,...window,status:"deployment-attempted",hostedCpuMeasured:false,liveActivationApproved:false};
 const generated="scripts/evidence/.source-monitoring-cpu-"+env.GITHUB_RUN_ID+"-"+env.GITHUB_RUN_ATTEMPT+".jsonc";
 const output=join(env.RUNNER_TEMP,"source-monitoring-cpu-wrangler.ndjson");
 need(!existsSync(reportPath(env))&&!existsSync(output),"Previous deployment record present");
 const effective={...config,vars:{...config.vars,SOURCE_MONITORING_SANDBOX_ENABLED:"true",
  SOURCE_MONITORING_SANDBOX_CPU_ONLY:"true",SOURCE_MONITORING_SANDBOX_CPU_START_UTC:window.startUtc}};
 writeFileSync(generated,JSON.stringify(effective,null,2)+"\n",{flag:"wx"});
 try{
  writeReport(env,report);
  const childEnv={PATH:env.PATH,HOME:env.HOME,CI:"true",WRANGLER_SEND_METRICS:"false",CLOUDFLARE_ACCOUNT_ID:ACCOUNT,
   CLOUDFLARE_API_TOKEN:env.CLOUDFLARE_API_TOKEN,WRANGLER_OUTPUT_FILE_PATH:output};
  const result=spawnSync("npm",["exec","--offline","--yes","--package=wrangler@4.173.1","--","wrangler","deploy","--config",generated],
   {env:childEnv,encoding:"utf8",timeout:180000,maxBuffer:2*1024*1024});
  need(!result.error&&result.status===0,"Sandbox deploy unconfirmed; inspect named target before retry");
  report.versionId=parseDeployRecord(readFileSync(output,"utf8"));
  report.status="deployment-recorded";
  writeReport(env,report);
  console.log(JSON.stringify(report));
  await confirmDeployment(api,report.versionId);
  report.status="deployed";
  writeReport(env,report);
  console.log(JSON.stringify(report));
 }finally{unlinkSync(generated);}
}
async function waitForExpiry(env){
 checkDispatch(env);
 need(env.REHEARSAL_OPERATION==="run","Wrong wait operation");
 const report=JSON.parse(readFileSync(reportPath(env),"utf8"));
 need(report.status==="deployed"&&report.commit===env.GITHUB_SHA&&report.runId===env.GITHUB_RUN_ID&&report.attempt===env.GITHUB_RUN_ATTEMPT&&uuid.test(report.versionId),"Missing reviewed deployment");
 const remaining=Date.parse(report.endUtc)-Date.now();
 need(Number.isFinite(remaining)&&remaining<=6*INTERVAL,"Invalid rehearsal expiry");
 if(remaining>0)await new Promise(resolve=>setTimeout(resolve,remaining));
}
async function stop(env,automatic){
 checkDispatch(env);
 let version;
 if(automatic){
  need(env.REHEARSAL_OPERATION==="run","Wrong automatic stop operation");
  if(!existsSync(reportPath(env))){console.log("No deployment attempted.");return;}
  const report=JSON.parse(readFileSync(reportPath(env),"utf8"));
  need(report.commit===env.GITHUB_SHA&&report.runId===env.GITHUB_RUN_ID&&report.attempt===env.GITHUB_RUN_ATTEMPT&&uuid.test(report.versionId),"Deployment identity unavailable; inspect named sandbox manually");
  version=report.versionId;
 }else{
  need(env.REHEARSAL_OPERATION==="stop","Wrong manual stop operation");
  version=env.EXPECTED_VERSION;
 }
 const result=await stopSchedule(createApi(env.CLOUDFLARE_API_TOKEN),version);
 const report={schemaVersion:1,worker:TARGET,versionId:version,status:result,workerDeleted:false,hostedCpuMeasured:false};
 writeFileSync(join(env.RUNNER_TEMP,"source-monitoring-cpu-rehearsal-stop.json"),JSON.stringify(report,null,2)+"\n");
 console.log(JSON.stringify(report));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  const action=process.argv[2];
  if(action==="deploy")await deploy(process.env);
  else if(action==="wait")await waitForExpiry(process.env);
  else if(action==="stop-automatic"||action==="stop-manual")await stop(process.env,action==="stop-automatic");
  else throw Error("Unrecognized sandbox control action");
 }catch{
  // Never emit raw Wrangler/API data or arbitrary exceptions; the deployment
  // record, when available, permits a guarded recovery stop.
  console.error("CPU rehearsal control failed; inspect sanitized status and the exact sandbox before retrying.");
  process.exitCode=1;
 }
}
