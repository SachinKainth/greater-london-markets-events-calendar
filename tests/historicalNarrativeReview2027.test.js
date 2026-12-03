/** @jest-environment node */
import { readEvidenceDatabase } from "../scripts/evidence/database.js";
import { completenessAudit, unclassifiedReview } from "../scripts/evidence/completeness.js";
const db=readEvidenceDatabase(process.cwd());
test("manual reviews preserve exact legacy claim, observation, source and consultation provenance",()=>{
 const claims=new Map(db.manifests.flatMap(m=>m.claims).map(c=>[c.id,c]));
 const obs=new Map(db.manifests.flatMap(m=>m.observations).map(o=>[o.id,o]));
 const rows=db.historicalReviews;
 expect(rows.length).toBeGreaterThanOrEqual(78);
 expect(new Set(rows.map(r=>r.legacyClaimId)).size).toBe(rows.length);
 for(const r of rows){const c=claims.get(r.legacyClaimId),o=obs.get(r.recordId);expect(c.field).toMatch(/^unclassified/);expect(c.origin.pointer).toBe(r.pointer);expect(c.recordId).toBe(r.recordId);expect(o.sourceId).toBe(r.sourceId);expect(o.consultation).toEqual(r.consultation);expect(r.statements.length).toBeGreaterThan(0);expect(r.statements.every(s=>s.disposition==="historical-statement-not-recertified")).toBe(true);}
 const a=completenessAudit(db);expect(a.unclassified.total).toBe(1103);expect(a.unclassified.reviewed).toBe(rows.length);expect(a.unclassified.needsAtomicReview).toBe(1103-rows.length);expect(a.fullClaimLevelCompletion).toBe(false);
 expect(unclassifiedReview(db).filter(r=>r.status==="historical-review-recorded")).toHaveLength(rows.length);
});
