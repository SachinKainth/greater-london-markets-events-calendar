// Local operator-only integration runner. API requests are GET only.
// Never pass the project API key to Wrangler or include provider payloads in evidence.
import {spawnSync} from "node:child_process";
import {readFileSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import process from "node:process";
import {setTimeout as sleep} from "node:timers/promises";
const worker="calendar-2027-cutover-watchdog-sandbox";
const config="scripts/ci/watchdog-sandbox.wrangler.jsonc";
const failures=["missed","cancelled","failed","invalid","stalled","notification-unconfirmed","github-unavailable"];
const scenarios=["observing",...failures,"delivery-unavailable"];
const names=["Calendar Watchdog Sandbox Heartbeat","Calendar Watchdog Sandbox Health"];
const need=(ok,msg)=>{if(!ok)throw Error(msg);};
const iso=t=>new Date(t).toISOString();
export function parseChecks(data){
 need(Array.isArray(data?.checks),"Invalid check listing");
 return names.map(name=>{
  const matches=data.checks.filter(c=>c.name===name);
  need(matches.length===1,"Expected exactly one check named "+name);
  const c=matches[0];
  need(typeof c.unique_key==="string"&&/^[a-zA-Z0-9_-]+$/.test(c.unique_key)&&!c.ping_url&&!c.uuid,"Use the read-only project API key");
  need(c.timeout===300&&c.grace===300,"Sandbox period and grace must each be five minutes");
  need(["new","up","grace","down"].includes(c.status),"Sandbox check is paused or invalid");
  const ping=c.last_ping===null?0:Date.parse(c.last_ping);
  need(Number.isFinite(ping),"Invalid check ping timestamp");
  return {key:c.unique_key,status:c.status,ping};
 });
}
export function freshPair(pair,before,after,health){
 return pair.every((c,i)=>c.key===before[i].key&&c.ping>before[i].ping&&c.ping>=after)&&pair[0].status==="up"&&pair[1].status===health;
}
export function assertSingleDown(flips,from,to){
 need(Array.isArray(flips)&&flips.every(f=>[0,1].includes(f.up)&&Number.isFinite(Date.parse(f.timestamp))),"Invalid transition listing");
 const relevant=flips.filter(f=>Date.parse(f.timestamp)>=from&&Date.parse(f.timestamp)<=to);
 need(relevant.length===1&&relevant[0].up===0,"Expected one Down transition during repeated failures");
 return {downTransitions:1,upTransitions:0};
}
export async function runSandbox({read,flips,deploy,clock=Date.now,wait=sleep,report,log=()=>{},pollMs=15000,timeoutMs=20*60000}){
 const results=report.results;
 let attempted=false;
 const original=await read();
 need(original[0].key!==original[1].key,"Checks must be distinct");
 const sample=async()=>{
  const pair=await read();
  need(pair.every((c,i)=>c.key===original[i].key),"Sandbox check identity changed");
  return pair;
 };
 const poll=async(predicate,description)=>{
  const deadline=clock()+timeoutMs;
  while(clock()<deadline){
   const pair=await sample();
   if(predicate(pair))return pair;
   await wait(pollMs);
  }
  throw Error("Timed out: "+description);
 };
 const apply=async(scenario,health)=>{
  const before=await sample();
  attempted=true;
  await deploy(scenario);
  const after=clock();
  const pair=await poll(p=>freshPair(p,before,after,health),scenario+" fresh signals");
  results.push({scenario,status:"passed",at:iso(clock()),heartbeat:pair[0].status,health:pair[1].status,heartbeatPing:iso(pair[0].ping),healthPing:iso(pair[1].ping)});
  log(scenario+": passed");
  return {pair,after};
 };
 try{
  await apply("observing","up");
  for(const scenario of failures){
   const {pair,after}=await apply(scenario,"down");
   if(scenario==="missed"){
    const repeated=await poll(p=>freshPair(p,pair,after,"down"),"repeated failure signals");
    const count=assertSingleDown(await flips(pair[1].key),after,clock());
    results.push({scenario:"duplicate-failure",status:"passed",at:iso(clock()),...count,healthPing:iso(repeated[1].ping)});
    log("duplicate-failure: passed (status transitions only)");
   }
   await apply("observing","up");
  }
  const before=await sample();
  attempted=true;
  await deploy("delivery-unavailable");
  // Allow an in-flight invocation from the previous version to finish.
  await wait(30000);
  const last=await sample();
  need(last.every((c,i)=>c.ping>=before[i].ping),"Unexpected ping history");
  await poll(p=>p.every((c,i)=>c.status==="down"&&c.ping===last[i].ping),"injected delivery outage / heartbeat expiry");
  results.push({scenario:"delivery-unavailable",status:"passed",at:iso(clock()),heartbeat:"down",health:"down",injected:true});
  log("delivery-unavailable: passed (injected 503)");
 }catch{
  report.failure="Scenario failed or evidence unavailable; inspect last reported stage";
 }finally{
  if(attempted){
   try{await apply("observing","up");report.restoration="passed";}
   catch{report.restoration="failed";report.failure="Restoration unverified; manually redeploy observing";}
  }
 }
 return report;
}
function execute(command,args,env){
 const r=spawnSync(command,args,{env,encoding:"utf8",timeout:180000,windowsHide:true});
 need(!r.error&&r.status===0,"Local command failed; check Wrangler authentication or deployment separately");
 return r.stdout;
}
export async function main(){
 const key=process.env.CUTOVER_SANDBOX_READ_KEY;
 delete process.env.CUTOVER_SANDBOX_READ_KEY;
 need(typeof key==="string"&&key.length>0,"Missing local read-only project API key");
 const cfg=JSON.parse(readFileSync(config,"utf8"));
 need(cfg.name===worker&&cfg.main==="cutoverWatchdogSandboxWorker.js"&&cfg.workers_dev===false&&cfg.preview_urls===false&&JSON.stringify(cfg.triggers?.crons)==='["*/5 * * * *"]'&&Object.keys(cfg).every(k=>["name","main","compatibility_date","compatibility_flags","workers_dev","preview_urls","observability","triggers","vars"].includes(k)),"Unsafe sandbox configuration");
 const sha=execute("git",["rev-parse","HEAD"],process.env).trim();
 need(/^[a-f0-9]{40}$/.test(sha)&&!execute("git",["status","--porcelain"],process.env).trim(),"Use a clean reviewed checkout");
 const api=async path=>{
  const r=await fetch("https://healthchecks.io/api/v3/"+path,{method:"GET",redirect:"error",headers:{"X-Api-Key":key},signal:AbortSignal.timeout(15000)});
  need(r.ok,"Healthchecks read-only API unavailable");
  return r.json();
 };
 const deploy=async scenario=>{
  need(scenarios.includes(scenario),"Unknown sandbox scenario");
  console.log("Deploying synthetic scenario:",scenario);
  const args=["wrangler@4.173.1","deploy","--config",config,"--var","CUTOVER_WATCHDOG_SANDBOX_SCENARIO:"+scenario,"--keep-vars"];
  // All command tokens above are fixed or allowlisted, never secrets.
  const env={...process.env,CI:"true"};
  const output=process.platform==="win32"?execute("cmd.exe",["/d","/s","/c","npx.cmd "+args.join(" ")],env):execute("npx",args,env);
  need(output.includes(worker),"Sandbox Worker identity not confirmed");
 };
 const report={schemaVersion:1,commit:sha,startedAt:iso(Date.now()),results:[],restoration:"not-attempted",emailReceipt:"not-verified",cpuTime:"not-measured"};
 const path=join(tmpdir(),"calendar-watchdog-sandbox-"+Date.now()+".json");
 try{await runSandbox({read:async()=>parseChecks(await api("checks/")),flips:key=>api("checks/"+encodeURIComponent(key)+"/flips/?seconds=3600"),deploy,report,log:console.log});}
 catch{report.failure="Preflight failed: verify API key, exact check names, period and grace";}
 report.finishedAt=iso(Date.now());
 writeFileSync(path,JSON.stringify(report,null,2)+"\n",{flag:"wx"});
 console.log(JSON.stringify(report,null,2));
 console.log("Evidence report:",path);
 if(report.failure||report.restoration!=="passed")process.exitCode=1;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1])main().catch(()=>{console.error("Sandbox preflight failed; no private details logged.");process.exitCode=1;});
