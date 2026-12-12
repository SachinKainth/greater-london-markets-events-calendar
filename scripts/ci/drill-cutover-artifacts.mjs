// One-time integration check against actual successful production verification.
// Never authorize a release from these historical fixtures.
import process from "node:process";
import {writeFile} from "node:fs/promises";
import {createArtifactReader} from "./cutoverArtifactReader.js";
import {normalizeProduction,normalizePrivacy} from "./cutoverHostedEvidence.js";
const workflowSha="72266ab87b081738ca44274251c5eacac7bd92ff";
const report={schemaVersion:1,scope:"Historical artifact integration drill only; not current deployment authorization",status:"failed",evidence:[]};
try{
 const reader=createArtifactReader({token:process.env.GH_TOKEN});
 const common={workflowSha,notBefore:"2026-12-12T14:00:00Z"};
 const prod=await reader.read({...common,kind:"production",runId:48987532925});
 report.evidence.push(prod.evidence);
 report.hosts=normalizeProduction(prod.report,{commit:workflowSha,year:2026,enabled:false});
 const privacy=await reader.read({...common,kind:"privacy",runId:48987857350});
 report.evidence.push(privacy.evidence);
 report.privacy=normalizePrivacy(privacy.report,workflowSha);
 report.status="passed";
}catch(error){
 // All adapter/normalizer errors are allowlisted messages, no raw API data.
 report.error=error instanceof Error?error.message:"Unknown evidence failure";
 process.exitCode=1;
}
console.log(JSON.stringify(report,null,2));
if(process.argv[2])await writeFile(process.argv[2],JSON.stringify(report,null,2)+"\n");
