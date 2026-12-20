/** @jest-environment node */
import {readFileSync} from "node:fs";
import {TARGET,CONFIG,INVENTORY,SCRIPT,checkConfig,rehearsalWindow,checkDispatch,checkInventory,parseDeployRecord,confirmDeployment,stopSchedule,createApi,classifyWranglerResult,pinnedVersionConfirmed} from "../scripts/ci/sourceMonitoringCpuRehearsalControl.js";

const version="a1234567-abcd-1234-abcd-0123456789ab",other="b1234567-abcd-1234-abcd-0123456789ab",commit="c".repeat(40);
const cfg=JSON.parse(readFileSync(CONFIG,"utf8"));
const inventory=names=>({result:names.map(name=>({name})),result_info:{total_count:names.length,page:1}});
const schedules=crons=>({result:{schedules:crons.map(cron=>({cron}))}});
const active=v=>({result:{deployments:[{versions:[{version_id:v,percentage:100}]}]}});
const dispatch={GITHUB_ACTIONS:"true",GITHUB_EVENT_NAME:"workflow_dispatch",GITHUB_REF:"refs/heads/main",
 GITHUB_REPOSITORY:"SachinKainth/greater-london-markets-events-calendar",GITHUB_ACTOR:"SachinKainth",REHEARSAL_APPROVED:"true",
 GITHUB_SHA:commit,REVIEWED_SHA:commit,REHEARSAL_OPERATION:"run",GITHUB_RUN_ID:"123",GITHUB_RUN_ATTEMPT:"1",RUNNER_TEMP:"/tmp"};

test("CPU rehearsal control checks the dedicated disabled config, exact main dispatch and bounded time",()=>{
 expect(()=>checkConfig(cfg)).not.toThrow();
 for(const v of [{...cfg,name:"calendar-2027-cutover-watchdog"},{...cfg,routes:[]},{...cfg,vars:{...cfg.vars,SOURCE_MONITORING_SANDBOX_ENABLED:"true"}}])
  expect(()=>checkConfig(v)).toThrow("Unexpected dedicated sandbox configuration");
 expect(()=>checkDispatch(dispatch)).not.toThrow();
 for(const change of [{GITHUB_ACTOR:"other"},{GITHUB_REF:"refs/heads/feature"},{REHEARSAL_APPROVED:"false"},{REVIEWED_SHA:"a".repeat(40)},{EXPECTED_VERSION:version}])
  expect(()=>checkDispatch({...dispatch,...change})).toThrow();
 expect(()=>checkDispatch({...dispatch,REHEARSAL_OPERATION:"stop",EXPECTED_VERSION:version})).not.toThrow();
 expect(()=>checkDispatch({...dispatch,REHEARSAL_OPERATION:"stop"})).toThrow("Exact disposable Worker version");
 expect(rehearsalWindow(Date.parse("2026-12-20T20:01:00Z"))).toEqual({startUtc:"2026-12-20T20:30:00.000Z",endUtc:"2026-12-20T21:30:00.000Z"});
});

test("inventory requires complete, stable names, absent sandbox and one free cron slot",async()=>{
 const names=["calendar","cutover"];
 const get=jest.fn().mockResolvedValueOnce(inventory(names)).mockResolvedValueOnce(schedules(["*/5 * * * *"])).mockResolvedValueOnce(schedules([])).mockResolvedValueOnce(inventory(names));
 expect(await checkInventory({get})).toEqual({visibleWorkers:2,visibleCronTriggers:1});
 expect(get.mock.calls.map(c=>c[0])).toEqual([INVENTORY,"/workers/scripts/calendar/schedules","/workers/scripts/cutover/schedules",INVENTORY]);
 for(const response of [inventory([TARGET]),{...inventory(names),result_info:{total_count:3}},inventory(["bad/name"]),inventory(["same","same"])])
  await expect(checkInventory({get:jest.fn().mockResolvedValue(response)})).rejects.toThrow();
 const full=jest.fn().mockResolvedValueOnce(inventory(["calendar"])).mockResolvedValueOnce(schedules(Array(5).fill("*/5 * * * *")));
 await expect(checkInventory({get:full})).rejects.toThrow("No available");
 const changed=jest.fn().mockResolvedValueOnce(inventory(["calendar"])).mockResolvedValueOnce(schedules([])).mockResolvedValueOnce(inventory(["different"]));
 await expect(checkInventory({get:changed})).rejects.toThrow("inventory changed");
});

test("structured Wrangler output pins the only non-overridden deployment to the sandbox",()=>{
 const row={type:"deploy",worker_name:TARGET,worker_name_overridden:false,version_id:version};
 expect(parseDeployRecord(JSON.stringify({type:"wrangler-session"})+"\n"+JSON.stringify(row))).toBe(version);
 for(const invalid of [{...row,worker_name:"calendar"},{...row,worker_name_overridden:true},{...row,version_id:"unknown"}])
  expect(()=>parseDeployRecord(JSON.stringify(invalid))).toThrow();
 expect(()=>parseDeployRecord(JSON.stringify(row)+"\n"+JSON.stringify(row))).toThrow();
 expect(()=>parseDeployRecord(JSON.stringify(row)+"\n"+JSON.stringify({type:"command-failed"}))).toThrow();
});

test("post-deployment checks enforce exact active version, no public preview or workers.dev, one dedicated trigger",async()=>{
 const get=jest.fn().mockResolvedValueOnce(active(version)).mockResolvedValueOnce({result:{enabled:false,previews_enabled:false}}).mockResolvedValueOnce(schedules(["*/15 * * * *"]));
 await expect(confirmDeployment({get},version)).resolves.toBeUndefined();
 expect(get.mock.calls.map(c=>c[0])).toEqual([SCRIPT+"/deployments",SCRIPT+"/subdomain",SCRIPT+"/schedules"]);
 const publicWorker=jest.fn().mockResolvedValueOnce(active(version)).mockResolvedValueOnce({result:{enabled:false,previews_enabled:true}});
 await expect(confirmDeployment({get:publicWorker},version)).rejects.toThrow("previews");
});

