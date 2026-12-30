// Exercise the actual inert runtime composition against the existing guarded
// synthetic GitHub wire responses and distinct fake Healthchecks destinations.
import {createHash} from "node:crypto";
import {runScheduledAuditEntry} from "./sourceMonitoringAuditEntry.js";
import {buildSyntheticGuardedAudit} from "./sourceMonitoringAuditGuardedSynthetic.js";

const health="https://hc-ping.com/01234567-89ab-cdef-0123-456789abcdef";
const heartbeat="https://hc-ping.com/12345678-89ab-cdef-0123-456789abcdef";
const hash=v=>createHash("sha256").update(v).digest("hex");
// [status, reason, GitHub GETs, signal secret loads, POSTs, acknowledgements]
const rejected=["unavailable","audit-invocation-unconfirmed",0,0,0,0];
const signalError="signal-or-audit-unconfirmed";
export const AUDIT_ENTRY_EXPECTATIONS=Object.freeze({
 healthy:["healthy","scheduled-operation-confirmed",25,1,2,2],
 "invalid-journal":["alert","journal-evidence-unavailable",12,1,2,2],
 disabled:["disabled","not-armed",0,0,0,0],
 "missing-enabled":["disabled","not-armed",0,0,0,0],
 "not-ready":rejected,"unreviewed-capacity":rejected,"init-armed":rejected,"rehearsal-armed":rejected,
 "wrong-repository":rejected,"wrong-repository-id":rejected,"wrong-ref":rejected,"wrong-checkout":rejected,"wrong-workflow":rejected,
 "wrong-reviewed-main":rejected,"missing-review":rejected,"missing-digest":rejected,"same-digest":rejected,"invalid-private-id":rejected,
 manual:rejected,rerun:rejected,"wrong-cron":rejected,"missing-event":rejected,"late-start":rejected,"before-activation":rejected,"after-stop":rejected,"overlong-window":rejected,"producer-after-audit":rejected,"noncanonical-time":rejected,
 "missing-capability":["unavailable","invalid-entry-controls",0,0,0,0],
 "credential-error":["unavailable","audit-credentials-unconfirmed",0,0,0,0],
 "same-token":["unavailable","audit-credentials-unconfirmed",0,0,0,0],
 "expires-during-credentials":["unavailable","audit-credentials-unconfirmed",0,0,0,0],
 duplicate:["unavailable","audit-invocation-unconfirmed",2,0,0,0],
 "late-duplicate":["unavailable","audit-invocation-unconfirmed",25,0,0,0],
 "quota-missing":["unavailable","quota-unavailable",1,0,0,0],
 "quota-low":["unavailable","quota-unavailable",2,0,0,0],
 "quota-exhausted":["unavailable","rate-or-access-unavailable",5,0,0,0],
 "clock-regressed":["unavailable","audit-slot-expired",2,0,0,0],
 "expired-before-postflight":["unavailable","audit-slot-expired",24,0,0,0],
 "destination-error":["unavailable",signalError,25,1,0,0],
 "destination-mismatch":["unavailable",signalError,25,1,0,0],
 "destination-same":["unavailable",signalError,25,1,0,0],
 "destination-invalid":["unavailable",signalError,25,1,0,0],
 "destination-expired":["unavailable",signalError,25,1,0,0],
 "health-error":["unavailable",signalError,25,1,1,0],
 "health-http":["unavailable",signalError,25,1,1,0],
 "health-redirect":["unavailable",signalError,25,1,1,0],
 "health-wrong-url":["unavailable",signalError,25,1,1,0],
 "health-expired":["unavailable",signalError,25,1,1,0],
 "heartbeat-error":["unavailable",signalError,25,1,2,1],
 "heartbeat-http":["unavailable",signalError,25,1,2,1]
});
export async function runSyntheticAuditEntry(scenario){
 if(!Object.hasOwn(AUDIT_ENTRY_EXPECTATIONS,scenario))throw Error("Unknown synthetic audit entry scenario");
 const base=["invalid-journal","quota-missing","quota-low","quota-exhausted"].includes(scenario)?scenario:"healthy";
 const schedule=["manual","rerun","wrong-checkout","wrong-workflow","wrong-cron","late-start","before-activation","after-stop","duplicate","late-duplicate","clock-regressed","expired-before-postflight"].includes(scenario)?scenario:"healthy";
 const fixture=buildSyntheticGuardedAudit(base,schedule),{context,options,slot}=fixture;
 const env={
  GITHUB_ACTIONS:"true",GITHUB_REPOSITORY:context.repository,GITHUB_REPOSITORY_ID:String(context.repositoryId),
  GITHUB_REF:context.ref,GITHUB_WORKFLOW_REF:context.workflowRef,GITHUB_EVENT_NAME:context.event,GITHUB_RUN_ATTEMPT:String(context.attempt),
  GITHUB_RUN_ID:String(context.runId),GITHUB_SHA:context.sha,GITHUB_WORKFLOW_SHA:context.workflowSha,
  SOURCE_MONITORING_AUDIT_ENABLED:"true",SOURCE_MONITORING_PRIVATE_STATE_READY:"true",SOURCE_MONITORING_AUDIT_CAPACITY_REVIEWED:"true",
  SOURCE_MONITORING_AUDIT_REVIEWED_MAIN:context.sha,SOURCE_MONITORING_AUDIT_REVIEW_DIGEST:"c".repeat(64),
  SOURCE_MONITORING_AUDIT_ARMED_AT:String(scenario==="before-activation"?slot+1:slot),
  SOURCE_MONITORING_AUDIT_STOP_AT:String(fixture.stopAt),
  SOURCE_MONITORING_AUDIT_PRODUCER_ARMED_AT:String(options.armedAt),
  SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID:String(options.stateRepositoryId),
  SOURCE_MONITORING_AUDIT_HEALTH_DIGEST:hash(health),SOURCE_MONITORING_AUDIT_HEARTBEAT_DIGEST:hash(heartbeat)
 };
 const updates={
  disabled:{SOURCE_MONITORING_AUDIT_ENABLED:"false"},"missing-enabled":{SOURCE_MONITORING_AUDIT_ENABLED:undefined},
  "not-ready":{SOURCE_MONITORING_PRIVATE_STATE_READY:"false"},"unreviewed-capacity":{SOURCE_MONITORING_AUDIT_CAPACITY_REVIEWED:"false"},
  "init-armed":{SOURCE_MONITORING_PRIVATE_INIT_ENABLED:"true"},"rehearsal-armed":{SOURCE_MONITORING_AUDIT_REHEARSAL_ENABLED:"true"},
  "wrong-repository":{GITHUB_REPOSITORY:"other/repo"},"wrong-repository-id":{GITHUB_REPOSITORY_ID:"1"},"wrong-ref":{GITHUB_REF:"refs/heads/feature"},
  "wrong-reviewed-main":{SOURCE_MONITORING_AUDIT_REVIEWED_MAIN:"d".repeat(40)},
  "missing-review":{SOURCE_MONITORING_AUDIT_REVIEW_DIGEST:undefined},
  "missing-digest":{SOURCE_MONITORING_AUDIT_HEALTH_DIGEST:undefined},"same-digest":{SOURCE_MONITORING_AUDIT_HEARTBEAT_DIGEST:hash(health)},
  "invalid-private-id":{SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID:"1187438579"},
  "overlong-window":{SOURCE_MONITORING_AUDIT_STOP_AT:String(slot+86400001)},
  "producer-after-audit":{SOURCE_MONITORING_AUDIT_PRODUCER_ARMED_AT:String(slot+1)},
  "noncanonical-time":{SOURCE_MONITORING_AUDIT_ARMED_AT:"0"+slot}
 };
 Object.assign(env,updates[scenario]);
 let credentialLoads=0,destinationLoads=0,postCount=0,violations=0,signalFailure=false;
 const readCredentials=()=>{
  credentialLoads++;
  if(scenario==="credential-error")throw Error("private provider failure");
  if(scenario==="expires-during-credentials")fixture.setClock(slot+10*60000);
  return {calendarToken:options.calendarToken,stateToken:scenario==="same-token"?options.calendarToken:options.stateToken};
 };
 const readSignalDestinations=()=>{
  destinationLoads++;
  if(scenario==="destination-error")throw Error("private destination failure");
  if(scenario==="destination-expired")fixture.setClock(slot+10*60000);
  return {healthUrl:scenario==="destination-invalid"?health+"/fail":scenario==="destination-mismatch"?heartbeat:health,heartbeatUrl:scenario==="destination-same"?health:heartbeat};
 };
 const signalFetch=async(url,input)=>{
  postCount++;
  const isFailure=base==="invalid-journal";
  const expected=postCount===1?health+(isFailure?"/fail":""):heartbeat;
  if(url!==expected||input.method!=="POST"||input.redirect!=="error"||!(input.signal instanceof AbortSignal)||Object.keys(input.headers).join(",")!=="Content-Type"||
   input.headers["Content-Type"]!=="text/plain"||!input.body.includes("run "+context.runId+"; main "+context.sha+"; slot "+new Date(slot).toISOString())||
   /https:|Bearer|fixture-private-read|fixture-calendar-read/.test(input.body))violations++;
  if(isFailure&&postCount===1)signalFailure=true;
  const fault=postCount===1?scenario.startsWith("health-"):scenario.startsWith("heartbeat-");
  if(fault&&scenario.endsWith("-error"))throw Error("private provider data");
  if(fault&&scenario.endsWith("-expired"))fixture.setClock(slot+10*60000);
  return {status:fault&&scenario.endsWith("-http")?503:200,redirected:fault&&scenario.endsWith("-redirect"),url:fault&&scenario.endsWith("-wrong-url")?heartbeat:url};
 };
 const result=await runScheduledAuditEntry({env,checkoutSha:context.checkoutSha,eventPayload:scenario==="missing-event"?{}:{schedule:context.schedule},
  readCredentials,readSignalDestinations,githubFetch:options.fetchImpl,signalFetch:scenario==="missing-capability"?undefined:signalFetch,clock:options.clock});
 const report=fixture.report(result);
 return {...result,credentialLoads,destinationLoads,postCount,violations:report.violations+violations,observedGets:report.observedGets,selfChecks:report.selfChecks,sourceRequests:report.sourceRequests,signalFailure,externalRequests:0};
}
