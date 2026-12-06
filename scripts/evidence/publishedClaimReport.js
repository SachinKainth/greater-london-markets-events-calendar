import process from "node:process";
import {publishedClaimInventory,readPublishedChecks,auditPublishedClaims,holidayExclusionImpact} from "./publishedClaimAudit.js";
import {toCsv} from "./database.js";
const args=process.argv.slice(2),report=auditPublishedClaims(publishedClaimInventory(),readPublishedChecks(process.cwd()));
if(args.some(a=>!["--json","--outstanding-csv","--require-verified","--holiday-impact"].includes(a))){console.error("Usage: node scripts/evidence/publishedClaimReport.js [--json | --outstanding-csv | --holiday-impact] [--require-verified]");process.exitCode=1;}
else{
 if(args.includes("--holiday-impact"))console.log(JSON.stringify(holidayExclusionImpact(),null,2));
 else if(args.includes("--outstanding-csv"))process.stdout.write(toCsv(report.outstanding));
 else console.log(JSON.stringify(args.includes("--json")?report:report.summary,null,2));
 if(args.includes("--require-verified")&&!report.summary.complete)process.exitCode=1;
}
