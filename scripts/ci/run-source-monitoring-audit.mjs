// Execute the prospective Node audit using deterministic local responses only.
import assert from "node:assert/strict";
import process from "node:process";
import {performance} from "node:perf_hooks";
import {runMonitoringAudit,MONITORING_AUDIT_BUDGET} from "../evidence/sourceMonitoringAuditCore.js";
import {runSyntheticMonitoringAudit,SYNTHETIC_AUDIT_EXPECTATIONS} from "../evidence/sourceMonitoringAuditSynthetic.js";
import {runSyntheticGuardedAudit,GUARDED_AUDIT_EXPECTATIONS} from "../evidence/sourceMonitoringAuditGuardedSynthetic.js";

// A future regression that touches ambient fetch must fail even if a reader
// catches its rejection. No external request attempt is permitted.
let ambientFetchCalls=0;
globalThis.fetch=()=>{ambientFetchCalls++;throw Error("Ambient fetch forbidden in offline audit");};
const blocked=()=>{throw Error("Disabled audit used a transport");};
assert.deepEqual(await runMonitoringAudit({readCalendar:blocked,readState:blocked,sendSignal:blocked}),{status:"disabled",reason:"not-armed",calendarReads:0,stateReads:0,signals:0});
for(const [scenario,expected] of Object.entries(SYNTHETIC_AUDIT_EXPECTATIONS)){
 const start=performance.now(),cpu=process.cpuUsage();
 const result=await runSyntheticMonitoringAudit(scenario);
 const elapsedMs=performance.now()-start;
 const {user,system}=process.cpuUsage(cpu);
 assert.deepEqual([result.status,result.reason],expected,scenario);
 assert.ok(result.calendarReads<=MONITORING_AUDIT_BUDGET.calendarReads&&result.stateReads<=MONITORING_AUDIT_BUDGET.stateReads&&result.signals<=MONITORING_AUDIT_BUDGET.signals&&result.externalRequests===0);
 if(["healthy","loaded","read-ceiling"].includes(scenario)){
  assert.equal(result.calendarReads,scenario==="read-ceiling"?10:3);assert.equal(result.stateReads,14);assert.equal(result.journalsReadTwice,7);
 }
 assert.deepEqual(result.signalOutcomes,scenario==="signal-unavailable"?[{kind:"health",failed:false}]:[{kind:"health",failed:result.status==="alert"},{kind:"heartbeat",failed:false}],scenario);
 console.log(JSON.stringify({scenario,status:result.status,reason:result.reason,calendarReads:result.calendarReads,stateReads:result.stateReads,signals:result.signals,bytes:result.bytes,journalsReadTwice:result.journalsReadTwice,externalRequests:0,elapsedMs:Math.round(elapsedMs*100)/100,cpuMs:(user+system)/1000,rssBytes:process.memoryUsage().rss}));
}
for(const [scenario,expected] of Object.entries(GUARDED_AUDIT_EXPECTATIONS)){
 const result=await runSyntheticGuardedAudit(scenario);
 assert.deepEqual([result.status,result.reason,result.githubGets,result.signals],expected,scenario);
 assert.equal(result.observedGets,result.githubGets);assert.equal(result.sourceRequests,0);assert.equal(result.violations,0);
 assert.ok(result.guardGets<=6&&result.githubGets<=30&&result.signals<=2);
 assert.deepEqual(result.signalsObserved,result.signals===0?[]:result.signals===1?[{kind:"health",failed:false}]:[{kind:"health",failed:result.status==="alert"},{kind:"heartbeat",failed:false}],scenario);
 if(result.status==="healthy")assert.equal(result.privateChecks+result.branchChecks,4);
 console.log(JSON.stringify({guardedScenario:scenario,status:result.status,reason:result.reason,githubGets:result.githubGets,guardGets:result.guardGets,signals:result.signals,externalRequests:0}));
}
assert.equal(ambientFetchCalls,0);
console.log("Offline guarded private-state audit: "+Object.keys(GUARDED_AUDIT_EXPECTATIONS).length+" scenarios passed; no live providers or credentials used.");
console.log("Offline Node source-monitoring audit: "+Object.keys(SYNTHETIC_AUDIT_EXPECTATIONS).length+" scenarios passed; no live providers or credentials used.");
