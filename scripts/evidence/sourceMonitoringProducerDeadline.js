// Hosted invocation wall-clock envelope. The ordinary work deadline is
// deliberately earlier than the hard deadline so only a successful lease
// owner's exact settlement can use the remaining time. Never extend a permit.
export const PRODUCER_TIME_LIMITS=Object.freeze({ordinaryMs:10*60*1000,settlementMs:5*60*1000,providerMs:15000,sourceMs:20000,casDelayMs:3750});
const valid=value=>Number.isSafeInteger(value)&&value>=0;
const need=(ok,message)=>{if(!ok)throw Error(message);};
export function createProducerDeadline({startedAt,stopAt,clock=Date.now}={}){
 const limits=PRODUCER_TIME_LIMITS;
 need(typeof clock==="function"&&valid(startedAt)&&valid(stopAt)&&valid(startedAt+limits.ordinaryMs+limits.settlementMs),"Invalid producer execution deadline");
 const hardEnd=Math.min(stopAt,startedAt+limits.ordinaryMs+limits.settlementMs);
 const ordinaryEnd=hardEnd-limits.settlementMs;
 let previous=startedAt,invalidClock=false;
 function time(settling=false,requiredMs=1){
  const now=clock();
  if(!valid(now)||now<previous)invalidClock=true;
  if(!invalidClock)previous=now;
  need(!invalidClock&&valid(requiredMs)&&requiredMs>0&&now<=((settling?hardEnd:ordinaryEnd)-requiredMs),"Producer execution deadline unavailable");
  return now;
 }
 function signal(settling=false,existing){
  const now=time(settling),remaining=(settling?hardEnd:ordinaryEnd)-now;
  const timeout=AbortSignal.timeout(Math.min(limits.providerMs,remaining));
  const combined=existing?AbortSignal.any([existing,timeout]):timeout;
  need(!combined.aborted,"Producer execution deadline unavailable");
  return combined;
 }
 time(false);
 return Object.freeze({time,signal});
}
