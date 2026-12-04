/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {fieldCoverage} from "../scripts/evidence/completeness.js";
import {readRechecks,recheckCoverage,recheckSummary} from "../scripts/evidence/rechecks.js";
const root=process.cwd(),db=readEvidenceDatabase(root),rows=fieldCoverage(db);
test("targeted rechecks append corroboration and unknowns without rewriting archived dispositions",()=>{
 const b=readRechecks(root),result=recheckCoverage(db,rows,b),s=recheckSummary(result);
 expect(s).toEqual({observations:34,retrieved:32,slots:365,corroboratedSelected:333,stillUnknown:30,newEvidenceReview:2,productionChanged:false});
 expect(result.slots.filter(r=>r.productionId==="crookLogAntiques"&&r.field==="admission").every(r=>r.historicalStatus==="unknown")).toBe(true);
 expect(result.slots.filter(r=>r.productionId==="crookLogAntiques"&&r.field==="hours"&&r.date!=="2027-01-10").every(r=>r.historicalStatus==="unknown")).toBe(true);
 expect(result.observations.find(o=>o.id.endsWith(":old")).outcome).toBe("page-inaccessible-via-retrieval-tool");
 expect(result.slots.filter(r=>r.productionId==="hallPlaceFarmers")).toHaveLength(10);
 expect(result.slots.filter(r=>r.productionId==="hallPlaceFarmers").every(r=>r.historicalStatus==="selected")).toBe(true);
 const counts={ealingRecordFair:72,canaryWharfWinterLights:60,londonComicMart:35,londonCoinFair:25,destinationsTravelShow:20,kewOrchids:37,londonFilmFair:25,judysHydePark:20,treasureHouseFair:14,freshArtFair:15,goldsmithsFair:12};
 for(const [id,n] of Object.entries(counts))expect(result.slots.filter(r=>r.productionId===id)).toHaveLength(n);
 expect(result.slots.filter(r=>r.productionId==="canaryWharfWinterLights"&&r.field==="hours").every(r=>r.historicalStatus==="unknown"&&r.rechecks.every(c=>c.status==="still-unknown"))).toBe(true);
 expect(result.observations.find(o=>o.id==="recheck:canary-wharf-winter-lights:2026-12-04:visitor").outcome).toBe("page-inaccessible-via-retrieval-tool");
 const newPrices=result.slots.filter(r=>r.rechecks.some(c=>c.status==="new-evidence-review"));
 expect(newPrices.map(r=>r.date).sort()).toEqual(["2027-09-05","2027-11-07"]);
 expect(newPrices.every(r=>r.historicalStatus==="unknown"&&r.field==="admission")).toBe(true);
 expect(result.slots.filter(r=>r.productionId==="kewOrchids"&&r.historicalStatus==="unknown")).toHaveLength(5);
 const badProposal=JSON.parse(JSON.stringify(b));
 badProposal.flatMap(x=>x.claims).find(c=>c.status==="new-evidence-review").normalizedValue=null;
 expect(()=>recheckCoverage(db,rows,badProposal)).toThrow("New evidence must link");
 const invalid=JSON.parse(JSON.stringify(b));invalid[0].claims[0].scope.dates.push("2027-01-11");
 expect(()=>recheckCoverage(db,rows,invalid)).toThrow("Recheck outside decision scope");
 console.log("TARGETED_RECHECK_CHECKPOINT "+JSON.stringify(s));
});
