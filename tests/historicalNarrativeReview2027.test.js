/** @jest-environment node */
import { readEvidenceDatabase } from "../scripts/evidence/database.js";
import { completenessAudit, unclassifiedReview, exportAudit } from "../scripts/evidence/completeness.js";
const db=readEvidenceDatabase(process.cwd());
test("manual reviews preserve exact legacy claim, observation, source and consultation provenance",()=>{
 const claims=new Map(db.manifests.flatMap(m=>m.claims).map(c=>[c.id,c]));
 const obs=new Map(db.manifests.flatMap(m=>m.observations).map(o=>[o.id,o]));
 const rows=db.historicalReviews;
 expect(rows.length).toHaveLength(1103);
 expect(new Set(rows.map(r=>r.legacyClaimId)).size).toBe(rows.length);
 for(const r of rows){const c=claims.get(r.legacyClaimId),o=obs.get(r.recordId);expect(c.field).toMatch(/^unclassified/);expect(c.origin.pointer).toBe(r.pointer);expect(c.recordId).toBe(r.recordId);expect(o.sourceId).toBe(r.sourceId);expect(o.consultation).toEqual(r.consultation);expect(r.statements.length).toBeGreaterThan(0);expect(r.statements.every(s=>s.disposition==="historical-statement-not-recertified")).toBe(true);}
 const a=completenessAudit(db);expect(a.unclassified.total).toBe(1103);expect(a.unclassified.reviewed).toBe(rows.length);expect(a.unclassified.needsNarrativeReview).toBe(0);expect(a.unclassified.atomicReconciliationNotAssessed).toBe(1103);expect(a.unclassified.compositeTopicRecords).toBeGreaterThan(0);expect(a.fullClaimLevelCompletion).toBe(false);
 expect(unclassifiedReview(db).filter(r=>r.status==="historical-review-recorded")).toHaveLength(rows.length);
});

test("narrative review checkpoint includes every archive claim exactly once but does not certify atomic reconciliation",()=>{
 const raw=db.manifests.flatMap(m=>m.claims.filter(c=>c.field.startsWith("unclassified")));
 const reviewed=new Set(db.historicalReviews.map(r=>r.legacyClaimId));
 expect(raw).toHaveLength(1103);expect(reviewed.size).toBe(1103);expect(raw.every(c=>reviewed.has(c.id))).toBe(true);
 expect(exportAudit(db,"unreviewed-narratives")).toEqual([]);
 const composites=exportAudit(db,"composite-narratives");expect(composites.length).toBeGreaterThan(0);
 expect(composites.every(r=>r.review.statements.some(s=>s.relatedFields?.length>0))).toBe(true);
 expect(unclassifiedReview(db).every(r=>r.atomicReconciliationStatus==="not-assessed-by-narrative-review")).toBe(true);
});
