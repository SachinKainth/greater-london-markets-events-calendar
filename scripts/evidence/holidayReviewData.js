import process from "node:process";
// Derive the browser's review-only index from exact current claim dispositions.
// No source facts or calendar rules are duplicated in this generated module.
import {publishedClaimInventory,readPublishedChecks,auditPublishedClaims} from "./publishedClaimAudit.js";
import {writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";

export function holidayReviewIds(report){
 return [...new Set(report.outstanding.filter(r=>r.scope==="normal"&&r.field==="exclusions").map(r=>r.productionId))].sort();
}
export function holidayReviewModule(report){
 return "// Generated from the published-claim audit; regenerate using scripts/evidence/holidayReviewData.js.\nexport const holidayReviewEventIds = "+JSON.stringify(holidayReviewIds(report),null,2)+";\n";
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const report=auditPublishedClaims(publishedClaimInventory(),readPublishedChecks(process.cwd()));
 const output=holidayReviewModule(report);
 if(process.argv[2]==="--write")writeFileSync(resolve("js/data/2027/holidayReview.js"),output,"utf8");
 else if(process.argv.length===2)process.stdout.write(output);
 else {console.error("Usage: node scripts/evidence/holidayReviewData.js [--write]");process.exitCode=1;}
}
