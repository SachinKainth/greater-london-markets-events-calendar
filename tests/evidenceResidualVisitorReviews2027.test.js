/** @jest-environment node */
import {readFileSync} from "node:fs";
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
import {readAttributionReviews} from "../scripts/evidence/factAttribution.js";
import {fieldProvenance} from "../scripts/evidence/fieldProvenance.js";
import {closeoutQueue} from "../scripts/evidence/closeoutProgress.js";
test("residual visitor reviews cover all 20 conflicts without changing archived decisions",()=>{
 const root=process.cwd(),db=readEvidenceDatabase(root),rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root));
 const batch=JSON.parse(readFileSync("docs/research/evidence/2027/residual-reviews/visitor-conflicts-2026-12-04.json","utf8"));
 const key=r=>JSON.stringify([r.kind,r.productionId,r.date,r.field]);
 const expected=closeoutQueue(rows).filter(r=>r.priority==="conflict-review");
 expect(batch.schemaVersion).toBe(1);
 expect(batch.year).toBe(2027);
 expect(batch.observations).toHaveLength(14);
 expect(batch.observations.filter(o=>o.outcome==="retrieved-page-text")).toHaveLength(12);
 expect(new Set(batch.observations.map(o=>o.id)).size).toBe(14);
 expect(batch.reviews).toHaveLength(20);
 expect(batch.reviews.map(key).sort()).toEqual(expected.map(key).sort());
 for(const o of batch.observations){expect(o.sourceId).toBe("source:"+o.url);expect(o.consultedOn).toBe(batch.consultedOn);expect(o.facts).toBeTruthy();}
 for(const r of batch.reviews){
  const row=rows.find(x=>key(x)===key(r));
  expect(r.decisionIds).toEqual(row.decisionIds);
  expect(r.historicalStatus).toBe(row.status);
  expect(r.factIds.sort()).toEqual(row.atomicFieldLeads.filter(f=>["source-conflict","difference"].includes(f.status)).map(f=>f.factId).sort());
  expect(r.observationIds.length).toBeGreaterThan(0);
  expect(r.observationIds.every(id=>batch.observations.some(o=>o.id===id))).toBe(true);
  expect(r.rationale).toBeTruthy();
  expect(r.publicationAction).toBe("none");
 }
 console.log("RESIDUAL_VISITOR_REVIEW_CHECKPOINT "+JSON.stringify({reviewed:20,observations:14,retrieved:12,productionChanged:false}));
});
