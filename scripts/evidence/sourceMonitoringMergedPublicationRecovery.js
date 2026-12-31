// Reviewed, one-checkpoint-at-a-time recovery under a retained lease.
// No publication POST, source access, notifications, or lease release.
import {createHash} from "node:crypto";
import {isDeepStrictEqual as equal} from "node:util";
import {createSharedMonitoringStore} from "./sourceMonitoringSharedStore.js";
import {inspectMonitoringRecovery} from "./sourceMonitoringRecoveryReport.js";
import {createMonitoringWorkerVerifier} from "./sourceMonitoringWorkerVerification.js";
import {createMonitoringPublicationReader} from "./sourceMonitoringPublicationReader.js";
import {createMonitoringMergeInspector} from "./sourceMonitoringMergeInspector.js";
import {reconcileMonitoringPublication} from "./sourceMonitoringPublicationReconcile.js";
import {reconstructMonitoringPending} from "./sourceMonitoringPendingAdapter.js";
import {verifyMonitoringEvidenceProposal} from "./sourceMonitoringPublication.js";
import {advanceMonitoringPublicationJournal,replayMonitoringPublicationJournal} from "./sourceMonitoringPublicationJournal.js";
import {advanceMonitoringPendingState,validateMonitoringPendingState} from "./sourceMonitoringPendingState.js";

const need=(ok,message)=>{if(!ok)throw Error(message);};
const hash=v=>createHash("sha256").update(JSON.stringify(v)).digest("hex");
const hex=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);

export const inspectMergedMonitoringPublication=options=>inspectCheckpoint(options,false);
export const inspectPublishedMonitoringPending=options=>inspectCheckpoint(options,true);

async function inspectCheckpoint({enabled=false,storage,publication,makeStore=createSharedMonitoringStore,makeReader=createMonitoringPublicationReader,makeInspector=createMonitoringMergeInspector}={},cleanup){
 if(enabled!==true)return {status:"disabled"};
 const inspect=()=>inspectMonitoringRecovery({enabled:true,storage,makeStore});
 const before=await inspect(),expectedStatus=cleanup?"published":"submitted";
 const permitted=["lease-held","pending-observations",...(cleanup?[]:["publication-unresolved"])];
 need(before.lease&&before.pending.observationIds.length>0&&before.publication?.status===expectedStatus&&before.reasons.every(r=>permitted.includes(r)),"Merged publication requires separate reconciliation");
 async function read(kind){
  const value=await makeStore({...storage,kind}).read();
  need(value.blobSha===before.snapshots[kind].blobSha&&value.state.journal.revision===before.snapshots[kind].revision,"Merged publication journal changed");
  return value.state.journal;
 }
 const pending=await read("pending"),records=validateMonitoringPendingState(pending);
 const entry=replayMonitoringPublicationJournal(await read("publication")).at(-1);
 const ids=records.map(record=>record.observation.id);
 need(entry?.status===expectedStatus&&entry.baseCommit===pending.baseCommit&&equal([...entry.observationIds].sort(),[...ids].sort()),"Merged publication does not match pending buffer");
 const reader=makeReader(publication),{inspectMerge,isAncestor,inspectExistingSubmission}=makeInspector(publication);
 const main=await reader.mainHead(),snapshots=new Map();
 // Capture verified immutable snapshots from the ordinary reconciliation.
 // Every requested snapshot still performs its complete independent read.
 const observedReader={...reader,snapshot:async commit=>{
  const result=await reader.snapshot(commit);
  need(result.commitSha===commit,"Merged publication snapshot identity mismatch");
  snapshots.set(commit,result);return result;
 }};
 const submission=await inspectExistingSubmission({headCommit:entry.headCommit});
 need(submission.prNumber===entry.prNumber&&submission.state==="closed"&&submission.merged===true,"Exact merged submission not confirmed");
 const result=await reconcileMonitoringPublication({pending:{...entry,status:"submitted"},reader:observedReader,inspectMerge,isAncestor});
 need(result.status==="published"&&result.mergeCommit===submission.mergeCommit&&(!cleanup||result.mergeCommit===entry.mergeCommit),"Protected publication merge not confirmed");
 const base=snapshots.get(entry.baseCommit),current=snapshots.get(main);
 need(base&&current,"Reviewed main changed during merged publication inspection");
 // Prove the exact durable pending payload, including its original file
 // paths, not only its observation IDs or the claimed PR/merge number.
 const changedPaths=[...new Set(records.map(r=>r.path))].sort();
 const proof=verifyMonitoringEvidenceProposal({base,candidate:{commitSha:entry.headCommit,files:reconstructMonitoringPending(base,pending)},changedPaths});
 need(proof.proposalDigest===entry.proposalDigest&&equal(proof.observationIds,entry.observationIds),"Merged proposal differs from pending evidence");
 for(const record of records){
  const file=current.files.find(f=>f.path===record.path);
  need(file&&file.batch.observations.filter(o=>o.id===record.observation.id).length===1&&equal(file.batch.observations.find(o=>o.id===record.observation.id),record.observation),"Pending observation absent or changed on current main");
 }
 need(await reader.mainHead()===main&&equal(await inspectExistingSubmission({headCommit:entry.headCommit}),submission),"Main or submission changed during merged publication inspection");
 need((await inspect()).snapshotDigest===before.snapshotDigest,"State changed during merged publication inspection");
 const facts={checkpoint:cleanup?"clear-pending":"record-published",proposalDigest:entry.proposalDigest,baseCommit:entry.baseCommit,headCommit:entry.headCommit,prNumber:entry.prNumber,mergeCommit:result.mergeCommit,mainCommit:main,observationIds:ids,recordsDigest:hash(records),requiredChecks:[...publication.requiredChecks].sort()};
 return {status:"review-required",snapshotDigest:before.snapshotDigest,lease:before.lease,plan:{...facts,planDigest:hash(facts)},recoveryAuthorized:false};
}

