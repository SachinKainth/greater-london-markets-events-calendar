// Validate the manually correlated hosted CPU evidence offline. This gate
// does not query Cloudflare, mutate resources, or authorize live monitoring.
import {CPU_REHEARSAL_INTERVAL_MS as INTERVAL,cpuRehearsalSlotStart} from "./sourceMonitoringCpuRehearsalWindow.js";
const TARGET="calendar-source-monitoring-watchdog-sandbox";
const CRON="*/15 * * * *";
const CPU_MAX_MS=8;
const SCENARIOS=["healthy","loaded","healthy","loaded"];
const sha=/^[0-9a-f]{40}$/;
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const runId=/^[1-9][0-9]{0,15}$/;
const requestId=/^[A-Za-z0-9_-]{8,128}$/;
const need=(ok,message)=>{if(!ok)throw Error(message);};
const canonicalUtc=text=>{
 const ms=Date.parse(text);
 need(typeof text==="string"&&Number.isSafeInteger(ms)&&ms>=0&&new Date(ms).toISOString()===text,"Invalid canonical UTC timestamp");
 return ms;
};
const validMs=v=>Number.isInteger(v)&&v>=0&&v<=INTERVAL;

export function validateHostedCpuRehearsalEvidence(input){
 need(input&&typeof input==="object"&&input.schemaVersion===1,"Invalid evidence schema");
 const {expected,workflowConclusion,deployment,stop,invocations}=input;
 need(expected&&typeof expected.commit==="string"&&sha.test(expected.commit)&&typeof expected.runId==="string"&&runId.test(expected.runId)&&
  typeof expected.attempt==="string"&&runId.test(expected.attempt)&&typeof expected.versionId==="string"&&uuid.test(expected.versionId),"Invalid independently reviewed run identity");
 need(workflowConclusion==="success","Rehearsal workflow must have completed successfully");
 need(deployment?.schemaVersion===1&&deployment.worker===TARGET&&deployment.status==="deployed"&&deployment.commit===expected.commit&&
  deployment.runId===expected.runId&&deployment.attempt===expected.attempt&&deployment.versionId===expected.versionId&&deployment.liveActivationApproved===false,
 "Deployment identity does not match the reviewed run");
 const start=canonicalUtc(deployment.startUtc),end=canonicalUtc(deployment.endUtc);
 need(start%INTERVAL===0&&end-start===SCENARIOS.length*INTERVAL,"Invalid four-slot sample window");
 need(stop?.schemaVersion===1&&stop.worker===TARGET&&stop.versionId===expected.versionId&&["stopped","already-stopped"].includes(stop.status)&&stop.workerDeleted===false,
 "Exact sandbox Cron stop not verified");
 need(Array.isArray(invocations)&&invocations.length>=SCENARIOS.length&&invocations.length<=16,"Missing or unexpectedly numerous invocation records");
 const seen=new Set();
 const slots=SCENARIOS.map((scenario,index)=>({scheduledTime:start+index*INTERVAL,scenario,count:0,maxCpuMs:0,maxWallMs:0}));
 for(const item of invocations){
  // Caller transcribes one provider invocation and its matching console record.
  // Both identifiers must match; raw identifiers are not emitted in the result.
  need(item&&typeof item.invocationRequestId==="string"&&requestId.test(item.invocationRequestId)&&item.invocationRequestId===item.consoleRequestId&&
   !seen.has(item.invocationRequestId),"Unmatched or repeated invocation request ID");
  seen.add(item.invocationRequestId);
  need(item.versionId===expected.versionId&&item.worker===TARGET&&item.cron===CRON&&item.outcome==="ok","Invocation identity, cron or outcome not confirmed");
  const scheduled=item.scheduledTime,offset=scheduled-start;
  need(Number.isSafeInteger(scheduled)&&offset>=0&&scheduled<end&&offset%INTERVAL===0,"Invocation not in an expected slot");
  // The controller timestamp is emitted separately from the canonical slot.
  // Cloudflare invocation logs in this rehearsal reported whole epoch seconds;
  // also accept the equivalent exact controller milliseconds when present.
  need(cpuRehearsalSlotStart(item.controllerScheduledTime)===scheduled&&
   Number.isSafeInteger(item.providerScheduledTime)&&
   (item.providerScheduledTime===item.controllerScheduledTime||item.providerScheduledTime===Math.floor(item.controllerScheduledTime/1000)),
  "Provider and console scheduled timestamps not correlated");
  const slot=slots[offset/INTERVAL];
  need(item.scenario===slot.scenario&&item.status==="healthy"&&item.reason==="scheduled-operation-confirmed"&&item.mockSignalPosts===2,
   "CPU-only console sample not confirmed");
  need(validMs(item.cpuMs)&&validMs(item.wallMs),"Missing or invalid provider timing");
  need(item.cpuMs<=CPU_MAX_MS,"Reported CPU exceeds conservative free-tier threshold");
  slot.count++;
  slot.maxCpuMs=Math.max(slot.maxCpuMs,item.cpuMs);
  slot.maxWallMs=Math.max(slot.maxWallMs,item.wallMs);
 }
 need(slots.every(slot=>slot.count>0),"At least one expected slot is missing");
 return {schemaVersion:1,status:"passed",worker:TARGET,commit:expected.commit,runId:expected.runId,attempt:expected.attempt,versionId:expected.versionId,
  startUtc:deployment.startUtc,endUtc:deployment.endUtc,invocationCount:invocations.length,duplicateSlotInvocations:invocations.length-SCENARIOS.length,
  maxReportedCpuMs:Math.max(...slots.map(s=>s.maxCpuMs)),maxReportedWallMs:Math.max(...slots.map(s=>s.maxWallMs)),cpuThresholdMs:CPU_MAX_MS,
  slots:slots.map(s=>({...s,scheduledUtc:new Date(s.scheduledTime).toISOString()})),cronStopVerified:true,
  evidenceScope:"synthetic-hosted-cpu-only",liveActivationApproved:false};
}
