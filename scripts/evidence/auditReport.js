import process from "node:process";
import { readEvidenceDatabase, toCsv } from "./database.js";
import { completenessAudit, exportAudit } from "./completeness.js";
const db=readEvidenceDatabase(process.cwd());
const [flag,arg]=process.argv.slice(2);
if(!flag)console.log(JSON.stringify(completenessAudit(db),null,2));
else if(flag==="--csv"&&arg)process.stdout.write(toCsv(exportAudit(db,arg)));
else {console.error("Usage: node scripts/evidence/auditReport.js [--csv identity-gaps|field-coverage|field-gaps|held-fields|legacy-refs|unclassified|unreviewed-narratives|composite-narratives|source-gaps|observation-gaps]");process.exitCode=1;}