export const recoverMergedMonitoringPublication=options=>recoverCheckpoint(options,false);
export const recoverPublishedMonitoringPending=options=>recoverCheckpoint(options,true);

async function recoverCheckpoint({enabled=false,storage,publication,workerVerification,approval,clock=Date.now,makeStore=createSharedMonitoringStore,makeReader=createMonitoringPublicationReader,makeInspector=createMonitoringMergeInspector,makeVerifier=createMonitoringWorkerVerifier}={},cleanup){
 if(enabled!==true)return {status:"disabled"};
 need(approval&&Object.keys(approval).sort().join(",")==="evidenceDigest,evidenceRef,exclusiveRecoveryConfirmed,planDigest,snapshotDigest"&&approval.exclusiveRecoveryConfirmed===true&&hex(approval.evidenceDigest)&&hex(approval.planDigest)&&hex(approval.snapshotDigest)&&typeof approval.evidenceRef==="string"&&approval.evidenceRef.trim()===approval.evidenceRef&&approval.evidenceRef.length>0&&approval.evidenceRef.length<=2048&&typeof clock==="function","Reviewed merged publication approval required");
 const inspect=()=>inspectCheckpoint({enabled:true,storage,publication,makeStore,makeReader,makeInspector},cleanup);
 const status=()=>inspectMonitoringRecovery({enabled:true,storage,makeStore});
 const before=await inspect();
 need(before.snapshotDigest===approval.snapshotDigest&&before.plan.planDigest===approval.planDigest,"Reviewed merged publication is stale");
 const verify=makeVerifier(workerVerification),worker=await verify(before.lease);
 need(worker?.holder===before.lease.holder&&worker.leaseId===before.lease.leaseId,"Worker verification identity mismatch");
 const unchanged=value=>value.snapshotDigest===before.snapshotDigest&&value.plan.planDigest===before.plan.planDigest;
 need(unchanged(await inspect()),"Merged publication facts changed");
 const kind=cleanup?"pending":"publication",store=makeStore({...storage,kind}),value=await store.read();
 const snapshot=await status();
 need(snapshot.snapshotDigest===before.snapshotDigest&&value.blobSha===snapshot.snapshots[kind].blobSha&&value.state.journal.revision===snapshot.snapshots[kind].revision,"Merged publication CAS identity changed");
 need(equal(await verify(before.lease),worker),"Worker termination proof changed");
 need(unchanged(await inspect()),"Merged publication facts changed before write");
 const plan=before.plan,evidenceDigest=hash({approval,worker,plan});
 const event=cleanup?{type:"clear-published",mergeCommit:plan.mergeCommit,observationIds:plan.observationIds}:{type:"published",at:clock(),proposalDigest:plan.proposalDigest,mergeCommit:plan.mergeCommit,evidenceDigest};
 const expected=(cleanup?advanceMonitoringPendingState:advanceMonitoringPublicationJournal)(value.state.journal,event);
 // Exactly one CAS transition per separately reviewed approval.
 const saved=await store.advance({expectedBlobSha:value.blobSha,expectedRevision:value.state.journal.revision,event});
 need(equal(saved.state.journal,expected),"Merged publication checkpoint unconfirmed");
 const after=await status();
 const expectedSnapshots={...snapshot.snapshots,[kind]:{blobSha:saved.blobSha,revision:expected.revision}};
 need(equal(after.snapshots,expectedSnapshots)&&equal(after.lease,before.lease),"State changed after merged publication checkpoint");
 return {status:cleanup?"cleared":"published",checkpoint:plan.checkpoint,proposalDigest:plan.proposalDigest,mergeCommit:plan.mergeCommit,observationIds:plan.observationIds,evidenceDigest,leaseReleased:false};
}
