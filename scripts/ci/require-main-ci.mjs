// One-time, repository-specific ruleset strengthening. No credential output.
import assert from "node:assert/strict";
import process from "node:process";
import {writeFile} from "node:fs/promises";
const repo="SachinKainth/greater-london-markets-events-calendar";
const id=28251953;
const evidenceSha="a4d9b5a5052d56ef4df9876ce0d07bf178a64957";
const names=["build-test-lint","annual-metadata-provenance"];
const token=process.env.ADMIN_TOKEN;
const report={schemaVersion:1,repository:repo,rulesetId:id,checkedAt:new Date().toISOString(),status:"failed",changed:false};
class SafeError extends Error{}
async function request(path,{method="GET",body,publicRead=false}={}){
 let response;
 try{
  response=await fetch("https://api.github.com/repos/"+repo+path,{method,redirect:"error",signal:AbortSignal.timeout(20000),
   headers:{Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(publicRead?{}:{Authorization:"Bearer "+token}),...(body?{"Content-Type":"application/json"}:{})},
   ...(body?{body:JSON.stringify(body)}:{})});
 }catch{throw new SafeError(method+" request failed");}
 if(!response.ok)throw new SafeError(method+" HTTP "+response.status);
 try{return await response.json();}catch{throw new SafeError(method+" invalid JSON");}
}
function validateIdentity(s){
 assert.equal(s.id,id);
 assert.equal(s.source,repo);
 assert.equal(s.source_type,"Repository");
 assert.equal(s.target,"branch");
 assert.equal(s.enforcement,"active");
 assert.deepEqual(s.conditions,{ref_name:{include:["~DEFAULT_BRANCH"],exclude:[]}});
 assert.deepEqual(s.bypass_actors,[]);
 assert.equal(typeof s.name,"string");
}
function shape(s){return {name:s.name,target:s.target,enforcement:s.enforcement,bypass_actors:s.bypass_actors,conditions:s.conditions,rules:s.rules};}
function summarize(s){return {ruleTypes:s.rules.map(r=>r.type).sort(),bypassCount:s.bypass_actors.length,strict:s.rules.find(r=>r.type==="required_status_checks")?.parameters?.strict_required_status_checks_policy??null,checks:s.rules.find(r=>r.type==="required_status_checks")?.parameters?.required_status_checks??[]};}
try{
 if(!token)throw new SafeError("ADMIN_TOKEN is missing");
 assert.equal(process.env.GITHUB_REPOSITORY,repo);
 assert.equal(process.env.GITHUB_REF,"refs/heads/main");
 assert.equal(process.env.GITHUB_EVENT_NAME,"push");
 const metadata=await request("");
 assert.equal(metadata.default_branch,"main");
 assert.equal(metadata.allow_auto_merge,true);
 // Bind required status contexts to GitHub Actions itself, using successful
 // check-run evidence on the reviewed predecessor PR, not a guessed app ID.
 const checks=[];
 for(const name of names){
  const path="/commits/"+evidenceSha+"/check-runs?check_name="+encodeURIComponent(name)+"&filter=latest&per_page=100";
  let data;
  try{data=await request(path,{publicRead:true});}catch{data=await request(path);}
  const rows=(data.check_runs??[]).filter(x=>x.name===name&&x.status==="completed"&&x.conclusion==="success"&&x.app?.slug==="github-actions"&&Number.isSafeInteger(x.app.id)&&x.app.id>0);
  assert.equal(rows.length,1);
  checks.push({context:name,integration_id:rows[0].app.id});
 }
 assert.equal(checks[0].integration_id,checks[1].integration_id);
 report.checkEvidence={sha:evidenceSha,checks};
 const path="/rulesets/"+id;
 const before=await request(path);validateIdentity(before);
 report.before=summarize(before);
 const previous=shape(before);
 const baseRules=before.rules.filter(x=>x.type!=="required_status_checks");
 assert.deepEqual(baseRules.map(x=>x.type).sort(),["deletion","non_fast_forward"]);
 const required={type:"required_status_checks",parameters:{strict_required_status_checks_policy:true,do_not_enforce_on_create:false,required_status_checks:checks}};
 const existing=before.rules.filter(x=>x.type==="required_status_checks");
 assert(existing.length<=1);
 function verifyRequired(r){
  assert.equal(r.type,"required_status_checks");
  assert.equal(r.parameters.strict_required_status_checks_policy,true);
  assert.notEqual(r.parameters.do_not_enforce_on_create,true);
  assert.deepEqual([...r.parameters.required_status_checks].sort((a,b)=>a.context.localeCompare(b.context)),[...checks].sort((a,b)=>a.context.localeCompare(b.context)));
 }
 if(existing.length){
  verifyRequired(existing[0]);
 }else{
  // Fail closed if another operator changed anything between the two reads.
  const fresh=await request(path);validateIdentity(fresh);assert.deepEqual(shape(fresh),previous);
  await request(path,{method:"PUT",body:{...previous,rules:[...baseRules,required]}});
  report.changed=true;
 }
 const after=await request(path);validateIdentity(after);
 assert.deepEqual(after.rules.filter(x=>x.type!=="required_status_checks"),baseRules);
 assert.equal(after.name,before.name);
 const applied=after.rules.filter(x=>x.type==="required_status_checks");assert.equal(applied.length,1);verifyRequired(applied[0]);
 report.after=summarize(after);
 const active=await request("/rules/branches/main?per_page=100");
 assert(Array.isArray(active));
 const effective=active.filter(x=>x.type==="required_status_checks"&&x.ruleset_id===id);
 assert.equal(effective.length,1);verifyRequired(effective[0]);
 report.effectiveOnMain=true;
 report.status="success";
}catch(error){report.error=error instanceof SafeError?error.message:"Unexpected ruleset/check identity or API schema; inspect sanitized report";process.exitCode=1;}
console.log(JSON.stringify(report,null,2));
if(process.argv[2])await writeFile(process.argv[2],JSON.stringify(report,null,2)+"\n");
