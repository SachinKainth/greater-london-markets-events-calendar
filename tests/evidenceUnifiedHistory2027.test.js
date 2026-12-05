/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readRechecks} from "../scripts/evidence/rechecks.js";
import {readResidualReviews} from "../scripts/evidence/integratedEvidenceAudit.js";
import {archivedSourceRegistry,readSourceRoleReviews} from "../scripts/evidence/sourceRegistry.js";
import {reviewHistoryIndex,unifiedEventHistory,unifiedSourceHistory,exportLaterHistory} from "../scripts/evidence/unifiedHistory.js";
const root=process.cwd(),db=readEvidenceDatabase(root),batches=readRechecks(root),residual=readResidualReviews(root),index=reviewHistoryIndex(batches,residual);
test("event and source histories expose original decisions plus append-only reviews and failures",()=>{
 const event=unifiedEventHistory(db,index,"mcmLondonComicCon");
 expect(event.production.id).toBe("mcmLondonComicCon");
 expect(event.curatedDecisions.length).toBeGreaterThan(0);
 expect(event.laterReviews.some(r=>r.recordType==="current-conflict-review")).toBe(true);
 expect(event.laterObservations.length).toBeGreaterThan(0);
 const film=unifiedEventHistory(db,index,"londonFilmFair");
 expect(film.laterReviews.some(r=>r.recordType==="new-value-review")).toBe(true);
 const petticoat=unifiedEventHistory(db,index,"petticoatLaneMarket");
 expect(petticoat.laterReviews.some(r=>r.additionalBoroughs?.includes("City of London"))).toBe(true);
 expect(index.observations).toHaveLength(236);
 const failed=index.observations.find(o=>o.outcome==="page-inaccessible-via-retrieval-tool");
 const registry=archivedSourceRegistry(db,readSourceRoleReviews(root)),source=unifiedSourceHistory(registry,index,failed.url);
 expect(source.laterObservations).toContainEqual(failed);
 expect(exportLaterHistory(index,"observations")).toHaveLength(236);
 expect(exportLaterHistory(index,"source-links").every(r=>r.sourceId&&r.observationId)).toBe(true);
 expect(unifiedEventHistory(db,index,"nonexistent-test-event")).toBeNull();
 expect(unifiedSourceHistory(registry,index,"https://example.invalid/not-recorded")).toBeNull();
});
test("synthetic mid-year and next-year observations can be appended without mutating frozen history",()=>{
 const before=JSON.stringify(index),original=JSON.stringify(batches);
 // Synthetic examples are test fixtures, never claims of actual external retrieval.
 const url="https://example.invalid/test-fixture";
 const additions=[2027,2028].map(year=>{
  const id="fixture-observation:"+year;
  return {year,batch:"synthetic-example-"+year,observations:[{id,sourceId:"source:"+url,url,consultedOn:year+"-06-01",outcome:"synthetic-test-only"}],claims:[{id:"fixture-claim:"+year,productionId:"mcmLondonComicCon",field:"dates",scope:{year,kind:"date-set",dates:[year+"-10-01"]},observationIds:[id],status:"synthetic-test-only"}]};
 });
 const expanded=reviewHistoryIndex([...batches,...additions],residual);
 expect(JSON.stringify(index)).toBe(before);expect(JSON.stringify(batches)).toBe(original);
 expect(expanded.observations.length).toBe(index.observations.length+2);
 expect(unifiedEventHistory(db,expanded,"mcmLondonComicCon").laterReviews.filter(r=>r.status==="synthetic-test-only").map(r=>r.scope.year)).toEqual([2027,2028]);
 expect(()=>reviewHistoryIndex([...batches,batches[0]],residual)).toThrow("Duplicate observation");
});
