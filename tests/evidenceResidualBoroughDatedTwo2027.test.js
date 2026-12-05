/** @jest-environment node */
import {readFileSync} from "node:fs";
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
import {readAttributionReviews} from "../scripts/evidence/factAttribution.js";
import {fieldProvenance} from "../scripts/evidence/fieldProvenance.js";
import {closeoutQueue} from "../scripts/evidence/closeoutProgress.js";
test("dated borough batch two covers 36 fields at fifteen event identities",()=>{
 const root=process.cwd(),db=readEvidenceDatabase(root),rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root));
 const batch=JSON.parse(readFileSync("docs/research/evidence/2027/residual-reviews/borough-dated-batch-two-2026-12-05.json","utf8"));
 const ids=["judysBattersea","judysBlackheath","judysChelsea","judysCrouchEnd","judysEastLondon","judysHampstead","judysHydePark","judysMarylebone","judysRegentsPark","judysWandsworth","londonCoinFair","londonComicMart","londonFilmFair","megaConLiveLondon","thamesmeadModelRailway"];
 const expected=closeoutQueue(rows).filter(r=>r.priority==="other-provenance-review"&&r.kind==="occurrence"&&r.field==="borough"&&ids.includes(r.productionId));
 const key=r=>JSON.stringify([r.kind,r.productionId,r.date,r.field]);
 const decisions=new Map(db.curated.flatMap(b=>b.decisions.map(d=>[d.id,d])));
 expect(batch.reviews).toHaveLength(36);
 expect(batch.reviews.map(key).sort()).toEqual(expected.map(key).sort());
 expect(batch.observations).toHaveLength(21);
 expect(batch.observations.filter(o=>o.outcome==="retrieved-page-text")).toHaveLength(21);
 expect(new Set(batch.observations.map(o=>o.id)).size).toBe(21);
 for(const o of batch.observations){expect(o.sourceId).toBe("source:"+o.url);expect(o.consultedOn).toBe(batch.consultedOn);expect(o.facts).toBeTruthy();}
 for(const r of batch.reviews){
  const row=expected.find(x=>key(x)===key(r));
  expect(r.decisionIds).toEqual(row.decisionIds);
  expect(r.historicalStatus).toBe(row.status);
  expect(r.observationIds.every(id=>batch.observations.some(o=>o.id===id))).toBe(true);
  expect(r.observationIds.some(id=>batch.observations.some(o=>o.id===id&&o.outcome==="retrieved-page-text"))).toBe(true);
  expect(r.publicationAction).toBe("none");
 }
 for(const id of ids){const r=batch.reviews.find(x=>x.productionId===id);console.log("BOROUGH_DATED_TWO_COMPARISON "+JSON.stringify({productionId:id,historical:r.decisionIds.map(d=>decisions.get(d)?.selectedValue),observed:r.observedBorough}));}
});
