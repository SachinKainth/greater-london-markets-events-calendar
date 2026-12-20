/** @jest-environment node */
import {readFileSync} from "node:fs";
import worker,{createSyntheticMonitoringWatchdog,runCpuOnlyMonitoringWatchdog} from "../scripts/evidence/sourceMonitoringWatchdogSandboxWorker.js";
const health="https://hc-ping.com/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",heartbeat="https://hc-ping.com/bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb";
const env={SOURCE_MONITORING_SANDBOX_ENABLED:"true",SOURCE_MONITORING_SANDBOX_HEALTH_URL:health,SOURCE_MONITORING_SANDBOX_HEARTBEAT_URL:heartbeat};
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
  expect(result).toEqual({status:"healthy",reason:"scheduled-operation-confirmed",scenario,scheduledTime,mockSignalPosts:2,externalRequests:0});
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
test("CPU-only mode rejects provider secrets, malformed windows, and non-quarter-hour invocations",async()=>{
 const invoke=(env,scheduledTime=cpuStart)=>runCpuOnlyMonitoringWatchdog({env,scheduledTime,clock:()=>cpuStart});
 await expect(invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_HEALTH_URL:health})).rejects.toThrow("must not receive provider credentials");
 await expect(invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_HEARTBEAT_URL:heartbeat})).rejects.toThrow("must not receive provider credentials");
 await expect(invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_CPU_START_UTC:"2026-12-20T20:01:00.000Z"})).rejects.toThrow("Invalid CPU-only rehearsal start");
 await expect(invoke(cpuEnv,cpuStart+1)).rejects.toThrow("Invalid scheduled rehearsal time");
 await expect(invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_CPU_ONLY:"false"})).rejects.toThrow("CPU-only rehearsal not selected");
 expect(await invoke({...cpuEnv,SOURCE_MONITORING_SANDBOX_ENABLED:"false"})).toEqual({status:"disabled",reason:"not-armed",scenario:null,mockSignalPosts:0,externalRequests:0});
});
test("scheduled Worker routes CPU-only mode without provider calls",async()=>{
 const clock=jest.spyOn(Date,"now").mockReturnValue(cpuStart+1000);
 const fetchSpy=jest.spyOn(globalThis,"fetch").mockRejectedValue(new Error("Unexpected network"));
 try{
  expect(await worker.scheduled({cron:"*/15 * * * *",scheduledTime:cpuStart},cpuEnv)).toMatchObject({status:"healthy",scenario:"healthy",externalRequests:0});
  expect(fetchSpy).not.toHaveBeenCalled();
 }finally{clock.mockRestore();fetchSpy.mockRestore();}
});
