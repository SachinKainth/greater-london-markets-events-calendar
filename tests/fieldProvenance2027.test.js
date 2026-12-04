/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
import {readAttributionReviews} from "../scripts/evidence/factAttribution.js";
import {fieldCoverage} from "../scripts/evidence/completeness.js";
import {fieldProvenance,fieldProvenanceSummary} from "../scripts/evidence/fieldProvenance.js";
const root=process.cwd(),db=readEvidenceDatabase(root);
const rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root));
test("all frozen slots and event identities remain individually auditable",()=>{
 const baseline=fieldCoverage(db),s=fieldProvenanceSummary(db,rows);
 expect(rows).toHaveLength(4859);expect(s.productionIdentities).toBe(328);
 expect(s.byScope.occurrence.slots).toBe(3732);expect(s.byScope["normal-rule"].slots).toBe(1127);
 expect(rows.map(r=>[r.kind,r.productionId,r.date,r.field,r.status,r.decisionIds])).toEqual(baseline.map(r=>[r.kind,r.productionId,r.date,r.field,r.status,r.decisionIds]));
 expect(new Set(rows.map(r=>JSON.stringify([r.kind,r.productionId,r.date,r.field]))).size).toBe(rows.length);
 expect(s.freshVerificationPerformed).toBe(false);expect(s.fullClaimLevelCompletion).toBe(false);
});
test("exact source links preserve original observations, and line references do not acquire fabricated consultation dates",()=>{
 const refs=rows.flatMap(r=>r.references);
 expect(refs.some(r=>r.status==="exact-observation-link"&&r.observations[0].consultation?.value)).toBe(true);
 expect(refs.some(r=>r.status==="historical-line-reference")).toBe(true);
 expect(refs.filter(r=>r.status==="historical-line-reference").every(r=>r.observations.length===0)).toBe(true);
 const original=new Map(db.manifests.flatMap(m=>m.observations.map(o=>[o.id,o])));
 for(const ref of refs.filter(r=>r.status==="exact-observation-link")){
  const o=original.get(ref.observations[0].id);expect(ref.sourceId).toBe(o.sourceId);expect(ref.observations[0].consultation).toEqual(o.consultation);
 }
});
test("atomic leads are event-specific but do not fill missing field decisions",()=>{
 const missing=rows.filter(r=>r.status==="missing");
 expect(missing.every(r=>r.decisionIds.length===0&&r.claimIds.length===0&&r.reviewReasons.includes("missing"))).toBe(true);
 const r=rows.find(r=>r.productionId==="imagineSouthbankChalkboard"&&r.field==="dates");
 expect(r.atomicFieldLeads.some(f=>f.pointer==="/observations/2/facts"&&f.archive.includes("imagine-public-installations"))).toBe(true);
 expect(r.atomicFieldLeads.some(f=>f.pointer==="/observations/1/facts"&&f.archive.includes("imagine-public-installations"))).toBe(false);
});
