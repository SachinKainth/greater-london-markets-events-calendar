import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {createGitHubEvidenceReader} from "../scripts/ci/cutoverGitHubEvidence.js";
const repo="SachinKainth/greater-london-markets-events-calendar",origin="https://api.github.com/repos/"+repo;
const a="a".repeat(40),b="b".repeat(40);
const paths=["config/calendar.config.js","config/postcode.config.js"];
const specs=[["ci.yml","CI & Deploy","build-test-lint"],["annual-metadata-provenance.yml","Annual metadata provenance","annual-metadata-provenance"],["calendar-search-browser.yml","Calendar search browser checks","browser-search"],["cutover-planner.yml","Annual cutover planner dry run","plan"]];
const configFile=path=>{const bytes=Buffer.from(path+"\n");return {type:"file",path,encoding:"base64",content:bytes.toString("base64"),size:bytes.length,sha:createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")};};
function fixture(mode="normal"){
 const calls=[];let pullReads=0;
 const fetchImpl=async(url,options)=>{
  calls.push({url,method:options.method});
  const path=url.slice(origin.length),reply=(data,status=200)=>({ok:status===200,status,headers:{get:()=>mode==="pagination"?'<next>; rel="next"':null},json:async()=>data});
  if(path==="/pulls/7"){
   pullReads++;
   return reply({number:7,state:"open",draft:false,changed_files:2,base:{sha:a,ref:"main",repo:{full_name:repo}},head:{sha:mode==="changed"&&pullReads>1?a:b,repo:{full_name:repo}}});
  }
  if(path.startsWith("/pulls/7/files"))return reply(paths.map(filename=>({filename,status:"modified"})));
  if(path.startsWith("/contents/")){const p=path.slice(10).split("?")[0],f=configFile(p);return reply(mode==="corrupt"?{...f,sha:a}:f);}
  if(path==="/branches/main")return reply({commit:{sha:a}});
  const index=specs.findIndex(s=>path.startsWith("/actions/workflows/"+s[0]+"/"));
  if(index>=0){
   const [file,name]=specs[index];
   const w={id:index+10,run_attempt:1,head_sha:b,event:"pull_request",path:".github/workflows/"+file,name,head_repository:{full_name:repo},pull_requests:[{number:7,head:{sha:b}}],status:"completed",conclusion:mode==="failed"?"failure":"success"};
   return reply({total_count:1,workflow_runs:[w]});
  }
  const match=path.match(/^\/actions\/runs\/(\d+)\/attempts\/1\/jobs/);
  if(match){const id=Number(match[1]);return reply({total_count:1,jobs:[{name:specs[id-10][2],run_id:id,head_sha:b,status:"completed",conclusion:"success",check_run_url:origin+"/check-runs/"+(id+100)}]});}
  const check=path.match(/^\/check-runs\/(\d+)$/);
  if(check){const id=Number(check[1]);return reply({id,name:specs[id-110][2],head_sha:b,status:"completed",conclusion:"success",app:{slug:"github-actions",id:mode==="spoof"?1:15368}});}
  return reply({},404);
 };
 return {reader:createGitHubEvidenceReader({token:"test",fetchImpl}),calls};
}
const input={prNumber:7,baseSha:a,headSha:b};
test("collect exact PR, config, current main, latest workflow attempts and authentic checks",async()=>{
 const {reader,calls}=fixture();const evidence=await reader.collect(input);
 expect(evidence).toMatchObject({baseSha:a,headSha:b,mainSha:a,pull:{sameRepository:true,baseRef:"main"},changedFiles:paths.map(path=>({path,status:"modified"}))});
 expect(evidence.checks).toHaveLength(4);
 expect(evidence.checks.every(c=>c.headSha===b&&c.integrationId===15368&&c.conclusion==="success")).toBe(true);
 expect(calls.every(c=>c.method==="GET"&&c.url.startsWith(origin))).toBe(true);
});
test("failed workflow cannot be interpreted as a passing job",async()=>{
 const {reader}=fixture("failed");const evidence=await reader.collect(input);
 expect(evidence.checks.every(c=>c.conclusion==="not-success")).toBe(true);
});
test.each([["spoof","Check identity mismatch"],["corrupt","integrity mismatch"],["changed","PR changed"],["pagination","pagination exceeds"]])("reject %s evidence",async(mode,error)=>{
 const {reader}=fixture(mode);await expect(reader.collect(input)).rejects.toThrow(error);
});
test("invalid requested identity fails before network requests",async()=>{
 const {reader,calls}=fixture();await expect(reader.collect({...input,headSha:"short"})).rejects.toThrow("Invalid requested PR identity");expect(calls).toHaveLength(0);
});
