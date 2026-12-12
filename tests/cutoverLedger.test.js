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
