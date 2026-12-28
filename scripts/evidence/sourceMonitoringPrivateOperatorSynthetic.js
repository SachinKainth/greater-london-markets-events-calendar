// In-memory end-to-end operator inspection and explicit recovery fixtures.
// No real GitHub repository, token, provider, source or mail is accessed.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {inspectMonitoringOperator} from "./sourceMonitoringOperatorInspection.js";
import {applyMonitoringOperatorRecovery} from "./sourceMonitoringOperatorRecovery.js";
import {initialSharedMonitoringFiles,newSharedMonitoringState,MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {advanceMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";

const api="https://api.github.com/repos/",calendar=api+CALENDAR_REPOSITORY,state=api+MONITORING_PRIVATE_STATE_REPOSITORY;
const id=987654321,target="private-state",holder="github:123:1",leaseId="12345678-abcd-4321-abcd-123456789abc",now=3000;
const path="source-monitoring-state/lease.json";
const calendarCredential="fixture-calendar-read",stateRead="fixture-state-read",stateWrite="fixture-state-write";
const fields={SOURCE_MONITORING_OPERATOR_TARGET:target,SOURCE_MONITORING_OPERATOR_READ_TOKEN:calendarCredential,SOURCE_MONITORING_OPERATOR_STATE_READ_TOKEN:stateRead,SOURCE_MONITORING_OPERATOR_STATE_WRITE_TOKEN:stateWrite,SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID:String(id),SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT:"200",SOURCE_MONITORING_PRIVATE_STATE_READY:"true",SOURCE_MONITORING_OPERATOR_APPLY:"true",SOURCE_MONITORING_ENABLED:"false"};
const blob=content=>{const bytes=Buffer.from(content);return {sha:createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),size:bytes.length,content:bytes.toString("base64")};};
export const PRIVATE_OPERATOR_EXPECTATIONS=Object.freeze({
 inspection:["no-observed-blocker",0,0],
 recovery:["reconciled",1,2],
 "lost-ack":["reconciled",1,2],
 "retired-target":["rejected",0,0],
 "missing-state-read":["rejected",0,0],
 "shared-calendar-token":["rejected",0,0],
 "wrong-repo":["rejected",0,0],
 "wrong-approval-id":["rejected",0,1],
 "old-approval":["rejected",0,1],
 "not-ready":["rejected",0,1],
 "same-read-write":["rejected",0,1],
 "stale-snapshot":["rejected",0,1],
 "worker-running":["rejected",0,1],
 "quota-before-write":["rejected",0,1],
 "budget-before-write":["rejected",0,1],
 "write-headroom":["rejected",0,1]
});

export async function runSyntheticPrivateOperator(scenario){
 if(!Object.hasOwn(PRIVATE_OPERATOR_EXPECTATIONS,scenario))throw Error("Unknown private operator fixture");
 const files=new Map(initialSharedMonitoringFiles().map(f=>[f.path,f.content]));
 if(!["inspection","retired-target","missing-state-read","shared-calendar-token","wrong-repo"].includes(scenario)){
  const lease=newSharedMonitoringState("lease");
  lease.journal=advanceMonitoringLeaseState(lease.journal,{type:"acquire",holder,leaseId,at:1000});
  lease.mutationId=leaseId;files.set(path,JSON.stringify(lease)+"\n");
 }
 const run={id:123,run_attempt:1,repository:{full_name:CALENDAR_REPOSITORY},head_repository:{full_name:CALENDAR_REPOSITORY},head_branch:"main",path:".github/workflows/source-monitoring.yml",event:"schedule",status:"completed",conclusion:"failure",head_sha:"a".repeat(40),updated_at:new Date(now).toISOString()};
 const job={id:42,name:"monitor",run_id:123,run_attempt:1,status:"completed",conclusion:"failure",runner_id:5,started_at:new Date(0).toISOString(),completed_at:new Date(2000).toISOString()};
 let calls=0,puts=0,calendarGets=0,stateGets=0,writeGuards=0,violations=0;
 const env={...fields},clock=()=>now;
 const reject=()=>{violations++;throw Error("Unexpected private operator route");};
 const fetchImpl=async(url,options)=>{
  calls++;
  if(options?.redirect!=="error")reject();
  const auth=options.headers?.Authorization;
  let status=200,body;
  const headers={"x-ratelimit-resource":"core","x-ratelimit-limit":"1000","x-ratelimit-remaining":"900","x-ratelimit-reset":"3600"};
  if(url.startsWith(calendar+"/")){
   calendarGets++;
   if(options.method!=="GET"||auth!=="Bearer "+calendarCredential||options.body!==undefined||url.includes("/contents/")||!url.startsWith(calendar+"/actions/runs/123"))reject();
   body=url.endsWith("/jobs?per_page=100")?{total_count:1,jobs:[job]}:run;
  }else if(url===state||url.startsWith(state+"/")){
   const suffix=url.slice(state.length);
   if(options.method==="GET"){
    stateGets++;
    if(suffix===""||suffix==="/branches/"+encodeURIComponent(MONITORING_STATE_BRANCH)){
     if(auth==="Bearer "+stateWrite){
      writeGuards++;
      if(scenario==="quota-before-write")headers["x-ratelimit-remaining"]="31";
     }else if(auth!=="Bearer "+stateRead)reject();
     body=suffix===""?{id:scenario==="wrong-repo"?id+1:id,full_name:MONITORING_PRIVATE_STATE_REPOSITORY,private:true,visibility:"private",disabled:false,archived:false,fork:false,has_pages:false}:{name:MONITORING_STATE_BRANCH,commit:{sha:"a".repeat(40)}};
    }else{
     if(auth!=="Bearer "+stateRead||!suffix.endsWith("?ref="+encodeURIComponent(MONITORING_STATE_BRANCH))||!suffix.startsWith("/contents/"))reject();
     const p=suffix.slice("/contents/".length).split("?")[0];
     if(!files.has(p))reject();
     body={type:"file",path:p,encoding:"base64",...blob(files.get(p))};
    }
   }else if(options.method==="PUT"){
    if(auth!=="Bearer "+stateWrite||suffix!=="/contents/"+path)reject();
    const v=JSON.parse(options.body);
    if(v.branch!==MONITORING_STATE_BRANCH||v.sha!==blob(files.get(path)).sha)reject();
    puts++;files.set(path,Buffer.from(v.content,"base64").toString("utf8"));
    if(scenario==="lost-ack")throw Error("Synthetic lost acknowledgement");
    body={};
   }else reject();
  }else reject();
  return new Response(JSON.stringify(body),{status,headers});
 };
 let outcome,report;
 try{
  if(scenario==="retired-target")env.SOURCE_MONITORING_OPERATOR_TARGET="production";
  if(scenario==="missing-state-read")delete env.SOURCE_MONITORING_OPERATOR_STATE_READ_TOKEN;
  if(scenario==="shared-calendar-token")env.SOURCE_MONITORING_OPERATOR_STATE_READ_TOKEN=calendarCredential;
  const recovery=!["inspection","retired-target","missing-state-read","shared-calendar-token","wrong-repo"].includes(scenario);
  // Inspection is intentionally allowed before readiness attestation.
  const inspected=await inspectMonitoringOperator({env:{...env,SOURCE_MONITORING_PRIVATE_STATE_READY:"false"},clock,fetchImpl});
  if(inspected.stateRepositoryId!==id||inspected.recoveryAuthorized!==false)reject();
  if(!recovery){outcome=inspected.report.status;report=inspected; }
  else{
   const envelope={schemaVersion:1,mode:"unstarted",target,stateRepositoryId:id,approval:{snapshotDigest:inspected.report.snapshotDigest,evidenceDigest:"b".repeat(64),evidenceRef:"fixture/private",exclusiveRecoveryConfirmed:true}};
   calls=puts=calendarGets=stateGets=writeGuards=0;
   if(scenario==="wrong-approval-id")envelope.stateRepositoryId=id+1;
   if(scenario==="old-approval")delete envelope.stateRepositoryId;
   if(scenario==="not-ready")env.SOURCE_MONITORING_PRIVATE_STATE_READY="false";
   if(scenario==="same-read-write")env.SOURCE_MONITORING_OPERATOR_STATE_WRITE_TOKEN=stateRead;
   if(scenario==="stale-snapshot")envelope.approval.snapshotDigest="c".repeat(64);
   if(scenario==="worker-running"){run.status="in_progress";run.conclusion=null;}
   if(scenario==="budget-before-write")env.SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT="34";
   if(scenario==="write-headroom")env.SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT="156";
   report=await applyMonitoringOperatorRecovery({mode:"unstarted",env,envelope,clock,fetchImpl});
   if(report.stateRepositoryId!==id)reject();
   outcome=report.result.status;
  }
 }catch{outcome="rejected";}
 return {outcome,puts,revision:JSON.parse(files.get(path)).journal.revision,calls,calendarGets,stateGets,writeGuards,violations,reportedReads:report?.githubReads??null,reportedWrites:report?.journalWrites??null,externalRequests:0};
}
