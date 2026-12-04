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
  // For a multi-event subject, the reviewed identity must be one of its original links.
  if(c.subject.productionIds.length>0){
   expect(c.subject.productionIds.length).toBeGreaterThan(1);
   if(o.status==="shared-context"){
    expect([...o.contextProductionIds].sort()).toEqual([...c.subject.productionIds].sort());
    expect(o.productionId).toBeNull();expect(o.candidateKey).toBeNull();expect(o.contextKind).toBeTruthy();
   }else{
    expect(o.status).toBe("production-attributed");
    expect(c.subject.productionIds).toContain(o.productionId);
   }
  }
  expect(o.rationale).toBeTruthy();
  if(o.status==="production-attributed"){
   const p=db.inventory.production.find(p=>p.id===o.productionId);
   expect(p).toBeTruthy();
   if(o.candidateKey)expect(p.candidateKeys).toContain(o.candidateKey);
  }else if(o.status==="shared-context"){
   expect(c.subject.productionIds.length).toBeGreaterThan(1);
  }else if(o.status==="context-only"){
   expect(c.subject.productionIds).toHaveLength(0);
   expect(o.productionId).toBeNull();expect(o.candidateKey).toBeNull();expect(o.contextKind).toBeTruthy();
   for(const id of o.contextProductionIds)expect(db.inventory.production.some(p=>p.id===id)).toBe(true);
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
 expect(rows.some(r=>r.status==="shared-context")).toBe(true);
 expect(rows.filter(r=>r.status==="shared-context").every(r=>r.productionId===null&&r.contextProductionIds.length>1)).toBe(true);
 expect(summary.freshVerificationPerformed).toBe(false);expect(summary.productionChanged).toBe(false);
});
test("VIP diary dates map individually, not to a single arbitrary series",()=>{
 const rows=factAttribution(db,reviews,overlays).filter(r=>r.archive.includes("vip-record-fair-recovery")&&r.pointer==="/observations/0/factualExtract"&&r.field==="dates");
 expect(rows.map(r=>r.productionId)).toEqual(["vipRecordVictoria","vipRecordWembley","vipRecordRussellSquare"]);
});

test("multi-event observations attribute only their named installation or market edition",()=>{
 const rows=factAttribution(db,reviews,overlays);
 const imagine=rows.filter(r=>r.archive.includes("imagine-public-installations")&&r.pointer==="/observations/2/facts");
 expect(imagine).toHaveLength(7);
 expect(imagine.every(r=>r.productionId==="imagineSouthbankChalkboard"&&r.originalProductionIds.length===3)).toBe(true);
 const canopy=rows.filter(r=>r.archive.includes("resolve-market-holds-two")&&r.pointer==="/observations/4/facts");
 expect(canopy.filter(r=>r.status==="production-attributed").map(r=>r.productionId)).toEqual(["canopyMarket","canopyMarket","canopyMarket","canopyStreetFood","canopyStreetFood","canopyStreetFood"]);
 expect(canopy.filter(r=>r.field==="venue"||r.field==="admission").every(r=>r.status==="shared-context")).toBe(true);
});
