import process from "node:process";
import {readEvidenceDatabase,toCsv} from "./database.js";
import {fieldCoverage} from "./completeness.js";
import {readRechecks,recheckCoverage,recheckSummary} from "./rechecks.js";
const root=process.cwd(),db=readEvidenceDatabase(root),result=recheckCoverage(db,fieldCoverage(db),readRechecks(root));
if(process.argv[2]==="csv")process.stdout.write(toCsv(result.slots));
else console.log(JSON.stringify(recheckSummary(result),null,2));
