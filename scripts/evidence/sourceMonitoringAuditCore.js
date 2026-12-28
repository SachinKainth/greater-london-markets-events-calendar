// Node audit composition: transports are explicit capabilities, not global
// fetch or environment credentials. Live bindings are a separate gated change.
import {createSharedMonitoringStore,initialSharedMonitoringFiles,MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {inspectMonitoringRecovery} from "./sourceMonitoringRecoveryReport.js";
import {createMonitoringHealthRunReader} from "./sourceMonitoringHealthRunReader.js";
import {createMonitoringHealthTick} from "./sourceMonitoringHealthSignals.js";

const root="https://api.github.com/repos/SachinKainth/greater-london-markets-events-calendar/";
const journalPaths=new Set(initialSharedMonitoringFiles().map(f=>f.path));
const runList="actions/workflows/source-monitoring.yml/runs";
const adapterToken="internal-audit-adapter";
const healthUrl="https://hc-ping.com/00000000-0000-0000-0000-000000000001";
const heartbeatUrl="https://hc-ping.com/00000000-0000-0000-0000-000000000002";
const need=(ok,message)=>{if(!ok)throw Error(message);};
export const MONITORING_AUDIT_BUDGET=Object.freeze({calendarReads:10,stateReads:14,signals:2,totalReads:24});

function relative(url,options){
 need(typeof url==="string"&&url.startsWith(root)&&options?.method==="GET"&&options.redirect==="error"&&options.body===undefined&&options.headers?.Authorization==="Bearer "+adapterToken,"Disallowed audit read");
 const parsed=new URL(url);
 need(!parsed.hash&&!parsed.username&&!parsed.password,"Invalid audit URL");
 return url.slice(root.length);
}
function calendarEndpoint(endpoint){
 if(/^actions\/runs\/[1-9][0-9]*\/attempts\/[1-9][0-9]*\/jobs\?per_page=100$/.test(endpoint))return true;
 if(!endpoint.startsWith(runList+"?"))return false;
 const q=new URLSearchParams(endpoint.slice(runList.length+1));
 return [...q.keys()].sort().join(",")==="branch,created,event,per_page"&&q.get("branch")==="main"&&q.get("event")==="schedule"&&q.get("per_page")==="20"&&/^>=\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(q.get("created")??"");
}

// The state adapter receives a journal path and fixed ref, NOT the calendar
// repository URL or any bearer credential. Future live bindings must validate
// their separate immutable private repository identity before using these
// capabilities. Placeholder credentials/URLs below never reach the adapters.
export async function runMonitoringAudit({enabled=false,armedAt,clock=Date.now,readCalendar,readState,sendSignal}={}){
 const counts={calendarReads:0,stateReads:0,signals:0};
 if(enabled===false)return {status:"disabled",reason:"not-armed",...counts};
 need(enabled===true&&Number.isSafeInteger(armedAt)&&armedAt>=0&&[clock,readCalendar,readState,sendSignal].every(f=>typeof f==="function"),"Invalid audit controls");
 const calendarFetch=async(url,options)=>{
  const endpoint=relative(url,options);
  need(calendarEndpoint(endpoint)&&counts.calendarReads<MONITORING_AUDIT_BUDGET.calendarReads,"Audit calendar read not permitted");
  counts.calendarReads++;
  return readCalendar({endpoint,signal:options.signal});
 };
 const stateFetch=async(url,options)=>{
  const endpoint=relative(url,options);
  const suffix="?ref="+encodeURIComponent(MONITORING_STATE_BRANCH);
  need(endpoint.startsWith("contents/")&&endpoint.endsWith(suffix),"Audit state read not permitted");
  const path=endpoint.slice("contents/".length,-suffix.length);
  need(journalPaths.has(path)&&counts.stateReads<MONITORING_AUDIT_BUDGET.stateReads,"Audit state read not permitted");
  counts.stateReads++;
  return readState({path,ref:MONITORING_STATE_BRANCH,signal:options.signal});
 };
 const signalFetch=async(url,options)=>{
  need(options?.method==="POST"&&options.redirect==="error"&&Object.keys(options.headers??{}).join(",")==="Content-Type"&&options.headers["Content-Type"]==="text/plain"&&typeof options.body==="string"&&counts.signals<MONITORING_AUDIT_BUDGET.signals,"Audit signal not permitted");
  const kind=url===heartbeatUrl?"heartbeat":url===healthUrl||url===healthUrl+"/fail"?"health":null;
  need(kind!==null&&counts.signals===(kind==="health"?0:1),"Audit signal order invalid");
  counts.signals++;
  return sendSignal({kind,failed:url===healthUrl+"/fail",body:options.body,signal:options.signal});
 };
 const readRecovery=()=>inspectMonitoringRecovery({enabled:true,storage:{token:adapterToken},makeStore:({kind})=>{
  const store=createSharedMonitoringStore({kind,token:adapterToken,fetchImpl:stateFetch});
  return {read:store.read,readForRecovery:store.readForRecovery};
 }});
 const readRuns=({now})=>createMonitoringHealthRunReader({token:adapterToken,clock:()=>now,fetchImpl:calendarFetch})();
 const tick=createMonitoringHealthTick({enabled:true,armedAt,clock,readRuns,readRecovery,healthUrl,heartbeatUrl,fetchImpl:signalFetch});
 try{
  const decision=await tick();
  return {...decision,...counts};
 }catch{
  // Fail closed; do not emit exceptions, request URLs, private journal values,
  // raw provider responses or uncertain retries.
  return {status:"unavailable",reason:"signal-or-audit-unconfirmed",...counts};
 }
}
