import process from "node:process";
import {readEvidenceDatabase,toCsv} from "./evidence/database.js";
import {readAtomicReviews} from "./evidence/atomicReview.js";
import {frozenFactValidation,frozenFactSummary} from "./evidence/frozenFactValidation.js";
const rows=frozenFactValidation(readEvidenceDatabase(process.cwd()),readAtomicReviews(process.cwd()));
const mode=process.argv[2]??"summary";
if(mode==="summary") process.stdout.write(JSON.stringify(frozenFactSummary(rows),null,2)+"\n");
else if(mode==="json") process.stdout.write(JSON.stringify(rows,null,2)+"\n");
else if(mode==="csv") process.stdout.write(toCsv(rows));
else {process.stderr.write("Usage: node scripts/validate-frozen-facts.js [summary|json|csv]\n");process.exitCode=1;}
