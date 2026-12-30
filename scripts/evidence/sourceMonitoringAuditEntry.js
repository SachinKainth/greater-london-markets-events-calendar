// Inert scheduled-runner composition. No ambient fetch, process.env, event
// file, shell or credential lookup. A future separately reviewed workflow
// must supply trusted Actions context, actual checkout SHA and capabilities.
import {createHash} from "node:crypto";
import {admitScheduledAudit,scheduledAuditFresh} from "./sourceMonitoringAuditSchedule.js";
import {runScheduledGuardedMonitoringAudit} from "./sourceMonitoringAuditGuarded.js";

export const AUDIT_ENTRY_MAX_WINDOW_MS=24*60*60*1000;
const calendarId=1187438579;
const sha=v=>typeof v==="string"&&v.length===40&&/^[a-f0-9]{40}$/.test(v);
const digest=v=>typeof v==="string"&&v.length===64&&/^[a-f0-9]{64}$/.test(v);
const positive=v=>typeof v==="string"&&/^[1-9][0-9]*$/.test(v)&&Number.isSafeInteger(Number(v))&&String(Number(v))===v;
const pingUrl=v=>typeof v==="string"&&v===v.trim()&&/^https:\/\/hc-ping\.com\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(v)&&!v.startsWith("https://hc-ping.com/00000000-0000-0000-0000-00000000000");
const hash=v=>createHash("sha256").update(v).digest("hex");
const inert=v=>v===undefined||v===""||v==="false";
const need=ok=>{if(!ok)throw Error("Scheduled audit binding rejected");};
const empty=(status,reason)=>({status,reason,githubGets:0,calendarGets:0,stateGets:0,guardGets:0,signals:0,posts:0,acknowledged:0});

// Only nonsecret, explicitly selected controls enter this object. Actual
// credentials and signal URLs are obtained through separate lazy functions.
// Audit renewal must not reset the producer's original activation timestamp.
export function admitAuditEntry({env={},checkoutSha,eventPayload,now}={}){
 if(env.SOURCE_MONITORING_AUDIT_ENABLED!=="true")return null;
 const armed=env.SOURCE_MONITORING_AUDIT_ARMED_AT,stop=env.SOURCE_MONITORING_AUDIT_STOP_AT,producer=env.SOURCE_MONITORING_AUDIT_PRODUCER_ARMED_AT;
 const reviewed=env.SOURCE_MONITORING_AUDIT_REVIEW_DIGEST,healthDigest=env.SOURCE_MONITORING_AUDIT_HEALTH_DIGEST,heartbeatDigest=env.SOURCE_MONITORING_AUDIT_HEARTBEAT_DIGEST;
 const id=env.SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID;
 if(env.SOURCE_MONITORING_PRIVATE_STATE_READY!=="true"||env.SOURCE_MONITORING_AUDIT_CAPACITY_REVIEWED!=="true"||
  !inert(env.SOURCE_MONITORING_PRIVATE_INIT_ENABLED)||!inert(env.SOURCE_MONITORING_PRIVATE_INIT_APPLY_ENABLED)||!inert(env.SOURCE_MONITORING_AUDIT_REHEARSAL_ENABLED)||
  env.GITHUB_ACTIONS!=="true"||env.GITHUB_RUN_ATTEMPT!=="1"||!positive(env.GITHUB_RUN_ID)||!positive(env.GITHUB_REPOSITORY_ID)||
  !sha(env.SOURCE_MONITORING_AUDIT_REVIEWED_MAIN)||env.SOURCE_MONITORING_AUDIT_REVIEWED_MAIN!==env.GITHUB_SHA||
  !digest(reviewed)||!digest(healthDigest)||!digest(heartbeatDigest)||healthDigest===heartbeatDigest||
  !positive(id)||Number(id)===calendarId||![armed,stop,producer].every(positive)||
  Number(producer)>Number(armed)||Number(stop)-Number(armed)>AUDIT_ENTRY_MAX_WINDOW_MS||
  !eventPayload||typeof eventPayload.schedule!=="string")return null;
 const context=Object.freeze({
  repository:env.GITHUB_REPOSITORY,repositoryId:Number(env.GITHUB_REPOSITORY_ID),ref:env.GITHUB_REF,
  workflowRef:env.GITHUB_WORKFLOW_REF,event:env.GITHUB_EVENT_NAME,schedule:eventPayload.schedule,
  runId:Number(env.GITHUB_RUN_ID),attempt:1,sha:env.GITHUB_SHA,workflowSha:env.GITHUB_WORKFLOW_SHA,checkoutSha
 });
 const armedAt=Number(armed),stopAt=Number(stop),producerArmedAt=Number(producer);
 const permit=admitScheduledAudit({context,armedAt,stopAt,now});
 return permit?Object.freeze({permit,context,armedAt,stopAt,producerArmedAt,stateRepositoryId:Number(id),healthDigest,heartbeatDigest}):null;
}

