/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
import {readAttributionReviews,factAttribution,attributionSummary} from "../scripts/evidence/factAttribution.js";
const db=readEvidenceDatabase(process.cwd()),reviews=readAtomicReviews(process.cwd()),overlays=readAttributionReviews(process.cwd());
test("attribution overlays refer to original facts and valid frozen identities, without editing the historical records",()=>{
 const facts=new Map(reviews.flatMap(r=>r.facts.map(f=>[f.id,{r,f}])));
 const claims=new Map(db.manifests.flatMap(m=>m.claims.map(c=>[c.id,c])));
 const ids=new Set();
 for(const o of overlays){
  expect(ids.has(o.factId)).toBe(false);ids.add(o.factId);
  const {r}=facts.get(o.factId),c=claims.get(r.legacyClaimId);
  expect(o.legacyClaimId).toBe(r.legacyClaimId);
  expect(o.sourceId).toBe(r.sourceId);expect(o.archive).toBe(r.archive);expect(o.pointer).toBe(r.pointer);
  expect(c.subject.productionIds).toHaveLength(0);
  expect(o.rationale).toBeTruthy();
  if(o.status==="production-attributed"){
   const p=db.inventory.production.find(p=>p.id===o.productionId);
   expect(p).toBeTruthy();
   if(o.candidateKey)expect(p.candidateKeys).toContain(o.candidateKey);
  }else{
   expect(o.status).toBe("held-candidate");expect(o.productionId).toBeNull();
   const candidate=db.inventory.candidates.find(c=>c.key===o.candidateKey);
   expect(candidate.recordedDisposition).toBe("Held");expect(candidate.productionIds).toHaveLength(0);
  }
 }
 expect(overlays.length).toBeGreaterThanOrEqual(298);
});
test("attribution report preserves all original fact dispositions and distinguishes held and published",()=>{
 const rows=factAttribution(db,reviews,overlays),summary=attributionSummary(rows);
 expect(rows).toHaveLength(reviews.reduce((n,r)=>n+r.facts.length,0));
 expect(new Set(rows.map(r=>r.factId)).size).toBe(rows.length);
 expect(rows.filter(r=>r.basis==="explicit-fact-crosswalk")).toHaveLength(overlays.length);
 expect(rows.filter(r=>r.status==="held-candidate").every(r=>r.productionId===null)).toBe(true);
 expect(rows.some(r=>r.basis==="original-held-candidate-link")).toBe(true);
 expect(rows.some(r=>r.status==="ambiguous-production")).toBe(true);
 expect(summary.freshVerificationPerformed).toBe(false);expect(summary.productionChanged).toBe(false);
});
test("VIP diary dates map individually, not to a single arbitrary series",()=>{
 const rows=factAttribution(db,reviews,overlays).filter(r=>r.archive.includes("vip-record-fair-recovery")&&r.pointer==="/observations/0/factualExtract"&&r.field==="dates");
 expect(rows.map(r=>r.productionId)).toEqual(["vipRecordVictoria","vipRecordWembley","vipRecordRussellSquare"]);
});
