/** @jest-environment node */
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {runHostedMonitoring} from "../scripts/evidence/sourceMonitoringHostedEntry.js";
const commit="a".repeat(40),now=Date.parse("2026-12-30T06:17:00Z");
function fixture(){
 const env={SOURCE_MONITORING_ENABLED:"true",GITHUB_ACTIONS:"true",GITHUB_REPOSITORY:"SachinKainth/greater-london-markets-events-calendar",GITHUB_REF:"refs/heads/main",GITHUB_REPOSITORY_ID:"1187438579",GITHUB_WORKFLOW_REF:"SachinKainth/greater-london-markets-events-calendar/.github/workflows/source-monitoring.yml@refs/heads/main",GITHUB_WORKFLOW_SHA:commit,GITHUB_EVENT_NAME:"schedule",GITHUB_SHA:commit,GITHUB_RUN_ID:"123",GITHUB_RUN_ATTEMPT:"1",SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED:"true",SOURCE_MONITORING_PRODUCER_BUDGET_JSON:JSON.stringify({commitSha:commit,armedAt:now-1000,stopAt:now+3600000,gets:65,posts:4}),SOURCE_MONITORING_PRIVATE_STATE_READY:"true",SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID:"987654321",SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT:"700",SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN:"fixture-storage",SOURCE_MONITORING_PUBLICATION_TOKEN:"fixture-publication",SOURCE_MONITORING_REQUIRED_CHECKS_JSON:'["build-test-lint"]'};
 const context={commitSha:commit,config:{enabled:true,approvedForNetwork:true,hostedPilotWindow:{firstSlot:now,slotCount:8,publicationGets:65,publicationPosts:4,privateRequests:700},budget:{maxScheduledSources:4,maxRequestsPerRun:2,maxRequestsPerRolling24Hours:12,maxRequestsPerHostPerRolling24Hours:3,maxConcurrentRequests:1,minHostSpacingSeconds:10,timeoutSeconds:20,maxResponseBytes:2097152,maxRedirects:2,maxRunMinutes:10}},sourceReviews:[]};
 const readContext=jest.fn(async()=>context);
 const storage={token:"internal-private-state-adapter",fetchImpl:jest.fn()},beginLeaseSettlement=jest.fn(),makeStorage=jest.fn(()=>({storage,beginLeaseSettlement}));
 const bytes=Buffer.from("{}"),blobSha=createHash("sha1").update("blob 2\0").update(bytes).digest("hex");
 const seedBlobs=[{sha:blobSha,bytes}];
 const inventory={files:[{path:"docs/research/evidence/2027/published-verification/fixture.json",mode:"100644",sha:blobSha,size:2}],bytes:2,uniqueBlobs:1};
 const readInventory=jest.fn(()=>inventory),readBlobSeeds=jest.fn(()=>seedBlobs),remoteInventory=jest.fn(async()=>({commitSha:commit,inventory}));
 const workflowRun={id:123,run_attempt:1,event:"schedule",status:"in_progress",conclusion:null,head_branch:"main",head_sha:commit,repository:{id:1187438579,full_name:env.GITHUB_REPOSITORY},head_repository:{id:1187438579,full_name:env.GITHUB_REPOSITORY},path:".github/workflows/source-monitoring.yml",created_at:new Date(now).toISOString(),run_started_at:new Date(now).toISOString()};
 const fetchImpl=jest.fn(async()=>new Response(JSON.stringify({total_count:1,workflow_runs:[workflowRun]}),{status:200,headers:{"x-ratelimit-resource":"core","x-ratelimit-limit":"5000","x-ratelimit-remaining":"4900","x-ratelimit-reset":String(now/1000+3600)}}));
 const makeContext=jest.fn(()=>readContext),mainHead=jest.fn(async()=>commit),makeReader=jest.fn(()=>({mainHead,inventory:remoteInventory})),execute=jest.fn(async()=>({status:"submitted",privateDetail:"not for logs"}));
 return {env,context,workflowRun,fetchImpl,inventory,seedBlobs,readInventory,readBlobSeeds,remoteInventory,readContext,mainHead,makeContext,makeReader,makeStorage,storage,beginLeaseSettlement,execute,run:()=>runHostedMonitoring({env,root:"fixture",makeContext,makeReader,makeStorage,execute,readInventory,readBlobSeeds,fetchImpl,clock:()=>now})};
}
test("disabled invocation is inert without credentials or a checkout",async()=>{
 const f=fixture();delete f.env.SOURCE_MONITORING_ENABLED;
 expect(await f.run()).toEqual({status:"disabled"});
 expect(f.makeContext).not.toHaveBeenCalled();expect(f.makeReader).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});
