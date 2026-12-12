import {newLedger,nextLedger,isTerminal} from "../scripts/ci/cutoverLedger.js";
const a="a".repeat(40),b="b".repeat(40),c="c".repeat(40);
const event=(type,fields={})=>({type,at:"2027-01-01T00:05:00.000Z",runId:"123456",...fields});
const step=(ledger,type,fields)=>nextLedger(ledger,event(type,fields),ledger.revision);
function activated(){
 let l=step(newLedger(),"baseline-verified",{sha:a});
 l=step(l,"activation-pr-opened",{pr:1});
 return step(l,"activation-merged",{pr:1,sha:b});
}
test("successful release survives process restart and notification retry",()=>{
 let l=step(activated(),"activation-verified",{sha:b});
 expect(isTerminal(l)).toBe(true);expect(l.state).toBe("succeeded");
 l=JSON.parse(JSON.stringify(l));
 expect(()=>step(l,"baseline-verified",{sha:a})).toThrow("terminal");
 l=step(l,"notification-failed");expect(l.notification).toBe("failed");
 l=step(l,"notification-sent",{runId:"123457"});expect(l.notification).toBe("sent");
 expect(()=>step(l,"notification-sent")).toThrow("already sent");
 expect(l.history.map(x=>x.revision)).toEqual([1,2,3,4,5,6]);
});
test("rollback is terminal and cannot be automatically reactivated",()=>{
 let l=step(activated(),"rollback-pr-opened",{pr:2});
 l=step(l,"rollback-merged",{pr:2,sha:c});
 l=step(l,"rollback-verified",{sha:c});
 expect(l.state).toBe("rolled-back");
 expect(()=>step(l,"activation-pr-opened",{pr:3})).toThrow("terminal");
});
test.each(["premerge-failed","blocked"])("terminal %s cannot create another release",type=>{
 const l=step(newLedger(),type);
 expect(isTerminal(l)).toBe(true);
 expect(()=>step(l,"baseline-verified",{sha:a})).toThrow("terminal");
});
test("rollback failure is terminal and notification can be retried separately",()=>{
 const l=step(activated(),"rollback-failed");
 expect(isTerminal(l)).toBe(true);
 expect(step(l,"notification-failed").state).toBe("rollback-failed");
});
test("reject stale revisions, malformed identifiers and illegal transitions",()=>{
 const l=newLedger();
 expect(()=>nextLedger(l,event("baseline-verified",{sha:a}),1)).toThrow("Stale");
 expect(()=>step(l,"baseline-verified",{sha:"short"})).toThrow("Invalid baseline");
 expect(()=>step(l,"activation-pr-opened",{pr:1})).toThrow("Invalid activation PR");
 expect(()=>step(activated(),"activation-verified",{sha:a})).toThrow("identity");
 expect(()=>step(activated(),"premerge-failed")).toThrow("already merged");
 expect(()=>step(l,"notification-sent")).toThrow("No terminal");
 expect(()=>step(l,"blocked",{runId:"unknown"})).toThrow("run identity");
 expect(()=>step(l,"blocked",{at:"tomorrow"})).toThrow("timestamp");
});
test("append only allowlisted history; original state stays unchanged",()=>{
 const l=newLedger(),original=JSON.stringify(l);
 const next=step(l,"baseline-verified",{sha:a,secret:"do-not-persist"});
 expect(JSON.stringify(l)).toBe(original);
 expect(JSON.stringify(next)).not.toContain("do-not-persist");
 expect(()=>step(next,"activation-pr-opened",{pr:1,at:"2027-01-01T00:00:00.000Z"})).toThrow("Out-of-order");
});

