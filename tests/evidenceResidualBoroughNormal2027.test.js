/** @jest-environment node */
import {readFileSync} from "node:fs";
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
import {readAttributionReviews} from "../scripts/evidence/factAttribution.js";
import {fieldProvenance} from "../scripts/evidence/fieldProvenance.js";
import {closeoutQueue} from "../scripts/evidence/closeoutProgress.js";
test("normal market borough evidence is scoped to all 23 historical residual rows",()=>{
 const root=process.cwd(),db=readEvidenceDatabase(root),rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root));
 const batch=JSON.parse(readFileSync("docs/research/evidence/2027/residual-reviews/borough-normal-markets-2026-12-04.json","utf8"));
 const expected=closeoutQueue(rows).filter(r=>r.priority==="other-provenance-review"&&r.kind==="normal-rule"&&r.field==="borough");
 const key=r=>JSON.stringify([r.kind,r.productionId,r.date,r.field]);
 const decisions=new Map(db.curated.flatMap(b=>b.decisions.map(d=>[d.id,d])));
 expect(batch.reviews).toHaveLength(23);
 expect(batch.reviews.map(key).sort()).toEqual(expected.map(key).sort());
 expect(batch.observations).toHaveLength(14);
 expect(new Set(batch.observations.map(o=>o.id)).size).toBe(14);
 for(const o of batch.observations){expect(o.sourceId).toBe("source:"+o.url);expect(o.consultedOn).toBe(batch.consultedOn);expect(o.outcome).toBe("retrieved-page-text");expect(o.locator).toBeTruthy();}
 for(const r of batch.reviews){
  const row=expected.find(x=>key(x)===key(r));
  expect(r.decisionIds).toEqual(row.decisionIds);
  expect(r.historicalStatus).toBe(row.status);
  expect(r.observationIds.length).toBeGreaterThan(0);
  expect(r.observationIds.every(id=>batch.observations.some(o=>o.id===id))).toBe(true);
  expect(r.observedBorough).toBeTruthy();
  expect(r.publicationAction).toBe("none");
  console.log("BOROUGH_NORMAL_COMPARISON "+JSON.stringify({productionId:r.productionId,historical:r.decisionIds.map(id=>decisions.get(id)?.selectedValue),observed:r.observedBorough,additional:r.additionalBoroughs,disposition:r.disposition}));
 }
 expect(batch.reviews.find(r=>r.productionId==="petticoatLaneMarket").additionalBoroughs).toEqual(["City of London"]);
 expect(batch.reviews.find(r=>r.productionId==="stroudGreenMarket").observedBorough).toBe("Haringey");
});