test("stop refuses switched versions and unexpected schedules, is idempotent, and verifies removal",async()=>{
 const stop=jest.fn();
 const changed=jest.fn().mockResolvedValue(active(other));
 await expect(stopSchedule({get:changed,stop},version)).rejects.toThrow("active version changed");
 const wrong=jest.fn().mockResolvedValueOnce(active(version)).mockResolvedValueOnce(schedules(["*/5 * * * *"]));
 await expect(stopSchedule({get:wrong,stop},version)).rejects.toThrow("Unexpected sandbox Cron Trigger");
 const race=jest.fn().mockResolvedValueOnce(active(version)).mockResolvedValueOnce(schedules(["*/15 * * * *"])).mockResolvedValueOnce(active(other));
 await expect(stopSchedule({get:race,stop},version)).rejects.toThrow("active version changed");
 const empty=jest.fn().mockResolvedValueOnce(active(version)).mockResolvedValueOnce(schedules([]));
 expect(await stopSchedule({get:empty,stop},version)).toBe("already-stopped");
 expect(stop).not.toHaveBeenCalled();
 const good=jest.fn().mockResolvedValueOnce(active(version)).mockResolvedValueOnce(schedules(["*/15 * * * *"])).mockResolvedValueOnce(active(version)).mockResolvedValueOnce(schedules([]));
 expect(await stopSchedule({get:good,stop},version)).toBe("stopped");
 expect(stop).toHaveBeenCalledTimes(1);
});

test("Cloudflare transport is GET-only except clearing the exact sandbox schedule",async()=>{
 const f=jest.fn(async()=>new Response(JSON.stringify({success:true,result:{}})));
 const api=createApi("synthetic-token",f);
 await api.get(INVENTORY);
 await api.stop();
 expect(f.mock.calls.map(([url,options])=>[url.split("/accounts/")[1].split("/").slice(1).join("/"),options.method,options.body])).toEqual([
  ["workers/workers?page=1&per_page=20","GET",undefined],
  ["workers/scripts/"+TARGET+"/schedules","PUT","[]"]
 ]);
 expect(f.mock.calls.every(([,options])=>options.redirect==="error"&&options.headers.Authorization==="Bearer synthetic-token")).toBe(true);
 await expect(api.get("/workers/scripts/calendar/deployments")).rejects.toThrow("outside sandbox control budget");
 await expect(api.get("/subscriptions")).rejects.toThrow("outside sandbox control budget");
 expect(f).toHaveBeenCalledTimes(2);
});

test("manual workflow has no scheduled deploy and only bounded control steps receive the dedicated temporary token",()=>{
 const workflow=readFileSync(".github/workflows/source-monitoring-cpu-rehearsal.yml","utf8");
 expect(workflow).toContain("workflow_dispatch:");
 expect(workflow).not.toMatch(/\n\s+(push|pull_request|schedule|pull_request_target):|id-token:|:\s+write$/m);
 expect(workflow).toContain("github.ref == 'refs/heads/main'");
 expect(workflow).toContain("inputs.reviewed_sha == github.sha");
 expect(workflow).toContain("github.actor == 'SachinKainth'");
 expect(workflow).toContain("timeout-minutes: 110");
 expect(workflow).toContain("persist-credentials: false");
 expect(workflow).not.toContain("secrets.CLOUDFLARE_API_TOKEN");
 expect(workflow).toContain("wrangler@4.173.1 deploy --dry-run --config "+CONFIG);
 expect([...workflow.matchAll(/secrets\.([A-Z_]+)/g)].map(m=>m[1])).toEqual(Array(3).fill("CLOUDFLARE_CPU_REHEARSAL_API_TOKEN"));
 for(const operation of ["deploy","wait","stop-automatic","stop-manual"])expect(workflow).toContain("node scripts/ci/run-source-monitoring-cpu-rehearsal.js "+operation);
 expect(workflow).toContain("if: always() && inputs.operation == 'run' && steps.deploy.outcome != 'skipped'");
});

test("Wrangler diagnostics are fixed categories and the credential-free offline probe must confirm the pinned version",()=>{
 const untrusted="sensitive output must not escape";
 expect(classifyWranglerResult({status:1,stderr:"npm error code ENOTCACHED "+untrusted})).toEqual({category:"offline-package-cache-miss",exitCode:1});
 expect(classifyWranglerResult({status:1,stderr:"Authentication error [code: 10000] "+untrusted})).toEqual({category:"authentication-or-permission",exitCode:1});
 expect(classifyWranglerResult({status:1,stderr:"unknown failure "+untrusted})).toEqual({category:"unclassified-wrangler-failure",exitCode:1});
 expect(classifyWranglerResult({status:null,error:{code:"ETIMEDOUT",message:untrusted}})).toEqual({category:"subprocess-timeout",exitCode:null});
 expect(classifyWranglerResult({status:null,error:{code:"ENOENT",message:untrusted}})).toEqual({category:"subprocess-launch-error",exitCode:null});
 expect(pinnedVersionConfirmed({status:0,stdout:"4.173.1\n"})).toBe(true);
 expect(pinnedVersionConfirmed({status:0,stdout:"wrangler 4.173.1\n"})).toBe(true);
 expect(pinnedVersionConfirmed({status:0,stdout:"4.173.10\n"})).toBe(false);
 expect(pinnedVersionConfirmed({status:1,stdout:"4.173.1\n"})).toBe(false);
});
