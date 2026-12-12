// Integration drill: dispatch fresh exact-main verification, no release writes.
import process from "node:process";
import {writeFile} from "node:fs/promises";
import {createArtifactReader} from "./cutoverArtifactReader.js";
import {createVerificationDispatcher} from "./cutoverVerificationDispatch.js";
import {normalizeProduction,normalizePrivacy} from "./cutoverHostedEvidence.js";
import {ACTIVE_YEAR} from "../../config/calendar.config.js";
import {POSTCODE_RELEASE} from "../../config/postcode.config.js";
const workflowSha=process.env.GITHUB_SHA;
const report={schemaVersion:2,scope:"Fresh production verification drill; no calendar mutation or release authorization",status:"failed",evidence:[],dispatches:[]};
try{
 const token=process.env.GH_TOKEN;
 const reader=createArtifactReader({token});
 const dispatcher=createVerificationDispatcher({token});
 const production=await dispatcher.dispatch({kind:"production",workflowSha});
 report.dispatches.push(production);
 await dispatcher.wait(production);
 const prod=await reader.read(production);
 report.evidence.push(prod.evidence);
 report.hosts=normalizeProduction(prod.report,{commit:workflowSha,year:ACTIVE_YEAR,enabled:POSTCODE_RELEASE.enabled});
 const privacyTicket=await dispatcher.dispatch({kind:"privacy",workflowSha});
 report.dispatches.push(privacyTicket);
 await dispatcher.wait(privacyTicket,{timeoutMs:6*60*1000});
 const privacy=await reader.read(privacyTicket);
 report.evidence.push(privacy.evidence);
 report.privacy=normalizePrivacy(privacy.report,workflowSha);
 await dispatcher.assertMain(workflowSha);
 report.status="passed";
}catch(error){
 report.error=error instanceof Error?error.message:"Unknown evidence failure";
 process.exitCode=1;
}
console.log(JSON.stringify(report,null,2));
if(process.argv[2])await writeFile(process.argv[2],JSON.stringify(report,null,2)+"\n");
