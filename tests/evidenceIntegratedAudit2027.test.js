/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
import {readAttributionReviews} from "../scripts/evidence/factAttribution.js";
import {fieldProvenance} from "../scripts/evidence/fieldProvenance.js";
import {readRechecks,recheckCoverage} from "../scripts/evidence/rechecks.js";
import {readResidualReviews,integratedEvidenceAudit} from "../scripts/evidence/integratedEvidenceAudit.js";
const root=process.cwd(),db=readEvidenceDatabase(root),rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root)),batches=readRechecks(root),result=recheckCoverage(db,rows,batches),residual=readResidualReviews(root);
test("integrated review ledger keeps outstanding reviews separate from uncertain facts",()=>{
 const a=integratedEvidenceAudit(db,rows,result,batches,residual),s=a.summary;
 expect(s.totalFields).toBe(4859);expect(s.structuralMissingFields).toBe(0);
 expect(s.priority.total).toBe(505);expect(s.priority.reviewed+s.priority.pending).toBe(505);
 expect(s.priority.disputedEditorialReviewed).toBe(15);expect(s.priority.reviewed).toBe(505);expect(s.priority.pending).toBe(0);expect(s.priority.corroborated).toBe(490);
 expect(s.residual.total).toBe(120);expect(s.residual.reviewed+s.residual.pending).toBe(120);expect(s.residual.reviewed).toBe(120);expect(s.residual.pending).toBe(0);
 expect(s.newValues).toEqual({reviewed:4,pending:0});
 expect(s.borough.reviewed).toBe(100);expect(s.borough.byComparison.matches).toBe(99);expect(s.borough.byComparison.different??0).toBe(0);
 expect(s.borough.byComparison["matches-with-boundary-qualification"]).toBe(1);
 expect(s.historicalUnresolvedOrHeld.total).toBe(1825);
 expect(s.fullClaimLevelCompletion).toBe(false);expect(s.productionChanged).toBe(false);
 expect(s.freshVerificationPerformedByAudit).toBe(false);
 expect(s.reviewPassComplete).toBe(true);expect(a.pendingTargeted).toEqual([]);expect(a.missingResidual).toEqual([]);
 expect(()=>integratedEvidenceAudit(db,rows,result,batches,[...residual,residual[0]])).toThrow();
 const invalid=JSON.parse(JSON.stringify(residual));invalid[0].reviews[0].observationIds=["missing"];
 expect(()=>integratedEvidenceAudit(db,rows,result,batches,invalid)).toThrow("Invalid residual review observation");
 console.log("INTEGRATED_EVIDENCE_CHECKPOINT "+JSON.stringify(s));
});
