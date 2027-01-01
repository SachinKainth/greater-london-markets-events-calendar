// Execute the prospective Node audit using deterministic local responses only.
import assert from "node:assert/strict";
import process from "node:process";
import {performance} from "node:perf_hooks";
import {runMonitoringAudit,MONITORING_AUDIT_BUDGET} from "../evidence/sourceMonitoringAuditCore.js";
import {runSyntheticMonitoringAudit,SYNTHETIC_AUDIT_EXPECTATIONS} from "../evidence/sourceMonitoringAuditSynthetic.js";
import {runSyntheticGuardedAudit,GUARDED_AUDIT_EXPECTATIONS,runSyntheticScheduledAudit,SCHEDULED_AUDIT_EXPECTATIONS} from "../evidence/sourceMonitoringAuditGuardedSynthetic.js";
import {runSyntheticPrivateOperator,PRIVATE_OPERATOR_EXPECTATIONS} from "../evidence/sourceMonitoringPrivateOperatorSynthetic.js";
import {runSyntheticPrivateStorage,PRIVATE_STORAGE_EXPECTATIONS} from "../evidence/sourceMonitoringPrivateStorageSynthetic.js";
import {runSyntheticPrivateInitialization,PRIVATE_INITIALIZATION_EXPECTATIONS} from "../evidence/sourceMonitoringPrivateInitializationSynthetic.js";
import {runSyntheticAuditEntry,AUDIT_ENTRY_EXPECTATIONS} from "../evidence/sourceMonitoringAuditEntrySynthetic.js";
import {CAPACITY_FIXTURE_LIMITS} from "../evidence/sourceMonitoringAuditCapacitySynthetic.js";

