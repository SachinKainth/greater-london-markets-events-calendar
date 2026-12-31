// Fixed, reviewable hosted pilot envelope. No clock, Git, environment or
// network access. A confirmed lease binds the complete envelope permanently.
import {MONITORING_HEALTH_LIMITS} from "./sourceMonitoringHealthPolicy.js";
const minute=60000,hour=60*minute,day=24*hour,interval=12*hour;
export const PILOT_WINDOW_LIMITS=Object.freeze({slots:8,publicationGets:1000,publicationPosts:8,privateRequests:1000});
const time=t=>Number.isSafeInteger(t)&&t>=0&&t<=8640000000000000;
const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const need=(ok,message)=>{if(!ok)throw Error(message);};
export function producerSlotAt(now){
 if(!time(now))return null;
 const today=Math.floor(now/day)*day;
 return [today+6*hour+17*minute,today+18*hour+17*minute].find(slot=>now>=slot&&now<slot+MONITORING_HEALTH_LIMITS.scheduleGraceMs)??null;
}
export function normalizePilotWindow(value){
 const max=PILOT_WINDOW_LIMITS;
 need(value&&Object.keys(value).sort().join(",")==="firstSlot,privateRequests,publicationGets,publicationPosts,slotCount"&&
  time(value.firstSlot)&&producerSlotAt(value.firstSlot)===value.firstSlot&&int(value.slotCount,1,max.slots)&&
  time(value.firstSlot+(value.slotCount-1)*interval+MONITORING_HEALTH_LIMITS.scheduleGraceMs)&&
  int(value.publicationGets,1,max.publicationGets)&&int(value.publicationPosts,0,max.publicationPosts)&&int(value.privateRequests,1,max.privateRequests),"Missing or invalid reviewed pilot window");
 return Object.freeze({firstSlot:value.firstSlot,slotCount:value.slotCount,publicationGets:value.publicationGets,publicationPosts:value.publicationPosts,privateRequests:value.privateRequests});
}
export function pilotWindowSlot(value,now){
 const window=normalizePilotWindow(value),slot=producerSlotAt(now),lastSlot=window.firstSlot+(window.slotCount-1)*interval;
 need(slot!==null&&slot>=window.firstSlot&&slot<=lastSlot&&(slot-window.firstSlot)%interval===0,"Producer outside reviewed pilot window");
 return Object.freeze({slot,lastSlot,stopAt:lastSlot+MONITORING_HEALTH_LIMITS.scheduleGraceMs,finalDrainOnly:slot===lastSlot});
}
export function samePilotWindow(a,b){
 return JSON.stringify(normalizePilotWindow(a))===JSON.stringify(normalizePilotWindow(b));
}
export function requirePilotWindowBudget(value,budget,privateRequestLimit){
 const window=normalizePilotWindow(value);
 need(int(budget?.gets,1,window.publicationGets)&&int(budget?.posts,0,window.publicationPosts)&&int(privateRequestLimit,1,window.privateRequests),"Producer exceeds reviewed pilot window budget");
 return window;
}
// Conservative ceilings for confirmed acquired work. Pre-acquisition
// failures, duplicate runner starts, provider/account quotas and operator
// work are separate, and are not represented as a finite reservation here.
export function pilotWindowCeilings(value){
 const w=normalizePilotWindow(value),ordinary=w.slotCount-1;
 return Object.freeze({eligibleSlots:w.slotCount,ordinarySlots:ordinary,publicationGets:w.slotCount*w.publicationGets,publicationPosts:ordinary*w.publicationPosts,privateRequests:w.slotCount*w.privateRequests,sourceReservations:ordinary*2});
}
