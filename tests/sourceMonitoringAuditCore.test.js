/** @jest-environment node */
import {runMonitoringAudit,MONITORING_AUDIT_BUDGET} from "../scripts/evidence/sourceMonitoringAuditCore.js";
import {runSyntheticMonitoringAudit,SYNTHETIC_AUDIT_EXPECTATIONS} from "../scripts/evidence/sourceMonitoringAuditSynthetic.js";

test("disabled audit never calls a capability and rejects malformed activation",async()=>{
 const denied=jest.fn(()=>{throw Error("Unexpected capability access");});
 const options={readCalendar:denied,readState:denied,sendSignal:denied};
 await expect(runMonitoringAudit(options)).resolves.toEqual({status:"disabled",reason:"not-armed",calendarReads:0,stateReads:0,signals:0});
 await expect(runMonitoringAudit({...options,enabled:"true"})).rejects.toThrow("Invalid audit controls");
 expect(denied).not.toHaveBeenCalled();
});
test.each(Object.entries(SYNTHETIC_AUDIT_EXPECTATIONS))("offline audit: %s",async(scenario,expected)=>{
 const result=await runSyntheticMonitoringAudit(scenario);
 expect([result.status,result.reason]).toEqual(expected);
 expect(result.calendarReads).toBeLessThanOrEqual(MONITORING_AUDIT_BUDGET.calendarReads);
 expect(result.stateReads).toBeLessThanOrEqual(MONITORING_AUDIT_BUDGET.stateReads);
 expect(result.signals).toBeLessThanOrEqual(MONITORING_AUDIT_BUDGET.signals);
 expect(result.externalRequests).toBe(0);
 if(["healthy","loaded","read-ceiling"].includes(scenario)){
  expect(result.journalsReadTwice).toBe(7);
  expect(result.stateReads).toBe(14);
  expect(result.calendarReads).toBe(scenario==="read-ceiling"?10:3);
 }
 expect(result.signalOutcomes).toEqual(scenario==="signal-unavailable"?[{kind:"health",failed:false}]:[{kind:"health",failed:result.status==="alert"},{kind:"heartbeat",failed:false}]);
});
test("capabilities receive only scoped paths and fixed messages, not adapter tokens or endpoints",async()=>{
 const now=Date.parse("2026-12-26T08:00:00Z");
 const readCalendar=jest.fn(async()=>new Response(null,{status:403}));
 const readState=jest.fn(async()=>new Response(null,{status:404}));
 const sendSignal=jest.fn(async()=>new Response(null,{status:200}));
 const result=await runMonitoringAudit({enabled:true,armedAt:now-86400000,clock:()=>now,readCalendar,readState,sendSignal});
 expect(result).toMatchObject({status:"alert",reason:"workflow-evidence-unavailable",calendarReads:1,stateReads:1,signals:2});
 expect(Object.keys(readCalendar.mock.calls[0][0]).sort()).toEqual(["endpoint","signal"]);
 expect(readCalendar.mock.calls[0][0].endpoint).toMatch(/^actions\/workflows\/source-monitoring.yml\/runs\?/);
 expect(Object.keys(readState.mock.calls[0][0]).sort()).toEqual(["path","ref","signal"]);
 expect(readState.mock.calls[0][0].path).toBe("source-monitoring-state/lease.json");
 expect(readState.mock.calls[0][0].ref).toBe("ops/calendar-source-monitoring-state");
 expect(sendSignal.mock.calls.map(([signal])=>[signal.kind,signal.failed,signal.body])).toEqual([
  ["health",true,"Source monitoring: alert / workflow-evidence-unavailable"],
  ["heartbeat",false,"Source-monitoring watchdog tick acknowledged"]
 ]);
 expect(JSON.stringify([...readCalendar.mock.calls,...readState.mock.calls,...sendSignal.mock.calls])).not.toMatch(/Authorization|Bearer|hc-ping\.com|internal-audit-adapter/);
});
