import {newLedger,nextLedger} from "../scripts/ci/cutoverLedger.js";
import {validatePersistedLedger} from "../scripts/ci/cutoverLedgerIntegrity.js";
const a="a".repeat(40),b="b".repeat(40),c="c".repeat(40),d="d".repeat(40),e="e".repeat(40);
const evidence=()=>["production","privacy"].map((kind,i)=>({kind,runId:i+1,runAttempt:1,artifactId:i+3,workflowSha:a,digest:"sha256:"+"f".repeat(64)}));
const step=(l,type,fields={})=>nextLedger(l,{type,runId:"123",at:"2027-01-01T00:00:00.000Z",...fields},l.revision);
function stages(){
 const states=[newLedger()];
 for(const [type,fields] of [["baseline-verified",{sha:a,evidence:evidence()}],["activation-pr-opened",{pr:1,headSha:b}],["activation-merged",{pr:1,sha:c}],["rollback-pr-opened",{pr:2,headSha:d}],["rollback-merged",{pr:2,sha:e}],["rollback-verified",{sha:e}],["notification-failed",{}],["notification-sent",{}]])states.push(step(states.at(-1),type,fields));
 return states;
}
test("all complete persisted states replay across serialization",()=>{
 for(const l of stages())expect(validatePersistedLedger(JSON.parse(JSON.stringify(l)))).toBe(true);
 const activated=stages()[3];
 expect(validatePersistedLedger(step(activated,"activation-verified",{sha:c}))).toBe(true);
 expect(validatePersistedLedger(step(activated,"rollback-failed"))).toBe(true);
 expect(validatePersistedLedger(step(stages()[1],"premerge-failed"))).toBe(true);
 expect(validatePersistedLedger(step(newLedger(),"blocked"))).toBe(true);
});
test.each([
 ["schema",l=>{l.schemaVersion=2;}],["release",l=>{l.release="calendar-2028";}],
 ["history",l=>{l.history=null;}],["revision",l=>{l.revision=0;}],
 ["state",l=>{l.state="planned";}],["top-level SHA",l=>{l.activationSha=a;}],
 ["PR head",l=>{l.rollbackHead=b;}],["notification",l=>{l.notification="pending";}],
 ["last run",l=>{l.lastRun="456";}],["history order",l=>{l.history.reverse();}],
 ["history revision",l=>{l.history[0].revision=100;}],["history state",l=>{l.history[0].state="succeeded";}],
 ["arbitrary field",l=>{l.history[0].secret="x";}],["top-level field",l=>{l.extra="x";}],
 ["missing evidence",l=>{delete l.history[0].evidence;}],["missing head",l=>{delete l.history[1].headSha;}],
 ["duplicate artifact",l=>{l.history[0].evidence[0].artifactId=l.history[0].evidence[1].artifactId;}],
 ["duplicate run",l=>{l.history[0].evidence[0].runId=l.history[0].evidence[1].runId;}],
 ["missing entry",l=>{l.history[0]=null;}]
])("reject tampered %s",(_name,mutate)=>{
 const l=JSON.parse(JSON.stringify(stages().at(-1)));mutate(l);
 expect(()=>validatePersistedLedger(l)).toThrow("Invalid persisted ledger history or state");
});
test("reject synthetic transitions with no release evidence or head",()=>{
 const l=step(newLedger(),"baseline-verified",{sha:a});
 expect(()=>validatePersistedLedger(l)).toThrow("Invalid persisted");
 const base=stages()[1];
 expect(()=>validatePersistedLedger(step(base,"activation-pr-opened",{pr:1}))).toThrow("Invalid persisted");
});
