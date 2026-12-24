/** @jest-environment node */
import {readFileSync} from "node:fs";
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import worker,{createSyntheticMonitoringWatchdog,runCpuOnlyMonitoringWatchdog} from "../scripts/evidence/sourceMonitoringWatchdogSandboxWorker.js";
import {renderSyntheticMonitoringFixtures} from "../scripts/evidence/sourceMonitoringSandboxFixtureBuilder.js";
const health="https://hc-ping.com/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",heartbeat="https://hc-ping.com/bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb";
const env={SOURCE_MONITORING_SANDBOX_ENABLED:"true",SOURCE_MONITORING_SANDBOX_HEALTH_URL:health,SOURCE_MONITORING_SANDBOX_HEARTBEAT_URL:heartbeat};
test("checked-in provider wire fixtures exactly match regenerated current schema",()=>{
 expect(readFileSync("scripts/evidence/sourceMonitoringSandboxWireFixtures.js","utf8")).toBe(renderSyntheticMonitoringFixtures());
});
test.each(["__proto__","constructor","unknown",["healthy"],null])("rejects unknown synthetic scenario %p",scenario=>{
 expect(()=>createSyntheticMonitoringWatchdog({env:{...env,SOURCE_MONITORING_SANDBOX_SCENARIO:scenario}})).toThrow("Unknown synthetic monitoring scenario");
});
test.each([
 ["healthy","healthy","scheduled-operation-confirmed"],["loaded","healthy","scheduled-operation-confirmed"],
 ["missed","alert","scheduled-run-missed"],["cancelled","alert","workflow-cancelled"],
 ["invalid-journal","alert","journal-evidence-unavailable"],["stalled","alert","lease-stalled"]
])("synthetic %s exercises actual watchdog and only sandbox signals",async(scenario,status,reason)=>{
 const fetchImpl=jest.fn(async(url,options)=>{
  expect([health,health+"/fail",heartbeat]).toContain(url);
  expect(options.method).toBe("POST");expect(options.headers.Authorization).toBeUndefined();
  return new Response("OK",{status:200});
 });
 const tick=createSyntheticMonitoringWatchdog({env:{...env,SOURCE_MONITORING_SANDBOX_SCENARIO:scenario},fetchImpl});
 expect(await tick()).toEqual({status,reason});
 expect(fetchImpl.mock.calls.map(c=>c[0])).toEqual([health+(status==="alert"?"/fail":""),heartbeat]);
});
test("loaded mock provider serves complete identical bytes through fresh responses on both sweeps",async()=>{
 const Original=globalThis.Response,reads=[];
 const spy=jest.spyOn(globalThis,"Response").mockImplementation(function(body,options){
  const response=new Original(body,options);
  if(typeof body==="string"&&body.startsWith('{"type":"file"'))reads.push({body,response});
  return response;
 });
 try{
  const tick=createSyntheticMonitoringWatchdog({env:{...env,SOURCE_MONITORING_SANDBOX_SCENARIO:"loaded"},fetchImpl:async()=>new Original("OK")});
  expect(await tick()).toEqual({status:"healthy",reason:"scheduled-operation-confirmed"});
  expect(reads).toHaveLength(14);
  expect(reads.slice(7).map(r=>r.body)).toEqual(reads.slice(0,7).map(r=>r.body));
  expect(new Set(reads.map(r=>r.response)).size).toBe(14);
  const states=reads.slice(0,7).map(({body})=>{
   const file=JSON.parse(body),bytes=Buffer.from(file.content,"base64");
   expect(bytes.length).toBe(file.size);
   expect(createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")).toBe(file.sha);
   return JSON.parse(bytes.toString("utf8"));
  });
  const requests=states.find(s=>s.kind==="requests").journal,runs=states.find(s=>s.kind==="runs").journal;
  expect(requests.revision).toBe(1000);
  expect(requests.state.rows).toHaveLength(1000);
  expect(runs.revision).toBe(1460);
  expect(runs.events.filter(e=>e.type==="run-started")).toHaveLength(730);
  expect(runs.events.filter(e=>e.type==="run-finished")).toHaveLength(730);
 }finally{spy.mockRestore();}
});
test("injected signal outage withholds heartbeat without external calls",async()=>{
 const fetchImpl=jest.fn();
 const tick=createSyntheticMonitoringWatchdog({env:{...env,SOURCE_MONITORING_SANDBOX_SCENARIO:"signal-unavailable"},fetchImpl});
 await expect(tick()).rejects.toThrow("signal unconfirmed");
 expect(fetchImpl).not.toHaveBeenCalled();
});
test("isolated configuration disabled and without public handler",async()=>{
 const config=JSON.parse(readFileSync("scripts/evidence/source-monitoring-watchdog-sandbox.wrangler.jsonc","utf8"));
 expect(config.name).toBe("calendar-source-monitoring-watchdog-sandbox");
 expect(config.vars.SOURCE_MONITORING_SANDBOX_ENABLED).toBe("false");
 expect(config.workers_dev).toBe(false);expect(config.preview_urls).toBe(false);
 expect(config.triggers.crons).toEqual(["*/15 * * * *"]);
 expect(worker.fetch).toBeUndefined();
 for(const key of ["routes","assets","services","kv_namespaces","d1_databases","r2_buckets"])expect(config).not.toHaveProperty(key);
 const fetchImpl=jest.fn();
 expect(await createSyntheticMonitoringWatchdog({env:config.vars,fetchImpl})()).toEqual({status:"disabled",reason:"not-armed"});
 expect(fetchImpl).not.toHaveBeenCalled();
 await expect(worker.scheduled({cron:"* * * * *"},config.vars)).rejects.toThrow("Unexpected synthetic monitoring schedule");
});

const cpuStart=Date.parse("2026-12-20T20:00:00.000Z"),cpuInterval=15*60*1000;
const cpuEnv={SOURCE_MONITORING_SANDBOX_ENABLED:"true",SOURCE_MONITORING_SANDBOX_CPU_ONLY:"true",SOURCE_MONITORING_SANDBOX_CPU_START_UTC:new Date(cpuStart).toISOString()};
test.each([[0,"healthy"],[1,"loaded"],[2,"healthy"],[3,"loaded"]])("CPU-only slot %i exercises the %s fixture with no network",async(slot,scenario)=>{
 const scheduledTime=cpuStart+slot*cpuInterval;
 const fetchSpy=jest.spyOn(globalThis,"fetch").mockRejectedValue(new Error("Unexpected network"));
 try{
  const result=await runCpuOnlyMonitoringWatchdog({env:cpuEnv,scheduledTime,clock:()=>scheduledTime+1000});
  expect(result).toEqual({status:"healthy",reason:"scheduled-operation-confirmed",scenario,scheduledTime,controllerScheduledTime:scheduledTime,mockSignalPosts:2,externalRequests:0});
  expect(fetchSpy).not.toHaveBeenCalled();
 }finally{fetchSpy.mockRestore();}
});
test.each([[-1,-1],[4,4],[0,1],[0,-1]])("CPU-only expired, early or late invocations (%i/%i) do no work",async(slot,actual)=>{
 const fetchSpy=jest.spyOn(globalThis,"fetch").mockRejectedValue(new Error("Unexpected network"));
 try{
  expect(await runCpuOnlyMonitoringWatchdog({env:cpuEnv,scheduledTime:cpuStart+slot*cpuInterval,clock:()=>cpuStart+actual*cpuInterval})).toEqual({status:"disabled",reason:"outside-cpu-rehearsal-window",scenario:null,mockSignalPosts:0,externalRequests:0});
  expect(fetchSpy).not.toHaveBeenCalled();
 }finally{fetchSpy.mockRestore();}
});
test("CPU-only mode rejects provider secrets, malformed windows, and timestamps outside the first minute",async()=>{
 const invoke=(env,scheduledTime=cpuStart)=>runCpuOnlyMonitoringWatchdog({env,scheduledTime,clock:()=>cpuStart});
 await expect(invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_HEALTH_URL:health})).rejects.toThrow("must not receive provider credentials");
 await expect(invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_HEARTBEAT_URL:heartbeat})).rejects.toThrow("must not receive provider credentials");
 await expect(invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_CPU_START_UTC:"2026-12-20T20:01:00.000Z"})).rejects.toThrow("Invalid CPU-only rehearsal start");
 await expect(invoke(cpuEnv,cpuStart+60000)).rejects.toThrow("Invalid scheduled rehearsal time");
 await expect(invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_CPU_ONLY:"false"})).rejects.toThrow("CPU-only rehearsal not selected");
 expect(await invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_ENABLED:"false"})).toEqual({status:"disabled",reason:"not-armed",scenario:null,mockSignalPosts:0,externalRequests:0});
});
test("scheduled Worker routes CPU-only mode with provider-shaped timestamps without provider calls",async()=>{
 const clock=jest.spyOn(Date,"now").mockReturnValue(cpuStart+34811);
 const fetchSpy=jest.spyOn(globalThis,"fetch").mockRejectedValue(new Error("Unexpected network"));
 try{
  expect(await worker.scheduled({cron:"*/15 * * * *",scheduledTime:cpuStart+34000},cpuEnv)).toMatchObject({status:"healthy",scenario:"healthy",scheduledTime:cpuStart,controllerScheduledTime:cpuStart+34000,externalRequests:0});
  expect(fetchSpy).not.toHaveBeenCalled();
 }finally{clock.mockRestore();fetchSpy.mockRestore();}
});
test.each([[0,34000,"healthy"],[1,34000,"loaded"],[2,59999,"healthy"],[3,34000,"loaded"]])("CPU-only delayed controller slot %i offset %i stays bounded",async(slot,offset,scenario)=>{
 const scheduledTime=cpuStart+slot*cpuInterval;
 const controllerScheduledTime=scheduledTime+offset;
 const result=await runCpuOnlyMonitoringWatchdog({env:cpuEnv,scheduledTime:controllerScheduledTime,clock:()=>controllerScheduledTime+1});
 expect(result).toMatchObject({status:"healthy",scenario,scheduledTime,controllerScheduledTime,mockSignalPosts:2,externalRequests:0});
});
test.each([[-1,34000,-1,35000],[4,34000,4,35000],[0,34000,1,0],[0,34000,0,33000]])("shifted pre-window, expired or stale delivery (%i/%i/%i/%i) does no work",async(slot,offset,actualSlot,actualOffset)=>{
 expect(await runCpuOnlyMonitoringWatchdog({env:cpuEnv,scheduledTime:cpuStart+slot*cpuInterval+offset,clock:()=>cpuStart+actualSlot*cpuInterval+actualOffset})).toMatchObject({status:"disabled",mockSignalPosts:0,externalRequests:0});
});
