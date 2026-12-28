/** @jest-environment node */
import {runGuardedMonitoringAudit,MONITORING_AUDIT_GUARD_LIMIT} from "../scripts/evidence/sourceMonitoringAuditGuarded.js";
import {runSyntheticGuardedAudit,GUARDED_AUDIT_EXPECTATIONS,runSyntheticScheduledAudit,SCHEDULED_AUDIT_EXPECTATIONS} from "../scripts/evidence/sourceMonitoringAuditGuardedSynthetic.js";
import {CAPACITY_FIXTURE_LIMITS} from "../scripts/evidence/sourceMonitoringAuditCapacitySynthetic.js";

test.each(Object.entries(GUARDED_AUDIT_EXPECTATIONS))("guarded audit: %s",async(scenario,expected)=>{
 const result=await runSyntheticGuardedAudit(scenario);
 expect([result.status,result.reason,result.githubGets,result.signals]).toEqual(expected);
 expect(result.githubGets).toBe(result.observedGets);
 expect(result.violations).toBe(0);
 expect(result.sourceRequests).toBe(0);
 expect(result.guardGets).toBeLessThanOrEqual(MONITORING_AUDIT_GUARD_LIMIT.guardGets);
 expect(result.githubGets).toBeLessThanOrEqual(MONITORING_AUDIT_GUARD_LIMIT.githubGets);
 expect(result.signalsObserved).toEqual(result.signals===0?[]:result.signals===1?[{kind:"health",failed:false}]:[{kind:"health",failed:result.status==="alert"},{kind:"heartbeat",failed:false}]);
 if(result.status==="healthy"){
  expect(result.privateChecks).toBe(2);
  expect(result.branchChecks).toBe(2);
  expect(result.guardGets).toBe(6);
 }
 if(scenario==="capacity-wire"){
  expect(result.files).toHaveLength(7);expect(result.journalsReadTwice).toBe(7);
  expect(result.files.every(f=>f.bytes===CAPACITY_FIXTURE_LIMITS.file&&f.substantiveBytes>=CAPACITY_FIXTURE_LIMITS.file*0.99&&f.wireBytes===CAPACITY_FIXTURE_LIMITS.response)).toBe(true);
  expect(result.wireBytes).toBeGreaterThanOrEqual(2*7*CAPACITY_FIXTURE_LIMITS.response);
 }
 if(scenario==="capacity-settled")expect(result.journalsReadTwice).toBe(7);
 if(scenario==="capacity-file-over-limit")expect(result.files.find(f=>f.kind==="lease").bytes).toBe(CAPACITY_FIXTURE_LIMITS.file+1);
 if(scenario==="capacity-response-over-limit")expect(result.files.find(f=>f.kind==="lease").wireBytes).toBe(CAPACITY_FIXTURE_LIMITS.response+1);
},20000);

test("disabled or invalid controls do not touch clocks, fetches or signals",async()=>{
 const denied=jest.fn(()=>{throw Error("unexpected access");});
 const options={clock:denied,fetchImpl:denied,sendSignal:denied};
 await expect(runGuardedMonitoringAudit(options)).resolves.toMatchObject({status:"disabled",githubGets:0,signals:0});
 expect(denied).not.toHaveBeenCalled();
 await expect(runGuardedMonitoringAudit({...options,enabled:true})).resolves.toMatchObject({status:"unavailable",reason:"invalid-guard-controls",githubGets:0,signals:0});
 expect(denied).toHaveBeenCalledTimes(1);
});

test("transport rejection is sanitized, not retried and prevents pings",async()=>{
 const now=Date.parse("2026-12-26T08:00:00Z");
 const fetchImpl=jest.fn(()=>{throw Error("private provider details, credential or request URL");});
 const sendSignal=jest.fn();
 const result=await runGuardedMonitoringAudit({enabled:true,armedAt:now-86400000,stateRepositoryId:123456,calendarToken:"fake-calendar",stateToken:"fake-state",fetchImpl,sendSignal,clock:()=>now});
 expect(result).toEqual({status:"unavailable",reason:"github-read-unavailable",githubGets:1,calendarGets:1,stateGets:0,guardGets:1,signals:0});
 expect(fetchImpl).toHaveBeenCalledTimes(1);
 expect(sendSignal).not.toHaveBeenCalled();
});

test.each(Object.entries(SCHEDULED_AUDIT_EXPECTATIONS))("scheduled admission: %s",async(scenario,expected)=>{
 const result=await runSyntheticScheduledAudit(scenario);
 expect([result.status,result.reason,result.githubGets,result.signals]).toEqual(expected);
 expect(result.observedGets).toBe(result.githubGets);
 expect(result.sourceRequests).toBe(0);
 expect(result.violations).toBe(0);
 expect(result.guardGets).toBeLessThanOrEqual(8);
 expect(result.githubGets).toBeLessThanOrEqual(30);
 expect(result.signalsObserved).toEqual(result.signals===0?[]:result.signals===1?[{kind:"health",failed:false}]:[{kind:"health",failed:false},{kind:"heartbeat",failed:false}]);
 if(scenario==="healthy"){
  expect(result.selfChecks).toBe(2);
  expect(result.guardGets).toBe(8);
  expect(result.journalsReadTwice).toBe(7);
 }
});
