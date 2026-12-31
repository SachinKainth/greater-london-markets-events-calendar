import {pilotWindowSlot} from "./sourceMonitoringPilotWindow.js";
import {requireProducerSlotAvailable} from "./sourceMonitoringProducerSchedule.js";
import {newMonitoringPendingState,validateMonitoringPendingState,advanceMonitoringPendingState} from "./sourceMonitoringPendingState.js";
// Isolated GitHub-backed CAS for operational monitoring journals. Does not
// create branches, initialize remote state or publish evidence.
import {Buffer} from "node:buffer";
import {monitoringStorageApiRoot} from "./sourceMonitoringStorageTarget.js";
import {createHash,randomUUID} from "node:crypto";
import {setTimeout as sleep} from "node:timers/promises";
import {newMonitoringRunJournal,replayMonitoringRunJournal,appendMonitoringRunCheckpoint} from "./sourceMonitoringRunJournal.js";
import {newMonitoringReviewState,replayMonitoringReviewState,advanceMonitoringReviewState} from "./sourceMonitoringReviewState.js";

import {monitoringRequestState,validateMonitoringRequestState,appendMonitoringReservation} from "./sourceMonitoringLedger.js";
import {newMonitoringProviderState,validateMonitoringProviderState,transitionMonitoringProviderState} from "./sourceMonitoringProviderJournal.js";

