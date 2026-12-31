// Offline verification only: all objects must already exist in a local
// authorized, private Git object store. No fetch, refs, writes or rollover.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {realpathSync,statSync} from "node:fs";
import process from "node:process";
import {initialSharedMonitoringFiles,decodeMonitoringRetentionJournal,verifyMonitoringRetentionTransition,PRODUCER_STATE_LIMITS} from "./sourceMonitoringSharedStore.js";
import {pilotWindowSlot,pilotWindowCeilings} from "./sourceMonitoringPilotWindow.js";
import {inspectMonitoringRecovery} from "./sourceMonitoringRecoveryReport.js";

export const RETENTION_LIMITS=Object.freeze({
 commits:1024,objectReads:4200,commitBytes:32*1024,treeBytes:4096,journalBytes:512*1024,
 uncompressedBytes:64*1024*1024,localReadMs:5000,elapsedMs:120000
});
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const hash=v=>createHash("sha256").update(v).digest("hex");
const digest=v=>hash(JSON.stringify(v));
const gitHash=(type,bytes)=>createHash("sha1").update(type+" "+bytes.length+"\0").update(bytes).digest("hex");
const decoder=new TextDecoder("utf-8",{fatal:true,ignoreBOM:true});
const initial=initialSharedMonitoringFiles();
const expectedKinds=initial.map(f=>f.path.slice("source-monitoring-state/".length,-5));
const expectedFiles=expectedKinds.map(kind=>kind+".json");
const MAX_BY_TYPE={commit:RETENTION_LIMITS.commitBytes,tree:RETENTION_LIMITS.treeBytes,blob:RETENTION_LIMITS.journalBytes};

// A local bare repository or .git directory is explicitly supplied by the
// operator. Do not fetch missing/promisor objects, interpret replacement
// refs, run hooks, read a remote URL, or write a pack / branch / index.
export function localMonitoringRetentionReader(gitDirectory){
 need(typeof gitDirectory==="string"&&gitDirectory.length>0,"Explicit local Git directory required");
 const directory=realpathSync(gitDirectory);
 need(statSync(directory).isDirectory(),"Local Git directory required");
 const env={PATH:process.env.PATH??"/usr/bin:/bin",LC_ALL:"C",GIT_CONFIG_NOSYSTEM:"1",GIT_CONFIG_GLOBAL:"/dev/null",GIT_NO_REPLACE_OBJECTS:"1",GIT_NO_LAZY_FETCH:"1",GIT_OPTIONAL_LOCKS:"0",GIT_TERMINAL_PROMPT:"0",GIT_ALLOW_PROTOCOL:""};
 return ({type,oid,maxBytes})=>{
  need(Object.hasOwn(MAX_BY_TYPE,type)&&sha(oid)&&Number.isSafeInteger(maxBytes)&&maxBytes>0&&maxBytes<=MAX_BY_TYPE[type],"Invalid local object request");
  // Use raw object reads, not a path or ref supplied by untrusted state.
  // SHA recomputation in the verifier also rejects type coercion/peeling.
  try{
   return execFileSync("git",["--no-replace-objects","--git-dir="+directory,"-c","protocol.allow=never","cat-file",type,oid],
    {env,stdio:["ignore","pipe","pipe"],maxBuffer:maxBytes,timeout:RETENTION_LIMITS.localReadMs});
  }catch{throw Error("Retention local object unavailable or exceeds limit");}
 };
}

