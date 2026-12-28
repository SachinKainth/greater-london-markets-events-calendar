// Fresh-only private initialization. No CLI, ambient provider, migration,
// update/delete of refs, workflow activation or credential creation.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {initialSharedMonitoringFiles,MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";

const root="https://api.github.com/repos/",calendarId=1187438579;
const ref="refs/heads/"+MONITORING_STATE_BRANCH,refPath="/git/ref/heads/"+MONITORING_STATE_BRANCH,mainPath="/git/ref/heads/main";
const workflows=["source-monitoring.yml","source-monitoring-audit.yml"];
const nonterminal=["queued","in_progress","requested","waiting","pending"];
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const hash=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
const positive=v=>Number.isSafeInteger(v)&&v>0;
const token=v=>typeof v==="string"&&v.length>0&&v.length<=1024&&!/\s/.test(v);
const digest=v=>createHash("sha256").update(JSON.stringify(v)).digest("hex");
const blob=v=>createHash("sha1").update("blob "+Buffer.byteLength(v)+"\0").update(v).digest("hex");
const integer=v=>typeof v==="string"&&/^\d+$/.test(v)&&Number.isSafeInteger(Number(v))?Number(v):null;
export const PRIVATE_INITIALIZATION_LIMITS=Object.freeze({requests:100,reserve:30,responseBytes:1024*1024,approvalMs:15*60*1000});

