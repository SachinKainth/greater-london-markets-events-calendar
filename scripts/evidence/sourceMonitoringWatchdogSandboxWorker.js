// Synthetic isolated Worker: exercises the actual independent watchdog
// composition and bounded GitHub readers without accessing GitHub at all.
// Only separately provisioned sandbox health/heartbeat URLs can receive I/O.
import {root,now,armedAt,syntheticMonitoringRoutes} from "./sourceMonitoringSandboxWireFixtures.js";
import {createIndependentMonitoringWatchdog} from "./sourceMonitoringIndependentWatchdog.js";
import {CPU_REHEARSAL_INTERVAL_MS as interval,cpuRehearsalSlotStart} from "./sourceMonitoringCpuRehearsalWindow.js";
const token="synthetic-no-credential";
const need=(ok,message)=>{if(!ok)throw Error(message);};
const reply=(value,status=200)=>new Response(JSON.stringify(value),{status});
export function createSyntheticMonitoringWatchdog({env={},fetchImpl=globalThis.fetch}={}){
 const enabled=env.SOURCE_MONITORING_SANDBOX_ENABLED;
 need(enabled===undefined||enabled==="false"||enabled==="true","Invalid sandbox activation");
 if(enabled!=="true")return async()=>({status:"disabled",reason:"not-armed"});
 const scenario=env.SOURCE_MONITORING_SANDBOX_SCENARIO;
 const health=env.SOURCE_MONITORING_SANDBOX_HEALTH_URL,heartbeat=env.SOURCE_MONITORING_SANDBOX_HEARTBEAT_URL;
 need(typeof scenario==="string"&&Object.hasOwn(syntheticMonitoringRoutes,scenario),"Unknown synthetic monitoring scenario");
 const routes=syntheticMonitoringRoutes[scenario];
 const syntheticFetch=async(url,options)=>{
  if(typeof url==="string"&&url.startsWith(root)){
   need(options?.method==="GET"&&options.headers?.Authorization==="Bearer "+token&&Object.hasOwn(routes,url),"Unexpected synthetic GitHub request");
   return new Response(routes[url],{status:200});
  }
  need([health,health+"/fail",heartbeat].includes(url)&&options?.method==="POST"&&options.headers?.Authorization===undefined,"Unexpected sandbox external request");
  if(scenario==="signal-unavailable")return reply({},503);
  return fetchImpl(url,options);
 };
 return createIndependentMonitoringWatchdog({env:{
  SOURCE_MONITORING_WATCHDOG_ENABLED:"true",SOURCE_MONITORING_WATCHDOG_EXPECTED:"calendar-source-monitoring-pilot",SOURCE_MONITORING_WATCHDOG_ARMED_AT:armedAt,
  SOURCE_MONITORING_WATCHDOG_READ_TOKEN:token,SOURCE_MONITORING_WATCHDOG_HEALTH_URL:health,SOURCE_MONITORING_WATCHDOG_HEARTBEAT_URL:heartbeat
 },clock:()=>now,fetchImpl:syntheticFetch});
}
// Four scheduled samples (two healthy, two loaded) with all external I/O
// replaced by in-memory responses. Expiry stops the work, not the cron;
// the temporary Worker must still be removed by the operator after the drill.
const cpuScenarios=["healthy","loaded","healthy","loaded"];
const cpuHealth="https://hc-ping.com/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";
const cpuHeartbeat="https://hc-ping.com/bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb";
const cpuDisabled=reason=>({status:"disabled",reason,scenario:null,mockSignalPosts:0,externalRequests:0});
export async function runCpuOnlyMonitoringWatchdog({env={},scheduledTime,clock=Date.now}={}){
 need(env.SOURCE_MONITORING_SANDBOX_CPU_ONLY==="true","CPU-only rehearsal not selected");
 const enabled=env.SOURCE_MONITORING_SANDBOX_ENABLED;
 need(enabled===undefined||enabled==="false"||enabled==="true","Invalid sandbox activation");
 if(enabled!=="true")return cpuDisabled("not-armed");
 need(env.SOURCE_MONITORING_SANDBOX_HEALTH_URL===undefined&&env.SOURCE_MONITORING_SANDBOX_HEARTBEAT_URL===undefined,"CPU-only rehearsal must not receive provider credentials");
 const startText=env.SOURCE_MONITORING_SANDBOX_CPU_START_UTC,start=Date.parse(startText);
 const actual=clock();
 need(typeof startText==="string"&&Number.isSafeInteger(start)&&start>=0&&start%interval===0&&new Date(start).toISOString()===startText,"Invalid CPU-only rehearsal start");
 const slotStart=cpuRehearsalSlotStart(scheduledTime);
 need(slotStart!==null&&Number.isSafeInteger(actual)&&actual>=0,"Invalid scheduled rehearsal time");
 const end=start+cpuScenarios.length*interval;
 if(slotStart<start||slotStart>=end||actual<scheduledTime||actual>=slotStart+interval||actual>=end)
  return cpuDisabled("outside-cpu-rehearsal-window");
 const scenario=cpuScenarios[(slotStart-start)/interval];
 const posts=[];
 const result=await createSyntheticMonitoringWatchdog({
  env:{SOURCE_MONITORING_SANDBOX_ENABLED:"true",SOURCE_MONITORING_SANDBOX_SCENARIO:scenario,
   SOURCE_MONITORING_SANDBOX_HEALTH_URL:cpuHealth,SOURCE_MONITORING_SANDBOX_HEARTBEAT_URL:cpuHeartbeat},
  fetchImpl:async(url,options)=>{
   need(options?.method==="POST"&&options.headers?.Authorization===undefined&&posts.length<2&&url===[cpuHealth,cpuHeartbeat][posts.length],"Unexpected CPU-only mock signal");
   posts.push(url);
   return new Response("OK",{status:200});
  }
 })();
 need(result.status==="healthy"&&result.reason==="scheduled-operation-confirmed"&&posts.length===2,"CPU-only workload not confirmed");
 return {...result,scenario,scheduledTime:slotStart,controllerScheduledTime:scheduledTime,mockSignalPosts:posts.length,externalRequests:0};
}
export default {
 async scheduled(controller,env){
  need(controller?.cron==="*/15 * * * *","Unexpected synthetic monitoring schedule");
  try{
   const mode=env?.SOURCE_MONITORING_SANDBOX_CPU_ONLY;
   need(mode===undefined||mode==="false"||mode==="true","Invalid CPU-only rehearsal mode");
   if(mode==="true"){
    const report=await runCpuOnlyMonitoringWatchdog({env,scheduledTime:controller.scheduledTime});
    console.log("CPU-only source-monitoring watchdog:",report.scenario??"none",report.status,report.reason,report.scheduledTime??null,report.mockSignalPosts,report.controllerScheduledTime??null);
    return report;
   }
   const result=await createSyntheticMonitoringWatchdog({env})();
   console.log("Synthetic source-monitoring watchdog:",result.status,result.reason);
   return result;
  }catch{throw Error("Synthetic source-monitoring watchdog tick failed");}
 }
};