function parseTree(bytes){
 const entries=new Map();let start=0;
 while(start<bytes.length){
  const space=bytes.indexOf(32,start),nul=bytes.indexOf(0,space+1);
  need(space>start&&nul>space+1&&nul+21<=bytes.length,"Invalid retained Git tree");
  const mode=decoder.decode(bytes.subarray(start,space)),name=decoder.decode(bytes.subarray(space+1,nul)),oid=bytes.subarray(nul+1,nul+21).toString("hex");
  need(!entries.has(name)&&!name.includes("/")&&!name.includes("\\")&&sha(oid),"Invalid retained Git tree entry");
  entries.set(name,{mode,oid});start=nul+21;
 }
 return entries;
}
function parseCommit(bytes){
 const text=decoder.decode(bytes),breakAt=text.indexOf("\n\n");
 need(breakAt>0,"Invalid retained Git commit");
 const headers=text.slice(0,breakAt).split("\n"),tree=headers[0].slice(5);
 need(headers[0].startsWith("tree ")&&sha(tree)&&headers.filter(l=>l.startsWith("tree ")).length===1,"Invalid retained Git commit tree");
 const parents=headers.filter(l=>l.startsWith("parent ")).map(l=>l.slice(7));
 need(parents.length<=1&&parents.every(sha),"Retention history is not linear");
 // The Contents API appends a newline to the commit message. Allow its
 // absence in raw objects; do not normalize other whitespace/content.
 const message=text.slice(breakAt+2).replace(/\n$/,"");
 return {tree,parent:parents[0]??null,message};
}