import {runSyntheticPublicationCapacity} from "../evidence/sourceMonitoringPublicationCapacitySynthetic.js";
import {runSyntheticProducerBudget} from "../evidence/sourceMonitoringProducerBudgetSynthetic.js";
import {runSyntheticLeaseSettlement} from "../evidence/sourceMonitoringLeaseSettlementSynthetic.js";
import {runSyntheticProducerAdmission} from "../evidence/sourceMonitoringProducerAdmissionSynthetic.js";
import {runSyntheticPilotWindow} from "../evidence/sourceMonitoringPilotWindowSynthetic.js";
import {runSyntheticProducerSchedule} from "../evidence/sourceMonitoringProducerScheduleSynthetic.js";
import {runSyntheticMonitoringRetention} from "../evidence/sourceMonitoringRetentionSynthetic.js";
import {runSyntheticMonitoringStop} from "../evidence/sourceMonitoringStopAttestationSynthetic.js";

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
 const start=performance.now(),cpu=process.cpuUsage();
 const result=await runSyntheticGuardedAudit(scenario);
 const elapsedMs=performance.now()-start,{user,system}=process.cpuUsage(cpu),rssBytes=process.memoryUsage().rss;
 assert.deepEqual([result.status,result.reason,result.githubGets,result.signals],expected,scenario);
 assert.equal(result.observedGets,result.githubGets);assert.equal(result.sourceRequests,0);assert.equal(result.violations,0);
 assert.ok(result.guardGets<=6&&result.githubGets<=30&&result.signals<=2);
 assert.deepEqual(result.signalsObserved,result.signals===0?[]:result.signals===1?[{kind:"health",failed:false}]:[{kind:"health",failed:result.status==="alert"},{kind:"heartbeat",failed:false}],scenario);
 if(result.status==="healthy")assert.equal(result.privateChecks+result.branchChecks,4);
 if(scenario==="capacity-wire"){
  assert.equal(result.files.length,7);assert.equal(result.journalsReadTwice,7);
  assert.ok(result.files.every(f=>f.bytes===CAPACITY_FIXTURE_LIMITS.file&&f.substantiveBytes>=CAPACITY_FIXTURE_LIMITS.file*0.99&&f.wireBytes===CAPACITY_FIXTURE_LIMITS.response));
  assert.ok(result.wireBytes>=2*7*CAPACITY_FIXTURE_LIMITS.response);
 }
 if(scenario==="capacity-settled")assert.equal(result.journalsReadTwice,7);
 if(scenario==="capacity-file-over-limit")assert.equal(result.files.find(f=>f.kind==="lease").bytes,CAPACITY_FIXTURE_LIMITS.file+1);
 if(scenario==="capacity-response-over-limit")assert.equal(result.files.find(f=>f.kind==="lease").wireBytes,CAPACITY_FIXTURE_LIMITS.response+1);
 if(scenario.startsWith("capacity-")){assert.ok(elapsedMs<120000,"Capacity fixture exceeded two-minute offline runtime budget");assert.ok(rssBytes<=512*1024*1024,"Capacity fixture exceeded 512 MiB process RSS budget");}
 console.log(JSON.stringify({guardedScenario:scenario,status:result.status,reason:result.reason,githubGets:result.githubGets,guardGets:result.guardGets,signals:result.signals,externalRequests:0,wireBytes:result.wireBytes,journalsReadTwice:result.journalsReadTwice,elapsedMs:Math.round(elapsedMs*100)/100,cpuMs:(user+system)/1000,rssBytes,...(result.files?{files:result.files}:{})}));
}
for(const [scenario,expected] of Object.entries(SCHEDULED_AUDIT_EXPECTATIONS)){
 const result=await runSyntheticScheduledAudit(scenario);
 assert.deepEqual([result.status,result.reason,result.githubGets,result.signals],expected,scenario);
 assert.equal(result.observedGets,result.githubGets);
 assert.ok(result.guardGets<=8&&result.githubGets<=30&&result.signals<=2&&result.sourceRequests===0&&result.violations===0);
 assert.deepEqual(result.signalsObserved,result.signals===0?[]:result.signals===1?[{kind:"health",failed:false}]:[{kind:"health",failed:false},{kind:"heartbeat",failed:false}],scenario);
 if(scenario==="healthy"){assert.equal(result.selfChecks,2);assert.equal(result.guardGets,8);assert.equal(result.journalsReadTwice,7);}
 console.log(JSON.stringify({scheduledScenario:scenario,status:result.status,reason:result.reason,githubGets:result.githubGets,guardGets:result.guardGets,selfChecks:result.selfChecks,signals:result.signals,externalRequests:0}));
}
for(const [scenario,expected] of Object.entries(PRIVATE_STORAGE_EXPECTATIONS)){
 const result=await runSyntheticPrivateStorage(scenario);
 assert.deepEqual([result.status,result.calls,result.puts,result.revision],expected,scenario);
 assert.equal(result.calls,result.counters.requests);
 assert.equal(result.puts,result.counters.writes);
 assert.ok(result.distinctRoutes&&result.violations===0&&result.externalRequests===0&&result.calls<=200);
 assert.equal(result.work,scenario==="lease"?1:0);
 console.log(JSON.stringify({privateStorageScenario:scenario,status:result.status,calls:result.calls,puts:result.puts,revision:result.revision,checks:result.counters.checks,externalRequests:0}));
}
for(const [scenario,expected] of Object.entries(PRIVATE_OPERATOR_EXPECTATIONS)){
 const result=await runSyntheticPrivateOperator(scenario);
 assert.deepEqual([result.outcome,result.puts,result.revision],expected,scenario);
 assert.equal(result.violations,0);assert.equal(result.externalRequests,0);
 assert.equal(result.calls,result.calendarGets+result.stateGets+result.puts);
 assert.ok(result.stateGets+result.puts<=200);
 if(scenario==="inspection"){assert.equal(result.calls,29);assert.equal(result.reportedReads,29);assert.equal(result.calendarGets,0);}
 if(["recovery","lost-ack"].includes(scenario)){assert.equal(result.calls,162);assert.equal(result.calendarGets,6);assert.equal(result.reportedReads,161);assert.equal(result.reportedWrites,1);}
 if(["retired-target","missing-state-read","shared-calendar-token","wrong-approval-id","old-approval","not-ready","same-read-write"].includes(scenario))assert.equal(result.calls,0);
 console.log(JSON.stringify({privateOperatorScenario:scenario,...result}));
}
for(const [scenario,expected] of Object.entries(PRIVATE_INITIALIZATION_EXPECTATIONS)){
 const result=await runSyntheticPrivateInitialization(scenario);
 assert.deepEqual([result.status,result.posts,result.refPosts],expected,scenario);
 assert.equal(result.violations,0);assert.equal(result.externalRequests,0);
 assert.equal(result.calls,result.calendarGets+result.stateGets+result.posts);
 assert.ok(result.calls<=100);
 if(result.reportedRequests!==null)assert.equal(result.reportedRequests,result.calls);
 if(scenario==="lost-ref-ack")assert.equal(result.acknowledgementUncertain,true);
 console.log(JSON.stringify({privateInitializationScenario:scenario,...result}));
}
for(const [scenario,expected] of Object.entries(AUDIT_ENTRY_EXPECTATIONS)){
 const result=await runSyntheticAuditEntry(scenario);
 assert.deepEqual([result.status,result.reason,result.githubGets,result.destinationLoads,result.posts,result.acknowledged],expected,scenario);
 assert.equal(result.observedGets,result.githubGets);
 assert.equal(result.posts,result.postCount);
 assert.ok(result.guardGets<=8&&result.githubGets<=30&&result.signals<=2&&result.posts<=2&&result.sourceRequests===0&&result.violations===0&&result.externalRequests===0);
 assert.ok(result.credentialLoads<=1&&result.destinationLoads<=1);
 if(expected[2]===0&& !["credential-error","same-token","expires-during-credentials"].includes(scenario))assert.equal(result.credentialLoads,0);
 if(scenario==="healthy")assert.equal(result.selfChecks,2);
 if(scenario==="invalid-journal")assert.equal(result.signalFailure,true);
 console.log(JSON.stringify({runtimeEntryScenario:scenario,...result}));
}
const producerScenarios=await runSyntheticProducerBudget();
for(const scenario of producerScenarios)console.log(JSON.stringify({producerBudgetScenario:scenario,status:"passed",externalRequests:0}));
console.log("Offline producer publication budget: "+producerScenarios.length+" scenarios passed; no live providers or credentials used.");
const publicationCapacity=await runSyntheticPublicationCapacity();
for(const result of publicationCapacity)console.log(JSON.stringify({publicationCapacityScenario:result.scenario,...result}));
console.log("Offline publication capacity: "+publicationCapacity.length+" scenarios passed; no live providers or credentials used.");
const producerAdmission=await runSyntheticProducerAdmission();
for(const result of producerAdmission)console.log(JSON.stringify({producerAdmissionScenario:result.scenario,...result}));
console.log("Offline producer inventory admission: "+producerAdmission.length+" scenarios passed; no live providers or credentials used.");
const leaseSettlement=await runSyntheticLeaseSettlement();
for(const result of leaseSettlement)console.log(JSON.stringify({leaseSettlementScenario:result.scenario,...result}));
console.log("Offline producer lease settlement: "+leaseSettlement.length+" scenarios passed; no live providers or credentials used.");
const pilotWindow=runSyntheticPilotWindow();
for(const scenario of pilotWindow)console.log(JSON.stringify({pilotWindowScenario:scenario,status:"passed",externalRequests:0}));
console.log("Offline fixed pilot window and durable replay: "+pilotWindow.length+" scenarios passed; no live providers or credentials used.");
const producerSchedule=await runSyntheticProducerSchedule();
for(const result of producerSchedule)console.log(JSON.stringify({producerScheduleScenario:result.scenario,...result}));
console.log("Offline producer scheduled-slot admission: "+producerSchedule.length+" scenarios passed; no live providers or credentials used.");
const retention=await runSyntheticMonitoringRetention();
for(const scenario of retention)console.log(JSON.stringify({retentionScenario:scenario,status:"passed",externalRequests:0}));
console.log("Offline immutable retention inspection: "+retention.length+" scenarios passed; no live repository or credentials used.");
const stopped=await runSyntheticMonitoringStop();
for(const result of stopped)console.log(JSON.stringify({stopAttestationScenario:result.scenario,...result}));
console.log("Offline shutdown attestation: "+stopped.length+" scenarios passed; no live repository or credentials used.");
assert.equal(ambientFetchCalls,0);
console.log("Offline scheduled runtime entry: "+Object.keys(AUDIT_ENTRY_EXPECTATIONS).length+" scenarios passed; no live providers or credentials used.");
console.log("Offline private initialization: "+Object.keys(PRIVATE_INITIALIZATION_EXPECTATIONS).length+" scenarios passed; no live repository or credentials used.");
console.log("Offline private operator: "+Object.keys(PRIVATE_OPERATOR_EXPECTATIONS).length+" scenarios passed; no live repository or credentials used.");
console.log("Offline private storage CAS: "+Object.keys(PRIVATE_STORAGE_EXPECTATIONS).length+" scenarios passed; no live repository or credentials used.");
console.log("Offline scheduled admission: "+Object.keys(SCHEDULED_AUDIT_EXPECTATIONS).length+" scenarios passed; no live providers or credentials used.");
console.log("Offline guarded private-state audit: "+Object.keys(GUARDED_AUDIT_EXPECTATIONS).length+" scenarios passed; no live providers or credentials used.");
console.log("Offline Node source-monitoring audit: "+Object.keys(SYNTHETIC_AUDIT_EXPECTATIONS).length+" scenarios passed; no live providers or credentials used.");
