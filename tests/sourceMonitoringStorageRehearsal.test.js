/** @jest-environment node */
import {createHash} from "node:crypto";
import {Buffer} from "node:buffer";
import {readFileSync} from "node:fs";
import {rehearseMonitoringStorage} from "../scripts/evidence/sourceMonitoringStorageRehearsal.js";
const branch="ops/source-monitoring-storage-drill-123-1",ref="refs/heads/"+branch;
const root="https://api.github.com/repos/SachinKainth/greater-london-markets-events-calendar-monitoring-sandbox";
const repository={id:123456,full_name:"SachinKainth/greater-london-markets-events-calendar-monitoring-sandbox",private:true,visibility:"private",fork:false,archived:false,disabled:false,has_pages:false,default_branch:"main"};
const treeSha="a".repeat(40),commitSha="b".repeat(40),folderSha="c".repeat(40);
const env={GITHUB_ACTIONS:"true",GITHUB_REPOSITORY:"SachinKainth/greater-london-markets-events-calendar",GITHUB_REF:"refs/heads/main",GITHUB_EVENT_NAME:"workflow_dispatch",GITHUB_SHA:"d".repeat(40),GITHUB_RUN_ID:"123",GITHUB_RUN_ATTEMPT:"1",SOURCE_MONITORING_DRILL_APPROVED:"true",SOURCE_MONITORING_ISOLATED_DRILL_VERIFIED:"true",SOURCE_MONITORING_ISOLATED_DRILL_REPOSITORY_ID:"123456",SOURCE_MONITORING_ISOLATED_DRILL_TOKEN:"fixture"};
const blob=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
function fixture({metadata=repository,status=200}={}){
 let present=false;
 const files=new Map(),calls=[];
 const reply=(value,status=200)=>new Response(JSON.stringify(value),{status});
 const fetchImpl=jest.fn(async(url,options)=>{
  expect(url===root||url.startsWith(root+"/")).toBe(true);
  const path=url.slice(root.length),method=options.method,b=options.body?JSON.parse(options.body):null;
  calls.push({path,method});
  if(path==="")return reply(metadata,status);
  if(path==="/git/ref/heads/"+branch)return present?reply({ref,object:{type:"commit",sha:commitSha}}):reply({},404);
  if(path==="/git/trees"&&method==="POST"){
   for(const f of b.tree)files.set(f.path,Buffer.from(f.content));
   return reply({sha:treeSha},201);
  }
  if(path==="/git/trees/"+treeSha+"?recursive=1")return reply({sha:treeSha,truncated:false,tree:[{path:"source-monitoring-state",type:"tree",mode:"040000",sha:folderSha},...[...files].map(([path,bytes])=>({path,type:"blob",mode:"100644",sha:blob(bytes)}))]});
  if(path==="/git/commits"&&method==="POST")return reply({sha:commitSha,tree:{sha:treeSha},parents:[]},201);
  if(path==="/git/commits/"+commitSha)return reply({sha:commitSha,tree:{sha:treeSha},parents:[]});
  if(path==="/git/refs"&&method==="POST"){expect(b.ref).toBe(ref);present=true;return reply({ref,object:{type:"commit",sha:commitSha}},201);}
  if(path.startsWith("/contents/")){
   const key=path.slice("/contents/".length).split("?")[0],bytes=files.get(key);
   expect(bytes).toBeDefined();
   if(method==="GET"){
    expect(path.endsWith("?ref="+encodeURIComponent(branch))).toBe(true);
    return reply({type:"file",path:key,encoding:"base64",content:bytes.toString("base64"),sha:blob(bytes),size:bytes.length});
   }
   expect(method).toBe("PUT");expect(b.branch).toBe(branch);expect(b.sha).toBe(blob(bytes));
   files.set(key,Buffer.from(b.content,"base64"));
   return reply({},200);
  }
  throw Error("Unexpected fixture call");
 });
 return {files,calls,fetchImpl};
}
test("hosted drill uses real adapters and retains one synthetic charge after lost acknowledgement",async()=>{
 const f=fixture(),report=await rehearseMonitoringStorage({env,fetchImpl:f.fetchImpl,clock:()=>1000});
 expect(report).toMatchObject({status:"passed",repository:repository.full_name,repositoryId:"123456",branch,productionMutated:false,sourceRequests:0,emails:0,githubWrites:6});
 expect(report.checks).toContain("lost-write-acknowledgement");
 expect(report.githubCalls).toBe(f.calls.length);
 expect(f.calls[0]).toEqual({path:"",method:"GET"});
 expect(f.calls.filter(c=>c.method==="PUT"&&c.path.includes("requests.json"))).toHaveLength(1);
 expect(JSON.parse(f.files.get("source-monitoring-state/requests.json").toString()).journal.state.rows).toHaveLength(1);
});
test("untrusted or unapproved invocation is rejected before any network request",async()=>{
 const f=fixture();
 for(const override of [{GITHUB_REF:"refs/heads/other"},{GITHUB_EVENT_NAME:"schedule"},{SOURCE_MONITORING_DRILL_APPROVED:"false"},{SOURCE_MONITORING_ISOLATED_DRILL_VERIFIED:"false",SOURCE_MONITORING_DRILL_DEPLOY_EXCLUDED:"true"},{SOURCE_MONITORING_ISOLATED_DRILL_REPOSITORY_ID:""},{SOURCE_MONITORING_ISOLATED_DRILL_TOKEN:"",SOURCE_MONITORING_DRILL_TOKEN:"legacy"}]){
  await expect(rehearseMonitoringStorage({env:{...env,...override},fetchImpl:f.fetchImpl})).rejects.toThrow();
 }
 expect(f.fetchImpl).not.toHaveBeenCalled();
});
test("wrong or unsafe repository metadata fails before any mutation",async()=>{
 for(const options of [{metadata:{...repository,id:999}},{metadata:{...repository,full_name:env.GITHUB_REPOSITORY}},{metadata:{...repository,private:false}},{metadata:{...repository,visibility:"public"}},{metadata:{...repository,has_pages:true}},{metadata:{...repository,archived:true}},{metadata:{...repository,disabled:true}},{metadata:{...repository,fork:true}},{metadata:{...repository,default_branch:"other"}},{status:403}]){
  const f=fixture(options);
  await expect(rehearseMonitoringStorage({env,fetchImpl:f.fetchImpl})).rejects.toThrow();
  expect(f.calls).toEqual([{path:"",method:"GET"}]);
 }
});
test("manual workflow defaults to no approval and requires reviewed deployment exclusion",()=>{
 const workflow=readFileSync(".github/workflows/source-monitoring-storage-rehearsal.yml","utf8");
 expect(workflow).toContain("default: false");
 expect(workflow).toContain("vars.SOURCE_MONITORING_ISOLATED_DRILL_VERIFIED == 'true'");
 expect(workflow).toContain("workflow_dispatch:");
 expect(workflow).not.toContain("schedule:");
 expect(workflow).not.toContain("SOURCE_MONITORING_STORAGE_TOKEN");
 expect(workflow).not.toContain("contents: write");
 expect(workflow).not.toContain("github.token");
 expect(workflow).not.toContain("SOURCE_MONITORING_DRILL_DEPLOY_EXCLUDED");
 expect(workflow).toContain("secrets.SOURCE_MONITORING_ISOLATED_DRILL_TOKEN");
});
