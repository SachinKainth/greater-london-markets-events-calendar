/** @jest-environment node */
import { readEvidenceDatabase } from "../scripts/evidence/database.js";
import { unclassifiedReview } from "../scripts/evidence/completeness.js";
const db=readEvidenceDatabase(process.cwd());
test("every original batch-01 unclassified narrative has a recorded historical review",()=>{
 const raw=db.batches.find(b=>b.manifests.some(m=>m.archive.path.includes("2027-acton-and-parallel-rechecks-"))).manifests.flatMap(m=>m.claims.filter(c=>c.field.startsWith("unclassified")));
 const reviewed=new Map(db.historicalReviews.map(r=>[r.legacyClaimId,r]));
 expect(raw).toHaveLength(151);expect(raw.every(r=>reviewed.has(r.id))).toBe(true);
 expect(unclassifiedReview(db).filter(r=>r.status==="historical-review-recorded").length).toBeGreaterThanOrEqual(151);
 const labels=db.historicalReviews.flatMap(r=>r.statements).filter(s=>s.field==="recordedFieldIndex");expect(labels.length).toBeGreaterThanOrEqual(6);
 expect(labels.every(s=>s.historicalStatement.includes("metadata only"))).toBe(true);
});
