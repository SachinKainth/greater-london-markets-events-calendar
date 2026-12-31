// Fixed-window and durable replay tests. No network, actual secrets or
// provider quota assumptions. Legacy histories remain valid.
import assert from "node:assert/strict";
import {normalizePilotWindow,pilotWindowSlot,pilotWindowCeilings,requirePilotWindowBudget,samePilotWindow} from "./sourceMonitoringPilotWindow.js";
import {newMonitoringLeaseState,advanceMonitoringLeaseState,replayMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";
const firstSlot=Date.parse("2026-12-31T18:17:00Z"),interval=12*3600000,grace=45*60000;
const window={firstSlot,slotCount:8,publicationGets:129,publicationPosts:8,privateRequests:953};
const uuid=n=>"aaaaaaaa-aaaa-4aaa-8aaa-"+n.toString(16).padStart(12,"0");
const event=(number,at,pilotWindow=window)=>({type:"acquire",at,holder:"github:"+number+":1",leaseId:uuid(number),pilotWindow});
function acquired(state,e){return advanceMonitoringLeaseState(state,e);}
function released(state,e){return advanceMonitoringLeaseState(state,{type:"release",holder:e.holder,leaseId:e.leaseId,at:e.at});}
function settled(state,e){return released(acquired(state,e),e);}
export function runSyntheticPilotWindow(){
 const results=[];
 const test=(name,fn)=>{fn();results.push(name);};
 test("window-ceilings-exact",()=>{
  assert.deepEqual(pilotWindowCeilings(window),{eligibleSlots:8,ordinarySlots:7,publicationGets:1032,publicationPosts:56,privateRequests:7624,sourceReservations:14});
  assert.deepEqual(pilotWindowCeilings({...window,slotCount:1}),{eligibleSlots:1,ordinarySlots:0,publicationGets:129,publicationPosts:0,privateRequests:953,sourceReservations:0});
 });
 test("window-slot-boundary-and-year-transition",()=>{
  assert.equal(pilotWindowSlot(window,firstSlot).finalDrainOnly,false);
  assert.equal(pilotWindowSlot(window,firstSlot+interval).slot,Date.parse("2027-01-01T06:17:00Z"));
  const last=firstSlot+7*interval;
  assert.equal(pilotWindowSlot(window,last+grace-1).finalDrainOnly,true);
  assert.equal(pilotWindowSlot(window,last).stopAt,last+grace);
  for(const time of [firstSlot-interval,firstSlot+grace,last+grace,last+interval])assert.throws(()=>pilotWindowSlot(window,time),/outside reviewed pilot window/);
 });
 for(const [name,value] of [
  ["missing",null],["extra",{...window,extra:true}],["off-slot",{...window,firstSlot:firstSlot+1}],
  ["zero-slots",{...window,slotCount:0}],["too-many-slots",{...window,slotCount:9}],
  ["fractional",{...window,slotCount:1.5}],["private-cap",{...window,privateRequests:1001}],
  ["public-cap",{...window,publicationGets:1001}],["post-cap",{...window,publicationPosts:9}],
  ["string",{...window,firstSlot:String(firstSlot)}]
 ])test("window-refuses-"+name,()=>assert.throws(()=>normalizePilotWindow(value),/reviewed pilot window/));
 test("window-budget-refuses-increase",()=>{
  assert.deepEqual(requirePilotWindowBudget(window,{gets:129,posts:8},953),window);
  assert.deepEqual(requirePilotWindowBudget(window,{gets:100,posts:4},900),window);
  for(const [gets,posts,priv] of [[130,8,953],[129,9,953],[129,8,954]])assert.throws(()=>requirePilotWindowBudget(window,{gets,posts},priv),/exceeds reviewed pilot window budget/);
 });
 test("window-canonical-comparison",()=>assert.equal(samePilotWindow(window,{privateRequests:953,publicationPosts:8,publicationGets:129,slotCount:8,firstSlot}),true));
 test("window-legacy-preserved-bound-replay",()=>{
  const legacy={type:"acquire",at:firstSlot-1,holder:"legacy:1",leaseId:uuid(999)};
  let state=settled(newMonitoringLeaseState(),legacy);
  const old=JSON.stringify(state.events);
  state=settled(state,event(1,firstSlot));
  state=settled(state,event(2,firstSlot+interval));
  assert.equal(JSON.stringify(state.events.slice(0,2)),old);
  assert.equal(replayMonitoringLeaseState(state),null);
  assert.deepEqual(state.events.filter(e=>e.pilotWindow).map(e=>e.pilotWindow),[window,window]);
 });
 for(const [name,change] of [["extended",{slotCount:8}],["shifted",{firstSlot:firstSlot+interval}],["lowered-caps",{privateRequests:900}],["raised-caps",{publicationGets:130}]]){
  test("window-durable-reject-"+name,()=>{
   const short={...window,slotCount:3},state=settled(newMonitoringLeaseState(),event(1,firstSlot,short));
   assert.throws(()=>acquired(state,event(2,firstSlot+interval,{...short,...change})),/Invalid bound monitoring pilot acquisition/);
  });
 }
 test("window-unbound-acquisition-refused",()=>{
  const state=settled(newMonitoringLeaseState(),event(1,firstSlot));
  const later=event(2,firstSlot+interval);delete later.pilotWindow;
  assert.throws(()=>acquired(state,later),/Unbound acquisition/);
 });
 test("window-same-slot-refused-in-replay",()=>{
  const state=settled(newMonitoringLeaseState(),event(1,firstSlot));
  assert.throws(()=>acquired(state,event(2,firstSlot+1)),/Invalid bound monitoring pilot acquisition/);
  const legacy=event(1,firstSlot);delete legacy.pilotWindow;
  assert.throws(()=>acquired(settled(newMonitoringLeaseState(),legacy),event(2,firstSlot+1)),/Invalid bound monitoring pilot acquisition/);
 });
 test("window-outside-range-refused-in-replay",()=>{
  assert.throws(()=>acquired(newMonitoringLeaseState(),event(1,firstSlot-interval)),/outside reviewed pilot window/);
  assert.throws(()=>acquired(newMonitoringLeaseState(),event(1,firstSlot+8*interval)),/outside reviewed pilot window/);
 });
 test("window-invalid-actor-refused",()=>assert.throws(()=>acquired(newMonitoringLeaseState(),{...event(1,firstSlot),holder:"github:1:2"}),/Invalid bound monitoring pilot acquisition/));
 test("window-final-slot-no-restart",()=>{
  const short={...window,slotCount:1},state=settled(newMonitoringLeaseState(),event(1,firstSlot,short));
  assert.throws(()=>acquired(state,event(2,firstSlot+interval,short)),/outside reviewed pilot window/);
  assert.throws(()=>acquired(state,event(2,firstSlot+interval,window)),/Invalid bound monitoring pilot acquisition/);
 });
 return results;
}
