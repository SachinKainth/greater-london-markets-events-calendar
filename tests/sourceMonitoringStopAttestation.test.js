/** @jest-environment node */
import {runSyntheticMonitoringStop} from "../scripts/evidence/sourceMonitoringStopAttestationSynthetic.js";
import {inspectMonitoringStop} from "../scripts/evidence/sourceMonitoringStopAttestation.js";

test("disabled stop inspection does not load a transport",async()=>{
 const fetchImpl=jest.fn();
 expect(await inspectMonitoringStop({fetchImpl})).toEqual({status:"disabled"});
 expect(fetchImpl).not.toHaveBeenCalled();
});
test("double stop sweep binds the exact retained history and rejects uncertainty without a write",async()=>{
 const results=await runSyntheticMonitoringStop();
 expect(results.length).toBeGreaterThanOrEqual(32);
 expect(results.filter(r=>r.status==="stopped-observed").map(r=>r.scenario)).toEqual(["clean","held"]);
 expect(results.every(r=>r.externalRequests===0&&r.gets<=38)).toBe(true);
});
