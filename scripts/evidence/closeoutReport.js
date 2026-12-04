import process from "node:process";
import { readEvidenceDatabase,toCsv } from "./database.js";
import { readAtomicReviews } from "./atomicReview.js";
import { readAttributionReviews } from "./factAttribution.js";
import { fieldProvenance } from "./fieldProvenance.js";
import { effectiveFactValidation } from "./effectiveFactValidation.js";
import { archivedSourceRegistry,readSourceRoleReviews } from "./sourceRegistry.js";
import { closeoutProgress,closeoutQueue } from "./closeoutProgress.js";
const root=process.cwd(),db=readEvidenceDatabase(root),reviews=readAtomicReviews(root),attribution=readAttributionReviews(root);
const rows=fieldProvenance(db,reviews,attribution);
if(process.argv[2]==="csv")process.stdout.write(toCsv(closeoutQueue(rows)));
else if(!process.argv[2])console.log(JSON.stringify(closeoutProgress(db,rows,effectiveFactValidation(db,reviews,attribution),archivedSourceRegistry(db,readSourceRoleReviews(root))),null,2));
else {console.error("Usage: node scripts/evidence/closeoutReport.js [csv]");process.exitCode=1;}
