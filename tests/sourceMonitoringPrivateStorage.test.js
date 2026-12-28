/** @jest-environment node */
import {createPrivateMonitoringStorage,PRIVATE_STORAGE_LIMITS} from "../scripts/evidence/sourceMonitoringPrivateStorage.js";
import {runSyntheticPrivateStorage,PRIVATE_STORAGE_EXPECTATIONS} from "../scripts/evidence/sourceMonitoringPrivateStorageSynthetic.js";

test.each(Object.entries(PRIVATE_STORAGE_EXPECTATIONS))("private storage CAS: %s",async(scenario,expected)=>{
 const result=await runSyntheticPrivateStorage(scenario);
 expect([result.status,result.calls,result.puts,result.revision]).toEqual(expected);
 expect(result.calls).toBe(result.counters.requests);
 expect(result.puts).toBe(result.counters.writes);
 expect(result.distinctRoutes).toBe(true);
 expect(result.violations).toBe(0);
 expect(result.externalRequests).toBe(0);
 expect(result.work).toBe(scenario==="lease"?1:0);
 expect(result.delayCalls).toBe(scenario==="unapplied-write"?4:0);
});
test("explicit bounded controls and no implicit credential or provider access",()=>{
 const fetchImpl=jest.fn();
 const valid={repositoryId:987654321,credential:"fixture-state",fetchImpl,mode:"write",requestLimit:200};
 for(const change of [{mode:undefined},{requestLimit:undefined},{requestLimit:PRIVATE_STORAGE_LIMITS.maxRequests+1},{repositoryId:1187438579},{credential:"internal-private-state-adapter"},{fetchImpl:undefined}]){
  expect(()=>createPrivateMonitoringStorage({...valid,...change})).toThrow("Invalid private storage controls");
 }
 const binding=createPrivateMonitoringStorage(valid);
 expect(binding.storage.token).not.toBe(valid.credential);
 expect(binding.storage).toEqual({token:"internal-private-state-adapter",fetchImpl:expect.any(Function)});
 expect(binding.counters()).toEqual({requests:0,reads:0,writes:0,checks:0,halted:false});
 expect(fetchImpl).not.toHaveBeenCalled();
});
