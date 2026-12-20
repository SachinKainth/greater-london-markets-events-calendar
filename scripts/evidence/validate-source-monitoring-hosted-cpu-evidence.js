// Local/offline evidence gate: sanitizes output and never emits raw log data.
import {readFileSync,statSync} from "node:fs";
import process from "node:process";
import {validateHostedCpuRehearsalEvidence} from "./sourceMonitoringHostedCpuEvidence.js";
try{
 const path=process.argv[2];
 if(process.argv.length!==3||!path||!statSync(path).isFile()||statSync(path).size>1024*1024)throw Error("Invalid evidence input");
 const evidence=JSON.parse(readFileSync(path,"utf8"));
 console.log(JSON.stringify(validateHostedCpuRehearsalEvidence(evidence),null,2));
}catch{
 // Do not print JSON parse exceptions, path names or arbitrary input values.
 console.error("Hosted CPU evidence not accepted. Check the strict schema, four slots, correlated provider records, CPU threshold, and exact Cron stop.");
 process.exitCode=1;
}
