// Pure release recovery decision. No network, GitHub or filesystem writes.
import {CUTOVER} from "./cutoverPlan.js";
const shaPattern=/^[a-f0-9]{40}$/;
const validSha=s=>typeof s==="string"&&shaPattern.test(s);
const oldGate={enabled:false,snapshotSha256:null};
const newGate={enabled:true,snapshotSha256:CUTOVER.snapshot};
const gateMatches=(a,b)=>a?.enabled===b.enabled&&a?.snapshotSha256===b.snapshotSha256;
const hosts=["github-pages","cloudflare-production"];
function verifiedHost(report,sha,year,gate){
 return report?.status==="passed"&&report.sha===sha&&report.year===year&&gateMatches(report.postcode,gate);
}
// Caller must derive input from independently verified exact-commit evidence,
// not a workflow's self-reported success alone.
export function planRecovery({baseline,activation,current,verification,privacy,deadlineReached}){
 const result=(status,reason,changes=[])=>({status,reason,changes});
 if(!validSha(baseline?.sha)||baseline.year!==CUTOVER.previousYear||!gateMatches(baseline.postcode,oldGate)||
   !hosts.every(name=>verifiedHost(baseline.hosts?.[name],baseline.sha,CUTOVER.previousYear,oldGate))||
   baseline.privacy?.status!=="passed"||baseline.privacy.sha!==baseline.sha)
  return result("blocked","baseline-not-verified");
 if(!validSha(activation?.sha)||activation.sha===baseline.sha||activation.year!==CUTOVER.targetYear||
   !gateMatches(activation.postcode,newGate)||activation.baselineSha!==baseline.sha)
  return result("blocked","activation-identity-unverified");
 if(!validSha(current?.sha)||current.sha!==activation.sha)
  return result("blocked","main-advanced-or-identity-unknown");
 if(current.year!==CUTOVER.targetYear||!gateMatches(current.postcode,newGate))
  return result("blocked","current-config-not-exact-activation");
 const success=hosts.every(name=>verifiedHost(verification?.[name],activation.sha,CUTOVER.targetYear,newGate))&&
  privacy?.status==="passed"&&privacy.sha===activation.sha;
 if(success)return result("retain","both-hosts-and-privacy-verified");
 if(deadlineReached!==true)return result("wait","verification-incomplete-within-window");
 return result("rollback","required-verification-not-passed",[
  {path:"config/calendar.config.js",before:CUTOVER.targetYear,after:CUTOVER.previousYear},
  {path:"config/postcode.config.js",before:{...newGate},after:{...oldGate}}
 ]);
}
// Recovery is only successful when both deployments and privacy readback identify
// the actual rollback commit, not merely the old year or an old baseline build.
export function assessRollback({rollback,current,verification,privacy}){
 if(!validSha(rollback?.sha)||current?.sha!==rollback.sha||current.year!==CUTOVER.previousYear||!gateMatches(current.postcode,oldGate))
  return {status:"escalate",reason:"rollback-identity-unverified"};
 if(!hosts.every(name=>verifiedHost(verification?.[name],rollback.sha,CUTOVER.previousYear,oldGate))||
  privacy?.status!=="passed"||privacy.sha!==rollback.sha)
  return {status:"escalate",reason:"rollback-verification-incomplete"};
 return {status:"restored",reason:"both-hosts-and-privacy-verified"};
}
