import process from "node:process";
import {readEvidenceDatabase,toCsv} from "./database.js";
import {readAtomicReviews} from "./atomicReview.js";
import {readAttributionReviews} from "./factAttribution.js";
import {fieldProvenance} from "./fieldProvenance.js";
import {residualReviewAudit} from "./residualReviewAudit.js";
const root=process.cwd(),db=readEvidenceDatabase(root);
const rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root));
const report=residualReviewAudit(rows);
const mode=process.argv[2];
if(!mode)console.log(JSON.stringify(report.summary,null,2));
else if(mode==="json")console.log(JSON.stringify(report,null,2));
else if(mode==="csv")process.stdout.write(toCsv(report.residual));
else {console.error("Usage: node scripts/evidence/residualReviewReport.js [json|csv]");process.exitCode=1;}
