import assert from "node:assert/strict";
import {test} from "node:test";
import {attemptReservedLaunch,downstreamPilotDemand,newLaunchLedger,planLaunchReservation,stopLaunchReservations} from "./source-monitoring-launch-plan.mjs";

const start=Date.parse("2027-01-02T06:17:00Z");
const interval=12*3600000,grace=45*60000;
const plan={activationSha:"a".repeat(40),window:{firstSlot:start,slotCount:2,publicationGets:129,publicationPosts:4,privateRequests:953}};
const initial=()=>newLaunchLedger(plan);
function fakeStore(ledger=initial()){
 let current=ledger,version=0;
 return {
  read:async()=>({ledger:current,version:String(version)}),
  compareAndSet:async(prior,next)=>{
   if(prior!==String(version))return false;
   current=next;version++;return true;
  },
  state:()=>current
 };
}
const ordinary=()=>planLaunchReservation({ledger:initial(),plan,now:start}).next;

test("one ordinary then one terminal-verified drain slot",()=>{
 const first=ordinary();
 assert.equal(first.reservations.length,1);
 assert.equal(planLaunchReservation({ledger:first,plan,now:start+1}),null);
 assert.equal(planLaunchReservation({ledger:first,plan,now:start+interval}),null);
 assert.equal(planLaunchReservation({ledger:initial(),plan,now:start+interval,previousTerminal:true}),null);
 const drain=planLaunchReservation({ledger:first,plan,now:start+interval,previousTerminal:true});
 assert.equal(drain.reservation.kind,"drain");
 assert.equal(drain.next.reservations.length,2);
 assert.equal(planLaunchReservation({ledger:drain.next,plan,now:start+interval+1,previousTerminal:true}),null);
 assert.throws(()=>planLaunchReservation({ledger:drain.next,plan,now:start+2*interval,previousTerminal:true}));
});
test("missing, shifted, changed, expired and malformed ledger refused",()=>{
 for(const bad of [null,{...initial(),reservations:[{slot:start,reservedAt:start,kind:"drain"}]},
  {...initial(),schemaVersion:2},{...initial(),plan:{...plan,activationSha:"b".repeat(40)}},
  {...initial(),plan:{...plan,window:{...plan.window,firstSlot:start+interval}}}]){
  assert.throws(()=>planLaunchReservation({ledger:bad,plan,now:start}));
 }
 assert.throws(()=>newLaunchLedger({...plan,window:{...plan.window,slotCount:3}}));
 assert.throws(()=>planLaunchReservation({ledger:initial(),plan,now:start+grace}));
});
test("stop latch prevents new reservation",()=>{
 const stopped=stopLaunchReservations({ledger:ordinary(),plan});
 assert.equal(stopped.reservations.length,1);
 assert.equal(planLaunchReservation({ledger:stopped,plan,now:start+interval,previousTerminal:true}),null);
});
test("concurrent duplicate contenders emit exactly one attempt",async()=>{
 const store=fakeStore();let sent=0;
 const operation={...store,plan,clock:()=>start,submit:async()=>{sent++;return true;}};
 const results=await Promise.all([attemptReservedLaunch(operation),attemptReservedLaunch(operation)]);
 assert.equal(results.filter(r=>r==="submission-acknowledged").length,1);
 assert.equal(sent,1);
 assert.equal(store.state().reservations.length,1);
});
test("lost CAS acknowledgement never submits or restores the slot",async()=>{
 const store=fakeStore();let sent=0;
 const result=await attemptReservedLaunch({...store,plan,clock:()=>start,
  compareAndSet:async(...args)=>{await store.compareAndSet(...args);throw Error("lost acknowledgement");},
  submit:async()=>{sent++;return true;}});
 assert.equal(result,"reservation-unconfirmed");
 assert.equal(await attemptReservedLaunch({...store,plan,clock:()=>start,submit:async()=>{sent++;return true;}}),"refused");
 assert.equal(sent,0);
});
test("lost dispatch acknowledgement consumes attempt permanently",async()=>{
 const store=fakeStore();let sent=0;
 const operation={...store,plan,clock:()=>start,submit:async()=>{sent++;throw Error("unknown");}};
 assert.equal(await attemptReservedLaunch(operation),"submission-uncertain");
 assert.equal(await attemptReservedLaunch(operation),"refused");
 assert.equal(sent,1);
 assert.equal(await attemptReservedLaunch({...operation,clock:()=>start+interval}),"refused");
});
test("expiry or clock regression after reserve never submits",async()=>{
 for(const next of [start-1,start+grace]){
  const store=fakeStore();let calls=0,sent=0;
  assert.equal(await attemptReservedLaunch({...store,plan,clock:()=>calls++===0?start:next,submit:async()=>{sent++;return true;}}),"reserved-not-submitted");
  assert.equal(sent,0);
  assert.equal(store.state().reservations.length,1);
 }
});
test("conditional demand includes every supplied attempt",()=>{
 const example=downstreamPilotDemand({producerStarts:2,prAttempts:1,mainAttempts:1,cloudflareBuilds:2});
 assert.deepEqual(example,{githubJobMinutes:135,cloudflareBuildMinutes:40,
  reportRawBytes:134217728,pagesRawBytes:900000000,rawArtifactByteDays:2779048192});
 const retries=downstreamPilotDemand({producerStarts:3,prAttempts:51,mainAttempts:51,cloudflareBuilds:3});
 assert.equal(retries.githubJobMinutes,4905);
 assert.equal(retries.cloudflareBuildMinutes,60);
 for(const counts of [
  {producerStarts:2,prAttempts:1,mainAttempts:1},
  {producerStarts:2,prAttempts:1,mainAttempts:1,cloudflareBuilds:null},
  {producerStarts:1,prAttempts:1,mainAttempts:1,cloudflareBuilds:2},
  {producerStarts:2,prAttempts:0,mainAttempts:1,cloudflareBuilds:2}
 ])assert.throws(()=>downstreamPilotDemand(counts));
});
test("missing ledger version or denied CAS cannot emit a launch",async()=>{
 let sent=0;
 const operation={plan,clock:()=>start,submit:async()=>{sent++;return true;}};
 assert.equal(await attemptReservedLaunch({...operation,read:async()=>({ledger:initial()}),compareAndSet:async()=>true}),"reservation-unconfirmed");
 assert.equal(await attemptReservedLaunch({...operation,read:async()=>({ledger:initial(),version:"0"}),compareAndSet:async()=>false}),"reservation-unconfirmed");
 assert.equal(sent,0);
});
test("provider refusal spends slot; confirmed terminal evidence permits drain only",async()=>{
 const store=fakeStore();const attempted=[];
 const operation={...store,plan,clock:()=>start,submit:async r=>{attempted.push(r.kind);return false;}};
 assert.equal(await attemptReservedLaunch(operation),"submission-uncertain");
 assert.equal(await attemptReservedLaunch(operation),"refused");
 assert.equal(await attemptReservedLaunch({...operation,clock:()=>start+interval,previousTerminal:true}),"submission-uncertain");
 assert.deepEqual(attempted,["ordinary","drain"]);
 assert.equal(await attemptReservedLaunch({...operation,clock:()=>start+interval,previousTerminal:true}),"refused");
});
