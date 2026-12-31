// Operator-local only. The caller must already have an authorized complete
// private object store and reviewed exact anchors. Never clone or fetch.
import process from "node:process";
import {realpathSync} from "node:fs";
import {inspectMonitoringRetention,localMonitoringRetentionReader,compareMonitoringRetentionCopies} from "./sourceMonitoringRetention.js";
try{
 if(![5,6].includes(process.argv.length))throw Error("Expected local Git directory, genesis SHA, head SHA and optional comparison directory");
 const [, ,gitDirectory,genesisCommit,headCommit,comparisonDirectory]=process.argv;
 const readObject=localMonitoringRetentionReader(gitDirectory);
 let report;
 if(comparisonDirectory!==undefined){
  if(realpathSync(gitDirectory)===realpathSync(comparisonDirectory))throw Error("Distinct comparison directory required");
  report=await compareMonitoringRetentionCopies({genesisCommit,headCommit,primary:readObject,comparison:localMonitoringRetentionReader(comparisonDirectory)});
 }else report=await inspectMonitoringRetention({genesisCommit,headCommit,readObject});
 console.log(JSON.stringify(report));
}catch{
 // Raw Git/JSON errors may contain private content or filesystem details.
 console.error("Offline monitoring retention inspection refused; review exact anchors, object history and capacity without changing state.");
 process.exitCode=1;
}
