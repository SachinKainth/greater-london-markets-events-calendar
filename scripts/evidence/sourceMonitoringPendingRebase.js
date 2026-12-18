// Reviewed stale-buffer recovery. Preserve the exact observations and paths;
// never abandon an active PR, rewrite canonical history or release a lease.
import {createHash} from "node:crypto";
import {createSharedMonitoringStore} from "./sourceMonitoringSharedStore.js";
import {inspectMonitoringRecovery} from "./sourceMonitoringRecoveryReport.js";
import {createMonitoringWorkerVerifier} from "./sourceMonitoringWorkerVerification.js";
import {createMonitoringPublicationReader} from "./sourceMonitoringPublicationReader.js";
import {createMonitoringMergeInspector} from "./sourceMonitoringMergeInspector.js";
import {validateMonitoringPendingState,advanceMonitoringPendingState} from "./sourceMonitoringPendingState.js";
import {replayMonitoringPublicationJournal} from "./sourceMonitoringPublicationJournal.js";
import {reconstructMonitoringPending} from "./sourceMonitoringPendingAdapter.js";
import {verifyMonitoringEvidenceProposal} from "./sourceMonitoringPublication.js";
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const hex=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
const hash=v=>createHash("sha256").update(JSON.stringify(v)).digest("hex");

export async function rebaseReviewedMonitoringPending({enabled=false,storage,workerVerification,publication,approval,makeStore=createSharedMonitoringStore,makeVerifier=createMonitoringWorkerVerifier,makeReader=createMonitoringPublicationReader,makeMergeInspector=createMonitoringMergeInspector}={}){
 if(enabled!==true)return {status:"disabled"};
 need(approval&&Object.keys(approval).sort().join(",")==="evidenceDigest,evidenceRef,exclusiveRecoveryConfirmed,mainCommit,snapshotDigest"&&approval.exclusiveRecoveryConfirmed===true&&hex(approval.evidenceDigest)&&hex(approval.snapshotDigest)&&sha(approval.mainCommit)&&typeof approval.evidenceRef==="string"&&approval.evidenceRef.trim()===approval.evidenceRef&&approval.evidenceRef.length>0&&approval.evidenceRef.length<=2048,"Reviewed pending rebase approval required");
 const inspect=()=>inspectMonitoringRecovery({enabled:true,storage,makeStore});
 const before=await inspect();
 need(before.snapshotDigest===approval.snapshotDigest,"Reviewed pending rebase snapshot is stale");
 need(before.lease&&before.pending.observationIds.length>0&&before.pending.baseCommit!==approval.mainCommit&&before.reasons.every(r=>["lease-held","pending-observations","run-unresolved"].includes(r)),"Pending rebase requires an isolated stale buffer without active publication or notification holds");
 const verify=makeVerifier(workerVerification),worker=await verify(before.lease);
 need(worker?.holder===before.lease.holder&&worker.leaseId===before.lease.leaseId,"Worker verification identity mismatch");
 const pending=makeStore({...storage,kind:"pending"}),publications=makeStore({...storage,kind:"publication"});
 async function pinned(store,kind){
  const value=await store.read();
  need(value.blobSha===before.snapshots[kind].blobSha&&value.state.journal.revision===before.snapshots[kind].revision,"Pending rebase state changed");
  return value.state.journal;
 }
 const state=await pinned(pending,"pending"),records=validateMonitoringPendingState(state);
 const entries=replayMonitoringPublicationJournal(await pinned(publications,"publication"));
 const ids=records.map(r=>r.observation.id);
 need(entries.every(e=>!["prepared","submitted","held"].includes(e.status)&&!(e.status==="published"&&e.observationIds.some(id=>ids.includes(id)))),"Pending rebase conflicts with publication history");
 const reader=makeReader(publication),{isAncestor}=makeMergeInspector(publication);
 need(await reader.mainHead()===approval.mainCommit,"Reviewed rebase main is stale");
 need(await isAncestor(state.baseCommit,approval.mainCommit)===true,"Pending base is not an ancestor of reviewed main");
 const base=await reader.snapshot(state.baseCommit),main=await reader.snapshot(approval.mainCommit);
 need(base.commitSha===state.baseCommit&&main.commitSha===approval.mainCommit,"Rebase snapshot identity mismatch");
 const changedPaths=[...new Set(records.map(r=>r.path))].sort();
 const original=verifyMonitoringEvidenceProposal({base,candidate:{commitSha:state.baseCommit,files:reconstructMonitoringPending(base,state)},changedPaths});
 const event={type:"rebase",fromCommit:state.baseCommit,toCommit:approval.mainCommit,observationIds:ids,evidenceDigest:approval.evidenceDigest};
 const candidate=advanceMonitoringPendingState(state,event);
 const rebased=verifyMonitoringEvidenceProposal({base:main,candidate:{commitSha:approval.mainCommit,files:reconstructMonitoringPending(main,candidate)},changedPaths});
 need(JSON.stringify([...original.observationIds].sort())===JSON.stringify([...rebased.observationIds].sort())&&JSON.stringify([...ids].sort())===JSON.stringify([...rebased.observationIds].sort()),"Rebased observation identities changed");
 const evidenceDigest=hash({approval,worker,original,rebased});
 event.evidenceDigest=evidenceDigest;
 const expected=advanceMonitoringPendingState(state,event);
 need(JSON.stringify(await verify(before.lease))===JSON.stringify(worker),"Worker termination proof changed");
 need(await reader.mainHead()===approval.mainCommit,"Main advanced before pending rebase");
 need((await inspect()).snapshotDigest===before.snapshotDigest,"Pending rebase state changed before write");
 const saved=await pending.advance({expectedBlobSha:before.snapshots.pending.blobSha,expectedRevision:state.revision,event});
 need(hash(saved.state.journal)===hash(expected),"Pending rebase write unconfirmed");
 return {status:"rebased",baseCommit:approval.mainCommit,observationIds:ids,evidenceDigest,leaseReleased:false};
}
