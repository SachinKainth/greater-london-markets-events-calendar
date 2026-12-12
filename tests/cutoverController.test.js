import {runCutoverStep} from "../scripts/ci/cutoverController.js";
import {newLedger,nextLedger} from "../scripts/ci/cutoverLedger.js";
import {CUTOVER} from "../scripts/ci/cutoverPlan.js";
const a="a".repeat(40),h="b".repeat(40),c="c".repeat(40),j="d".repeat(40),d="e".repeat(40);
const old={enabled:false,snapshotSha256:null},active={enabled:true,snapshotSha256:CUTOVER.snapshot};
const lock={schemaVersion:1,status:"approved-published",scope:"GB",releaseId:CUTOVER.releaseId,provenanceSha256:CUTOVER.snapshot,tag:"postcode-gb-"+CUTOVER.snapshot,archiveSha256:"1".repeat(64),archiveBytes:1,independentVerificationRun:1,independentVerificationArtifact:2};
const evidence=commit=>["production","privacy"].map((kind,i)=>({kind,runId:i+1,runAttempt:1,artifactId:i+3,workflowSha:commit,digest:"sha256:"+"f".repeat(64)}));
const proof=(commit,year,postcode)=>({hosts:Object.fromEntries(["github-pages","cloudflare-production"].map(h=>[h,{status:"passed",sha:commit,year,postcode}])),privacy:{status:"passed",sha:commit},evidence:evidence(commit)});
function harness(){
 let ledger=newLedger(),time=Date.parse(CUTOVER.start),current={sha:a,year:2026,postcode:old,lock,data:{year:2027,individualEvents:[{}]}},prStatus={};
 const calls=[];
 const store={read:async()=>({ledger,blobSha:"f".repeat(40)}),advance:async input=>{ledger=nextLedger(ledger,input.event,input.expectedRevision);return {ledger};}};
 const ops={current:async()=>current,verifyProduction:async({sha,year,enabled})=>proof(sha,year,enabled?active:old),
 open:async({mode})=>{calls.push("open:"+mode);return mode==="activate"?{prNumber:1,headSha:h}:{prNumber:2,headSha:j};},
 inspect:async({mode,headSha})=>prStatus[mode]??{status:"open",headSha},
 verifyCandidate:async()=>({status:"ready",preview:{status:"passed"}}),
 merge:async({mode,prNumber,headSha,baseSha})=>{calls.push("merge:"+mode);const commit=mode==="activate"?c:d;current={...current,sha:commit,year:mode==="activate"?2027:2026,postcode:mode==="activate"?active:old};prStatus[mode]={status:"merged",headSha,sha:commit,parentSha:baseSha};return {prNumber,sha:commit};},
 closeUnmerged:async()=>{calls.push("close");return true;},expireActivation:async()=>true};
 const step=()=>runCutoverStep({store,ops,runId:"123",clock:()=>time,armed:true,graceMs:1000,rollbackGraceMs:2000});
 return {step,ops,calls,store,now:n=>{time=n;},advanceTime:n=>{time+=n;},setCurrent:v=>{current={...current,...v};},getLedger:()=>ledger};
}
test("release advances one durable state at a time and never repeats terminal writes",async()=>{
 const f=harness();
 for(const state of ["baseline-verified","activation-pr-open","activation-merged","succeeded"])expect((await f.step()).state).toBe(state);
 expect((await f.step()).status).toBe("terminal");
 expect(f.calls).toEqual(["open:activate","merge:activate"]);
 expect(f.getLedger().baselineEvidence).toEqual(evidence(a));
});
test("single host failure triggers protected rollback after grace; no reactivation",async()=>{
 const f=harness();
 for(let i=0;i<3;i++)await f.step();
 const verify=f.ops.verifyProduction;
 f.ops.verifyProduction=async v=>v.enabled?{hosts:{},privacy:{}}:verify(v);
 expect((await f.step()).status).toBe("waiting");
 f.advanceTime(1001);
 for(const state of ["rollback-pr-open","rollback-merged","rolled-back"])expect((await f.step()).state).toBe(state);
 expect((await f.step()).status).toBe("terminal");
 expect(f.calls).toEqual(["open:activate","merge:activate","open:rollback","merge:rollback"]);
});
test("lost merge response reconciles actual merged PR without duplicate mutation",async()=>{
 const f=harness();await f.step();await f.step();
 const merge=f.ops.merge;
 f.ops.merge=async v=>{await merge(v);throw new Error("lost response");};
 await expect(f.step()).rejects.toThrow("lost response");
 expect(f.getLedger().state).toBe("activation-pr-open");
 expect((await f.step()).state).toBe("activation-merged");
 expect((await f.step()).state).toBe("succeeded");
 expect(f.calls).toEqual(["open:activate","merge:activate"]);
});
test("reject unrelated main after activation rather than overwrite it",async()=>{
 const f=harness();for(let i=0;i<3;i++)await f.step();
 f.setCurrent({sha:d});expect((await f.step()).state).toBe("blocked");
 expect(f.calls).toEqual(["open:activate","merge:activate"]);
});
test("expire unmerged activation and close PR; never open early",async()=>{
 const f=harness();f.now(Date.parse(CUTOVER.start)-1);
 expect((await f.step()).status).toBe("waiting");expect(f.calls).toEqual([]);
 f.now(Date.parse(CUTOVER.start));await f.step();await f.step();
 f.now(Date.parse(CUTOVER.end));expect((await f.step()).state).toBe("premerge-failed");
 expect(f.calls).toEqual(["open:activate","close"]);
});
test("unarmed controller fails before reading state",async()=>{
 await expect(runCutoverStep({armed:false})).rejects.toThrow("not armed");
});
