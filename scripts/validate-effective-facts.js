import process from "node:process";
import {readEvidenceDatabase,toCsv} from "./evidence/database.js";
import {readAtomicReviews} from "./evidence/atomicReview.js";
import {readAttributionReviews} from "./evidence/factAttribution.js";
import {effectiveFactValidation,effectiveFactSummary} from "./evidence/effectiveFactValidation.js";
const root=process.cwd(),rows=effectiveFactValidation(readEvidenceDatabase(root),readAtomicReviews(root),readAttributionReviews(root));
const mode=process.argv[2]??"summary";
if(mode==="summary") process.stdout.write(JSON.stringify(effectiveFactSummary(rows),null,2)+"\n");
else if(mode==="json") process.stdout.write(JSON.stringify(rows,null,2)+"\n");
else if(mode==="csv") process.stdout.write(toCsv(rows));
else {process.stderr.write("Usage: node scripts/validate-effective-facts.js [summary|json|csv]\n");process.exitCode=1;}
