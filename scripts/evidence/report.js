import process from "node:process";
import { readEvidenceDatabase, databaseSummary, exportEvidence, toCsv } from "./database.js";
import {readSourceRoleReviews,archivedSourceRegistry} from "./sourceRegistry.js";
import {readRechecks} from "./rechecks.js";
import {readResidualReviews} from "./integratedEvidenceAudit.js";
import {reviewHistoryIndex,unifiedEventHistory,unifiedSourceHistory,exportLaterHistory} from "./unifiedHistory.js";
const root=process.cwd(),db=readEvidenceDatabase(root);
const [flag,arg]=process.argv.slice(2);
const later=()=>reviewHistoryIndex(readRechecks(root),readResidualReviews(root));
if (!flag) console.log(JSON.stringify(databaseSummary(db),null,2));
else if ((flag==="--event"||flag==="--source")&&arg) {
  const result=flag==="--event"?unifiedEventHistory(db,later(),arg):unifiedSourceHistory(archivedSourceRegistry(db,readSourceRoleReviews(root)),later(),arg);
  if(!result) { console.error("Unknown event, candidate or source: "+arg);process.exitCode=1; }
  else console.log(JSON.stringify(result,null,2));
} else if (flag==="--csv"&&arg) process.stdout.write(toCsv(exportEvidence(db,arg)));
else if (flag==="--later-csv"&&arg) process.stdout.write(toCsv(exportLaterHistory(later(),arg)));
else { console.error("Usage: node scripts/evidence/report.js [--event KEY | --source URL | --csv coverage|occurrences|rules|sources|observations|claims|decisions | --later-csv observations|reviews|source-links]");process.exitCode=1; }
