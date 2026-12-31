// Synthetic private history only. No external fetch or operational refs.
import assert from "node:assert/strict";
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {mkdtempSync,rmSync,cpSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import process from "node:process";
import {initialSharedMonitoringFiles} from "./sourceMonitoringSharedStore.js";
import {advanceMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";
import {appendMonitoringRunCheckpoint} from "./sourceMonitoringRunJournal.js";
import {appendMonitoringReservation} from "./sourceMonitoringLedger.js";
import {advanceMonitoringPendingState} from "./sourceMonitoringPendingState.js";
import {advanceMonitoringPublicationJournal} from "./sourceMonitoringPublicationJournal.js";
import {advanceMonitoringReviewState} from "./sourceMonitoringReviewState.js";
import {transitionMonitoringProviderState} from "./sourceMonitoringProviderJournal.js";
import {prepareMonitoringEvidence} from "./sourceMonitoringEvidence.js";
import {inspectMonitoringRetention,localMonitoringRetentionReader,compareMonitoringRetentionCopies,RETENTION_LIMITS} from "./sourceMonitoringRetention.js";

const oid=(type,bytes)=>createHash("sha1").update(type+" "+bytes.length+"\0").update(bytes).digest("hex");
const at=Date.parse("2026-12-30T06:17:00Z");
const base="a".repeat(40),nextBase="b".repeat(40),proposalHead="c".repeat(40),merge="d".repeat(40),proof="e".repeat(64);
const url="https://retention-fixture.invalid/events",sourceId="source:"+url,runId="github:1:1";
const uuid=n=>"aaaaaaaa-aaaa-4aaa-8aaa-"+n.toString(16).padStart(12,"0");
const reviewId="monitoring-review:"+"f".repeat(64),key="source-monitoring:"+"f".repeat(64);
const record={path:"docs/research/evidence/2027/published-verification/retention-fixture.json",
 observation:prepareMonitoringEvidence({config:{sources:[{sourceId,mode:"scheduled-candidate",anchorObservationId:"anchor"}]},
  batches:[{schemaVersion:1,year:2027,observations:[{id:"anchor",sourceId,url,publisher:"Fixture",role:"primary",consultedOn:"2026-12-01",timePrecision:"date",publicationDate:null,outcome:"fixture",locator:"fixture",facts:"fixture"}]}],
  report:{rows:[]},sourceId,targetYear:2027,consultedAt:new Date(at).toISOString(),result:{kind:"http",status:404}}).observation};
const id=record.observation.id;
const entry=(mode,name,sha)=>Buffer.concat([Buffer.from(mode+" "+name+"\0"),Buffer.from(sha,"hex")]);

function graph(){
 const objects=new Map(),states={},files=new Map();let sequence=0;
 const put=(type,value)=>{
  const bytes=Buffer.isBuffer(value)?value:Buffer.from(value,"utf8"),sha=oid(type,bytes);
  objects.set(sha,{type,bytes});return sha;
 };
 function write(kind,state){states[kind]=structuredClone(state);files.set(kind+".json",put("blob",JSON.stringify(state)+"\n"));}
 for(const f of initialSharedMonitoringFiles())write(f.path.slice("source-monitoring-state/".length,-5),JSON.parse(f.content));
 function tree(extra=[]){
  const child=put("tree",Buffer.concat([...files].sort(([a],[b])=>a<b?-1:1).map(([name,sha])=>entry("100644",name,sha))));
  return put("tree",Buffer.concat([entry("40000","source-monitoring-state",child),...extra]));
 }
 function commit(treeSha,parents,message){
  return put("commit","tree "+treeSha+"\n"+parents.map(p=>"parent "+p+"\n").join("")+
   "author Fixture <fixture@example.invalid> 1700000000 +0000\ncommitter Fixture <fixture@example.invalid> 1700000000 +0000\n\n"+message+"\n");
 }
 const genesis=commit(tree(),[],"Initialize fresh private source monitoring journals");
 let head=genesis;
 function transition(kind,journal,{message,mutationId}={}){
  write(kind,{...states[kind],mutationId:mutationId??uuid(++sequence),journal});
  head=commit(tree(),[head],message??"Record source monitoring "+kind+" revision "+journal.revision);return head;
 }
 function acquire(n=1){transition("lease",advanceMonitoringLeaseState(states.lease.journal,{type:"acquire",holder:"github:"+n+":1",leaseId:uuid(10000+n),at:at+n}));}
 function release(n=1){transition("lease",advanceMonitoringLeaseState(states.lease.journal,{type:"release",holder:"github:"+n+":1",leaseId:uuid(10000+n),at:at+n}));}
 const readObject=({type,oid:sha,maxBytes})=>{
  const obj=objects.get(sha);assert.ok(obj&&obj.type===type);assert.ok(obj.bytes.length<=maxBytes);
  return Buffer.from(obj.bytes);
 };
 const inspect=(overrides={})=>inspectMonitoringRetention({genesisCommit:genesis,headCommit:head,readObject,clock:()=>at,...overrides});
 return {objects,states,files,put,write,tree,commit,genesis,head:()=>head,transition,acquire,release,readObject,inspect};
}

function completeHistory(){
 const g=graph(),j=(kind)=>g.states[kind].journal,transition=g.transition;
 g.acquire();
 transition("runs",appendMonitoringRunCheckpoint(j("runs"),{type:"run-started",runId,at:at+1,decisions:[{sourceId,dueAt:at,lastReservationAt:null,reason:"selected"}]}));
 transition("runs",appendMonitoringRunCheckpoint(j("runs"),{type:"source-started",runId,at:at+1,sourceId}));
 const row={runId,reservationId:runId+":0",at:at+2,sourceId,hostname:"retention-fixture.invalid",kind:"source"};
 transition("requests",{revision:1,state:appendMonitoringReservation(j("requests").state,row)});
 transition("pending",advanceMonitoringPendingState(j("pending"),{type:"append",record,baseCommit:base}));
 const pendingTip=g.head();
 transition("runs",appendMonitoringRunCheckpoint(j("runs"),{type:"source-finished",status:"recorded",runId,at:at+2,sourceId,observationId:id,retrieval:"not-found",content:"not-assessed"}));
 transition("runs",appendMonitoringRunCheckpoint(j("runs"),{type:"run-finished",runId,at:at+2,recorded:1,skipped:0}));
 const rebased=advanceMonitoringPendingState(j("pending"),{type:"rebase",fromBaseCommit:base,toBaseCommit:nextBase,observationIds:[id],evidenceDigest:proof});
 transition("pending",rebased,{message:"Record source monitoring pending revision "+rebased.revision+"\n\nReviewed rebase "+base+" -> "+nextBase+"; evidence "+proof});
 transition("publication",advanceMonitoringPublicationJournal(j("publication"),{type:"prepared",at:at+3,proposalDigest:proof,baseCommit:nextBase,headCommit:proposalHead,observationIds:[id]}));
 transition("publication",advanceMonitoringPublicationJournal(j("publication"),{type:"submitted",at:at+4,proposalDigest:proof,prNumber:1}));
 transition("publication",advanceMonitoringPublicationJournal(j("publication"),{type:"published",at:at+5,proposalDigest:proof,mergeCommit:merge}));
 transition("pending",advanceMonitoringPendingState(j("pending"),{type:"clear-published",mergeCommit:merge,observationIds:[id]}));
 const stamp=new Date(at+5).toISOString(),input={key,fingerprint:proof,firstAttemptAt:at+5};
 transition("reviews",advanceMonitoringReviewState(j("reviews"),{type:"reserve",reviewId,at:stamp,value:proof}));
 transition("reviews",advanceMonitoringReviewState(j("reviews"),{type:"attempt",reviewId,at:stamp,value:null}));
 transition("provider",{revision:1,state:transitionMonitoringProviderState(j("provider").state,"reserve",input).state});
 transition("provider",{revision:2,state:transitionMonitoringProviderState(j("provider").state,"accept",{...input,providerId:uuid(999)}).state});
 transition("reviews",advanceMonitoringReviewState(j("reviews"),{type:"accepted",reviewId,at:stamp,value:null}));
 g.release();
 for(let n=2;n<=8;n++){g.acquire(n);g.release(n);}
 return {...g,pendingTip};
}

export async function runSyntheticMonitoringRetention(){
 const results=[];
 const complete=completeHistory(),report=await complete.inspect();
 assert.equal(report.retentionVerified,true);assert.equal(report.continuationAuthorized,false);
 assert.equal(report.acquisitions,8);assert.equal(report.chargedRequests,1);
 assert.equal(report.pendingObservations,0);assert.equal(report.providerRecords,1);
 assert.deepEqual(report.stopReasons,["pilot-lifetime-exhausted"]);
 assert.equal(report.revisionTotal,report.commitCount-1);
 assert.equal(report.retainedBytes,report.bytesRead);assert.equal(report.objectCount,report.reads);
 assert.deepEqual(await complete.inspect(),report);
 assert.ok(!JSON.stringify(report).includes(sourceId)&&!JSON.stringify(report).includes(id)&&!JSON.stringify(report).includes(key));
 results.push("complete-all-seven-journals");
 const short=graph(),pilotWindow={firstSlot:at,slotCount:1,publicationGets:129,publicationPosts:8,privateRequests:953};
 const lease={type:"acquire",holder:"github:1:1",leaseId:uuid(999),at,pilotWindow};
 short.transition("lease",advanceMonitoringLeaseState(short.states.lease.journal,lease));
 const heldWindow=await short.inspect();
 assert.deepEqual(heldWindow.stopReasons,["lease-held","pilot-lifetime-exhausted"]);
 short.transition("lease",advanceMonitoringLeaseState(short.states.lease.journal,{type:"release",holder:lease.holder,leaseId:lease.leaseId,at}));
 const terminalWindow=await short.inspect();
 assert.equal(terminalWindow.acquisitions,1);assert.deepEqual(terminalWindow.stopReasons,["pilot-lifetime-exhausted"]);
 assert.deepEqual(terminalWindow.pilotWindow,pilotWindow);assert.equal(terminalWindow.pilotStopAt,at+45*60000);
 assert.deepEqual(terminalWindow.pilotCeilings,{eligibleSlots:1,ordinarySlots:0,publicationGets:129,publicationPosts:0,privateRequests:953,sourceReservations:0});
 assert.equal(terminalWindow.continuationAuthorized,false);results.push("bound-final-slot-terminal-retention");
 const blocked=await complete.inspect({headCommit:complete.pendingTip});
 assert.deepEqual(blocked.stopReasons,["lease-held","run-unresolved","pending-observations"]);assert.equal(blocked.pendingObservations,1);
 results.push("held-pending-snapshot");
 // Real Git read path, but only in a unique temporary synthetic bare repo.
 // No remotes, credentials, branch writes, commits or refs in a user repo.
 const scratch=mkdtempSync(join(tmpdir(),"monitoring-retention-fixture-"));
 try{
  execFileSync("git",["init","--bare","--object-format=sha1",scratch],{stdio:"pipe"});
  for(const [sha,obj] of complete.objects){
   const actual=execFileSync("git",["--git-dir="+scratch,"hash-object","-t",obj.type,"-w","--stdin"],{input:obj.bytes,encoding:"utf8"}).trim();
   assert.equal(actual,sha);
  }
  assert.deepEqual(await complete.inspect({readObject:localMonitoringRetentionReader(scratch)}),report);
  results.push("real-local-git-objects");
  const cli=fileURLToPath(new URL("./inspect-source-monitoring-retention.js",import.meta.url));
  assert.deepEqual(JSON.parse(execFileSync(process.execPath,[cli,scratch,complete.genesis,complete.head()],{encoding:"utf8"})),report);
  assert.throws(()=>execFileSync(process.execPath,[cli,scratch,base,complete.head()],{stdio:["ignore","pipe","pipe"]}),error=>error.status===1&&error.stdout.length===0&&error.stderr.toString().startsWith("Offline monitoring retention inspection refused"));
  results.push("sanitized-local-cli");
  const second=mkdtempSync(join(tmpdir(),"monitoring-retention-copy-fixture-"));
  try{
   cpSync(scratch,second,{recursive:true});
   const comparison=JSON.parse(execFileSync(process.execPath,[cli,scratch,complete.genesis,complete.head(),second],{encoding:"utf8"}));
   assert.deepEqual(comparison,{report,comparisonVerified:true,comparisonReportDigest:report.reportDigest,continuationAuthorized:false});
   assert.throws(()=>execFileSync(process.execPath,[cli,scratch,complete.genesis,complete.head(),scratch],{stdio:["ignore","pipe","pipe"]}),error=>error.status===1&&error.stdout.length===0);
   results.push("exact-second-copy");
  }finally{rmSync(second,{recursive:true,force:true});}
 }finally{rmSync(scratch,{recursive:true,force:true});}
 async function refuse(label,call,pattern){await assert.rejects(call,pattern);results.push(label);}
 await refuse("same-reader-copy",()=>compareMonitoringRetentionCopies({genesisCommit:complete.genesis,headCommit:complete.head(),primary:complete.readObject,comparison:complete.readObject}),/Separate retention object readers/);
 await refuse("missing-comparison-object",()=>compareMonitoringRetentionCopies({genesisCommit:complete.genesis,headCommit:complete.head(),primary:complete.readObject,comparison:()=>{throw Error("missing backup object");}}),/missing backup object/);
 await refuse("missing-object",()=>complete.inspect({readObject:()=>{throw Error("missing object");}}),/missing object/);
 await refuse("corrupt-object",()=>complete.inspect({readObject:args=>{const b=complete.readObject(args);b[0]^=1;return b;}}),/integrity/);
 await refuse("oversized-object",()=>complete.inspect({readObject:()=>Buffer.alloc(RETENTION_LIMITS.commitBytes+1)}),/size mismatch/);
 await refuse("wrong-genesis",()=>complete.inspect({genesisCommit:base}),/genesis is not an ancestor/);
 await refuse("head-is-not-root-genesis",()=>complete.inspect({genesisCommit:complete.pendingTip}),/genesis is not a root/);
 const g=graph();
 const branching=g.commit(g.tree(),[g.genesis,g.genesis],"merge");
 await refuse("merge-commit",()=>g.inspect({headCommit:branching}),/not linear/);
 const empty=g.commit(g.tree(),[g.genesis],"unrelated");
 await refuse("no-journal-change",()=>g.inspect({headCommit:empty}),/exactly one journal/);
 const extra=g.commit(g.tree([entry("100644","unexpected",g.files.get("lease.json"))]),[],"Initialize fresh private source monitoring journals");
 await refuse("unexpected-path",()=>g.inspect({genesisCommit:extra,headCommit:extra}),/repository root/);
 g.acquire();const previous=g.head(),before=structuredClone(g.states.lease);
 g.release();const replaced=advanceMonitoringLeaseState(advanceMonitoringLeaseState(graph().states.lease.journal,{type:"acquire",holder:"github:9:1",leaseId:uuid(10999),at:at+1}),{type:"release",holder:"github:9:1",leaseId:uuid(10999),at:at+1});
 g.write("lease",{...g.states.lease,journal:replaced});
 const rewrite=g.commit(g.tree(),[previous],"Record source monitoring lease revision 2");
 await refuse("checksum-valid-history-rewrite",()=>g.inspect({headCommit:rewrite}),/owner mismatch|lossless transition/);
 g.write("lease",{...before,mutationId:before.mutationId,journal:advanceMonitoringLeaseState(before.journal,{type:"release",holder:"github:1:1",leaseId:uuid(10001),at:at+1})});
 const reuse=g.commit(g.tree(),[previous],"Record source monitoring lease revision 2");
 await refuse("mutation-reuse",()=>g.inspect({headCommit:reuse}),/mutation identity/);
 const pending=graph();
 pending.transition("pending",advanceMonitoringPendingState(pending.states.pending.journal,{type:"append",record,baseCommit:base}));
 const pendingHead=pending.head(),pendingBefore=structuredClone(pending.states.pending);
 pending.transition("pending",advanceMonitoringPendingState(pending.states.pending.journal,{type:"clear-published",observationIds:[id],mergeCommit:merge}));
 await refuse("unpublished-pending-clear",()=>pending.inspect(),/matching recorded publication/);
 pending.write("pending",{...pendingBefore,mutationId:uuid(99),journal:advanceMonitoringPendingState(pendingBefore.journal,{type:"rebase",fromBaseCommit:base,toBaseCommit:nextBase,observationIds:[id],evidenceDigest:proof})});
 const unaudited=pending.commit(pending.tree(),[pendingHead],"Record source monitoring pending revision 2");
 await refuse("unreviewed-pending-rebase",()=>pending.inspect({headCommit:unaudited}),/rebase evidence missing/);
 const many=graph();let tip=many.genesis;
 for(let n=0;n<RETENTION_LIMITS.commits;n++)tip=many.commit(many.tree(),[tip],"fixture cap "+n);
 await refuse("history-cap",()=>many.inspect({headCommit:tip}),/history limit/);
 // substantive, individually valid journals under 512 KiB, but
 // cumulative immutable versions exceed the 64 MiB retained-read cap.
 const large=graph(),wideDecisions=Array.from({length:100},(_,i)=>({sourceId:"source:https://fixture.invalid/"+i+"/"+"x".repeat(1700),dueAt:at,lastReservationAt:null,reason:"deferred"}));
 for(let n=0;n<110;n++){
  const runId="large:"+n,decisions=n<2?wideDecisions:[];
  let j=appendMonitoringRunCheckpoint(large.states.runs.journal,{type:"run-started",runId,at,decisions});
  large.transition("runs",j);
  j=appendMonitoringRunCheckpoint(j,{type:"run-finished",runId,at,recorded:0,skipped:0});
  large.transition("runs",j);
 }
 let accepted=0;
 await refuse("aggregate-retained-byte-cap",()=>large.inspect({readObject:args=>{
  const obj=large.objects.get(args.oid);assert.ok(obj&&obj.type===args.type);
  if(obj.bytes.length>args.maxBytes){assert.ok(accepted>RETENTION_LIMITS.uncompressedBytes-RETENTION_LIMITS.journalBytes);throw Error("retention read byte ceiling");}
  accepted+=obj.bytes.length;return Buffer.from(obj.bytes);
 }}),/retention read byte ceiling|uncompressed byte budget exhausted/);
 assert.ok(accepted<=RETENTION_LIMITS.uncompressedBytes);
 large.objects.clear();
 let ticks=0;
 await refuse("inspection-time-cap",()=>complete.inspect({clock:()=>at+ticks++*(RETENTION_LIMITS.elapsedMs+1)}),/time limit/);
 return results;
}
