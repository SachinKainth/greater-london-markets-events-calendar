// Local durable run journal. No production scheduler or automatic recovery.
import {createHash} from "node:crypto";
import {open,unlink} from "node:fs/promises";
import {dirname} from "node:path";
import {createMonitoringFileTransaction} from "./sourceMonitoringFileTransaction.js";
import {exactMonitoringKeys} from "./sourceMonitoringRecordKeys.js";

const hash=value=>createHash("sha256").update(JSON.stringify(value)).digest("hex");
const need=(ok,message)=>{if(!ok)throw Error(message);};
const fields=Object.freeze({
 journal:new Set(["checksum","events","revision","schemaVersion"]),
 start:new Set(["at","decisions","runId","type"]),
 decision:new Set(["dueAt","lastReservationAt","reason","sourceId"]),
 reconciled:new Set(["at","evidenceDigest","runId","type"]),
 intent:new Set(["at","runId","sourceId","type"]),
 recorded:new Set(["at","content","observationId","retrieval","runId","sourceId","status","type"]),
 skipped:new Set(["at","reason","runId","sourceId","status","type"]),
 failed:new Set(["at","reason","runId","sourceId","type"]),
 finished:new Set(["at","recorded","runId","skipped","type"])
});
const instant=n=>Number.isSafeInteger(n)&&n>=0&&n<=8640000000000000;
const runId=id=>typeof id==="string"&&id.trim()===id&&id.length>0&&id.length<=200;
const sourceId=id=>typeof id==="string"&&id.startsWith("source:https://")&&id.length<=2055;
const observationId=id=>typeof id==="string"&&/^monitoring:[a-f0-9]{64}$/.test(id);
const hex=value=>typeof value==="string"&&/^[a-f0-9]{64}$/.test(value);
const reasons=new Set(["selected","manual-only","not-in-pilot","deferred","disabled","not-due","layout-review-unavailable","terms-not-approved","invalid-context","source-limit","run-deadline","invalid-request-kind","unsafe-url","source-url-mismatch","invalid-robots-url","access-not-approved","invalid-ledger","request-budget","host-spacing","insufficient-window","source-removed"]);
const retrievals=new Set(["success","not-modified","redirect","blocked","not-found","throttled","server-error","timeout","network-error","invalid-response","access-refused","budget-deferred"]);
const contents=new Set(["not-assessed","parser-uncertain","target-year-not-established","baseline-established","extractor-version-changed","unchanged","changed"]);
const maxEvents=10000;

