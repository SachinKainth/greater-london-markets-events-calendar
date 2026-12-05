import process from "node:process";
import {publishedClaimInventory,readPublishedChecks,auditPublishedClaims} from "./publishedClaimAudit.js";
import {toCsv} from "./database.js";
const args=process.argv.slice(2),report=auditPublishedClaims(publishedClaimInventory(),readPublishedChecks(process.cwd()));
if(args.some(a=>!["--json","--outstanding-csv","--require-verified"].includes(a))){console.error("Usage: node scripts/evidence/publishedClaimReport.js [--json | --outstanding-csv] [--require-verified]");process.exitCode=1;}
else{
 if(args.includes("--outstanding-csv"))process.stdout.write(toCsv(report.outstanding));
 else console.log(JSON.stringify(args.includes("--json")?report:report.summary,null,2));
 if(args.includes("--require-verified")&&!report.summary.complete)process.exitCode=1;
}
