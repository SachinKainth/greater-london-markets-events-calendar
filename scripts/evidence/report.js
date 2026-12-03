import process from "node:process";
import { readEvidenceDatabase, databaseSummary, eventHistory, exportEvidence, toCsv } from "./database.js";

const db=readEvidenceDatabase(process.cwd());
const [flag,arg]=process.argv.slice(2);
if (!flag) console.log(JSON.stringify(databaseSummary(db),null,2));
else if (flag==="--event" && arg) {
  const result=eventHistory(db,arg);
  if(!result) { console.error("Unknown event or candidate: "+arg);process.exitCode=1; }
  else console.log(JSON.stringify(result,null,2));
} else if (flag==="--csv" && arg) process.stdout.write(toCsv(exportEvidence(db,arg)));
else { console.error("Usage: node scripts/evidence/report.js [--event KEY | --csv coverage|occurrences|rules|sources|observations|claims|decisions]");process.exitCode=1; }
