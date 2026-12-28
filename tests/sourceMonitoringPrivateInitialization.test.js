/** @jest-environment node */
import {PRIVATE_INITIALIZATION_EXPECTATIONS,runSyntheticPrivateInitialization} from "../scripts/evidence/sourceMonitoringPrivateInitializationSynthetic.js";

test.each(Object.entries(PRIVATE_INITIALIZATION_EXPECTATIONS))("private initialization: %s",async(scenario,expected)=>{
 const result=await runSyntheticPrivateInitialization(scenario);
 expect([result.status,result.posts,result.refPosts]).toEqual(expected);
 expect(result.violations).toBe(0);
 expect(result.externalRequests).toBe(0);
 expect(result.calls).toBe(result.calendarGets+result.stateGets+result.posts);
 expect(result.calls).toBeLessThanOrEqual(100);
 if(result.reportedRequests!==null)expect(result.reportedRequests).toBe(result.calls);
 if(scenario==="plan")expect(result.visible).toBe(false);
 if(scenario==="lost-ref-ack")expect(result.acknowledgementUncertain).toBe(true);
 if(["disabled","missing-approval","stale-approval","wrong-plan","same-credential"].includes(scenario))expect(result.calls).toBe(0);
});
