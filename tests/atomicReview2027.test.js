/** @jest-environment node */
import { readEvidenceDatabase } from "../scripts/evidence/database.js";
import { readAtomicReviews,atomicReviewCoverage,atomicReviewSummary } from "../scripts/evidence/atomicReview.js";
const db=readEvidenceDatabase(process.cwd()),reviews=readAtomicReviews(process.cwd());
test("atomic reviews preserve exact legacy claim, observation, original URL and consultation metadata",()=>{
 const claims=new Map(db.manifests.flatMap(m=>m.claims.map(c=>[c.id,{c,m}])));
 const ids=new Set(),factIds=new Set();
 for(const r of reviews){
  expect(ids.has(r.legacyClaimId)).toBe(false);ids.add(r.legacyClaimId);
  const {c,m}=claims.get(r.legacyClaimId);const o=m.observations.find(o=>o.id===r.observationId);
  expect(c.observationId).toBe(o.id);expect(r.archive).toBe(m.archive.path);expect(r.pointer).toBe(c.origin.pointer);expect(r.rawValue).toEqual(c.rawValue);expect(r.sourceId).toBe(o.sourceId);expect(r.consultation).toEqual(o.consultation);expect(r.recordedOutcome).toBe(o.recordedOutcome);
  if(r.productionId!==null)expect(c.subject.productionIds).toContain(r.productionId);
  else expect(c.subject.productionIds).toHaveLength(0);
  if(r.candidateKey)expect(c.subject.candidateKeys).toContain(r.candidateKey);
  expect(r.facts.length).toBeGreaterThan(0);
  for(const f of r.facts){expect(factIds.has(f.id)).toBe(false);factIds.add(f.id);expect(f.field).toBeTruthy();expect(f.scope).toBeTruthy();expect(f.rationale).toBeTruthy();expect(["supports-frozen-rule","supports-frozen-date","conflict","unresolved","historical-only","not-visitor-fact"]).toContain(f.disposition);
   if(f.comparison){const p=db.inventory.production.find(p=>p.id===r.productionId);expect(f.comparison.path.reduce((v,k)=>v[k],p)).toEqual(f.comparison.expectedFrozenValue);}
   if(f.disposition==="supports-frozen-date"){expect(f.comparison).toBeTruthy();expect(f.value.every(d=>f.comparison.expectedFrozenValue.some(e=>e.date===d))).toBe(true);}
  }
 }
 expect(atomicReviewCoverage(db,reviews)).toHaveLength(1103);
 const s=atomicReviewSummary(db,reviews);expect(s.reviewedNarratives).toBe(reviews.length);expect(s.pendingNarratives+s.reviewedNarratives).toBe(1103);expect(s.atomicFacts).toBe(factIds.size);expect(s.freshVerificationPerformed).toBe(false);
});
test("pilot preserves disputed hours, Saturday and trial uncertainty, not visitor fees",()=>{
 const pilot=reviews.filter(r=>r.archive.endsWith("/2027-acton-and-parallel-rechecks-2026-12-03.json")&&r.facts.some(f=>f.id.endsWith("#atomic-1")));
 expect(pilot.length).toBeGreaterThanOrEqual(6);
 const facts=pilot.flatMap(r=>r.facts);
 expect(facts.some(f=>f.disposition==="conflict"&&f.field==="hours")).toBe(true);
 expect(facts.some(f=>f.disposition==="unresolved"&&f.scope==="temporary trial")).toBe(true);
 expect(facts.some(f=>f.disposition==="not-visitor-fact")).toBe(true);
});