test.each(["enabled","approvedForNetwork"])("repository %s gate prevents all remote activity",async key=>{
 const f=fixture();f.context.config[key]=false;
 delete f.env.SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN;
 expect(await f.run()).toEqual({status:"disabled"});
 expect(f.makeReader).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});
test.each([["GITHUB_REF","refs/heads/feature"],["GITHUB_EVENT_NAME","pull_request"],["GITHUB_REPOSITORY","other/repo"],["GITHUB_RUN_ATTEMPT","0"]])("rejects untrusted invocation %s",async(key,value)=>{
 const f=fixture();f.env[key]=value;
 await expect(f.run()).rejects.toThrow("Untrusted monitoring invocation");
 expect(f.makeContext).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});
test("composes the existing engine with immutable context and distinct credentials",async()=>{
 const f=fixture();
 expect(await f.run()).toEqual({status:"submitted"});
 expect(f.readContext).toHaveBeenCalledWith(commit);
 expect(f.readBlobSeeds).toHaveBeenCalledWith({root:"fixture",commitSha:commit,inventory:f.inventory});
 expect(f.makeReader).toHaveBeenCalledWith({token:"fixture-publication",fetchImpl:expect.any(Function)});
 expect(f.makeStorage).toHaveBeenCalledWith({repositoryId:987654321,requestLimit:700,credential:"fixture-storage",mode:"write",fetchImpl:expect.any(Function),clock:expect.any(Function),reserveLeaseSettlement:true,producerCapacityAdmission:true,deadline:expect.any(Object)});
 expect(f.execute).toHaveBeenCalledWith({enabled:true,holder:"github:123:1",runId:"github:123:1",readContext:f.readContext,storage:f.storage,beginLeaseSettlement:f.beginLeaseSettlement,producerCapacityAdmission:true,producerSlot:{slot:now,runId:123,sha:commit,admittedAt:now,expiresAt:now+45*60000,pilotWindow:f.context.config.hostedPilotWindow},clock:expect.any(Function),deadline:f.makeStorage.mock.calls[0][0].deadline,publication:{token:"fixture-publication",requiredChecks:["build-test-lint"],fetchImpl:f.makeReader.mock.calls[0][0].fetchImpl,cacheValidatedBlobs:true,seedBlobs:f.seedBlobs},notificationsEnabled:false});
});
test("refuses changed remote main or mismatched checkout before invoking the engine",async()=>{
 const f=fixture();f.mainHead.mockResolvedValueOnce("b".repeat(40));
 await expect(f.run()).rejects.toThrow("Hosted monitoring main head changed");
 f.context.commitSha="b".repeat(40);
 await expect(f.run()).rejects.toThrow("Unconfirmed hosted monitoring context");
 expect(f.execute).not.toHaveBeenCalled();
});
test("refuses email even with configured credentials and invalid publication policy before transport",async()=>{
 const f=fixture();f.env.SOURCE_MONITORING_REQUIRED_CHECKS_JSON='["same","same"]';
 await expect(f.run()).rejects.toThrow("Invalid monitoring required checks");
 f.env.SOURCE_MONITORING_REQUIRED_CHECKS_JSON='["build-test-lint"]';f.env.SOURCE_MONITORING_NOTIFICATIONS_ENABLED="true";
 Object.assign(f.env,{SOURCE_MONITORING_RESEND_TOKEN:"fixture-email",SOURCE_MONITORING_EMAIL_FROM:"sender@example.org",SOURCE_MONITORING_EMAIL_TO:"owner@example.org"});
 await expect(f.run()).rejects.toThrow("Monitoring notifications capacity unavailable");
 expect(f.makeStorage).not.toHaveBeenCalled();expect(f.makeReader).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});
