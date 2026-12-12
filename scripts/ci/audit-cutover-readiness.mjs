// Read-only GitHub readiness audit. Never emit credentials or raw API responses.
import process from "node:process";
import {writeFile} from "node:fs/promises";
const repository="SachinKainth/greater-london-markets-events-calendar";
const token=process.env.GH_TOKEN;
const report={schemaVersion:1,checkedAt:new Date().toISOString(),repository,scope:"GET only; repository settings and active branch rules; no mutation",checks:{},blockers:[]};
async function get(path){
 try{
  const response=await fetch("https://api.github.com/repos/"+repository+path,{headers:{Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(token?{Authorization:"Bearer "+token}:{})},redirect:"error",signal:AbortSignal.timeout(15000)});
  return {http:response.status,data:response.ok?await response.json():null};
 }catch{return {http:null,data:null};}
}
const [repo,branch,rules,protection]=await Promise.all([get(""),get("/branches/main"),get("/rules/branches/main?per_page=100"),get("/branches/main/protection")]);
const bool=value=>typeof value==="boolean"?value:null;
const contexts=values=>Array.isArray(values)?values.filter(v=>typeof v==="string").sort():[];
const check=(name,condition)=>{if(!condition)report.blockers.push(name);};
report.checks.repository={http:repo.http,defaultBranch:repo.data?.default_branch==="main",autoMerge:bool(repo.data?.allow_auto_merge),squashMerge:bool(repo.data?.allow_squash_merge)};
report.checks.branch={http:branch.http,protected:bool(branch.data?.protected),sha:/^[a-f0-9]{40}$/.test(branch.data?.commit?.sha??"")?branch.data.commit.sha:null};
const active=Array.isArray(rules.data)?rules.data:null;
report.checks.activeRules={http:rules.http,types:active?.map(r=>r.type).filter(x=>typeof x==="string").sort()??null,
 requiredChecks:contexts(active?.filter(r=>r.type==="required_status_checks").flatMap(r=>(r.parameters?.required_status_checks??[]).map(c=>c.context))),
 pullRequestReviews:active?.filter(r=>r.type==="pull_request").map(r=>({count:r.parameters?.required_approving_review_count??null,codeOwners:bool(r.parameters?.require_code_owner_review),lastPushApproval:bool(r.parameters?.require_last_push_approval)}))??null};
const p=protection.data;
report.checks.classicProtection={http:protection.http,requiredChecks:contexts(p?.required_status_checks?.contexts),
 strict:bool(p?.required_status_checks?.strict),enforceAdmins:bool(p?.enforce_admins?.enabled),
 requiredReviews:p?.required_pull_request_reviews?.required_approving_review_count??null,
 forcePushes:bool(p?.allow_force_pushes?.enabled),deletions:bool(p?.allow_deletions?.enabled)};
report.checks.configuration={appIdConfigured:Boolean(process.env.CUTOVER_APP_ID),appKeyConfigured:process.env.CUTOVER_APP_KEY_PRESENT==="true",emailConfigured:process.env.CUTOVER_EMAIL_PRESENT==="true"};
check("repository-main-unverified",report.checks.repository.defaultBranch);
check("auto-merge-disabled",report.checks.repository.autoMerge===true);
check("squash-merge-disabled",report.checks.repository.squashMerge===true);
check("main-protection-unverified",report.checks.branch.protected===true);
check("active-rules-unavailable",active!==null);
check("classic-protection-unavailable-or-absent",protection.http===200);
check("required-checks-unverified",report.checks.activeRules.requiredChecks.length+report.checks.classicProtection.requiredChecks.length>0);
check("automation-app-not-configured",report.checks.configuration.appIdConfigured&&report.checks.configuration.appKeyConfigured);
check("notification-not-configured",report.checks.configuration.emailConfigured);
// Even a completely green inventory is not authorization: review exact check identities,
// bypass actors, review requirements, credential scope, and real end-to-end drills.
report.status="review-required";
console.log(JSON.stringify(report,null,2));
if(process.argv[2])await writeFile(process.argv[2],JSON.stringify(report,null,2)+"\n");