// The only operational composition exported for a future runner. The caller
// must bind capabilities after independent scope/identity/capacity review.
// No shell invocation or active workflow calls this function in this change.
export async function runScheduledAuditEntry({env={},checkoutSha,eventPayload,readCredentials,readSignalDestinations,githubFetch,signalFetch,clock=Date.now}={}){
 if(env.SOURCE_MONITORING_AUDIT_ENABLED!=="true")return empty("disabled","not-armed");
 let admission,last,credentials,posts=0,acknowledged=0,destinations;
 try{
  admission=admitAuditEntry({env,checkoutSha,eventPayload,now:clock()});
  if(!admission)return empty("unavailable","audit-invocation-unconfirmed");
  last=admission.permit.admittedAt;
  need([readCredentials,readSignalDestinations,githubFetch,signalFetch].every(v=>typeof v==="function"));
 }catch{return empty("unavailable","invalid-entry-controls");}
 const fresh=()=>{
  const now=clock();
  need(scheduledAuditFresh(admission.permit,now)&&now>=last);
  last=now;return now;
 };
 try{
  fresh();
  const {calendarToken,stateToken}=readCredentials()??{};
  fresh();
  // Only these two credential fields can reach the guarded GET transport.
  need(typeof calendarToken==="string"&&typeof stateToken==="string"&&calendarToken!==stateToken);
  credentials={calendarToken,stateToken};
 }catch{return empty("unavailable","audit-credentials-unconfirmed");}
 const sendSignal=async({kind,failed,signal})=>{
  fresh();
  need(typeof failed==="boolean"&&posts<2&&acknowledged===posts&&(posts===0?kind==="health":kind==="heartbeat"&&failed===false));
  // Do not load either signal secret until the engine has independently
  // checked both run histories, rate limits and the pinned private snapshot.
  if(posts===0){
   const {healthUrl,heartbeatUrl}=readSignalDestinations()??{};
   need(pingUrl(healthUrl)&&pingUrl(heartbeatUrl)&&healthUrl!==heartbeatUrl&&hash(healthUrl)===admission.healthDigest&&hash(heartbeatUrl)===admission.heartbeatDigest);
   destinations=Object.freeze({healthUrl,heartbeatUrl});
  }
  fresh();
  const url=(kind==="health"?destinations.healthUrl:destinations.heartbeatUrl)+(failed?"/fail":"");
  const {runId,sha,slot}=admission.permit;
  const body="Source monitoring audit #739; run "+runId+"; main "+sha+"; slot "+new Date(slot).toISOString()+"; "+kind+"; "+(failed?"failure":"ok");
  posts++;
  let response;
  try{
   response=await signalFetch(url,{method:"POST",redirect:"error",signal:AbortSignal.any([signal,AbortSignal.timeout(10000)]),headers:{"Content-Type":"text/plain"},body});
   need(response?.status===200&&response.redirected===false&&response.url===url);
   fresh();acknowledged++;
   return new Response(null,{status:200});
  }finally{
   if(response?.body&&!response.body.locked)await response.body.cancel().catch(()=>{});
  }
 };
 const result=await runScheduledGuardedMonitoringAudit({
  enabled:true,armedAt:admission.producerArmedAt,stateRepositoryId:admission.stateRepositoryId,
  calendarToken:credentials.calendarToken,stateToken:credentials.stateToken,fetchImpl:githubFetch,sendSignal,clock:fresh,
  scheduledInvocation:{context:admission.context,armedAt:admission.armedAt,stopAt:admission.stopAt}
 });
 return {...result,posts,acknowledged};
}
