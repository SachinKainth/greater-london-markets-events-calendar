// Offline controller contract for a minimal first pilot. No provider API,
// credentials, scheduler, workflow trigger, or durable backend is wired here.
import {normalizePilotWindow,pilotWindowSlot,samePilotWindow} from "../evidence/sourceMonitoringPilotWindow.js";

const need=(ok,message)=>{if(!ok)throw Error(message);};
const fields=(value,keys)=>value&&Object.keys(value).sort().join(",")===keys;
const count=(n,min=0)=>Number.isSafeInteger(n)&&n>=min&&n<=10000;

// activationSha identifies the immutable reviewed plan, not necessarily
// the current main commit after an approved observation-only merge.
function normalizePlan(plan){
 need(fields(plan,"activationSha,window")&&typeof plan.activationSha==="string"&&/^[a-f0-9]{40}$/.test(plan.activationSha),"Missing exact launch plan");
 const window=normalizePilotWindow(plan.window);
 need(window.slotCount===2,"First launch plan requires exactly one ordinary and one final drain slot");
 return Object.freeze({activationSha:plan.activationSha,window});
}

export function newLaunchLedger(plan){
 return Object.freeze({schemaVersion:1,plan:normalizePlan(plan),stopped:false,reservations:Object.freeze([])});
}

function validatedLedger(value,plan){
 const expected=normalizePlan(plan);
 need(fields(value,"plan,reservations,schemaVersion,stopped")&&value.schemaVersion===1&&typeof value.stopped==="boolean"&&
  value.plan?.activationSha===expected.activationSha&&samePilotWindow(value.plan.window,expected.window)&&Array.isArray(value.reservations)&&value.reservations.length<=2,"Launch ledger unavailable or mismatched");
 normalizePlan(value.plan);
 const records=value.reservations.map((r,i)=>{
  need(fields(r,"kind,reservedAt,slot")&&Number.isSafeInteger(r.reservedAt),"Invalid launch reservation");
  const eligible=pilotWindowSlot(expected.window,r.reservedAt);
  need(r.slot===eligible.slot&&r.kind===(eligible.finalDrainOnly?"drain":"ordinary")&&
   r.kind===(i===0?"ordinary":"drain"),"Invalid launch reservation order");
  return Object.freeze({...r});
 });
 return Object.freeze({schemaVersion:1,plan:expected,stopped:value.stopped,reservations:Object.freeze(records)});
}

// Pure append-only transition. The final slot is useful only after an
// ordinary reservation and independent terminal/no-run confirmation. A stop
// prevents later reservations; an already-reserved effect still needs drain.
export function planLaunchReservation({ledger,plan,now,previousTerminal=false}){
 const state=validatedLedger(ledger,plan);
 if(state.stopped)return null;
 const eligible=pilotWindowSlot(state.plan.window,now);
 if(state.reservations.some(r=>r.slot===eligible.slot))return null;
 if(eligible.finalDrainOnly&&(state.reservations.length!==1||previousTerminal!==true))return null;
 if(!eligible.finalDrainOnly&&state.reservations.length!==0)return null;
 const reservation=Object.freeze({slot:eligible.slot,reservedAt:now,kind:eligible.finalDrainOnly?"drain":"ordinary"});
 return Object.freeze({reservation,next:Object.freeze({...state,reservations:Object.freeze([...state.reservations,reservation])})});
}

export function stopLaunchReservations({ledger,plan}){
 const state=validatedLedger(ledger,plan);
 return Object.freeze({...state,stopped:true});
}

// Contract: the actual host must implement durable, linearizable CAS on an
// independently provisioned singleton ledger; never recreate a missing ledger.
// Only a positive commit acknowledgement allows the one external attempt.
// Unknown CAS/dispatch outcomes are never retried. A reserved slot is spent
// even if time expires, the process crashes, or the provider refuses submission.
// Account headroom, terminal proof, actor identity, and dispatch API semantics
// remain independent host gates. This helper has no operational bindings.
export async function attemptReservedLaunch({plan,read,compareAndSet,submit,clock,previousTerminal=false}){
 let decision,prior,now,expected;
 try{
  expected=normalizePlan(plan);
  prior=await read();
  need(prior&&typeof prior.version==="string"&&prior.version.length>0,"Launch ledger version unavailable");
  now=clock();
  decision=planLaunchReservation({ledger:prior.ledger,plan:expected,now,previousTerminal});
  if(!decision)return "refused";
  if(await compareAndSet(prior.version,decision.next)!==true)return "reservation-unconfirmed";
 }catch{return "reservation-unconfirmed";}
 try{
  const fresh=clock();
  if(fresh<now||pilotWindowSlot(expected.window,fresh).slot!==decision.reservation.slot)return "reserved-not-submitted";
 }catch{return "reserved-not-submitted";}
 try{
  return await submit(decision.reservation)===true?"submission-acknowledged":"submission-uncertain";
 }catch{return "submission-uncertain";}
}

// Conditional demand calculator, NOT provider admission or entitlement. All
// attempt counts must be supplied, including repeats/duplicates. It excludes
// activation, shutdown, independent auditor and unrelated account work.
export function downstreamPilotDemand(attempts){
 need(fields(attempts,"cloudflareBuilds,mainAttempts,prAttempts,producerStarts")&&
  count(attempts.producerStarts,2)&&count(attempts.prAttempts,1)&&count(attempts.mainAttempts,1)&&count(attempts.cloudflareBuilds),"Unknown or invalid downstream attempt counts");
 const {producerStarts,prAttempts,mainAttempts,cloudflareBuilds}=attempts;
 const reportRawBytes=(prAttempts+mainAttempts)*64*1024*1024;
 const pagesRawBytes=mainAttempts*900000000;
 return Object.freeze({githubJobMinutes:producerStarts*20+prAttempts*40+mainAttempts*55,
  cloudflareBuildMinutes:cloudflareBuilds*20,reportRawBytes,pagesRawBytes,
  rawArtifactByteDays:reportRawBytes*14+pagesRawBytes});
}
