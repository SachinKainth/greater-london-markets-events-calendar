import {CUTOVER} from "../scripts/ci/cutoverPlan.js";
import {planRecovery,assessRollback} from "../scripts/ci/cutoverRecovery.js";
const oldGate={enabled:false,snapshotSha256:null};
const newGate={enabled:true,snapshotSha256:CUTOVER.snapshot};
const a="a".repeat(40),b="b".repeat(40),c="c".repeat(40);
const observed=(sha,year,postcode)=>({status:"passed",sha,year,postcode});
const hosts=(sha,year,postcode)=>({"github-pages":observed(sha,year,postcode),"cloudflare-production":observed(sha,year,postcode)});
const fixture=()=>({
 baseline:{sha:a,year:2026,postcode:oldGate,hosts:hosts(a,2026,oldGate),privacy:{status:"passed",sha:a}},
 activation:{sha:b,baselineSha:a,year:2027,postcode:newGate},
 current:{sha:b,year:2027,postcode:newGate},
 verification:hosts(b,2027,newGate),privacy:{status:"passed",sha:b},deadlineReached:true
});
test("retain only when both hosts and privacy confirm exact activation",()=>{
 expect(planRecovery(fixture())).toEqual({status:"retain",reason:"both-hosts-and-privacy-verified",changes:[]});
});
test.each(["github-pages","cloudflare-production"])("single host failure %s rolls back only the approved two config files",host=>{
 const f=fixture();f.verification[host].status="failed";
 expect(planRecovery(f)).toEqual({status:"rollback",reason:"required-verification-not-passed",changes:[
 {path:"config/calendar.config.js",before:2027,after:2026},
 {path:"config/postcode.config.js",before:newGate,after:oldGate}]});
 f.deadlineReached=false;expect(planRecovery(f)).toMatchObject({status:"wait",changes:[]});
});
test.each(["failed","missing","stale"])("privacy %s is not success",kind=>{
 const f=fixture();f.privacy=kind==="missing"?null:{status:kind==="stale"?"passed":"failed",sha:a};
 expect(planRecovery(f)).toMatchObject({status:"rollback"});
});
test("stale host SHA cannot be treated as success",()=>{
 const f=fixture();f.verification["github-pages"].sha=a;
 expect(planRecovery(f)).toMatchObject({status:"rollback"});
});
test.each(["baseline","activation","current"])("missing %s evidence blocks mutation",key=>{
 const f=fixture();f[key]=null;
 expect(planRecovery(f)).toMatchObject({status:"blocked",changes:[]});
});
test("concurrent changes or changed gate block automatic rollback",()=>{
 const f=fixture();f.current.sha=c;
 expect(planRecovery(f)).toMatchObject({status:"blocked",changes:[]});
 f.current.sha=b;f.current.postcode=oldGate;
 expect(planRecovery(f)).toMatchObject({status:"blocked",changes:[]});
});
test("rollback success requires both hosts and privacy on new rollback SHA",()=>{
 const f={rollback:{sha:c},current:{sha:c,year:2026,postcode:oldGate},verification:hosts(c,2026,oldGate),privacy:{status:"passed",sha:c}};
 expect(assessRollback(f)).toMatchObject({status:"restored"});
 f.verification["cloudflare-production"].sha=a;expect(assessRollback(f)).toMatchObject({status:"escalate"});
 f.verification=hosts(c,2026,oldGate);f.privacy.sha=a;expect(assessRollback(f)).toMatchObject({status:"escalate"});
});
