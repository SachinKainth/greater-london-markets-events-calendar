// Credential-free wire fixtures for the proposed private repository adapter.
// Tokens, repository ID and commit identities below are synthetic only.
import {runGuardedMonitoringAudit,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringAuditGuarded.js";
import {MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {CALENDAR_REPOSITORY} from "./sourceMonitoringStorageTarget.js";
import {buildCapacityAuditFixture} from "./sourceMonitoringAuditCapacitySynthetic.js";
import {Buffer} from "node:buffer";
import {root,now,armedAt,syntheticMonitoringRoutes} from "./sourceMonitoringSandboxWireFixtures.js";

const stateRoot="https://api.github.com/repos/"+MONITORING_PRIVATE_STATE_REPOSITORY;
const calendarRoot=root.slice(0,-1);
const stateId=987654321;
const snapshot="a".repeat(40);
const calendarToken="fixture-calendar-read",stateToken="fixture-private-read";
const branchEndpoint="/branches/"+encodeURIComponent(MONITORING_STATE_BRANCH);
const workflowEndpoint="/actions/workflows/source-monitoring.yml";
const repo=(name,id,isPrivate)=>({full_name:name,id,private:isPrivate,visibility:isPrivate?"private":"public",disabled:false,archived:false,fork:false,has_pages:false});
export const GUARDED_AUDIT_EXPECTATIONS=Object.freeze({
 healthy:["healthy","scheduled-operation-confirmed",23,2],
 loaded:["healthy","scheduled-operation-confirmed",23,2],
 "read-ceiling":["healthy","scheduled-operation-confirmed",30,2],
 "capacity-settled":["healthy","scheduled-operation-confirmed",30,2],
 "capacity-wire":["alert","notification-reconciliation-required",30,2],
 "capacity-file-over-limit":["alert","journal-evidence-unavailable",10,2],
 "capacity-response-over-limit":["alert","journal-evidence-unavailable",10,2],
 "disabled":["disabled","not-armed",0,0],
 "same-token":["unavailable","invalid-guard-controls",0,0],
 "invalid-id":["unavailable","invalid-guard-controls",0,0],
 "wrong-calendar":["unavailable","calendar-identity-unconfirmed",1,0],
 "wrong-state":["unavailable","state-identity-unconfirmed",2,0],
 "public-state":["unavailable","state-identity-unconfirmed",2,0],
 "pages-enabled":["unavailable","state-identity-unconfirmed",2,0],
 "invalid-branch":["unavailable","state-ref-unconfirmed",3,0],
 "workflow-inactive":["unavailable","workflow-inactive-or-unconfirmed",4,0],
 "quota-missing":["unavailable","quota-unavailable",1,0],
 "quota-low":["unavailable","quota-unavailable",2,0],
 "quota-exhausted":["unavailable","rate-or-access-unavailable",5,0],
 "quota-retry-after":["unavailable","quota-unavailable",5,0],
 "redirect":["unavailable","github-read-unavailable",2,0],
 "metadata-oversized":["unavailable","metadata-unavailable",1,0],
 "snapshot-moved":["unavailable","state-snapshot-moved",23,0],
 "identity-moved":["unavailable","state-identity-unconfirmed",22,0],
 "invalid-journal":["alert","journal-evidence-unavailable",10,2],
 "health-signal-failed":["unavailable","signal-or-audit-unconfirmed",23,1]
});
export async function runSyntheticGuardedAudit(scenario){
 if(!Object.hasOwn(GUARDED_AUDIT_EXPECTATIONS,scenario))throw Error("Unknown guarded audit scenario");
 const capacity=scenario.startsWith("capacity-")?buildCapacityAuditFixture({maxWire:scenario==="capacity-wire"||scenario==="capacity-settled",settled:scenario==="capacity-settled",overFile:scenario==="capacity-file-over-limit",overResponse:scenario==="capacity-response-over-limit"}):null;
 const routes=capacity?.routes??syntheticMonitoringRoutes[scenario]??syntheticMonitoringRoutes.healthy;
 const ceiling=["read-ceiling","capacity-settled","capacity-wire"].includes(scenario);
 let reads=0,privateChecks=0,branchChecks=0,violations=0,sourceRequests=0,wireBytes=0;
 const journalReads=new Map();
 const signals=[];
 const fetchImpl=async(url,options)=>{
  reads++;
  const isState=url===stateRoot||url.startsWith(stateRoot+"/"),isCalendar=url===calendarRoot||url.startsWith(root);
  if(!isState&&!isCalendar||options.method!=="GET"||options.redirect!=="error"||options.body!==undefined||options.headers.Authorization!=="Bearer "+(isState?stateToken:calendarToken)){
   violations++;throw Error("Fixture transport violation");
  }
  const endpoint=url.slice((isState?stateRoot:calendarRoot).length);
  let body,status=200;
  const headers={"x-ratelimit-remaining":"900","x-ratelimit-limit":"1000","x-ratelimit-reset":String(Math.floor(now/1000)+3600),"x-ratelimit-resource":"core"};
  if(endpoint===""){
   if(isState){
    privateChecks++;
    body=repo(MONITORING_PRIVATE_STATE_REPOSITORY,scenario==="wrong-state"||scenario==="identity-moved"&&privateChecks===2?stateId+1:stateId,scenario!=="public-state");
    if(scenario==="pages-enabled")body.has_pages=true;
   }else body=repo(CALENDAR_REPOSITORY,scenario==="wrong-calendar"?2:1187438579,false);
  }else if(isState&&endpoint===branchEndpoint){
   branchChecks++;
   body={name:scenario==="invalid-branch"?"main":MONITORING_STATE_BRANCH,commit:{sha:scenario==="snapshot-moved"&&branchChecks===2?"b".repeat(40):snapshot}};
  }else if(isCalendar&&endpoint===workflowEndpoint){
   body={id:1234,path:".github/workflows/source-monitoring.yml",state:scenario==="workflow-inactive"?"disabled_manually":"active"};
  }else{
   if(isState){
    if(!/^\/contents\/source-monitoring-state\/[^/?]+\.json\?ref=/.test(endpoint)||!endpoint.endsWith("?ref="+snapshot)){violations++;throw Error("Unpinned state fixture");}
    const path=endpoint.split("?")[0];journalReads.set(path,(journalReads.get(path)??0)+1);
    body=routes[root+endpoint.slice(1).replace("?ref="+snapshot,"?ref="+encodeURIComponent(MONITORING_STATE_BRANCH))];
   }else if(endpoint.startsWith("/actions/")){
    const job=/^\/actions\/runs\/([1-9][0-9]*)\/attempts\/1\/jobs\?per_page=100$/.exec(endpoint);
    body=routes[root+endpoint.slice(1)]??(ceiling&&job?routes[root+"actions/runs/123/attempts/1/jobs?per_page=100"]:undefined);
    if(ceiling&&typeof body==="string"){
     const v=JSON.parse(body);
     if(job){v.jobs[0].run_id=Number(job[1]);v.jobs[0].id=456+Number(job[1]);}
     else{const r=v.workflow_runs[0];for(let i=1;i<=7;i++)v.workflow_runs.push({...r,id:123+i,created_at:new Date(now-(3+i)*3600000).toISOString()});v.total_count=v.workflow_runs.length;}
     body=JSON.stringify(v);
    }
   }else{sourceRequests++;throw Error("Unexpected route");}
  }
  if(body===undefined){violations++;throw Error("Unexpected fixture");}
  if(scenario==="quota-missing"&&reads===1)delete headers["x-ratelimit-remaining"];
  if(scenario==="quota-low"&&reads===2)headers["x-ratelimit-remaining"]="2";
  if(scenario==="quota-exhausted"&&reads===5)status=429;
  if(scenario==="quota-retry-after"&&reads===5)headers["retry-after"]="60";
  if(scenario==="metadata-oversized"&&reads===1)body=" ".repeat(256*1024+1);
  if(scenario==="redirect"&&reads===2)status=302;
  const wire=typeof body==="string"?body:JSON.stringify(body);wireBytes+=Buffer.byteLength(wire);
  return new Response(wire,{status,headers});
 };
 const result=await runGuardedMonitoringAudit({enabled:scenario!=="disabled",armedAt:Date.parse(armedAt),stateRepositoryId:scenario==="invalid-id"?1187438579:stateId,calendarToken,stateToken:scenario==="same-token"?calendarToken:stateToken,clock:()=>now,fetchImpl,
  sendSignal:({kind,failed})=>{signals.push({kind,failed});return new Response(null,{status:scenario==="health-signal-failed"?503:200});}
 });
 return {...result,observedGets:reads,signalsObserved:signals,violations,sourceRequests,privateChecks,branchChecks,wireBytes,journalsReadTwice:[...journalReads.values()].filter(n=>n===2).length,...(capacity?{files:capacity.files}:{})};
}
