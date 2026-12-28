// Prospective private-state read binding. Only explicit injected transports;
// no credential lookup, production workflow wiring, writes or real pings.
// Provisioning, credential scope and deployment isolation are separate gates.
import {runMonitoringAudit,MONITORING_AUDIT_BUDGET} from "./sourceMonitoringAuditCore.js";
import {initialSharedMonitoringFiles,MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {CALENDAR_REPOSITORY} from "./sourceMonitoringStorageTarget.js";

export const MONITORING_PRIVATE_STATE_REPOSITORY="SachinKainth/greater-london-markets-events-calendar-monitoring-state";
export const MONITORING_AUDIT_GUARD_LIMIT=Object.freeze({githubGets:30,guardGets:6,quotaReserve:30,metadataBytes:256*1024});
const api="https://api.github.com/repos/";
const calendarId=1187438579;
const journalPaths=new Set(initialSharedMonitoringFiles().map(f=>f.path));
const workflowPath=".github/workflows/source-monitoring.yml";
const workflowEndpoint="actions/workflows/source-monitoring.yml";
const branchEndpoint="branches/"+encodeURIComponent(MONITORING_STATE_BRANCH);
const positive=v=>Number.isSafeInteger(v)&&v>0;
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const token=v=>typeof v==="string"&&v.length>0&&v.length<=1024&&!/\s/.test(v);
const numeric=v=>typeof v==="string"&&/^\d+$/.test(v)&&Number.isSafeInteger(Number(v))?Number(v):null;
const validTime=v=>Number.isSafeInteger(v)&&v>=0;
const stop=(ok)=>{if(!ok)throw Error("Audit guard rejected");};
const cancel=async r=>{if(r?.body&&!r.body.locked)await r.body.cancel().catch(()=>{});};

async function boundedMetadata(response){
 const reader=response.body?.getReader();
 stop(reader);
 const decoder=new TextDecoder("utf-8",{fatal:true});let length=0,text="";
 try{
  for(;;){
   const {done,value}=await reader.read();
   if(done)break;
   length+=value.byteLength;stop(length<=MONITORING_AUDIT_GUARD_LIMIT.metadataBytes);
   text+=decoder.decode(value,{stream:true});
  }
  return JSON.parse(text+decoder.decode());
 }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
}
function validRepository(data,{name,id,privateState}){
 return data?.full_name===name&&data.id===id&&data.private===privateState&&data.visibility===(privateState?"private":"public")&&data.disabled===false&&data.archived===false&&(!privateState||(data.fork===false&&data.has_pages===false));
}
function validWorkflow(data){
 return positive(data?.id)&&data.path===workflowPath&&data.state==="active";
}

// Exactly six possible extra GETs: calendar identity, state identity, fixed
// branch head, producer workflow state, then state identity and branch head
// again before the first signal. Pin every content GET to the verified commit,
// not a mutable ref. Never assert a healthy outcome across a moved snapshot.
export async function runGuardedMonitoringAudit({enabled=false,armedAt,stateRepositoryId,calendarToken,stateToken,fetchImpl,sendSignal,clock=Date.now}={}){
 const counts={githubGets:0,calendarGets:0,stateGets:0,guardGets:0,signals:0};
 if(enabled===false)return {status:"disabled",reason:"not-armed",...counts};
 let haltReason=null,readQueue=Promise.resolve(),snapshot=null,calendarReads=0,stateReads=0;
 const finish=(reason)=>({status:"unavailable",reason,...counts});
 const halt=(reason)=>{haltReason??=reason;throw Error("Audit guard rejected");};
 let now;
 try{now=typeof clock==="function"?clock():null;}catch{return finish("invalid-guard-controls");}
 if(enabled!==true||!validTime(now)||!validTime(armedAt)||armedAt>now||!positive(stateRepositoryId)||stateRepositoryId===calendarId||!token(calendarToken)||!token(stateToken)||calendarToken===stateToken||typeof fetchImpl!=="function"||typeof sendSignal!=="function")
  return finish("invalid-guard-controls");

 // Serialize request starts across both credentials. A failure prevents every
 // later queued GET (including postflight); no retry or fallback is possible.
 function get({scope,endpoint="",guard=false,signal}){
  const task=readQueue.then(async()=>{
   if(haltReason)throw Error("Audit reads halted");
   if(counts.githubGets>=MONITORING_AUDIT_GUARD_LIMIT.githubGets||guard&&counts.guardGets>=MONITORING_AUDIT_GUARD_LIMIT.guardGets)halt("read-budget");
   const state=scope==="state";
   const url=api+(state?MONITORING_PRIVATE_STATE_REPOSITORY:CALENDAR_REPOSITORY)+(endpoint?"/"+endpoint:"");
   counts.githubGets++;counts[state?"stateGets":"calendarGets"]++;if(guard)counts.guardGets++;
   let response;
   try{
    response=await fetchImpl(url,{method:"GET",redirect:"error",signal:signal??AbortSignal.timeout(15000),headers:{Authorization:"Bearer "+(state?stateToken:calendarToken),Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"calendar-source-monitoring-audit"}});
    if(response?.status!==200||response.redirected===true||(response.url&&response.url!==url))halt(response?.status===429||response?.status===403?"rate-or-access-unavailable":"github-read-unavailable");
    const headers=response.headers,remaining=numeric(headers?.get("x-ratelimit-remaining")),limit=numeric(headers?.get("x-ratelimit-limit")),reset=numeric(headers?.get("x-ratelimit-reset"));
    if(headers?.get("retry-after")!==null||headers?.get("x-ratelimit-resource")!=="core"||!positive(limit)||remaining===null||remaining>limit||reset===null||reset<Math.floor(now/1000)||remaining<MONITORING_AUDIT_GUARD_LIMIT.quotaReserve+MONITORING_AUDIT_GUARD_LIMIT.githubGets-counts.githubGets)halt("quota-unavailable");
    return response;
   }catch{
    await cancel(response);
    halt(haltReason??"github-read-unavailable");
   }
  });
  readQueue=task.then(()=>{},()=>{});
  return task;
 }
 const meta=async(scope,endpoint)=>{
  const response=await get({scope,endpoint,guard:true});
  try{return await boundedMetadata(response);}catch{halt("metadata-unavailable");}
 };
 async function checkState(){
  if(!validRepository(await meta("state",""),{name:MONITORING_PRIVATE_STATE_REPOSITORY,id:stateRepositoryId,privateState:true}))halt("state-identity-unconfirmed");
  const branch=await meta("state",branchEndpoint);
  if(branch?.name!==MONITORING_STATE_BRANCH||!sha(branch.commit?.sha))halt("state-ref-unconfirmed");
  return branch.commit.sha;
 }
 try{
  if(!validRepository(await meta("calendar",""),{name:CALENDAR_REPOSITORY,id:calendarId,privateState:false}))halt("calendar-identity-unconfirmed");
  snapshot=await checkState();
  if(!validWorkflow(await meta("calendar",workflowEndpoint)))halt("workflow-inactive-or-unconfirmed");
  const result=await runMonitoringAudit({enabled:true,armedAt,clock:()=>now,
   readCalendar:({endpoint,signal})=>{
    if(++calendarReads>MONITORING_AUDIT_BUDGET.calendarReads)halt("read-budget");
    // The core emits only the fixed workflow list and exact attempt jobs.
    if(!/^actions\/workflows\/source-monitoring\.yml\/runs\?branch=main&event=schedule&per_page=20&created=%3E%3D\d{4}-\d{2}-\d{2}T\d{2}%3A\d{2}%3A\d{2}\.\d{3}Z$/.test(endpoint)&&!/^actions\/runs\/[1-9][0-9]*\/attempts\/[1-9][0-9]*\/jobs\?per_page=100$/.test(endpoint))halt("invalid-calendar-route");
    return get({scope:"calendar",endpoint,signal});
   },
   readState:({path,ref,signal})=>{
    if(++stateReads>MONITORING_AUDIT_BUDGET.stateReads)halt("read-budget");
    if(!journalPaths.has(path)||ref!==MONITORING_STATE_BRANCH)halt("invalid-state-route");
    return get({scope:"state",endpoint:"contents/"+path+"?ref="+snapshot,signal});
   },
   sendSignal:async message=>{
    if(haltReason)throw Error("Audit reads halted");
    if(message.kind==="health"){
     if(await checkState()!==snapshot)halt("state-snapshot-moved");
    }
    counts.signals++;
    return sendSignal(message);
   }
  });
  if(haltReason)return finish(haltReason);
  return {status:result.status,reason:result.reason,...counts};
 }catch{return finish(haltReason??"audit-guard-unconfirmed");}
}
