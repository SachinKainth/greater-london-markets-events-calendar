/** @jest-environment node */
import {readFileSync} from "node:fs";
import {runHostedPrivateInitialization} from "../scripts/evidence/sourceMonitoringPrivateInitializationEntry.js";
import {privateInitializationPlan} from "../scripts/evidence/sourceMonitoringPrivateInitialization.js";
const main="a".repeat(40),state="b".repeat(40),evidence="c".repeat(64),repo="SachinKainth/greater-london-markets-events-calendar";
const plan=privateInitializationPlan({repositoryId:987654321,calendarMain:main,stateMain:state,evidenceDigest:evidence});
const date=1798444800000;
function fixture(mode="plan"){
 const env={GITHUB_ACTIONS:"true",GITHUB_REPOSITORY:repo,GITHUB_REPOSITORY_ID:"1187438579",GITHUB_REF:"refs/heads/main",GITHUB_EVENT_NAME:"workflow_dispatch",GITHUB_WORKFLOW_REF:repo+"/.github/workflows/source-monitoring-private-initialization.yml@refs/heads/main",GITHUB_WORKFLOW_SHA:main,GITHUB_SHA:main,GITHUB_ACTOR_ID:"7195285",GITHUB_TRIGGERING_ACTOR:"SachinKainth",GITHUB_RUN_ID:"123",GITHUB_RUN_ATTEMPT:"1",MONITORING_INIT_ENABLED:"true",MONITORING_INIT_MODE:mode,MONITORING_INIT_CALENDAR_MAIN:main,MONITORING_INIT_STATE_MAIN:state,MONITORING_INIT_STATE_ID:"987654321",MONITORING_INIT_EVIDENCE_DIGEST:evidence,MONITORING_INIT_ATTESTED:"false",MONITORING_INIT_CALENDAR_READ:"calendar-read-fixture",MONITORING_INIT_STATE_READ:"state-read-fixture"};
 const initial={status:"review-required",plan,requests:18,posts:0};
 if(mode==="apply")Object.assign(env,{MONITORING_INIT_APPLY_ENABLED:"true",MONITORING_INIT_ATTESTED:"true",MONITORING_INIT_PLAN_DIGEST:plan.planDigest,MONITORING_INIT_APPROVED_AT:String(date),MONITORING_INIT_STATE_WRITE:"state-write-fixture"});
 const result=mode==="plan"?initial:{status:"initialized-not-ready",planDigest:plan.planDigest,branch:plan.branch,commitSha:"d".repeat(40),requests:55,posts:3,acknowledgementUncertain:false};
 const initialize=jest.fn(async()=>({...result,privateDetail:"not for output"}));
 const fetchImpl=jest.fn(()=>{throw Error("unexpected external request");});
 return {env,initialize,fetchImpl,run:(checkoutSha=main)=>runHostedPrivateInitialization({env,checkoutSha,initialize,fetchImpl,clock:()=>date})};
}
test("read-only plan passes only read capabilities and emits a digest and counters",async()=>{
 const f=fixture();
 expect(await f.run()).toEqual({status:"review-required",planDigest:plan.planDigest,requests:18,posts:0});
 const [args]=f.initialize.mock.calls[0];
 expect(args).toMatchObject({enabled:true,mode:"plan",controls:{repositoryId:987654321,calendarMain:main,stateMain:state,evidenceDigest:evidence},calendarRead:"calendar-read-fixture",stateRead:"state-read-fixture",fetchImpl:f.fetchImpl});
 expect(args).not.toHaveProperty("stateWrite");expect(args).not.toHaveProperty("approval");
 expect(f.fetchImpl).not.toHaveBeenCalled();
});
test("apply requires separately reviewed digest, explicit attestation and dedicated write capability",async()=>{
 const f=fixture("apply");
 expect(await f.run()).toEqual({status:"initialized-not-ready",planDigest:plan.planDigest,requests:55,posts:3,acknowledgementUncertain:false});
 expect(f.initialize).toHaveBeenCalledWith(expect.objectContaining({mode:"apply",stateWrite:"state-write-fixture",approval:{planDigest:plan.planDigest,approvedAt:date,exclusiveInitializationConfirmed:true,producerAndAuditorSuspended:true,legacyWriterStopped:true,noPriorOperationalStateConfirmed:true}}));
 expect(f.fetchImpl).not.toHaveBeenCalled();
});
test.each([
 ["MONITORING_INIT_ENABLED","false"],["MONITORING_PILOT_ENABLED","true"],["MONITORING_STATE_READY","true"],
 ["GITHUB_REPOSITORY_ID","1"],["GITHUB_REPOSITORY","other/repo"],["GITHUB_REF","refs/heads/feature"],
 ["GITHUB_EVENT_NAME","schedule"],["GITHUB_WORKFLOW_REF","another.yml"],["GITHUB_WORKFLOW_SHA",state],
 ["GITHUB_ACTOR_ID","1"],["GITHUB_TRIGGERING_ACTOR","other"],["GITHUB_RUN_ATTEMPT","2"],
 ["MONITORING_INIT_CALENDAR_MAIN",state],["MONITORING_INIT_STATE_ID","1187438579"],
 ["MONITORING_INIT_EVIDENCE_DIGEST","bad"],["MONITORING_INIT_MODE","other"],
 ["MONITORING_INIT_STATE_WRITE","unexpected"],["MONITORING_INIT_PLAN_DIGEST",plan.planDigest],
 ["MONITORING_INIT_ATTESTED","true"],["MONITORING_INIT_APPROVED_AT",String(date)]
])("rejects unapproved plan input %s",async(key,value)=>{
 const f=fixture();f.env[key]=value;
 await expect(f.run()).rejects.toThrow();expect(f.initialize).not.toHaveBeenCalled();expect(f.fetchImpl).not.toHaveBeenCalled();
});
test.each([["MONITORING_INIT_APPLY_ENABLED","false"],["MONITORING_INIT_ATTESTED","false"],["MONITORING_INIT_PLAN_DIGEST",evidence],["MONITORING_INIT_APPROVED_AT","not-a-time"]])("rejects unapproved apply input %s",async(key,value)=>{
 const f=fixture("apply");f.env[key]=value;
 await expect(f.run()).rejects.toThrow();expect(f.initialize).not.toHaveBeenCalled();expect(f.fetchImpl).not.toHaveBeenCalled();
});
test("checkout mismatch and uncertain or noncanonical engine results never pass",async()=>{
 const f=fixture();await expect(f.run(state)).rejects.toThrow();expect(f.initialize).not.toHaveBeenCalled();
 f.initialize.mockResolvedValueOnce({status:"review-required",plan,requests:18,posts:1});
 await expect(f.run()).rejects.toThrow();
 f.initialize.mockResolvedValueOnce({status:"review-required",plan:{...plan,planDigest:evidence},requests:18,posts:0});
 await expect(f.run()).rejects.toThrow();
 const apply=fixture("apply");
 apply.initialize.mockResolvedValueOnce({status:"initialized-not-ready",planDigest:plan.planDigest,branch:plan.branch,commitSha:"invalid",requests:55,posts:3,acknowledgementUncertain:false});
 await expect(apply.run()).rejects.toThrow();
});
test("manual workflow separates protected read and write jobs, never grants calendar writes or schedules",()=>{
 const workflow=readFileSync(".github/workflows/source-monitoring-private-initialization.yml","utf8");
 const [prefix,planJob,applyJob]=workflow.split(/\n {2}(?:plan|apply):\n/);
 expect(workflow).toContain("workflow_dispatch:");
 expect(workflow).not.toMatch(/\n {2}(schedule|push|pull_request|pull_request_target|workflow_run):/);
 expect(workflow).not.toMatch(/:\s+write\s*$/m);
 expect(prefix).toContain("permissions: {}");
 expect(prefix).not.toContain("secrets.");
 expect(prefix).toContain("exit 1");
 expect(prefix).toContain("cancel-in-progress: false");
 for(const job of [planJob,applyJob]){
  for(const guard of ["github.actor_id == '7195285'","github.run_attempt == '1'","github.ref == 'refs/heads/main'","vars.SOURCE_MONITORING_PRIVATE_INIT_ENABLED == 'true'","vars.SOURCE_MONITORING_ENABLED != 'true'","vars.SOURCE_MONITORING_PRIVATE_STATE_READY != 'true'"])expect(job).toContain(guard);
  expect(job).toContain("actions: read");
  expect(job).toContain("contents: read");
  expect(job).toContain("ref: ${{ github.sha }}");
  expect(job).toContain("persist-credentials: false");
  expect(job).not.toMatch(/npm (ci|install)|continue-on-error|CUTOVER_/);
 }
 expect(planJob).toContain("environment: source-monitoring-initialization-plan");
 expect(applyJob).toContain("environment: source-monitoring-initialization-apply");
 expect(applyJob).toContain("vars.SOURCE_MONITORING_PRIVATE_INIT_APPLY_ENABLED == 'true'");
 expect([...planJob.matchAll(/secrets\.([A-Z_]+)/g)].map(m=>m[1])).toEqual(["MONITORING_INIT_STATE_READ"]);
 expect([...applyJob.matchAll(/secrets\.([A-Z_]+)/g)].map(m=>m[1])).toEqual(["MONITORING_INIT_STATE_READ","MONITORING_INIT_STATE_WRITE"]);
});