// The two commits are externally reviewed immutable anchors, NOT inferred
// from an arbitrary mutable ref or an attractive empty snapshot. The caller
// must compare the exact current remote tip, repository identity and worker
// quiescence separately. This report never authorizes continued execution.
export async function inspectMonitoringRetention({genesisCommit,headCommit,readObject,clock=Date.now}={}){
 need(sha(genesisCommit)&&sha(headCommit)&&typeof readObject==="function"&&typeof clock==="function","Exact reviewed retention anchors required");
 const started=clock();need(Number.isSafeInteger(started)&&started>=0,"Invalid retention clock");
 const inventory=new Map(),history=[],seen=new Set();let reads=0,bytesRead=0,retainedBytes=0;
 function time(){
  const now=clock();need(Number.isSafeInteger(now)&&now>=started&&now-started<=RETENTION_LIMITS.elapsedMs,"Retention inspection time limit exceeded");
 }
 function read(type,oid){
  time();need(sha(oid)&&reads<RETENTION_LIMITS.objectReads,"Retention object read limit exceeded");
  const cap=Math.min(MAX_BY_TYPE[type],RETENTION_LIMITS.uncompressedBytes-bytesRead);
  need(cap>0,"Retention uncompressed byte budget exhausted");reads++;
  const bytes=readObject({type,oid,maxBytes:cap});
  time();
  need(Buffer.isBuffer(bytes)&&bytes.length<=cap&&gitHash(type,bytes)===oid,"Retention object integrity or size mismatch");
  bytesRead+=bytes.length;
  const entry={type,oid,bytes:bytes.length,sha256:hash(bytes)},prior=inventory.get(oid);
  if(prior)need(JSON.stringify(prior)===JSON.stringify(entry),"Retention object identity conflict");
  else{inventory.set(oid,entry);retainedBytes+=bytes.length;}
  return bytes;
 }
 for(let oid=headCommit;;){
  need(history.length<RETENTION_LIMITS.commits&&!seen.has(oid),"Retention commit history limit or cycle");
  seen.add(oid);
  const c=parseCommit(read("commit",oid));history.push({oid,...c});
  if(oid===genesisCommit){need(c.parent===null,"Reviewed retention genesis is not a root");break;}
  need(c.parent!==null,"Reviewed retention genesis is not an ancestor");oid=c.parent;
 }
 history.reverse();
 const states={},previous={},mutations=new Set();let acquisitionCount=0;
 function treeFiles(tree){
  const root=parseTree(read("tree",tree)),directory=root.get("source-monitoring-state");
  need(root.size===1&&directory?.mode==="40000","Unexpected retained repository root");
  const files=parseTree(read("tree",directory.oid));
  need(files.size===expectedFiles.length&&expectedFiles.every(name=>files.get(name)?.mode==="100644"),"Missing or unexpected retained journal path or type");
  return files;
 }
 for(const [index,commit] of history.entries()){
  const files=treeFiles(commit.tree);
  const changed=expectedKinds.filter(kind=>previous[kind]!==files.get(kind+".json").oid);
  if(index===0){
   need(commit.message==="Initialize fresh private source monitoring journals"&&changed.length===expectedKinds.length,"Invalid retained initialization");
  }else need(changed.length===1,"Retention commit must change exactly one journal");
  for(const kind of changed){
   const oid=files.get(kind+".json").oid,bytes=read("blob",oid),after=decodeMonitoringRetentionJournal(kind,bytes);
   if(index===0){
    need(bytes.equals(Buffer.from(initial.find(f=>f.path==="source-monitoring-state/"+kind+".json").content,"utf8")),"Retention genesis is not exact fresh initialization");
   }else{
    need(!mutations.has(after.mutationId),"Reused retained mutation identity");
    verifyMonitoringRetentionTransition({kind,before:states[kind],after,publicationJournal:states.publication.journal,message:commit.message});
    mutations.add(after.mutationId);
    if(kind==="lease"&&after.journal.events.at(-1).type==="acquire")acquisitionCount++;
   }
   previous[kind]=oid;states[kind]=after;
  }
 }
 const recovery=await inspectMonitoringRecovery({enabled:true,storage:{},makeStore:({kind})=>({read:async()=>({state:states[kind],blobSha:previous[kind]})})});
 time();
 const revisionTotal=Object.values(states).reduce((sum,state)=>sum+state.journal.revision,0);
 need(revisionTotal===history.length-1,"Retention history/revision total mismatch");
 const objects=[...inventory.values()].sort((a,b)=>a.oid<b.oid?-1:a.oid>b.oid?1:0);
 const stopReasons=[...recovery.reasons];
 const bound=states.lease.journal.events.filter(e=>e.type==="acquire"&&e.pilotWindow!==undefined).at(-1);
 const windowSlot=bound?pilotWindowSlot(bound.pilotWindow,bound.at):null;
 if(acquisitionCount>=PRODUCER_STATE_LIMITS.lifetimeAcquisitions||windowSlot?.finalDrainOnly)stopReasons.push("pilot-lifetime-exhausted");
 // Only non-secret aggregate facts and cryptographic commitments leave the
 // verifier. No raw journals, evidence, identities, paths or email payloads.
 const report={schemaVersion:1,genesisCommit,headCommit,snapshotDigest:recovery.snapshotDigest,objectInventoryDigest:digest(objects),
  commitCount:history.length,objectCount:objects.length,retainedBytes,reads,bytesRead,revisionTotal,
  acquisitions:acquisitionCount,chargedRequests:recovery.counts.requests,reviewRecords:recovery.counts.reviews,providerRecords:recovery.counts.providerRecords,
  pendingObservations:recovery.pending.observationIds.length,stopReasons,...(bound?{pilotWindow:bound.pilotWindow,pilotStopAt:windowSlot.stopAt,pilotCeilings:pilotWindowCeilings(bound.pilotWindow)}:{}),retentionVerified:true,continuationAuthorized:false};
 return {...report,reportDigest:digest(report)};
}

// Compare a second explicitly supplied object reader against the same
// reviewed anchors. Equality proves both readers supplied the exact checked
// graph at inspection time, not that storage is physically independent,
// immutable, remotely current, or guaranteed to persist.
export async function compareMonitoringRetentionCopies({genesisCommit,headCommit,primary,comparison,clock=Date.now}={}){
 need(typeof primary==="function"&&typeof comparison==="function"&&primary!==comparison,"Separate retention object readers required");
 const first=await inspectMonitoringRetention({genesisCommit,headCommit,readObject:primary,clock});
 const second=await inspectMonitoringRetention({genesisCommit,headCommit,readObject:comparison,clock});
 need(first.reportDigest===second.reportDigest,"Retention copy verification differs");
 return {report:first,comparisonReportDigest:second.reportDigest,comparisonVerified:true,continuationAuthorized:false};
}
