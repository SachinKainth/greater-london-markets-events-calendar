// Hosted composition only: no scheduler, credential provisioning or journal
// initialization. The existing publication-aware engine owns all mutation.
import process from "node:process";
import {createHostedMonitoringContext} from "./sourceMonitoringHostedContext.js";
import {createMonitoringPublicationReader,validatePublicationBlobSeeds} from "./sourceMonitoringPublicationReader.js";
import {executeSharedPublicationMonitoring} from "./sourceMonitoringSharedPublicationExecution.js";
import {createPrivateMonitoringStorage,reviewedPrivateStorageControls,PRIVATE_STORAGE_LIMITS} from "./sourceMonitoringPrivateStorage.js";
import {createProducerDeadline,PRODUCER_TIME_LIMITS} from "./sourceMonitoringProducerDeadline.js";
import {createProducerPublicationBudget,reviewedProducerBudget} from "./sourceMonitoringProducerBudget.js";
import {admitProducerInventory,confirmProducerInventory,readProducerInventory,readProducerBlobSeeds,requireProducerBatch,PRODUCER_ADMISSION_LIMITS} from "./sourceMonitoringProducerAdmission.js";
import {admitProducerSlot,confirmProducerSlot,producerSlotHistoryPath} from "./sourceMonitoringProducerSchedule.js";
const repository="SachinKainth/greater-london-markets-events-calendar";
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=value=>typeof value==="string"&&/^[a-f0-9]{40}$/.test(value);
const positiveId=value=>typeof value==="string"&&/^[1-9][0-9]{0,19}$/.test(value);
const token=value=>typeof value==="string"&&value.length>0&&value.length<=1024&&!/\s/.test(value);
function flag(value){
 need(value===undefined||value===""||value==="true"||value==="false","Invalid monitoring activation flag");
 return value==="true";
}
function checkNames(value){
 let checks;
 try{checks=JSON.parse(value);}catch{throw Error("Invalid monitoring required checks");}
 need(Array.isArray(checks)&&checks.length>0&&checks.length<=100&&checks.every(c=>typeof c==="string"&&c.length>0&&c.length<=200&&c.trim()===c&&!/[\r\n]/.test(c))&&new Set(checks).size===checks.length,"Invalid monitoring required checks");
 return checks;
}

export async function runHostedMonitoring({env=process.env,root=process.cwd(),makeContext=createHostedMonitoringContext,makeReader=createMonitoringPublicationReader,execute=executeSharedPublicationMonitoring,makeStorage=createPrivateMonitoringStorage,fetchImpl=globalThis.fetch,clock=Date.now,readInventory=readProducerInventory,readBlobSeeds=readProducerBlobSeeds}={}){
 if(!flag(env.SOURCE_MONITORING_ENABLED)||!flag(env.SOURCE_MONITORING_PRIVATE_STATE_READY))return {status:"disabled"};
 need(env.GITHUB_ACTIONS==="true"&&env.GITHUB_REPOSITORY===repository&&env.GITHUB_REF==="refs/heads/main"&&["schedule","workflow_dispatch"].includes(env.GITHUB_EVENT_NAME)&&sha(env.GITHUB_SHA)&&positiveId(env.GITHUB_RUN_ID)&&positiveId(env.GITHUB_RUN_ATTEMPT),"Untrusted monitoring invocation");
 const startedAt=clock();
 const readContext=makeContext({root});
 const context=await readContext(env.GITHUB_SHA);
 need(context?.commitSha===env.GITHUB_SHA&&typeof context.config?.enabled==="boolean"&&typeof context.config?.approvedForNetwork==="boolean"&&Array.isArray(context.sourceReviews),"Unconfirmed hosted monitoring context");
 // A disabled or unapproved repository configuration cannot acquire a lease,
 // publish evidence or send mail even when the workflow variable is enabled.
 if(!context.config.enabled||!context.config.approvedForNetwork)return {status:"disabled"};
 requireProducerBatch(context.config);
 const budget=reviewedProducerBudget(env,clock());
 const controls=reviewedPrivateStorageControls(env);
 const producerSlot=admitProducerSlot({env,budget,now:startedAt,pilotWindow:context.config.hostedPilotWindow,privateRequestLimit:controls.requestLimit});
 const deadline=createProducerDeadline({startedAt,stopAt:producerSlot.expiresAt,clock});
 const {providerMs,casDelayMs}=PRODUCER_TIME_LIMITS;
 const acquisitionMs=(PRIVATE_STORAGE_LIMITS.leaseAcquisition+PRIVATE_STORAGE_LIMITS.producerAdmissionReads)*providerMs+casDelayMs;
 const admissionMs=acquisitionMs+PRODUCER_ADMISSION_LIMITS.preflightGets*providerMs;
 deadline.time(false,admissionMs);
 const requiredChecks=checkNames(env.SOURCE_MONITORING_REQUIRED_CHECKS_JSON);
 // No operational email credentials are read until independently verified
 // account-wide email capacity and durable reservation have been implemented.
 need(!flag(env.SOURCE_MONITORING_NOTIFICATIONS_ENABLED),"Monitoring notifications capacity unavailable");
 const {inventory}=admitProducerInventory({inventory:readInventory({root,commitSha:env.GITHUB_SHA}),budget,privateRequestLimit:controls.requestLimit});
 // Validate every exact local object before credential lookup or private
 // binding. The remote inventory and main ref still have to match.
 const seedBlobs=validatePublicationBlobSeeds(readBlobSeeds({root,commitSha:env.GITHUB_SHA,inventory}),inventory);
 deadline.time(false,admissionMs);
 const storageToken=env.SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN;
 const publicationToken=env.SOURCE_MONITORING_PUBLICATION_TOKEN;
 need(token(storageToken)&&token(publicationToken)&&storageToken!==publicationToken,"Separate private state and publication credentials required");
 const publicationBudget=createProducerPublicationBudget({budget,privateRequestLimit:controls.requestLimit,token:publicationToken,fetchImpl,clock,deadline,scheduleHistoryPath:producerSlotHistoryPath(producerSlot)});
 await confirmProducerSlot({permit:producerSlot,token:publicationToken,fetchImpl:publicationBudget.fetchImpl,clock});
 const reader=makeReader({token:publicationToken,fetchImpl:publicationBudget.fetchImpl});
 await confirmProducerInventory({reader,commitSha:env.GITHUB_SHA,inventory});
 deadline.time(false,acquisitionMs);
 const binding=makeStorage({...controls,credential:storageToken,mode:"write",fetchImpl,clock,reserveLeaseSettlement:true,producerCapacityAdmission:true,deadline});
 need(typeof binding.beginLeaseSettlement==="function","Missing private lease settlement capability");
 const runId="github:"+env.GITHUB_RUN_ID+":"+env.GITHUB_RUN_ATTEMPT;
 const result=await execute({enabled:true,holder:runId,runId,readContext,storage:binding.storage,beginLeaseSettlement:binding.beginLeaseSettlement,producerCapacityAdmission:true,producerSlot,clock,deadline,publication:{token:publicationToken,requiredChecks,fetchImpl:publicationBudget.fetchImpl,cacheValidatedBlobs:true,seedBlobs},notificationsEnabled:false});
 need(["finished","published","submitted","pending","held","drained"].includes(result?.status),"Unconfirmed hosted monitoring result");
 // Only a bounded, non-sensitive status crosses the CLI/log boundary.
 return {status:result.status};
}