export function newMonitoringRunJournal(){
 return {schemaVersion:1,revision:0,events:[],checksum:hash([])};
}
export function replayMonitoringRunJournal(state){
 need(exactMonitoringKeys(state,fields.journal)&&state.schemaVersion===1&&Array.isArray(state.events)&&
  state.events.length<=maxEvents&&state.revision===state.events.length&&state.checksum===hash(state.events),"Invalid run journal");
 const runs=new Map();
 let current=null,last=-1;
 for(const e of state.events){
  need(e&&runId(e.runId)&&instant(e.at)&&e.at>=last,"Invalid run checkpoint identity or chronology");
  last=e.at;
  if(e.type==="run-started"){
   need((!current||["finished","reconciled"].includes(current.status))&&!runs.has(e.runId),"Run already started or prior run unresolved");
   need(exactMonitoringKeys(e,fields.start)&&Array.isArray(e.decisions)&&e.decisions.length<=100,"Invalid run selection");
   const selected=[];
   if(e.decisions.length){
    const seen=new Set();
    let invalidDue=false;
    for(const d of e.decisions){
     need(exactMonitoringKeys(d,fields.decision)&&sourceId(d.sourceId)&&instant(d.dueAt)&&
      (d.lastReservationAt===null||instant(d.lastReservationAt)&&d.lastReservationAt<=e.at)&&reasons.has(d.reason)&&!seen.has(d.sourceId),"Invalid run selection");
     seen.add(d.sourceId);
     if(d.reason==="selected"){
      selected.push(d.sourceId);
      if(d.dueAt>e.at)invalidDue=true;
     }
    }
    need(selected.length<=4&&!invalidDue,"Invalid selected sources");
   }
   current={runId:e.runId,status:"running",selected,startedAt:e.at,activeSource:null,outcomes:[],updatedAt:e.at};
   runs.set(e.runId,current);continue;
  }
  need(current&&current.runId===e.runId,"Unknown run checkpoint");
  if(e.type==="run-reconciled"){
   need(["running","failed"].includes(current.status)&&exactMonitoringKeys(e,fields.reconciled)&&hex(e.evidenceDigest),"Invalid run reconciliation");
   current.status="reconciled";current.reconciliationDigest=e.evidenceDigest;
  }else{
   need(current.status==="running","Run is not running");
   const expected=current.selected[current.outcomes.length];
   if(e.type==="source-started"){
    need(exactMonitoringKeys(e,fields.intent)&&sourceId(e.sourceId)&&expected===e.sourceId&&current.activeSource===null,"Invalid source intent");
    current.activeSource=e.sourceId;
   }else if(e.type==="source-skipped"||e.type==="source-finished"){
    need(sourceId(e.sourceId)&&expected===e.sourceId&&
      (e.type==="source-skipped"?current.activeSource===null&&e.status==="skipped":current.activeSource===e.sourceId),"Invalid source completion");
    if(e.status==="recorded")need(exactMonitoringKeys(e,fields.recorded)&&
      observationId(e.observationId)&&retrievals.has(e.retrieval)&&contents.has(e.content)&&
      !current.outcomes.some(o=>o.observationId===e.observationId),"Invalid recorded source outcome");
    else need(e.status==="skipped"&&exactMonitoringKeys(e,fields.skipped)&&reasons.has(e.reason)&&e.reason!=="selected","Invalid skipped source outcome");
    current.outcomes.push({...e});current.activeSource=null;
   }else if(e.type==="run-failed"){
    need(exactMonitoringKeys(e,fields.failed)&&current.activeSource!==null&&current.activeSource===e.sourceId&&
      e.reason==="source-execution-unconfirmed","Invalid failure checkpoint");
    current.status="failed";
   }else if(e.type==="run-finished"){
    let recorded=0,skipped=0;
    for(const outcome of current.outcomes){
     if(outcome.status==="recorded")recorded++;
     else if(outcome.status==="skipped")skipped++;
    }
    need(exactMonitoringKeys(e,fields.finished)&&current.activeSource===null&&current.outcomes.length===current.selected.length&&
      e.recorded===recorded&&e.skipped===skipped,"Incomplete run summary");
    current.status="finished";
   }else throw Error("Unknown run checkpoint type");
  }
  current.updatedAt=e.at;
 }
 return [...runs.values()];
}
export function appendMonitoringRunCheckpoint(state,event){
 replayMonitoringRunJournal(state);
 need(state.revision<maxEvents,"Run journal capacity exceeded");
 const events=[...state.events,JSON.parse(JSON.stringify(event))];
 const next={schemaVersion:1,revision:events.length,events,checksum:hash(events)};
 replayMonitoringRunJournal(next);return next;
}
async function syncDirectory(path){
 const h=await open(path,"r");try{await h.sync();}finally{await h.close();}
}
export async function initializeMonitoringRunJournal(path){
 const h=await open(path,"wx",0o600);
 try{await h.writeFile(JSON.stringify(newMonitoringRunJournal())+"\n");await h.sync();}finally{await h.close();}
 await syncDirectory(dirname(path));
}

// One trusted persistent filesystem; all runners must cooperate. A stale
// whole-run lock is never stolen. Reconciliation is explicit, not a retry.
export function createMonitoringRunJournal(path){
 const transact=createMonitoringFileTransaction(path),lockPath=path+".run.lock";
 let active=false,writing=false;
 async function read(){
  let snapshot;
  await transact(state=>{replayMonitoringRunJournal(state);snapshot=state;return null;});
  return snapshot;
 }
 async function locked(work){
  need(!active,"Run lease unavailable");
  const lock=await open(lockPath,"wx",0o600);
  try{await syncDirectory(dirname(path));return await work();}
  finally{try{await lock.close();}finally{await unlink(lockPath);await syncDirectory(dirname(path));}}
 }
 async function withRunLease(work){
  return locked(async()=>{
   const current=replayMonitoringRunJournal(await read()).at(-1);
   need(!current||["finished","reconciled"].includes(current.status),"Unresolved monitoring run; reconcile before proceeding");
   active=true;
   try{
    const result=await work();
    const after=replayMonitoringRunJournal(await read()).at(-1);
    need(after?.status==="finished"&&after.runId===result?.runId&&after.runId!==current?.runId,"Terminal checkpoint not confirmed");
    return result;
   }finally{active=false;}
  });
 }
 async function recordCheckpoint(event){
  if(!active||writing||event?.type==="run-reconciled")return false;
  writing=true;
  try{return await transact(state=>appendMonitoringRunCheckpoint(state,event));}
  finally{writing=false;}
 }
 async function reconcile({runId,at,evidenceDigest}){
  return locked(()=>transact(state=>appendMonitoringRunCheckpoint(state,{runId,at,evidenceDigest,type:"run-reconciled"})));
 }
 return {read,withRunLease,recordCheckpoint,reconcile};
}