import {newMonitoringLeaseState,replayMonitoringLeaseState,advanceMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";

import {newMonitoringPublicationJournal,replayMonitoringPublicationJournal,advanceMonitoringPublicationJournal} from "./sourceMonitoringPublicationJournal.js";

export const MONITORING_STATE_BRANCH="ops/calendar-source-monitoring-state";
// Wrap existing accounting state with a revision derived from its
// irreversible transitions, not a second history or arbitrary counter.
function accountingJournal(state,revision){return {revision,state};}
function validateAccounting(journal,validateState,revisionFor){
 need(journal&&Object.keys(journal).sort().join(",")==="revision,state","Invalid accounting journal");
 const rows=validateState(journal.state);
 need(Number.isSafeInteger(journal.revision)&&journal.revision===revisionFor(rows),"Invalid accounting revision");
 return rows;
}
const requestRevision=rows=>rows.length;
const providerRevision=rows=>rows.length+rows.filter(row=>row.providerId!==undefined).length;
const kinds=Object.freeze({
 pending:{path:"source-monitoring-state/pending.json",initial:newMonitoringPendingState,validate:validateMonitoringPendingState,advance:advanceMonitoringPendingState},
 publication:{path:"source-monitoring-state/publication.json",initial:newMonitoringPublicationJournal,validate:replayMonitoringPublicationJournal,advance:advanceMonitoringPublicationJournal},
 lease:{path:"source-monitoring-state/lease.json",initial:newMonitoringLeaseState,validate:replayMonitoringLeaseState,advance:advanceMonitoringLeaseState},
 requests:{
  path:"source-monitoring-state/requests.json",
  initial:()=>accountingJournal(monitoringRequestState(),0),
  validate:j=>validateAccounting(j,validateMonitoringRequestState,requestRevision),
  advance:(j,event)=>accountingJournal(appendMonitoringReservation(j.state,event),j.revision+1)
 },
 provider:{
  path:"source-monitoring-state/provider.json",
  initial:()=>accountingJournal(newMonitoringProviderState(),0),
  validate:j=>validateAccounting(j,validateMonitoringProviderState,providerRevision),
  advance:(j,event)=>{
   need(event&&Object.keys(event).sort().join(",")==="input,type","Invalid provider transition");
   const result=transitionMonitoringProviderState(j.state,event.type,event.input);
   need(result.changed,"Provider transition is already recorded");
   return accountingJournal(result.state,j.revision+1);
  }
 },
 runs:{path:"source-monitoring-state/runs.json",initial:newMonitoringRunJournal,validate:replayMonitoringRunJournal,advance:appendMonitoringRunCheckpoint},
 reviews:{path:"source-monitoring-state/reviews.json",initial:newMonitoringReviewState,validate:replayMonitoringReviewState,advance:advanceMonitoringReviewState}
});
const maxBytes=512*1024,maxResponse=1024*1024;
// Conservative pilot envelope, not Git storage usage (historical objects
// remain reachable). Operators retain the original independent hard limits.
export const PRODUCER_STATE_LIMITS=Object.freeze({
 journalAdmissionBytes:48*1024,aggregateAdmissionBytes:128*1024,admissionRevisions:512,lifetimeAcquisitions:8,
 writeBytes:64*1024,writeAttempts:32,responseBytes:128*1024,aggregateResponseBytes:32*1024*1024
});
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const uuid=v=>typeof v==="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(v);
const blob=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
const need=(ok,message)=>{if(!ok)throw Error(message);};
function kindInfo(kind){
 need(typeof kind==="string"&&Object.hasOwn(kinds,kind),"Unknown monitoring state kind");
 return kinds[kind];
}
function validate(kind,state){
 const info=kindInfo(kind);
 need(state&&Object.keys(state).sort().join(",")==="journal,kind,mutationId,schemaVersion"&&state.schemaVersion===1&&state.kind===kind,"Invalid shared monitoring state");
 const journal=info.validate(state.journal);
 need(state.journal.revision===0?state.mutationId===null:uuid(state.mutationId),"Invalid shared monitoring mutation identity");
 return journal;
}
// Pure initializer for a future separately authorized create-only drill.
export function newSharedMonitoringState(kind){
 return {schemaVersion:1,kind,mutationId:null,journal:kindInfo(kind).initial()};
}
// The initialization plan derives every path and payload from the same
// registry and encoder used by operational reads and writes.
export function initialSharedMonitoringFiles(){
 return Object.keys(kinds).sort().map(kind=>({path:kindInfo(kind).path,content:encode(kind,newSharedMonitoringState(kind)).toString("utf8")}));
}
function encode(kind,state){
 validate(kind,state);
 const bytes=Buffer.from(JSON.stringify(state)+"\n","utf8");
 need(bytes.length<=maxBytes,"Shared monitoring state capacity exceeded");
 return bytes;
}
// Offline retention inspection uses the same codec and transition registry
// as real CAS writes. No fetch, mutation, credential or state reset.
export function decodeMonitoringRetentionJournal(kind,bytes){
 need(Buffer.isBuffer(bytes)&&bytes.length<=maxBytes,"Retention journal exceeds capacity");
 const state=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
 need(encode(kind,state).equals(bytes),"Retention journal differs from exact CAS encoding");
 return state;
}
export function verifyMonitoringRetentionTransition({kind,before,after,publicationJournal,message}){
 const info=kindInfo(kind);
 validate(kind,before);validate(kind,after);
 const old=before.journal,next=after.journal;
 need(next.revision===old.revision+1&&before.mutationId!==after.mutationId,"Retention journal revision or mutation identity mismatch");
 const title="Record source monitoring "+kind+" revision "+next.revision;
 let event,expectedMessage=title;
 if(kind==="requests")event=next.state.rows.at(-1);
 else if(kind==="provider"){
  const oldRecords=old.state.records,newRecords=next.state.records;
  if(newRecords.length===oldRecords.length+1)event={type:"reserve",input:newRecords.at(-1)};
  else{
   const changed=newRecords.filter((row,i)=>JSON.stringify(row)!==JSON.stringify(oldRecords[i]));
   need(newRecords.length===oldRecords.length&&changed.length===1,"Retention provider transition mismatch");
   event={type:"accept",input:changed[0]};
  }
 }else if(kind==="pending"){
  const observationIds=old.records.map(r=>r.observation.id);
  if(next.records.length===old.records.length+1)event={type:"append",baseCommit:next.baseCommit,record:next.records.at(-1)};
  else if(old.records.length&&next.records.length===0){
   const entries=replayMonitoringPublicationJournal(publicationJournal);
   const ids=JSON.stringify([...observationIds].sort());
   const matches=entries.filter(e=>e.status==="published"&&e.baseCommit===old.baseCommit&&JSON.stringify([...e.observationIds].sort())===ids);
   need(matches.length===1,"Retention clear lacks matching recorded publication");
   event={type:"clear-published",mergeCommit:matches[0].mergeCommit,observationIds};
  }else{
   const entries=replayMonitoringPublicationJournal(publicationJournal);
   need(old.records.length&&next.records.length===old.records.length&&next.baseCommit!==old.baseCommit&&!entries.some(e=>["prepared","submitted","held"].includes(e.status)||e.status==="published"&&e.observationIds.some(id=>observationIds.includes(id))),"Retention pending rebase requires separately reconciled publication");
   const prefix=title+"\n\nReviewed rebase "+old.baseCommit+" -> "+next.baseCommit+"; evidence ";
   need(message.startsWith(prefix)&&/^[a-f0-9]{64}$/.test(message.slice(prefix.length)),"Retention pending rebase evidence missing");
   const evidenceDigest=message.slice(prefix.length);
   event={type:"rebase",fromBaseCommit:old.baseCommit,toBaseCommit:next.baseCommit,evidenceDigest,observationIds};
   expectedMessage=prefix+evidenceDigest;
  }
 }else event=next.events.at(-1);
 need(message===expectedMessage,"Retention commit message mismatch");
 // Re-derive the exact journal from the predecessor rather than accepting
 // any individually checksum-valid replacement or truncated history.
 need(JSON.stringify(info.advance(old,event))===JSON.stringify(next),"Retention journal is not one lossless transition");
 return true;
}
async function readResponseText(response){
 const reader=response.body?.getReader();
 need(reader,"Missing monitoring storage response");
 let size=0;const chunks=[],decoder=new TextDecoder("utf-8",{fatal:true});
 try{
  for(;;){
   const {done,value}=await reader.read();
   if(done)break;
   size+=value.byteLength;
   need(size<=maxResponse,"Monitoring storage response exceeds limit");
   // Decode as the bounded stream arrives; preserve split UTF-8 codepoints
   // and fatal decoding without copying and concatenating raw buffers.
   chunks.push(decoder.decode(value,{stream:true}));
  }
  chunks.push(decoder.decode());
  return chunks.join("");
 }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
}
export function createSharedMonitoringStore({kind,token,drillBranch=null,drillRepository=null,fetchImpl=globalThis.fetch,delay=sleep}={}){
 const info=kindInfo(kind);
 need(typeof token==="string"&&token.length>0&&token.length<=2048&&!/\s/.test(token)&&typeof fetchImpl==="function"&&typeof delay==="function","Invalid monitoring storage configuration");
 need(drillBranch===null||typeof drillBranch==="string"&&/^ops\/source-monitoring-storage-drill-[1-9][0-9]*-[1-9][0-9]*$/.test(drillBranch),"Invalid isolated monitoring branch");
 const branch=drillBranch??MONITORING_STATE_BRANCH;
 const endpoint=monitoringStorageApiRoot({drillBranch,drillRepository})+"/contents/"+info.path;
 async function request(method,url,body){
  let response;
  try{response=await fetchImpl(url,{method,redirect:"error",signal:AbortSignal.timeout(15000),headers:{
   Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28",
   ...(body?{"Content-Type":"application/json"}:{})
  },...(body?{body:JSON.stringify(body)}:{})});}
  catch{throw Error("Monitoring storage "+method+" transport unconfirmed");}
  try{
   need(response.ok,"Monitoring storage "+method+" HTTP "+response.status);
   if(method==="GET")return await readResponseText(response);
  }finally{if(response.body&&!response.body.locked)await response.body.cancel().catch(()=>{});}
 }
 function readFileText(){return request("GET",endpoint+"?ref="+encodeURIComponent(branch));}
 function parseFile(text){
  const file=JSON.parse(text);
  need(file?.type==="file"&&file.path===info.path&&file.encoding==="base64"&&typeof file.content==="string"&&sha(file.sha)&&Number.isSafeInteger(file.size)&&file.size>=0&&file.size<=maxBytes,"Invalid monitoring state file response");
  return file;
 }
 function verifiedBytes(file){
  const bytes=Buffer.from(file.content,"base64");
  need(bytes.length===file.size&&blob(bytes)===file.sha,"Monitoring state content integrity mismatch");
  return bytes;
 }
 async function readBytes(){
  const file=parseFile(await readFileText());
  return {bytes:verifiedBytes(file),blobSha:file.sha};
 }
 function decodeState(bytes){
  const state=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
  const validatedJournal=validate(kind,state);
  return {state,validatedJournal};
 }
 async function readWithSize(){
  const {bytes,blobSha}=await readBytes();
  return {state:decodeState(bytes).state,blobSha,byteLength:bytes.length};
 }
 async function read(){
  const {state,blobSha}=await readWithSize();
  return {state,blobSha};
 }
 // Recovery's two sweeps must still issue separate, bounded GETs. Reuse
 // the first fully validated journal only after checking the entire second
 // payload (not merely the provider's claimed SHA or revision). No cached
 // state crosses ticks, and ordinary reads/writes retain their validation.
 async function readForRecovery(){
  const text=await readFileText(),file=parseFile(text),bytes=verifiedBytes(file);
  const {state,validatedJournal}=decodeState(bytes);
  async function confirmUnchanged(){
   const afterText=await readFileText();
   // The independent GET must still finish bounded, fatal UTF-8 decoding.
   // Identical complete JSON text implies identical validated file metadata
   // and payload; avoid reparsing it. Any difference takes the normal path.
   if(afterText===text)return;
   const after=parseFile(afterText);
   need(after.sha===file.sha&&after.size===file.size,"Monitoring recovery snapshot changed during inspection");
   // The entire second Base64 string, SHA and size must match the verified
   // first response. Identical encoded data implies identical decoded bytes
   // without another decode/hash. If the provider changes line wrapping or
   // encoding representation, independently verify and compare the bytes.
   if(after.content!==file.content)
    need(verifiedBytes(after).equals(bytes),"Monitoring recovery snapshot changed during inspection");
  }
  return {state,blobSha:file.sha,validatedJournal,confirmUnchanged};
 }
 async function advance({expectedBlobSha,expectedRevision,event}){
  need(sha(expectedBlobSha)&&Number.isSafeInteger(expectedRevision)&&expectedRevision>=0,"Missing expected monitoring state identity");
  const before=await read();
  need(before.blobSha===expectedBlobSha&&before.state.journal.revision===expectedRevision,"Stale monitoring state identity");
  // Derive the exact next state ourselves, never accept caller replacements.
  // A distinct persisted mutation ID prevents two competing identical events
  // from both mistaking a single successful write for their own success.
  const next={...before.state,mutationId:randomUUID(),journal:info.advance(before.state.journal,event)};
  need(next.journal.revision===expectedRevision+1,"Invalid monitoring revision");
  const bytes=encode(kind,next),wanted=blob(bytes);
  let failed=false;
  try{await request("PUT",endpoint,{branch,sha:before.blobSha,message:"Record source monitoring "+kind+" revision "+next.journal.revision+(kind==="pending"&&event.type==="rebase"?"\n\nReviewed rebase "+event.fromBaseCommit+" -> "+event.toBaseCommit+"; evidence "+event.evidenceDigest:""),content:bytes.toString("base64")});}
  catch{failed=true;}
  let after=await read();
  for(const ms of [250,500,1000,2000]){
   if(after.blobSha!==before.blobSha)break;
   await delay(ms);after=await read();
  }
  need(after.blobSha===wanted&&after.state.mutationId===next.mutationId,"Monitoring state write unconfirmed or conflicting");
  return {...after,reconciled:failed};
 }
 return {read,advance,readForRecovery,readWithSize};
}

// The caller must hold a confirmed whole-operation distributed lease. CAS
// alone cannot guarantee an exclusive interval spanning external HTTP I/O.
// A failed or ambiguous reservation must never authorize an HTTP request.
export function createSharedRequestAccounting(options){
 const store=createSharedMonitoringStore({...options,kind:"requests"});
 return {
  async read(){const before=await store.read();return {rows:before.state.journal.state.rows,blobSha:before.blobSha,revision:before.state.journal.revision};},
  async reserve({expectedBlobSha,expectedRevision,reservation}){
   const result=await store.advance({expectedBlobSha,expectedRevision,event:reservation});
   return {rows:result.state.journal.state.rows,blobSha:result.blobSha,revision:result.state.journal.revision};
  }
 };
}
export function createSharedProviderJournal(options){
 const store=createSharedMonitoringStore({...options,kind:"provider"});
 async function transition(type,input){
  const before=await store.read(),journal=before.state.journal;
  const result=transitionMonitoringProviderState(journal.state,type,input);
  // Replaying a confirmed reservation/receipt is read-only. The caller must
  // independently hold exclusive ownership of notification execution.
  if(!result.changed)return result.record;
  const after=await store.advance({expectedBlobSha:before.blobSha,expectedRevision:journal.revision,event:{type,input}});
  return after.state.journal.state.records.find(r=>r.key===input.key);
 }
 return {reserve:input=>transition("reserve",input),accept:input=>transition("accept",input)};
}

// One shared lock spans the entire monitoring operation (including
// notifications). Only the exact confirmed acquisition authorizes work.
// A failed callback, interrupted runner or uncertain release is not a
// takeover signal. Reconciliation belongs to a separate reviewed procedure.
// Inspect exact, hash-verified input lengths (including whitespace) and
// replayed revisions. Never compact or overwrite history as part of admission.
// The acquisition CAS re-reads the exact lease identity after this sweep.
async function admitProducerState(options,before){
 const limits=PRODUCER_STATE_LIMITS;
 let bytes=0,revisions=0;
 function add(value){
  need(value.byteLength<=limits.journalAdmissionBytes,"Producer journal capacity exceeded");
  bytes+=value.byteLength;revisions+=value.state.journal.revision;
  need(bytes<=limits.aggregateAdmissionBytes,"Producer aggregate journal capacity exceeded");
  need(revisions<=limits.admissionRevisions,"Producer journal revision capacity exceeded");
 }
 add(before);
 for(const kind of Object.keys(kinds))if(kind!=="lease")add(await createSharedMonitoringStore({...options,kind}).readWithSize());
}

export function createSharedMonitoringLease({holder,clock=Date.now,beginLeaseSettlement,producerCapacityAdmission=false,producerSlot,...options}){
 need(typeof holder==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9:._-]{0,199}$/.test(holder)&&typeof clock==="function"&&(beginLeaseSettlement===undefined||typeof beginLeaseSettlement==="function"),"Invalid monitoring lease holder");
 const store=createSharedMonitoringStore({...options,kind:"lease"});
 let busy=false;
 async function withLease(work){
  need(typeof work==="function"&&!busy,"Monitoring lease unavailable");
  busy=true;
  try{
   const before=producerCapacityAdmission?await store.readWithSize():await store.read();
   need(replayMonitoringLeaseState(before.state.journal)===null,"Monitoring lease already held");
   if(producerSlot!==undefined){
    need(producerCapacityAdmission,"Scheduled producer requires capacity admission");
    requireProducerSlotAvailable({permit:producerSlot,holder,events:before.state.journal.events,now:clock()});
   }
   if(producerCapacityAdmission){
    await admitProducerState(options,before);
    // The replay-validated, append-only lease is the durable acquisition
    // counter. All historical acquisitions count, including reconciled or
    // legacy holders, even when no retrieval, run or publication followed.
    // A daily permit renewal or a fresh process cannot reset this limit.
    // The exact lease identity remains the acquisition CAS precondition.
    const acquisitions=before.state.journal.events.filter(e=>e.type==="acquire");
    need(acquisitions.length<PRODUCER_STATE_LIMITS.lifetimeAcquisitions,"Producer lifetime acquisition limit exhausted");
    need(!acquisitions.some(e=>e.holder===holder),"Producer invocation already acquired a lease");
   }
   const leaseId=randomUUID(),identity={holder,leaseId};
   const acquire={...identity,type:"acquire",at:clock()};
   if(producerSlot!==undefined){
    requireProducerSlotAvailable({permit:producerSlot,holder,events:before.state.journal.events,now:acquire.at});
    acquire.pilotWindow=producerSlot.pilotWindow;
   }
   // Refuse BEFORE acquiring if the exact append-only journal cannot fit
   // both the acquisition and a subsequent (larger) reviewed reconciliation.
   // The latest representable timestamp conservatively bounds serialized
   // timestamp width. The same UUID width is used by every actual mutation.
   const projected=advanceMonitoringLeaseState(before.state.journal,acquire);
   const reconciled=advanceMonitoringLeaseState(projected,{...identity,type:"reconcile",at:8640000000000000,evidenceDigest:"0".repeat(64)});
   encode("lease",{...before.state,mutationId:leaseId,journal:reconciled});
   const acquired=await store.advance({expectedBlobSha:before.blobSha,expectedRevision:before.state.journal.revision,event:acquire});
   let active=true;
   async function verifyOwned(reader){
    need(active,"Monitoring lease no longer active");
    const current=await reader.read();
    const owner=replayMonitoringLeaseState(current.state.journal);
    need(owner?.holder===holder&&owner.leaseId===leaseId&&current.blobSha===acquired.blobSha,"Monitoring lease ownership unconfirmed");
    return current;
   }
   const assertOwned=()=>verifyOwned(store);
   try{
    await assertOwned();
    // The exact acquired append-only journal, not a caller option or
    // mutable permit, determines whether this is the reserved final drain.
    const confirmedAcquisitions=acquired.state.journal.events.filter(e=>e.type==="acquire"),confirmed=confirmedAcquisitions.at(-1);
    const finalDrainOnly=producerCapacityAdmission&&(confirmedAcquisitions.length===PRODUCER_STATE_LIMITS.lifetimeAcquisitions||confirmed.pilotWindow!==undefined&&pilotWindowSlot(confirmed.pilotWindow,confirmed.at).finalDrainOnly);
    const result=await work({leaseId,assertOwned,...(producerCapacityAdmission?{finalDrainOnly}:{})});
    // Only a successful callback may enter the isolated settlement phase.
    // Failed/uncertain work retains the acquired lease for reviewed recovery.
    let settlementStore=store;
    if(beginLeaseSettlement!==undefined){
     const reserved=await beginLeaseSettlement({...identity,blobSha:acquired.blobSha,revision:acquired.state.journal.revision,journalChecksum:acquired.state.journal.checksum});
     need(reserved?.token===options.token&&typeof reserved.fetchImpl==="function"&&reserved.fetchImpl!==options.fetchImpl,"Invalid lease settlement capability");
     settlementStore=createSharedMonitoringStore({...options,fetchImpl:reserved.fetchImpl,kind:"lease"});
    }
    const current=await verifyOwned(settlementStore);
    await settlementStore.advance({expectedBlobSha:current.blobSha,expectedRevision:current.state.journal.revision,event:{...identity,type:"release",at:clock()}});
    return result;
   }finally{active=false;}
  }finally{busy=false;}
 }
 return {withLease,read:store.read};
}
