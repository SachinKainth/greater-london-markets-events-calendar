// Synthetic-only GitHub/journal harness. Default signals are offline; an
// explicitly injected signal capability is reserved for isolated rehearsal.
import {Buffer} from "node:buffer";
import {runMonitoringAudit} from "./sourceMonitoringAuditCore.js";
import {root,now,armedAt,syntheticMonitoringRoutes} from "./sourceMonitoringSandboxWireFixtures.js";

export const SYNTHETIC_AUDIT_EXPECTATIONS=Object.freeze({
 healthy:["healthy","scheduled-operation-confirmed"],
 loaded:["healthy","scheduled-operation-confirmed"],
 "read-ceiling":["healthy","scheduled-operation-confirmed"],
 missed:["alert","scheduled-run-missed"],
 cancelled:["alert","workflow-cancelled"],
 "invalid-journal":["alert","journal-evidence-unavailable"],
 stalled:["alert","lease-stalled"],
 "signal-unavailable":["unavailable","signal-or-audit-unconfirmed"],
 "heartbeat-unavailable":["unavailable","signal-or-audit-unconfirmed"],
 "late":["alert","scheduled-run-missed"],
 "duplicate":["alert","scheduled-run-ambiguous"],
 "disabled-job":["alert","monitor-job-unconfirmed"],
 "failed":["alert","workflow-failed"],
 "manual-run":["alert","workflow-evidence-unavailable"],
 "unconfirmed-marker":["alert","monitor-job-unconfirmed"],
 "changed-journal":["alert","journal-evidence-unavailable"],
 "wrong-repository":["alert","workflow-evidence-unavailable"],
 "read-quota":["alert","workflow-evidence-unavailable"],
 "oversized-response":["alert","journal-evidence-unavailable"],
 "changed-workflow":["alert","workflow-evidence-unavailable"]
});
export async function runSyntheticMonitoringAudit(scenario,{sendIsolatedSignal}={}){
 if(!Object.hasOwn(SYNTHETIC_AUDIT_EXPECTATIONS,scenario))throw Error("Unknown synthetic audit scenario");
 const routes=syntheticMonitoringRoutes[scenario]??syntheticMonitoringRoutes.healthy;
 let bytes=0,workflowReads=0,leaseReads=0,externalRequests=0;
 const journalReads={},signals=[];
 const get=path=>{
  const jobMatch=/^actions\/runs\/([1-9][0-9]*)\/attempts\/1\/jobs\?per_page=100$/.exec(path);
  const raw=routes[root+path]??(scenario==="read-ceiling"&&jobMatch?routes[root+"actions/runs/123/attempts/1/jobs?per_page=100"]:undefined);
  if(typeof raw!=="string")throw Error("Unexpected synthetic audit request");
  let body=raw;
  if(path.startsWith("actions/workflows/")){
   workflowReads++;
   const v=JSON.parse(raw);
   const r=v.workflow_runs[0];
   if(scenario==="read-quota")return new Response(null,{status:429});
   if(scenario==="read-ceiling"){
    for(let i=1;i<=7;i++)v.workflow_runs.push({...r,id:123+i,created_at:new Date(now-(3+i)*3600000).toISOString()});
    v.total_count=v.workflow_runs.length;
   }
   if(scenario==="late")r.created_at="2026-12-26T07:15:00Z";
   if(scenario==="duplicate"){v.workflow_runs.push({...r,id:124});v.total_count++;}
   if(scenario==="failed")r.conclusion="failure";
   if(scenario==="manual-run")r.event="workflow_dispatch";
   if(scenario==="wrong-repository")r.repository={...r.repository,id:2};
   if(scenario==="changed-workflow"&&workflowReads===2)r.run_attempt=2;
   if(scenario==="duplicate")for(const other of v.workflow_runs)other.conclusion="failure";
   body=JSON.stringify(v);
  }
  if(path.startsWith("actions/runs/")){
   const v=JSON.parse(raw);
   if(scenario==="read-ceiling"&&jobMatch){v.jobs[0].run_id=Number(jobMatch[1]);v.jobs[0].id=456+Number(jobMatch[1]);}
   if(scenario==="disabled-job")v.jobs[0].name="disabled";
   if(scenario==="unconfirmed-marker")v.jobs[0].steps.pop();
   body=JSON.stringify(v);
  }
  if(path.startsWith("contents/")){
   const file=path.split("?")[0];
   journalReads[file]=(journalReads[file]??0)+1;
   if(path.startsWith("contents/source-monitoring-state/lease.json")){
    leaseReads++;
    if(scenario==="changed-journal"&&leaseReads===2){
     const v=JSON.parse(raw);v.sha="0".repeat(40);body=JSON.stringify(v);
    }
    if(scenario==="oversized-response")body="x".repeat(1024*1024+1);
   }
  }
  bytes+=Buffer.byteLength(body);
  return new Response(body,{status:200});
 };
 const result=await runMonitoringAudit({enabled:true,armedAt:Date.parse(armedAt),clock:()=>now,
  readCalendar:({endpoint})=>get(endpoint),
  readState:({path,ref})=>get("contents/"+path+"?ref="+encodeURIComponent(ref)),
  sendSignal:message=>{
   const {kind,failed}=message;
   signals.push({kind,failed});
   if(scenario==="signal-unavailable"&&kind==="health"||scenario==="heartbeat-unavailable"&&kind==="heartbeat")return new Response(null,{status:503});
   if(sendIsolatedSignal!==undefined){externalRequests++;return sendIsolatedSignal(message);}
   return new Response(null,{status:200});
  }
 });
 return {...result,bytes,journalsReadTwice:Object.values(journalReads).filter(n=>n===2).length,signalOutcomes:signals,externalRequests};
}
