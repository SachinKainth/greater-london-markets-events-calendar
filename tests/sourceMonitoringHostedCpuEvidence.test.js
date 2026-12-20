/** @jest-environment node */
import {validateHostedCpuRehearsalEvidence} from "../scripts/evidence/sourceMonitoringHostedCpuEvidence.js";

const worker="calendar-source-monitoring-watchdog-sandbox",versionId="a1234567-abcd-1234-abcd-0123456789ab",commit="a".repeat(40),runId="12345",attempt="1";
const start=Date.parse("2026-12-20T22:00:00.000Z");
const expected={commit,runId,attempt,versionId};
const good=()=>({
 schemaVersion:1,expected:{...expected},workflowConclusion:"success",
 deployment:{schemaVersion:1,worker,commit,runId,attempt,versionId,status:"deployed",liveActivationApproved:false,startUtc:new Date(start).toISOString(),endUtc:new Date(start+3600000).toISOString()},
 stop:{schemaVersion:1,worker,versionId,status:"stopped",workerDeleted:false},
 invocations:["healthy","loaded","healthy","loaded"].map((scenario,i)=>({
  worker,versionId,cron:"*/15 * * * *",outcome:"ok",scenario,status:"healthy",reason:"scheduled-operation-confirmed",mockSignalPosts:2,
  invocationRequestId:"request-id-"+i,consoleRequestId:"request-id-"+i,scheduledTime:start+i*900000,controllerScheduledTime:start+i*900000+34000,providerScheduledTime:(start+i*900000+34000)/1000,cpuMs:i%2===0?2:8,wallMs:14
 }))
});
test("accepts exactly matched successful CPU-only slots and exact stopped version; report does not expose raw request identifiers",()=>{
 const result=validateHostedCpuRehearsalEvidence(good());
 expect(result).toMatchObject({status:"passed",worker,commit,runId,versionId,invocationCount:4,duplicateSlotInvocations:0,maxReportedCpuMs:8,maxReportedWallMs:14,cronStopVerified:true,liveActivationApproved:false});
 expect(result.slots.map(x=>[x.scenario,x.count,x.maxCpuMs])).toEqual([["healthy",1,2],["loaded",1,8],["healthy",1,2],["loaded",1,8]]);
 expect(JSON.stringify(result)).not.toContain("request-id-");
});
test("distinct duplicate slot deliveries are retained; duplicate or missing samples cannot hide a failure",()=>{
 const input=good();
 input.invocations.push({...input.invocations[1],invocationRequestId:"duplicate-001",consoleRequestId:"duplicate-001",cpuMs:7});
 expect(validateHostedCpuRehearsalEvidence(input)).toMatchObject({invocationCount:5,duplicateSlotInvocations:1});
 input.invocations[4].cpuMs=9;
 expect(()=>validateHostedCpuRehearsalEvidence(input)).toThrow("exceeds conservative");
 const repeated=good();repeated.invocations.push({...repeated.invocations[0]});
 expect(()=>validateHostedCpuRehearsalEvidence(repeated)).toThrow("repeated invocation");
 const missing=good();missing.invocations[3]={...missing.invocations[2],invocationRequestId:"other-request",consoleRequestId:"other-request"};
 expect(()=>validateHostedCpuRehearsalEvidence(missing)).toThrow("expected slot is missing");
});
test("fails closed for missing, mismatched, unsuccessful, out-of-window or over-threshold observations",()=>{
 for(const change of [{cpuMs:undefined},{cpuMs:10},{cpuMs:9},{cpuMs:-1},{cpuMs:0.2},{wallMs:undefined},{consoleRequestId:"different-id"},{versionId:"b1234567-abcd-1234-abcd-0123456789ab"},{worker:"calendar-2027-cutover-watchdog"},{outcome:"exceededCpu"},{cron:"*/5 * * * *"},{scheduledTime:start-900000},{scheduledTime:start+3600000},{scheduledTime:start+1},{controllerScheduledTime:start+60000},{controllerScheduledTime:undefined},{providerScheduledTime:undefined},{providerScheduledTime:(start+35000)/1000},{scenario:"loaded"},{status:"disabled"},{reason:"outside-cpu-rehearsal-window"},{mockSignalPosts:1}]){
  const input=good();Object.assign(input.invocations[0],change);
  expect(()=>validateHostedCpuRehearsalEvidence(input)).toThrow();
 }
 const fewer=good();fewer.invocations.pop();expect(()=>validateHostedCpuRehearsalEvidence(fewer)).toThrow();
});
test("requires reviewed commit, run, attempt, deployment, bounded window, successful workflow and exact verified Cron stop",()=>{
 for(const change of [{workflowConclusion:"failure"},{workflowConclusion:"in_progress"},{stop:null},{stop:{...good().stop,status:"unconfirmed"}},{stop:{...good().stop,versionId:"b1234567-abcd-1234-abcd-0123456789ab"}},{expected:{...expected,runId:"999"}},{expected:{...expected,attempt:"2"}},{expected:{...expected,commit:"b".repeat(40)}},{deployment:{...good().deployment,liveActivationApproved:true}},{deployment:{...good().deployment,status:"deployment-recorded"}},{deployment:{...good().deployment,endUtc:new Date(start+2700000).toISOString()}},{deployment:{...good().deployment,startUtc:"2026-12-20T22:00:00Z"}}]){
  expect(()=>validateHostedCpuRehearsalEvidence({...good(),...change})).toThrow();
 }
 const already=good();already.stop.status="already-stopped";
 expect(validateHostedCpuRehearsalEvidence(already).cronStopVerified).toBe(true);
});
test("accepts matching provider timestamp units but rejects out-of-slot controller data",()=>{
 const input=good();
 input.invocations[0].controllerScheduledTime=start+34811;
 input.invocations[0].providerScheduledTime=Math.floor((start+34811)/1000);
 expect(validateHostedCpuRehearsalEvidence(input).status).toBe("passed");
 input.invocations[0].providerScheduledTime=input.invocations[0].controllerScheduledTime;
 expect(validateHostedCpuRehearsalEvidence(input).status).toBe("passed");
 input.invocations[0].controllerScheduledTime=start+60000;
 input.invocations[0].providerScheduledTime=(start+60000)/1000;
 expect(()=>validateHostedCpuRehearsalEvidence(input)).toThrow("timestamps not correlated");
});
