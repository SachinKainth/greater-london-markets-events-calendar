import process from "node:process";
import {readEvidenceDatabase,toCsv} from "./evidence/database.js";
import {readAtomicReviews} from "./evidence/atomicReview.js";
import {readAttributionReviews} from "./evidence/factAttribution.js";
import {fieldProvenance,fieldProvenanceSummary} from "./evidence/fieldProvenance.js";
const root=process.cwd(),db=readEvidenceDatabase(root);
const rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root));
const mode=process.argv[2]??"summary";
if(mode==="summary")console.log(JSON.stringify(fieldProvenanceSummary(db,rows),null,2));
else if(mode==="json")console.log(JSON.stringify(rows,null,2));
else if(mode==="csv")process.stdout.write(toCsv(rows));
else if(mode==="gaps")process.stdout.write(toCsv(rows.filter(r=>r.reviewReasons.length)));
else {console.error("Usage: node scripts/audit-field-provenance.js [summary|json|csv|gaps]");process.exitCode=1;}
