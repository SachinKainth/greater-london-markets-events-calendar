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
 const step=(overrides={})=>runCutoverStep({store,ops,runId:"123",clock:()=>time,armed:true,graceMs:1000,rollbackGraceMs:2000,...overrides});
 return {step,ops,calls,store,now:n=>{time=n;},advanceTime:n=>{time+=n;},setCurrent:v=>{current={...current,...v};},getLedger:()=>ledger,setLedger:v=>{ledger=v;}};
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

async function activationOpen(f){await f.step();await f.step();}
async function activationMerged(f){await activationOpen(f);await f.step();}
async function rollbackOpen(f){
 await activationMerged(f);
 const verify=f.ops.verifyProduction;
 f.ops.verifyProduction=async v=>v.enabled?{}:verify(v);
 f.advanceTime(1001);
 expect((await f.step()).state).toBe("rollback-pr-open");
}
async function rollbackMerged(f){await rollbackOpen(f);await f.step();}
test.each([{runId:null},{runId:"bad"},{graceMs:0},{graceMs:0.5},{rollbackGraceMs:0},{rollbackGraceMs:0.5}])("reject invalid controller inputs %j before state read",async patch=>{
 const f=harness();
 await expect(f.step({...patch,store:{read:async()=>{throw new Error("unexpected read");}}})).rejects.toThrow(/Missing run identity|Invalid recovery window/);
});
test("default arguments remain disarmed",async()=>{
 await expect(runCutoverStep({})).rejects.toThrow("not armed");
});
test("missed activation window records terminal failure without reading production",async()=>{
 const f=harness();f.now(Date.parse(CUTOVER.end));
 f.ops.current=async()=>{throw new Error("unexpected read");};
 expect((await f.step()).state).toBe("premerge-failed");expect(f.calls).toEqual([]);
});
test("invalid target data blocks before production verification",async()=>{
 const f=harness();f.setCurrent({data:null});
 expect((await f.step()).state).toBe("blocked");expect(f.calls).toEqual([]);
});
test.each([null,{}, {hosts:{}}, {host:"github-pages",patch:{status:"failed"}}, {host:"github-pages",patch:{sha:d}}, {host:"cloudflare-production",patch:{year:2027}}, {host:"github-pages",patch:{postcode:null}}, {host:"github-pages",patch:{postcode:{enabled:false,snapshotSha256:"wrong"}}}, {privacy:null}, {privacy:{status:"failed",sha:a}}, {privacy:{status:"passed",sha:d}}])("incomplete baseline evidence fails closed %j",async fixture=>{
 const f=harness();
 f.ops.verifyProduction=async()=>{
  if(!fixture||!fixture.host&&!Object.hasOwn(fixture,"privacy"))return fixture;
  const v=proof(a,2026,old);
  if(fixture.host)v.hosts[fixture.host]={...v.hosts[fixture.host],...fixture.patch};else v.privacy=fixture.privacy;
  return v;
 };
 expect((await f.step()).state).toBe("premerge-failed");expect(f.calls).toEqual([]);
});
test("baseline verification completing after deadline cannot authorize release",async()=>{
 const f=harness(),verify=f.ops.verifyProduction;
 f.ops.verifyProduction=async v=>{f.now(Date.parse(CUTOVER.end));return verify(v);};
 expect((await f.step()).state).toBe("premerge-failed");
});
test.each([{baselineSha:null},{baselineEvidence:null},{baselineEvidence:[]},{baselineEvidence:[{kind:"production"},{kind:"production"}]},{baselineEvidence:[{kind:"production",workflowSha:a},{kind:"privacy",workflowSha:a}]}])("reject incomplete persisted baseline %j",async patch=>{
 const f=harness();await f.step();f.setLedger({...f.getLedger(),...patch});
 await expect(f.step()).rejects.toThrow("Missing durable verified baseline");expect(f.calls).toEqual([]);
});
test.each([{}, {sha:d},{year:2027},{postcode:null},{postcode:{enabled:false,snapshotSha256:"wrong"}}])("changed baseline stops activation %j",async patch=>{
 const f=harness();await f.step();
 if(!Object.keys(patch).length)f.ops.current=async()=>null;else f.setCurrent(patch);
 expect((await f.step()).state).toBe("blocked");expect(f.calls).toEqual([]);
});
test.each([true,false])("expired baseline reconciles possible orphan PR before failure (%s)",async confirmed=>{
 const f=harness();await f.step();f.now(Date.parse(CUTOVER.end));f.ops.expireActivation=async()=>confirmed;
 if(confirmed)expect((await f.step()).state).toBe("premerge-failed");else await expect(f.step()).rejects.toThrow("Uncertain activation expiry");
 expect(f.calls).toEqual([]);
});
test.each([{activationHead:null},{baselineSha:null},{activationPr:null}])("missing PR identity stops mutation %j",async patch=>{
 const f=harness();await activationOpen(f);f.setLedger({...f.getLedger(),...patch});
 await expect(f.step()).rejects.toThrow(/Missing recorded PR identity|Missing durable verified baseline/);
 expect(f.calls).toEqual(["open:activate"]);
});
test.each([null,{status:"open",headSha:d},{status:"unknown",headSha:h},{status:"merged",headSha:h,sha:"bad",parentSha:a},{status:"merged",headSha:h,sha:c,parentSha:d}])("uncertain PR inspection does not merge %j",async p=>{
 const f=harness();await activationOpen(f);f.ops.inspect=async()=>p;
 await expect(f.step()).rejects.toThrow(/Unexpected recorded PR head|Uncertain recorded PR status|Uncertain merged commit identity/);
 expect(f.calls).toEqual(["open:activate"]);
});
test("closed activation or rollback PR becomes terminal failure",async()=>{
 const f=harness();await activationOpen(f);f.ops.inspect=async()=>({status:"closed",headSha:h});
 expect((await f.step()).state).toBe("premerge-failed");
 const g=harness();await rollbackOpen(g);g.ops.inspect=async()=>({status:"closed",headSha:j});
 expect((await g.step()).state).toBe("rollback-failed");
});
test("candidate can wait, fail, or provide uncertain result; only failed candidate is closed",async()=>{
 const f=harness();await activationOpen(f);
 f.ops.verifyCandidate=async()=>({status:"pending"});
 expect((await f.step()).reason).toBe("candidate-verification-pending");
 f.ops.verifyCandidate=async()=>null;await expect(f.step()).rejects.toThrow("Uncertain candidate verification");
 f.ops.verifyCandidate=async()=>({status:"failed"});f.ops.closeUnmerged=async()=>false;
 await expect(f.step()).rejects.toThrow("Uncertain PR closure");
 expect(f.getLedger().state).toBe("activation-pr-open");
 f.ops.closeUnmerged=async()=>true;expect((await f.step()).state).toBe("premerge-failed");
});
test("candidate finishing after activation deadline cannot merge",async()=>{
 const f=harness();await activationOpen(f);
 f.ops.verifyCandidate=async()=>{f.now(Date.parse(CUTOVER.end));return {status:"ready"};};
 expect((await f.step()).state).toBe("premerge-failed");expect(f.calls).toEqual(["open:activate","close"]);
});
test.each([{prNumber:2,sha:c},{prNumber:1,sha:null}])("ambiguous merge response must be reconciled %j",async response=>{
 const f=harness();await activationOpen(f);f.ops.merge=async()=>response;
 await expect(f.step()).rejects.toThrow("Uncertain merge response");
 expect(f.getLedger().state).toBe("activation-pr-open");
});
test("main changing during verification blocks recovery rather than reverting unrelated commits",async()=>{
 const f=harness();await activationMerged(f);const verify=f.ops.verifyProduction;
 f.ops.verifyProduction=async v=>{f.setCurrent({sha:d});return verify(v);};
 expect((await f.step()).state).toBe("blocked");
});
test("missing activation transition timestamp is rejected",async()=>{
 const f=harness();await activationMerged(f);const l=f.getLedger();
 f.setLedger({...l,history:l.history.filter(e=>e.type!=="activation-merged")});
 await expect(f.step()).rejects.toThrow("Missing transition timestamp");
 f.setLedger({...l,history:l.history.map(e=>e.type==="activation-merged"?{...e,at:"bad"}:e)});
 await expect(f.step()).rejects.toThrow("Missing transition timestamp");
});
test("rollback remains permitted after activation window; expired rollback PR closes",async()=>{
 const f=harness();await activationMerged(f);f.now(Date.parse(CUTOVER.end));f.ops.verifyProduction=async()=>null;
 expect((await f.step()).state).toBe("rollback-pr-open");
 f.advanceTime(2001);
 expect((await f.step()).state).toBe("rollback-failed");expect(f.calls.at(-1)).toBe("close");
});
test("lost rollback merge response reconciles without duplicate merge",async()=>{
 const f=harness();await rollbackOpen(f);const merge=f.ops.merge;
 f.ops.merge=async v=>{await merge(v);throw new Error("lost rollback response");};
 await expect(f.step()).rejects.toThrow("lost rollback response");
 expect((await f.step()).state).toBe("rollback-merged");
 expect((await f.step()).state).toBe("rolled-back");
 expect(f.calls.filter(v=>v==="merge:rollback")).toHaveLength(1);
});
test("rollback verification retries within grace and fails after deadline",async()=>{
 const f=harness();await rollbackMerged(f);f.ops.verifyProduction=async()=>null;
 expect((await f.step()).reason).toBe("rollback-verification-incomplete");
 f.advanceTime(2001);expect((await f.step()).state).toBe("rollback-failed");
});
test("unrelated main after rollback is terminal failure",async()=>{
 const f=harness();await rollbackMerged(f);f.setCurrent({sha:a});
 expect((await f.step()).state).toBe("rollback-failed");
});
test("unknown state fails closed",async()=>{
 const f=harness();f.setLedger({...newLedger(),state:"unknown"});
 await expect(f.step()).rejects.toThrow("Unknown release state");
});