test.each([["SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED",undefined],["SOURCE_MONITORING_PRODUCER_BUDGET_JSON","{}"],["GITHUB_EVENT_NAME","workflow_dispatch"],["GITHUB_RUN_ATTEMPT","2"]])("unreviewed capacity or invocation %s is blocked before credentials",async(key,value)=>{
 const f=fixture();f.env[key]=value;
 Object.defineProperty(f.env,"SOURCE_MONITORING_PUBLICATION_TOKEN",{get(){throw Error("credential accessed");}});
 await expect(f.run()).rejects.toThrow("Missing reviewed producer capacity controls");
 expect(f.makeStorage).not.toHaveBeenCalled();expect(f.makeReader).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});
test("unknown engine outcome fails closed and held status remains explicit",async()=>{
 const f=fixture();f.execute.mockResolvedValueOnce({status:"unknown"}).mockResolvedValueOnce({status:"held"});
 await expect(f.run()).rejects.toThrow("Unconfirmed hosted monitoring result");
 expect(await f.run()).toEqual({status:"held"});
});

test("unreviewed private state readiness prevents all composition",async()=>{
 const f=fixture();delete f.env.SOURCE_MONITORING_PRIVATE_STATE_READY;
 expect(await f.run()).toEqual({status:"disabled"});
 expect(f.makeContext).not.toHaveBeenCalled();expect(f.makeStorage).not.toHaveBeenCalled();expect(f.makeReader).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});
test.each([["SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID","1187438579"],["SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID",""],["SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT","1001"],["SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN","fixture-publication"],["SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN",undefined]])("invalid private binding %s never reaches remote composition",async(key,value)=>{
 const f=fixture();f.env[key]=value;f.env.SOURCE_MONITORING_STORAGE_TOKEN="legacy-fixture";
 await expect(f.run()).rejects.toThrow();
 expect(f.makeStorage).not.toHaveBeenCalled();expect(f.makeReader).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});

test("impossible private allowance fails before credentials or any provider composition",async()=>{
 const f=fixture();f.env.SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT="668";
 Object.defineProperty(f.env,"SOURCE_MONITORING_PUBLICATION_TOKEN",{get(){throw Error("credential accessed");}});
 Object.defineProperty(f.env,"SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN",{get(){throw Error("credential accessed");}});
 await expect(f.run()).rejects.toThrow("Producer private budget cannot cover publication envelope");
 expect(f.makeReader).not.toHaveBeenCalled();expect(f.makeStorage).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});
test("remote inventory mismatch or movement after preflight never binds private storage",async()=>{
 const f=fixture();f.remoteInventory.mockResolvedValueOnce({commitSha:commit,inventory:{...f.inventory,bytes:3}});
 await expect(f.run()).rejects.toThrow("Hosted monitoring inventory mismatch");
 f.mainHead.mockResolvedValueOnce(commit).mockResolvedValueOnce("b".repeat(40));
 await expect(f.run()).rejects.toThrow("Hosted monitoring main head changed");
 expect(f.makeStorage).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});

test("producer refuses a private adapter without the dedicated settlement capability",async()=>{
 const f=fixture();f.makeStorage.mockReturnValueOnce({storage:f.storage});
 await expect(f.run()).rejects.toThrow("Missing private lease settlement capability");
 expect(f.execute).not.toHaveBeenCalled();
});