// Explicit externally reviewed evidence covers permissions, integrations,
// account quota, stopped legacy workers and exclusive operator access. The
// digest binds that evidence; this code cannot independently establish it.
export function privateInitializationPlan({repositoryId,calendarMain,stateMain,evidenceDigest}={}){
 need(positive(repositoryId)&&repositoryId!==calendarId&&sha(calendarMain)&&sha(stateMain)&&hash(evidenceDigest),"Invalid private initialization plan controls");
 const files=initialSharedMonitoringFiles().map(f=>({path:f.path,blobSha:blob(f.content)}));
 const plan={schemaVersion:1,mode:"fresh-only",calendarRepository:CALENDAR_REPOSITORY,calendarMain,stateRepository:MONITORING_PRIVATE_STATE_REPOSITORY,repositoryId,stateMain,branch:MONITORING_STATE_BRANCH,evidenceDigest,files};
 return {...plan,planDigest:digest(plan)};
}
async function responseJson(response){
 const reader=response.body?.getReader();need(reader,"Missing private initialization response");
 const decoder=new TextDecoder("utf-8",{fatal:true});let bytes=0,text="";
 try{
  for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;need(bytes<=PRIVATE_INITIALIZATION_LIMITS.responseBytes,"Private initialization response too large");text+=decoder.decode(value,{stream:true});}
  return JSON.parse(text+decoder.decode());
 }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
}
export async function initializePrivateMonitoring({enabled=false,mode="plan",controls,approval,calendarRead,stateRead,stateWrite,fetchImpl,clock=Date.now}={}){
 if(enabled!==true)return {status:"disabled"};
 const plan=privateInitializationPlan(controls);
 need(["plan","apply"].includes(mode)&&token(calendarRead)&&token(stateRead)&&calendarRead!==stateRead&&typeof fetchImpl==="function"&&typeof clock==="function","Invalid private initialization capabilities");
 const apply=mode==="apply";
 function checkApproval(){
  const now=clock();
  need(approval?.planDigest===plan.planDigest&&approval?.exclusiveInitializationConfirmed===true&&approval?.producerAndAuditorSuspended===true&&approval?.legacyWriterStopped===true&&approval?.noPriorOperationalStateConfirmed===true&&Number.isSafeInteger(approval?.approvedAt)&&Number.isSafeInteger(now)&&now>=approval.approvedAt&&now-approval.approvedAt<=PRIVATE_INITIALIZATION_LIMITS.approvalMs,"Missing or stale reviewed private initialization approval");
 }
 if(apply){need(token(stateWrite)&&stateWrite!==calendarRead&&stateWrite!==stateRead,"Separate initialization write credential required");checkApproval();}
 else need(stateWrite===undefined&&approval===undefined,"Plan must be read-only");
 let requests=0,posts=0;
 async function api(target,path,method="GET",body,missing=false){
  need(requests<PRIVATE_INITIALIZATION_LIMITS.requests,"Private initialization request ceiling");
  const write=target==="write";need(method==="GET"||apply&&write&&method==="POST","Private initialization route rejected");
  const repo=target==="calendar"?CALENDAR_REPOSITORY:MONITORING_PRIVATE_STATE_REPOSITORY;
  const credential=target==="calendar"?calendarRead:write?stateWrite:stateRead;
  const url=root+repo+path;
  requests++;if(method==="POST"){checkApproval();posts++;}
  let response;
  try{response=await fetchImpl(url,{method,redirect:"error",signal:AbortSignal.timeout(15000),headers:{Authorization:"Bearer "+credential,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});}
  catch{throw Error("Private initialization transport unconfirmed");}
  try{
   const h=response.headers,remaining=integer(h.get("x-ratelimit-remaining")),limit=integer(h.get("x-ratelimit-limit")),reset=integer(h.get("x-ratelimit-reset")),now=clock();
   need(!response.redirected&&(!response.url||response.url===url)&&h.get("retry-after")===null&&h.get("x-ratelimit-resource")==="core"&&positive(limit)&&remaining!==null&&remaining<=limit&&remaining>=PRIVATE_INITIALIZATION_LIMITS.reserve+PRIVATE_INITIALIZATION_LIMITS.requests-requests&&Number.isSafeInteger(now)&&now>=0&&reset!==null&&reset>=Math.floor(now/1000),"Private initialization provider guard rejected");
   if(missing&&response.status===404)return null;
   need(response.status===(method==="POST"?201:200),"Private initialization API result unconfirmed");
   return await responseJson(response);
  }finally{if(response.body&&!response.body.locked)await response.body.cancel().catch(()=>{});}
 }
 function exactRef(v,name,commit){return v?.ref===name&&v.object?.type==="commit"&&v.object.sha===commit;}
 async function identity(target){
  const r=await api(target,""),isCalendar=target==="calendar";
  need(r?.id===(isCalendar?calendarId:plan.repositoryId)&&r.full_name===(isCalendar?CALENDAR_REPOSITORY:MONITORING_PRIVATE_STATE_REPOSITORY)&&r.private===!isCalendar&&r.visibility===(isCalendar?"public":"private")&&r.disabled===false&&r.archived===false&&r.fork===false&&(isCalendar||r.has_pages===false),"Private initialization repository identity rejected");
 }
 async function preflight(target){
  await identity(target);
  need(exactRef(await api(target,mainPath),"refs/heads/main",target==="calendar"?plan.calendarMain:plan.stateMain),"Reviewed main ref changed");
  need(await api(target,refPath,"GET",undefined,true)===null,"Operational ref exists; fresh initialization forbidden");
 }
 async function quiescence(){
  await preflight("calendar");
  for(const name of workflows){
   const path="/actions/workflows/"+name;
   const wf=await api("calendar",path);
   need(wf?.path===".github/workflows/"+name&&positive(wf.id)&&wf.state==="disabled_manually","Monitoring workflow not manually suspended");
   for(const status of nonterminal){
    const runs=await api("calendar",path+"/runs?status="+status+"&per_page=1");
    need(runs?.total_count===0&&Array.isArray(runs.workflow_runs)&&runs.workflow_runs.length===0,"Monitoring workflow has nonterminal runs");
   }
  }
 }
 await quiescence();await preflight("read");
 if(!apply)return {status:"review-required",plan,requests,posts};
 // All writes are create-only objects in the fixed private repository.
 // The final ref POST is separately checked and attempted exactly once.
 await preflight("write");
 const files=initialSharedMonitoringFiles();
 const tree=await api("write","/git/trees","POST",{tree:files.map(f=>({...f,mode:"100644",type:"blob"}))});
 need(sha(tree?.sha),"Private initialization tree unconfirmed");
 const treePath="/git/trees/"+tree.sha+"?recursive=1";
 async function verifyTree(){
  const snapshot=await api("read",treePath);
  need(snapshot?.sha===tree.sha&&snapshot.truncated===false&&Array.isArray(snapshot.tree)&&snapshot.tree.length===files.length+1,"Incomplete private initialization tree");
  const remaining=new Map(plan.files.map(f=>[f.path,f.blobSha]));
  const dirs=snapshot.tree.filter(e=>e.type==="tree");
  need(dirs.length===1&&dirs[0].path==="source-monitoring-state"&&dirs[0].mode==="040000"&&sha(dirs[0].sha),"Unexpected private initialization directory");
  for(const file of snapshot.tree.filter(e=>e.type!=="tree")){
   need(file.type==="blob"&&file.mode==="100644"&&remaining.has(file.path)&&remaining.get(file.path)===file.sha,"Unexpected private initialization file");remaining.delete(file.path);
  }
  need(remaining.size===0,"Missing private initialization file");
 }
 await identity("read");await verifyTree();
 await preflight("write");
 const commit=await api("write","/git/commits","POST",{message:"Initialize fresh private source monitoring journals",tree:tree.sha,parents:[]});
 function validCommit(v){return v?.sha===commit?.sha&&sha(v.sha)&&v.tree?.sha===tree.sha&&Array.isArray(v.parents)&&v.parents.length===0;}
 need(validCommit(commit),"Private initialization commit unconfirmed");
 await identity("read");need(validCommit(await api("read","/git/commits/"+commit.sha)),"Private initialization commit readback mismatch");
 await quiescence();await preflight("read");await preflight("write");checkApproval();
 let acknowledgementUncertain=false;const beforeRefPosts=posts;
 try{need(exactRef(await api("write","/git/refs","POST",{ref,sha:commit.sha}),ref,commit.sha),"Private initialization ref response mismatch");}
 catch{need(posts===beforeRefPosts+1,"Private initialization ref was not attempted");acknowledgementUncertain=true;}
 // An uncertain POST is never repeated. Read with independent capability.
 await identity("read");need(exactRef(await api("read",refPath),ref,commit.sha),"Private initialization ref unconfirmed or conflicting");
 await verifyTree();
 return {status:"initialized-not-ready",planDigest:plan.planDigest,branch:MONITORING_STATE_BRANCH,commitSha:commit.sha,requests,posts,acknowledgementUncertain};
}
