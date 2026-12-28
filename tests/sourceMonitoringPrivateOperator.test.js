/** @jest-environment node */
import {PRIVATE_OPERATOR_EXPECTATIONS,runSyntheticPrivateOperator} from "../scripts/evidence/sourceMonitoringPrivateOperatorSynthetic.js";

test.each(Object.entries(PRIVATE_OPERATOR_EXPECTATIONS))("private operator: %s",async(scenario,expected)=>{
 const result=await runSyntheticPrivateOperator(scenario);
 expect([result.outcome,result.puts,result.revision]).toEqual(expected);
 expect(result.violations).toBe(0);expect(result.externalRequests).toBe(0);
 expect(result.calls).toBe(result.calendarGets+result.stateGets+result.puts);
 expect(result.stateGets+result.puts).toBeLessThanOrEqual(200);
 if(scenario==="inspection"){
  expect(result).toMatchObject({calls:29,reportedReads:29,calendarGets:0,writeGuards:0});
 }
 if(["recovery","lost-ack"].includes(scenario)){
  expect(result).toMatchObject({calls:162,calendarGets:6,reportedReads:161,reportedWrites:1,writeGuards:2});
 }
 if(["retired-target","missing-state-read","shared-calendar-token","wrong-approval-id","old-approval","not-ready","same-read-write"].includes(scenario))expect(result.calls).toBe(0);
},20000);