const evidence=()=>["production","privacy"].map((kind,i)=>({kind,runId:i+1,runAttempt:1,artifactId:i+3,workflowSha:a,digest:"sha256:"+"f".repeat(64),secret:"omit"}));
test("baseline artifact evidence and PR heads survive serialization without arbitrary fields",()=>{
 let l=step(newLedger(),"baseline-verified",{sha:a,evidence:evidence()});
 expect(l.baselineEvidence).toHaveLength(2);
 expect(JSON.stringify(l)).not.toContain("omit");
 l=step(l,"activation-pr-opened",{pr:1,headSha:c});
 expect(l.activationHead).toBe(c);
 l=step(l,"activation-merged",{pr:1,sha:b});
 l=step(l,"rollback-pr-opened",{pr:2,headSha:a});
 expect(JSON.parse(JSON.stringify(l)).rollbackHead).toBe(a);
});
test.each([null,[],[{}],[{kind:"production"},{kind:"production"}]])("reject incomplete baseline evidence %j",value=>{
 expect(()=>step(newLedger(),"baseline-verified",{sha:a,evidence:value})).toThrow("Invalid baseline evidence");
});
test.each([{runId:0},{runAttempt:0},{artifactId:0},{workflowSha:b},{digest:"invalid"}])("reject malformed artifact identity %j",patch=>{
 const e=evidence();Object.assign(e[0],patch);
 expect(()=>step(newLedger(),"baseline-verified",{sha:a,evidence:e})).toThrow("Invalid baseline artifact identity");
});
test.each([null,"short",a])("reject wrong activation head %s",headSha=>{
 const l=step(newLedger(),"baseline-verified",{sha:a});
 expect(()=>step(l,"activation-pr-opened",{pr:1,headSha})).toThrow("Invalid activation head");
});
test.each([null,"short",b])("reject wrong rollback head %s",headSha=>{
 expect(()=>step(activated(),"rollback-pr-opened",{pr:2,headSha})).toThrow("Invalid rollback head");
});
test.each([null,{schemaVersion:2},{schemaVersion:1,release:"calendar-2028"}])("reject wrong ledger schema or release %j",ledger=>{
 expect(()=>nextLedger(ledger,event("blocked"),0)).toThrow("Wrong release ledger");
});
test.each([-1,0.5,"0"])("reject malformed revision %s",revision=>{
 expect(()=>nextLedger({...newLedger(),revision},event("blocked"),revision)).toThrow("Stale ledger revision");
});
test.each([null,{},[{}]])("reject inconsistent history %j",history=>{
 expect(()=>nextLedger({...newLedger(),history},event("blocked"),0)).toThrow("Invalid ledger history");
});
test.each([null,123,"0","", "a"])("reject malformed run ID %s",runId=>{
 expect(()=>step(newLedger(),"blocked",{runId})).toThrow("Invalid workflow run identity");
});
test.each([null,123,"2027-01-01T00:05:00Z"])("reject noncanonical timestamp %s",at=>{
 expect(()=>step(newLedger(),"blocked",{at})).toThrow("Invalid event timestamp");
});
test("reject invalid transition identities in each nonterminal state",()=>{
 const l=newLedger(),base=step(l,"baseline-verified",{sha:a});
 const opened=step(base,"activation-pr-opened",{pr:1}),merged=step(opened,"activation-merged",{pr:1,sha:b});
 const rollback=step(merged,"rollback-pr-opened",{pr:2}),restored=step(rollback,"rollback-merged",{pr:2,sha:c});
 expect(()=>step(base,"baseline-verified",{sha:a})).toThrow("Invalid baseline");
 for(const pr of [0,-1,0.5,"1"])expect(()=>step(base,"activation-pr-opened",{pr})).toThrow("Invalid activation PR");
 for(const fields of [{pr:2,sha:b},{pr:1,sha:"short"},{pr:1,sha:a}])expect(()=>step(opened,"activation-merged",fields)).toThrow("Invalid activation merge identity");
 expect(()=>step(l,"activation-merged",{pr:1,sha:b})).toThrow("Invalid activation merge identity");
 expect(()=>step(opened,"activation-verified",{sha:b})).toThrow("Invalid activation evidence identity");
 expect(()=>step(l,"rollback-pr-opened",{pr:2})).toThrow("Invalid rollback PR");
 for(const pr of [0,1])expect(()=>step(merged,"rollback-pr-opened",{pr})).toThrow("Invalid rollback PR");
 expect(()=>step(merged,"rollback-merged",{pr:2,sha:c})).toThrow("Invalid rollback merge identity");
 for(const fields of [{pr:1,sha:c},{pr:2,sha:"short"},{pr:2,sha:a},{pr:2,sha:b}])expect(()=>step(rollback,"rollback-merged",fields)).toThrow("Invalid rollback merge identity");
 expect(()=>step(rollback,"rollback-verified",{sha:c})).toThrow("Invalid rollback evidence identity");
 expect(()=>step(restored,"rollback-verified",{sha:b})).toThrow("Invalid rollback evidence identity");
 expect(()=>step(base,"rollback-failed")).toThrow("No activation to recover");
 expect(()=>step(l,"not-a-transition")).toThrow("Unknown cutover event");
 expect(step(base,"premerge-failed").state).toBe("premerge-failed");
 expect(step(opened,"premerge-failed").state).toBe("premerge-failed");
 expect(step(rollback,"rollback-failed").state).toBe("rollback-failed");
 expect(step(restored,"rollback-failed").state).toBe("rollback-failed");
});

test("reject missing artifact digest rather than accepting incomplete evidence",()=>{
 const e=evidence();delete e[0].digest;
 expect(()=>step(newLedger(),"baseline-verified",{sha:a,evidence:e})).toThrow("Invalid baseline artifact identity");
});
