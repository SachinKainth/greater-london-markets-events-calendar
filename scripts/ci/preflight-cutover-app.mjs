// Trusted-main installation token preflight. GET only; no release authorization.
import process from "node:process";
import {writeFile} from "node:fs/promises";
const repo="SachinKainth/greater-london-markets-events-calendar",repoId=1187438579;
const token=process.env.GH_TOKEN;
const report={schemaVersion:1,scope:"GitHub App installation read-only preflight; no release mutation",status:"failed",checks:{}};
function need(ok,message){if(!ok)throw new Error(message);}
async function get(path){
 let res;
 try{res=await fetch("https://api.github.com"+path,{headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28"},redirect:"error",signal:AbortSignal.timeout(15000)});}
 catch{throw new Error("Installation API transport failed");}
 need(res.ok,"Installation API HTTP "+res.status);
 need(!res.headers.get("link")?.includes('rel="next"'),"Installation API pagination exceeds bound");
 try{return await res.json();}catch{throw new Error("Invalid installation API response");}
}
try{
 need(typeof token==="string"&&token.length>0,"Missing installation token");
 const installation=await get("/installation/repositories?per_page=100");
 need(installation.total_count===1&&installation.repositories?.length===1&&installation.repositories[0].id===repoId&&installation.repositories[0].full_name===repo,"Token scope is not exactly the calendar repository");
 report.checks.repositoryScope="passed";
 const prefix="/repos/"+repo;
 const [main,rules,actions,prs]=await Promise.all([get(prefix+"/branches/main"),get(prefix+"/rules/branches/main?per_page=100"),get(prefix+"/actions/workflows?per_page=100"),get(prefix+"/pulls?state=open&per_page=100")]);
 need(main.protected===true&&/^[a-f0-9]{40}$/.test(main.commit?.sha??""),"Protected main unavailable");
 need(Array.isArray(rules)&&rules.some(r=>r.type==="required_status_checks"&&r.parameters?.strict_required_status_checks_policy===true&&["build-test-lint","annual-metadata-provenance"].every(context=>r.parameters.required_status_checks?.some(c=>c.context===context&&c.integration_id===15368))),"Required checks not verified");
 need(actions.workflows?.some(w=>w.path===".github/workflows/verify-hosted-staged-calendar.yml")&&Array.isArray(prs),"Actions or pull request read access not verified");
 const checks=await get(prefix+"/commits/"+main.commit.sha+"/check-runs?per_page=100");
 need(Array.isArray(checks.check_runs),"Checks read access not verified");
 report.checks={...report.checks,protectedMain:"passed",actionsRead:"passed",pullRequestsRead:"passed",checksRead:"passed",mainSha:main.commit.sha};
 report.status="passed";
}catch(error){report.error=error instanceof Error?error.message:"Unknown preflight failure";process.exitCode=1;}
console.log(JSON.stringify(report,null,2));
if(process.argv[2])await writeFile(process.argv[2],JSON.stringify(report,null,2)+"\n");
