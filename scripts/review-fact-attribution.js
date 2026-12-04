import process from "node:process";
import {readEvidenceDatabase,toCsv} from "./evidence/database.js";
import {readAtomicReviews} from "./evidence/atomicReview.js";
import {readAttributionReviews,factAttribution,attributionSummary} from "./evidence/factAttribution.js";
const root=process.cwd(),rows=factAttribution(readEvidenceDatabase(root),readAtomicReviews(root),readAttributionReviews(root));
const mode=process.argv[2]??"summary";
if(mode==="summary")process.stdout.write(JSON.stringify(attributionSummary(rows),null,2)+"\n");
else if(mode==="json")process.stdout.write(JSON.stringify(rows,null,2)+"\n");
else if(mode==="csv")process.stdout.write(toCsv(rows));
else {process.stderr.write("Usage: node scripts/review-fact-attribution.js [summary|json|csv]\n");process.exitCode=1;}
