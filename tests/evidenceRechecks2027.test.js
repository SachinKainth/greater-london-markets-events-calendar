/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {fieldCoverage} from "../scripts/evidence/completeness.js";
import {readRechecks,recheckCoverage,recheckSummary} from "../scripts/evidence/rechecks.js";
const root=process.cwd(),db=readEvidenceDatabase(root),rows=fieldCoverage(db);
test("targeted rechecks append corroboration and unknowns without rewriting archived dispositions",()=>{
 const b=readRechecks(root),result=recheckCoverage(db,rows,b),s=recheckSummary(result);
 expect(s).toEqual({observations:6,retrieved:5,slots:30,corroboratedSelected:23,stillUnknown:7,productionChanged:false});
 expect(result.slots.filter(r=>r.productionId==="crookLogAntiques"&&r.field==="admission").every(r=>r.historicalStatus==="unknown")).toBe(true);
 expect(result.slots.filter(r=>r.productionId==="crookLogAntiques"&&r.field==="hours"&&r.date!=="2027-01-10").every(r=>r.historicalStatus==="unknown")).toBe(true);
 expect(result.observations.find(o=>o.id.endsWith(":old")).outcome).toBe("page-inaccessible-via-retrieval-tool");
 expect(result.slots.filter(r=>r.productionId==="hallPlaceFarmers")).toHaveLength(10);
 expect(result.slots.filter(r=>r.productionId==="hallPlaceFarmers").every(r=>r.historicalStatus==="selected")).toBe(true);
 const invalid=JSON.parse(JSON.stringify(b));invalid[0].claims[0].scope.dates.push("2027-01-11");
 expect(()=>recheckCoverage(db,rows,invalid)).toThrow("Recheck outside decision scope");
 console.log("TARGETED_RECHECK_CHECKPOINT "+JSON.stringify(s));
});
