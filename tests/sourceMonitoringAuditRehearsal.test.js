/** @jest-environment node */
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import {runIsolatedAuditRehearsal,REHEARSAL_EXPECTATIONS} from "../scripts/evidence/sourceMonitoringAuditRehearsal.js";

const main="a".repeat(40),date=1798444800000,repo="SachinKainth/greater-london-markets-events-calendar";
const health="https://hc-ping.com/01234567-89ab-cdef-0123-456789abcdef";
const heartbeat="https://hc-ping.com/12345678-89ab-cdef-0123-456789abcdef";
const digest=v=>createHash("sha256").update(v).digest("hex");
function fixture(scenario="healthy"){
 const env={GITHUB_ACTIONS:"true",GITHUB_REPOSITORY:repo,GITHUB_REPOSITORY_ID:"1187438579",GITHUB_REF:"refs/heads/main",GITHUB_EVENT_NAME:"workflow_dispatch",GITHUB_WORKFLOW_REF:repo+"/.github/workflows/source-monitoring-audit-rehearsal.yml@refs/heads/main",GITHUB_WORKFLOW_SHA:main,GITHUB_SHA:main,GITHUB_ACTOR_ID:"7195285",GITHUB_TRIGGERING_ACTOR:"SachinKainth",GITHUB_RUN_ID:"123",GITHUB_RUN_ATTEMPT:"1",REHEARSAL_ENABLED:"true",REHEARSAL_ATTESTED:"true",REHEARSAL_MAIN:main,REHEARSAL_SCENARIO:scenario,REHEARSAL_APPROVED_AT:String(date),REHEARSAL_EVIDENCE_DIGEST:"c".repeat(64),REHEARSAL_REVIEWED_EVIDENCE_DIGEST:"c".repeat(64),REHEARSAL_HEALTH_URL:health,REHEARSAL_HEARTBEAT_URL:heartbeat,REHEARSAL_HEALTH_DIGEST:digest(health),REHEARSAL_HEARTBEAT_DIGEST:digest(heartbeat)};
 const fetchImpl=jest.fn(async url=>({status:200,url,body:null,redirected:false}));
 let now=date;
 return {env,fetchImpl,setClock:v=>{now=v;},run:(checkoutSha=main)=>runIsolatedAuditRehearsal({env,checkoutSha,fetchImpl,clock:()=>now})};
}
test.each(Object.entries(REHEARSAL_EXPECTATIONS))("isolated scenario %s has exact bounded POSTs (%i)",async(scenario,posts)=>{
 const f=fixture(scenario),result=await f.run();
 expect(result.posts).toBe(posts);expect(result.acknowledged).toBe(posts);
 expect(f.fetchImpl).toHaveBeenCalledTimes(posts);
 expect(result.calendarReads).toBeLessThanOrEqual(10);expect(result.stateReads).toBeLessThanOrEqual(14);
 const expectedFailure=["missed","late","cancelled","invalid-journal","stalled"].includes(scenario);
 if(posts){
  expect(f.fetchImpl.mock.calls[0][0]).toBe(health+(expectedFailure?"/fail":""));
  if(posts===2)expect(f.fetchImpl.mock.calls[1][0]).toBe(heartbeat);
 }
 for(const [,options] of f.fetchImpl.mock.calls){
  expect(options).toMatchObject({method:"POST",redirect:"error",headers:{"Content-Type":"text/plain"}});
  expect(options.body).toContain("Isolated source-monitoring rehearsal #739; run 123; main "+main);
  expect(options.body).not.toMatch(/https:|Authorization|Bearer|private/);
 }
 expect(JSON.stringify(result)).not.toMatch(/hc-ping|01234567|12345678|digest|Bearer/);
 expect(result.status).toBe(scenario==="omit"?"intentional-omission":scenario.endsWith("unavailable")?"unavailable":expectedFailure?"alert":"healthy");
});
test.each([
 ["REHEARSAL_ENABLED","false"],["REHEARSAL_PILOT_ENABLED","true"],["REHEARSAL_STATE_READY","true"],["REHEARSAL_INIT_ENABLED","true"],["REHEARSAL_INIT_APPLY_ENABLED","true"],["REHEARSAL_ATTESTED","false"],
 ["GITHUB_ACTIONS","false"],["GITHUB_REPOSITORY_ID","1"],["GITHUB_REPOSITORY","other/repo"],["GITHUB_REF","refs/heads/feature"],["GITHUB_EVENT_NAME","schedule"],["GITHUB_WORKFLOW_REF","another.yml"],["GITHUB_WORKFLOW_SHA","b".repeat(40)],["GITHUB_ACTOR_ID","1"],["GITHUB_TRIGGERING_ACTOR","other"],["GITHUB_RUN_ATTEMPT","2"],["GITHUB_RUN_ID","invalid"],["REHEARSAL_MAIN","b".repeat(40)],["REHEARSAL_EVIDENCE_DIGEST","bad"],["REHEARSAL_REVIEWED_EVIDENCE_DIGEST","d".repeat(64)],["REHEARSAL_SCENARIO","unknown"],["REHEARSAL_APPROVED_AT","invalid"],["REHEARSAL_HEALTH_URL",health+"/fail"],["REHEARSAL_HEARTBEAT_URL",health],["REHEARSAL_HEALTH_DIGEST","0".repeat(64)],["REHEARSAL_HEARTBEAT_DIGEST","0".repeat(64)]
])("rejects unapproved input %s before POST",async(key,value)=>{
 const f=fixture();f.env[key]=value;
 await expect(f.run()).rejects.toThrow();expect(f.fetchImpl).not.toHaveBeenCalled();
});
test("rejects mismatched checkout, future, expired and regressing approval times",async()=>{
 const f=fixture();await expect(f.run("b".repeat(40))).rejects.toThrow();
 f.setClock(date-1);await expect(f.run()).rejects.toThrow();
 f.setClock(date+15*60000);await expect(f.run()).rejects.toThrow();
 expect(f.fetchImpl).not.toHaveBeenCalled();
 f.setClock(date);f.fetchImpl.mockImplementationOnce(async url=>{f.setClock(date-1);return {status:200,url};});
 await expect(f.run()).rejects.toThrow();expect(f.fetchImpl).toHaveBeenCalledTimes(1);
});
test.each(["http-failure","redirect","wrong-url","network-error","expired"])("uncertain health acknowledgement (%s) never retries or sends heartbeat",async(mode)=>{
 const f=fixture();
 f.fetchImpl.mockImplementationOnce(async url=>{
  if(mode==="network-error")throw Error("secret provider error");
  if(mode==="expired")f.setClock(date+15*60000);
  return {status:mode==="http-failure"?503:200,url:mode==="wrong-url"?heartbeat:url,redirected:mode==="redirect"};
 });
 await expect(f.run()).rejects.toThrow("Rehearsal outcome or acknowledgement unconfirmed");
 expect(f.fetchImpl).toHaveBeenCalledTimes(1);
});
test("manual workflow uses only isolated endpoints and cannot use operational secrets or schedules",()=>{
 const workflow=readFileSync(".github/workflows/source-monitoring-audit-rehearsal.yml","utf8");
 expect(workflow).toContain("workflow_dispatch:");
 expect(workflow).not.toMatch(/\n {2}(schedule|push|pull_request|pull_request_target|workflow_run):/);
 expect(workflow).not.toMatch(/:\s+write\s*$/m);
 expect(workflow).toContain("permissions: {}");
 expect(workflow).toContain("environment: source-monitoring-audit-rehearsal");
 expect(workflow).toContain("persist-credentials: false");
 expect(workflow).toContain("inputs.attested");
 expect(workflow).toContain("exit 1");
 expect(workflow).toContain("cancel-in-progress: false");
 expect(workflow).not.toMatch(/CUTOVER_|npm (ci|install)|continue-on-error|github\.token/);
 expect([...workflow.matchAll(/secrets\.([A-Z_]+)/g)].map(m=>m[1])).toEqual(["MONITORING_REHEARSAL_HEALTH_URL","MONITORING_REHEARSAL_HEARTBEAT_URL"]);
});
