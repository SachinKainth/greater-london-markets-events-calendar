import process from "node:process";
import { readEvidenceDatabase,toCsv } from "./database.js";
import { readSourceRoleReviews, archivedSourceRegistry, sourceRegistrySummary, sourceRegistryExport } from "./sourceRegistry.js";
const root=process.cwd(),db=readEvidenceDatabase(root),registry=archivedSourceRegistry(db,readSourceRoleReviews(root));
const [flag,arg]=process.argv.slice(2);
if(!flag)console.log(JSON.stringify(sourceRegistrySummary(registry),null,2));
else if(flag==="--csv"&&arg)process.stdout.write(toCsv(sourceRegistryExport(registry,arg)));
else {console.error("Usage: node scripts/evidence/sourceRegistryReport.js [--csv sources|observations|markdown-leads|source-gaps]");process.exitCode=1;}
