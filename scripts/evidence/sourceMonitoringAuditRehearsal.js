// One-shot manual rehearsal: synthetic GitHub data only, separately reviewed
// isolated Healthchecks endpoints only. It cannot use operational credentials.
import {createHash} from "node:crypto";
import process from "node:process";
import {CALENDAR_REPOSITORY} from "./sourceMonitoringStorageTarget.js";
import {runSyntheticMonitoringAudit,SYNTHETIC_AUDIT_EXPECTATIONS} from "./sourceMonitoringAuditSynthetic.js";

const WORKFLOW=".github/workflows/source-monitoring-audit-rehearsal.yml";
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const positive=v=>typeof v==="string"&&/^[1-9][0-9]{0,15}$/.test(v)&&Number.isSafeInteger(Number(v));
const hash=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
const url=v=>typeof v==="string"&&/^https:\/\/hc-ping\.com\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(v)&&!v.includes("00000000-0000-0000-0000-00000000000");
const digest=v=>createHash("sha256").update(v).digest("hex");
// Failure-path cases suppress the selected signal before the network call;
// they are injected failures, not claims of a real provider outage.
export const REHEARSAL_EXPECTATIONS=Object.freeze({
 healthy:2,missed:2,late:2,cancelled:2,"invalid-journal":2,stalled:2,
 "signal-unavailable":0,"heartbeat-unavailable":1,omit:0
});
const APPROVAL_MS=15*60*1000;

export async function runIsolatedAuditRehearsal({env=process.env,checkoutSha,fetchImpl=globalThis.fetch,clock=Date.now}={}){
 need(env.REHEARSAL_ENABLED==="true"&&env.REHEARSAL_PILOT_ENABLED!=="true"&&env.REHEARSAL_STATE_READY!=="true"&&env.REHEARSAL_INIT_ENABLED!=="true"&&env.REHEARSAL_INIT_APPLY_ENABLED!=="true"&&env.REHEARSAL_ATTESTED==="true","Rehearsal not armed or incompatible with pilot state");
 need(env.GITHUB_ACTIONS==="true"&&env.GITHUB_REPOSITORY===CALENDAR_REPOSITORY&&env.GITHUB_REPOSITORY_ID==="1187438579"&&env.GITHUB_REF==="refs/heads/main"&&env.GITHUB_EVENT_NAME==="workflow_dispatch"&&env.GITHUB_WORKFLOW_REF===CALENDAR_REPOSITORY+"/"+WORKFLOW+"@refs/heads/main"&&env.GITHUB_ACTOR_ID==="7195285"&&env.GITHUB_TRIGGERING_ACTOR==="SachinKainth"&&env.GITHUB_RUN_ATTEMPT==="1"&&positive(env.GITHUB_RUN_ID)&&sha(env.GITHUB_SHA)&&env.GITHUB_WORKFLOW_SHA===env.GITHUB_SHA&&checkoutSha===env.GITHUB_SHA&&env.REHEARSAL_MAIN===env.GITHUB_SHA,"Untrusted rehearsal invocation");
 const scenario=env.REHEARSAL_SCENARIO,health=env.REHEARSAL_HEALTH_URL,heartbeat=env.REHEARSAL_HEARTBEAT_URL,approvedAt=Number(env.REHEARSAL_APPROVED_AT);
 need(Object.hasOwn(REHEARSAL_EXPECTATIONS,scenario)&&positive(env.REHEARSAL_APPROVED_AT)&&hash(env.REHEARSAL_EVIDENCE_DIGEST)&&env.REHEARSAL_EVIDENCE_DIGEST===env.REHEARSAL_REVIEWED_EVIDENCE_DIGEST&&typeof fetchImpl==="function"&&typeof clock==="function","Invalid rehearsal inputs");
 // Digest controls are supplied independently of the secret URLs, following
 // explicit dashboard verification of distinct test-only checks. A hash alone
 // does not prove the endpoint is isolated; that is an external review gate.
 need(url(health)&&url(heartbeat)&&health!==heartbeat&&hash(env.REHEARSAL_HEALTH_DIGEST)&&hash(env.REHEARSAL_HEARTBEAT_DIGEST)&&digest(health)===env.REHEARSAL_HEALTH_DIGEST&&digest(heartbeat)===env.REHEARSAL_HEARTBEAT_DIGEST,"Unconfirmed rehearsal destinations");
 let last=approvedAt,posts=0,acknowledged=0;
 function fresh(){
  const now=clock();
  need(Number.isSafeInteger(now)&&now>=last&&now<approvedAt+APPROVAL_MS,"Rehearsal approval expired");
  last=now;
 }
 fresh();
 if(scenario==="omit")return {scenario,status:"intentional-omission",reason:"no-audit-signal",calendarReads:0,stateReads:0,signals:0,posts,acknowledged};
 const result=await runSyntheticMonitoringAudit(scenario,{sendIsolatedSignal:async({kind,failed})=>{
  fresh();
  const expectedFailure=SYNTHETIC_AUDIT_EXPECTATIONS[scenario][0]==="alert";
  need(posts<REHEARSAL_EXPECTATIONS[scenario]&&posts<2&&(posts===0?kind==="health"&&failed===expectedFailure:kind==="heartbeat"&&failed===false)&&acknowledged===posts,"Unexpected rehearsal signal");
  const target=(kind==="health"?health:heartbeat)+(failed?"/fail":"");
  posts++;
  let response;
  try{
   response=await fetchImpl(target,{method:"POST",redirect:"error",signal:AbortSignal.timeout(10000),headers:{"Content-Type":"text/plain"},body:"Isolated source-monitoring rehearsal #739; run "+env.GITHUB_RUN_ID+"; main "+env.GITHUB_SHA+"; "+scenario+"; "+kind});
   need(response?.status===200&&response.redirected!==true&&response.url===target,"Unconfirmed rehearsal signal");
   fresh();
   acknowledged++;
   return new Response(null,{status:200});
  }finally{
   if(response?.body&&!response.body.locked)await response.body.cancel().catch(()=>{});
  }
 }});
 const expected=SYNTHETIC_AUDIT_EXPECTATIONS[scenario];
 need(result.status===expected[0]&&result.reason===expected[1]&&posts===REHEARSAL_EXPECTATIONS[scenario]&&acknowledged===posts&&result.externalRequests===posts&&result.calendarReads<=10&&result.stateReads<=14&&result.signals<=2,"Rehearsal outcome or acknowledgement unconfirmed");
 fresh();
 return {scenario,status:result.status,reason:result.reason,calendarReads:result.calendarReads,stateReads:result.stateReads,signals:result.signals,posts,acknowledged};
}
