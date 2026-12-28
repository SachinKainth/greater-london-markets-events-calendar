// Deterministic transport fixture for the fresh-only plan/apply boundary.
import {initializePrivateMonitoring,privateInitializationPlan} from "./sourceMonitoringPrivateInitialization.js";
import {MONITORING_STATE_BRANCH,initialSharedMonitoringFiles} from "./sourceMonitoringSharedStore.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";

const calendar="https://api.github.com/repos/"+CALENDAR_REPOSITORY,state="https://api.github.com/repos/"+MONITORING_PRIVATE_STATE_REPOSITORY;
const id=987654321,main="a".repeat(40),seed="b".repeat(40),tree="c".repeat(40),commit="d".repeat(40),ref="refs/heads/"+MONITORING_STATE_BRANCH;
const calendarRead="fixture-calendar-read",stateRead="fixture-state-read",stateWrite="fixture-state-write",now=1000000;
const controls={repositoryId:id,calendarMain:main,stateMain:seed,evidenceDigest:"e".repeat(64)},plan=privateInitializationPlan(controls);
const exact=(ref,sha)=>({ref,object:{type:"commit",sha}});
const baseApproval={planDigest:plan.planDigest,exclusiveInitializationConfirmed:true,producerAndAuditorSuspended:true,legacyWriterStopped:true,noPriorOperationalStateConfirmed:true,approvedAt:now};
export const PRIVATE_INITIALIZATION_EXPECTATIONS=Object.freeze({
 disabled:["disabled",0,0],
 plan:["review-required",0,0],
 apply:["initialized-not-ready",3,1],
 "lost-ref-ack":["initialized-not-ready",3,1],
 "missing-approval":["rejected",0,0],
 "stale-approval":["rejected",0,0],
 "wrong-plan":["rejected",0,0],
 "same-credential":["rejected",0,0],
 "calendar-id":["rejected",0,0],
 "calendar-main":["rejected",0,0],
 "legacy-ref":["rejected",0,0],
 "existing-private-ref":["rejected",0,0],
 "private-id":["rejected",0,0],
 "public-target":["rejected",0,0],
 "pages-enabled":["rejected",0,0],
 "active-producer":["rejected",0,0],
 "active-auditor":["rejected",0,0],
 "pending-run":["rejected",0,0],
 "quota-before-write":["rejected",0,0],
 "write-identity-drift":["rejected",0,0],
 "missing-quota":["rejected",0,0],
 "redirected-target":["rejected",0,0],
 "expiry-before-ref":["rejected",2,0],
 "wrong-tree":["rejected",1,0],
 "wrong-commit":["rejected",2,0],
 "late-legacy-ref":["rejected",2,0],
 "late-workflow-active":["rejected",2,0],
 "late-private-ref":["rejected",2,0],
 "ref-conflict":["rejected",3,1],
 "lost-ref-not-created":["rejected",3,1]
});
export async function runSyntheticPrivateInitialization(scenario){
 if(!Object.hasOwn(PRIVATE_INITIALIZATION_EXPECTATIONS,scenario))throw Error("Unknown private initialization fixture");
 let calls=0,posts=0,refPosts=0,violations=0,calendarGets=0,stateGets=0,visible=false,currentTime=now;
 const files=initialSharedMonitoringFiles(),approval={...baseApproval};
 const reject=()=>{violations++;throw Error("Unexpected private initialization call");};
 const comm={sha:commit,tree:{sha:tree},parents:[]};
 const fetchImpl=async(url,options)=>{
  calls++;
  const isCalendar=url===calendar||url.startsWith(calendar+"/"),isState=url===state||url.startsWith(state+"/");
  if(!(isCalendar||isState)||options.redirect!=="error")reject();
  const path=url.slice((isCalendar?calendar:state).length),auth=options.headers.Authorization,method=options.method;
  let status=200,body,remaining="900";
  if(method==="GET"){
   if(options.body!==undefined)reject();
   if(isCalendar){calendarGets++;if(auth!=="Bearer "+calendarRead)reject();}
   else{stateGets++;if(!["Bearer "+stateRead,"Bearer "+stateWrite].includes(auth))reject();}
   if(path===""){
    body={id:isCalendar?(scenario==="calendar-id"?1:1187438579):(scenario==="private-id"||scenario==="write-identity-drift"&&auth==="Bearer "+stateWrite?id+1:id),full_name:isCalendar?CALENDAR_REPOSITORY:MONITORING_PRIVATE_STATE_REPOSITORY,private:!isCalendar&&scenario!=="public-target",visibility:isCalendar||scenario==="public-target"?"public":"private",disabled:false,archived:false,fork:false,has_pages:isCalendar||scenario==="pages-enabled"};
    if(!isCalendar&&auth==="Bearer "+stateWrite&&scenario==="quota-before-write")remaining="31";
    if(!isCalendar&&scenario==="redirected-target")status=302;
   }else if(path==="/git/ref/heads/main")body=exact("refs/heads/main",isCalendar?(scenario==="calendar-main"?seed:main):seed);
   else if(path==="/git/ref/heads/"+MONITORING_STATE_BRANCH){
    if(isCalendar?(scenario==="legacy-ref"||scenario==="late-legacy-ref"&&posts>=2):(visible||scenario==="existing-private-ref"||scenario==="late-private-ref"&&posts>=2))body=exact(ref,visible?(scenario==="ref-conflict"?seed:commit):seed);
    else{status=404;body={message:"Not Found"};}
   }else if(isCalendar&&/^\/actions\/workflows\/source-monitoring(-audit)?\.yml$/.test(path)){
    const name=path.split("/").at(-1),active=scenario==="active-producer"&&name==="source-monitoring.yml"||scenario==="active-auditor"&&name==="source-monitoring-audit.yml"||scenario==="late-workflow-active"&&posts>=2;
    body={id:name.includes("audit")?2:1,path:".github/workflows/"+name,state:active?"active":"disabled_manually"};
   }else if(isCalendar&&/^\/actions\/workflows\/source-monitoring(-audit)?\.yml\/runs\?status=(queued|in_progress|requested|waiting|pending)&per_page=1$/.test(path)){
    const pending=scenario==="pending-run"&&path.includes("status=pending");body={total_count:pending?1:0,workflow_runs:pending?[{id:1}]:[]};
   }else if(isState&&auth==="Bearer "+stateRead&&path==="/git/trees/"+tree+"?recursive=1"){
    body={sha:tree,truncated:false,tree:[{path:"source-monitoring-state",type:"tree",mode:"040000",sha:seed},...plan.files.map(f=>({path:f.path,type:"blob",mode:"100644",sha:f.blobSha}))]};
    if(scenario==="wrong-tree")body.tree[1].sha=seed;
   }else if(isState&&auth==="Bearer "+stateRead&&path==="/git/commits/"+commit)body=scenario==="wrong-commit"?{...comm,parents:[{sha:seed}]}:comm;
   else reject();
  }else if(method==="POST"&&isState&&auth==="Bearer "+stateWrite){
   posts++;status=201;const v=JSON.parse(options.body);
   if(path==="/git/trees"){
    if(JSON.stringify(v)!==JSON.stringify({tree:files.map(f=>({...f,mode:"100644",type:"blob"}))}))reject();
    body={sha:tree};
   }else if(path==="/git/commits"){
    if(v.tree!==tree||v.parents?.length!==0)reject();body=comm;
    if(scenario==="expiry-before-ref")currentTime=now+900001;
   }else if(path==="/git/refs"){
    refPosts++;if(v.ref!==ref||v.sha!==commit)reject();
    if(scenario==="lost-ref-not-created")throw Error("synthetic lost ref");
    visible=true;
    if(scenario==="lost-ref-ack")throw Error("synthetic lost acknowledgement");
    if(scenario==="ref-conflict"){status=422;body={message:"Conflict"};}else body=exact(ref,commit);
   }else reject();
  }else reject();
  return new Response(JSON.stringify(body),{status,headers:{"x-ratelimit-resource":"core","x-ratelimit-limit":"1000","x-ratelimit-remaining":scenario==="missing-quota"?"":remaining,"x-ratelimit-reset":"3600"}});
 };
 let result;
 try{
  const readOnly=scenario==="plan"||scenario==="disabled";
  if(scenario==="stale-approval")approval.approvedAt=now-900001;
  if(scenario==="wrong-plan")approval.planDigest="f".repeat(64);
  result=await initializePrivateMonitoring({enabled:scenario!=="disabled",mode:readOnly?"plan":"apply",controls,calendarRead,stateRead,...(readOnly?{}:{stateWrite:scenario==="same-credential"?stateRead:stateWrite,approval:scenario==="missing-approval"?undefined:approval}),fetchImpl,clock:()=>currentTime});
 }catch{result={status:"rejected"};}
 return {status:result.status,calls,posts,refPosts,calendarGets,stateGets,violations,visible,acknowledgementUncertain:result.acknowledgementUncertain??false,reportedRequests:result.requests??null,externalRequests:0};
}