test("bad or incomplete local blob seeds refuse before credential lookup or private binding",async()=>{
 const f=fixture();
 Object.defineProperty(f.env,"SOURCE_MONITORING_PUBLICATION_TOKEN",{get(){throw Error("credential accessed");}});
 Object.defineProperty(f.env,"SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN",{get(){throw Error("credential accessed");}});
 f.readBlobSeeds.mockReturnValueOnce([]).mockReturnValueOnce([{...f.seedBlobs[0],bytes:Buffer.from("[]")}]);
 await expect(f.run()).rejects.toThrow("Incomplete publication blob seeds");
 await expect(f.run()).rejects.toThrow("Publication blob seed integrity mismatch");
 expect(f.makeReader).not.toHaveBeenCalled();expect(f.makeStorage).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});

test.each([3,4,12,undefined])("refuses a wider or missing hosted batch before credential access (%s)",async maxRequestsPerRun=>{
 const f=fixture();f.context.config.budget.maxRequestsPerRun=maxRequestsPerRun;
 Object.defineProperty(f.env,"SOURCE_MONITORING_PUBLICATION_TOKEN",{get(){throw Error("credential accessed");}});
 Object.defineProperty(f.env,"SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN",{get(){throw Error("credential accessed");}});
 await expect(f.run()).rejects.toThrow("Hosted producer batch exceeds reviewed single-source limit");
 expect(f.makeReader).not.toHaveBeenCalled();expect(f.makeStorage).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});

test.each([5,13])("refuses a reviewed permit without full initial admission and settlement headroom (%s minutes)",async minutes=>{
 const f=fixture();
 f.env.SOURCE_MONITORING_PRODUCER_BUDGET_JSON=JSON.stringify({...JSON.parse(f.env.SOURCE_MONITORING_PRODUCER_BUDGET_JSON),stopAt:now+minutes*60*1000});
 Object.defineProperty(f.env,"SOURCE_MONITORING_PUBLICATION_TOKEN",{get(){throw Error("credential accessed");}});
 Object.defineProperty(f.env,"SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN",{get(){throw Error("credential accessed");}});
 await expect(f.run()).rejects.toThrow("Producer execution deadline unavailable");
 expect(f.readInventory).not.toHaveBeenCalled();expect(f.makeReader).not.toHaveBeenCalled();expect(f.makeStorage).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});

test("duplicate or mismatched scheduled history refuses before private binding",async()=>{
 const f=fixture();
 f.workflowRun.id=456;
 await expect(f.run()).rejects.toThrow("Producer scheduled run identity unconfirmed");
 f.workflowRun.id=123;
 f.fetchImpl.mockResolvedValueOnce(new Response(JSON.stringify({total_count:2,workflow_runs:[f.workflowRun,f.workflowRun]}),{status:200,headers:{"x-ratelimit-resource":"core","x-ratelimit-limit":"5000","x-ratelimit-remaining":"4900","x-ratelimit-reset":String(now/1000+3600)}}));
 await expect(f.run()).rejects.toThrow("Producer scheduled history ambiguous");
 expect(f.makeStorage).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});

test.each([null,undefined,{firstSlot:now-12*3600000,slotCount:1,publicationGets:65,publicationPosts:4,privateRequests:700},{firstSlot:now,slotCount:8,publicationGets:64,publicationPosts:4,privateRequests:700}])("missing, expired or insufficient pilot envelope refuses before credentials (%j)",async hostedPilotWindow=>{
 const f=fixture();f.context.config.hostedPilotWindow=hostedPilotWindow;
 Object.defineProperty(f.env,"SOURCE_MONITORING_PUBLICATION_TOKEN",{get(){throw Error("credential accessed");}});
 Object.defineProperty(f.env,"SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN",{get(){throw Error("credential accessed");}});
 await expect(f.run()).rejects.toThrow(/reviewed pilot window/);
 expect(f.fetchImpl).not.toHaveBeenCalled();expect(f.makeStorage).not.toHaveBeenCalled();expect(f.execute).not.toHaveBeenCalled();
});
