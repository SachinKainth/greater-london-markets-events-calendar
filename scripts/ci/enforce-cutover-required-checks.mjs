// One-time owner-approved narrow ruleset strengthening. Run only from trusted main.
import process from "node:process";
import assert from "node:assert/strict";
import {writeFile} from "node:fs/promises";
const repo="SachinKainth/greater-london-markets-events-calendar";
const id=28251953, path="/rulesets/"+id;
const names=["annual-metadata-provenance","build-test-lint"];
const token=process.env.ADMIN_TOKEN;
const report={schemaVersion:1,checkedAt:new Date().toISOString(),rulesetId:id,status:"failed",writeAttempted:false};
async function api(route,method="GET",body,credential=token){
 const res=await fetch("https://api.github.com/repos/"+repo+route,{method,headers:{Authorization:"Bearer "+credential,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","Content-Type":"application/json"},...(body?{body:JSON.stringify(body)}:{}),redirect:"error",signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw new Error(method+" "+route+" returned HTTP "+res.status);
 return res.json();
}
function validate(d){
 assert.equal(d.id,id,"Wrong ruleset");
 assert.equal(d.source_type,"Repository");
 assert.equal(d.target,"branch");assert.equal(d.enforcement,"active");
 assert.deepEqual(d.conditions,{ref_name:{include:["~DEFAULT_BRANCH"],exclude:[]}});
 assert.deepEqual(d.bypass_actors,[]);
 assert(Array.isArray(d.rules));
 const types=d.rules.map(r=>r.type).sort();
 assert(types.includes("deletion")&&types.includes("non_fast_forward"));
 assert(types.every(t=>["deletion","non_fast_forward","required_status_checks"].includes(t)),"Unexpected rule; manual review required");
 assert.equal(new Set(types).size,types.length);
}
try{
 assert(token,"ADMIN_TOKEN missing");
 assert.equal(process.env.GITHUB_REPOSITORY,repo);
 assert.equal(process.env.GITHUB_REF,"refs/heads/main");
 const d=await api(path);validate(d);
 // Identify the GitHub Actions integration from actual successful checks on reviewed PR #658.
 assert(process.env.CHECKS_READ_TOKEN,"Missing separate checks-read credential");
 const runs=await api("/commits/a4d9b5a5052d56ef4df9876ce0d07bf178a64957/check-runs?per_page=100","GET",undefined,process.env.CHECKS_READ_TOKEN);
 const required=names.map(context=>{
  const candidates=(runs.check_runs??[]).filter(c=>c.name===context&&c.conclusion==="success"&&c.app?.slug==="github-actions"&&Number.isSafeInteger(c.app.id));
  assert(candidates.length>0,"No successful Actions check found for "+context);
  const ids=[...new Set(candidates.map(c=>c.app.id))];assert.equal(ids.length,1,"Ambiguous integration");
  return {context,integration_id:ids[0]};
 });
 const wanted={type:"required_status_checks",parameters:{strict_required_status_checks_policy:true,required_status_checks:required}};
 const equivalent=r=>r?.parameters?.strict_required_status_checks_policy===true&&JSON.stringify((r.parameters.required_status_checks??[]).map(c=>({context:c.context,integration_id:c.integration_id})).sort((a,b)=>a.context.localeCompare(b.context)))===JSON.stringify(required);
 const existing=d.rules.find(r=>r.type==="required_status_checks");
 report.before=d.rules.map(r=>r.type);
 report.requiredChecks=required;
 if(existing){assert(equivalent(existing),"Existing required-check rule differs; do not overwrite");}
 else{
  const latest=await api(path);validate(latest);
  assert.deepEqual(latest,d,"Ruleset changed concurrently; refusing write");
  report.writeAttempted=true;
  await api(path,"PUT",{name:d.name,target:d.target,enforcement:d.enforcement,conditions:d.conditions,bypass_actors:d.bypass_actors,rules:[...d.rules,wanted]});
 }
 const after=await api(path);validate(after);
 assert.equal(after.name,d.name);
 assert.deepEqual(after.rules.filter(r=>r.type!=="required_status_checks"),d.rules.filter(r=>r.type!=="required_status_checks"));
 assert(equivalent(after.rules.find(r=>r.type==="required_status_checks")),"Readback differs");
 const active=await api("/rules/branches/main?per_page=100");
 assert(active.some(r=>r.ruleset_id===id&&r.type==="required_status_checks"&&equivalent(r)),"Active main branch rules do not confirm required checks");
 report.after=after.rules.map(r=>r.type);report.strict=true;report.status="success";
}catch(error){report.error=error?.code==="ERR_ASSERTION"?"Guard or readback assertion failed; inspect reviewed script and sanitized report":error instanceof Error?error.message:"Unknown failure";}
console.log(JSON.stringify(report,null,2));
await writeFile(process.argv[2],JSON.stringify(report,null,2)+"\n");
if(report.status!=="success")process.exitCode=1;
