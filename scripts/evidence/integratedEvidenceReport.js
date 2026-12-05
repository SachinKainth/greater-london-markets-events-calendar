import process from "node:process";
import {readEvidenceDatabase} from "./database.js";
import {readAtomicReviews} from "./atomicReview.js";
import {readAttributionReviews} from "./factAttribution.js";
import {fieldProvenance} from "./fieldProvenance.js";
import {readRechecks,recheckCoverage} from "./rechecks.js";
import {readResidualReviews,integratedEvidenceAudit} from "./integratedEvidenceAudit.js";
const root=process.cwd(),db=readEvidenceDatabase(root),rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root)),batches=readRechecks(root);
const report=integratedEvidenceAudit(db,rows,recheckCoverage(db,rows,batches),batches,readResidualReviews(root));
const args=process.argv.slice(2);
if(args.some(a=>!["--json","--require-reviewed"].includes(a))){console.error("Usage: node scripts/evidence/integratedEvidenceReport.js [--json] [--require-reviewed]");process.exitCode=1;}
else {console.log(JSON.stringify(args.includes("--json")?report:report.summary,null,2));if(args.includes("--require-reviewed")&&!report.summary.reviewPassComplete)process.exitCode=1;}
