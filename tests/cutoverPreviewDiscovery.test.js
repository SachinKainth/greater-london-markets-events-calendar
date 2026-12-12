import {Buffer} from "node:buffer";
import {selectCloudflarePreview,createCloudflarePreviewResolver} from "../scripts/ci/cutoverPreviewDiscovery.js";
const repo="SachinKainth/greater-london-markets-events-calendar",worker="greater-london-markets-events-calendar";
const head="aac8e20750d53dde0deb066f2202ae8fd868c373",old="0".repeat(40),url="https://989e0f00-greater-london-markets-events-calendar.sachinkainth.workers.dev";
const app={id:85455,slug:"cloudflare-workers-and-pages"};
// Shape observed in actual PR #686, comment 7655533248 and check 150706268376.
const row={commit_hash:head,status:"Deployed",deployment_urls:[url],deployment_state:"Preview URL unavailable"};
const data={version:2,worker_name:worker,rows:[row]};
const comment=(d=data)=>({user:{id:73139402,login:"cloudflare-workers-and-pages[bot]",type:"Bot"},performed_via_github_app:app,body:"[cloudflare-bot-data]: #"+Buffer.from(JSON.stringify(d)).toString("base64")+"\n\nUntrusted visible text"});
const check={name:"Workers Builds: "+worker,head_sha:head,app,status:"completed",conclusion:"success"};
const select=(overrides={})=>selectCloudflarePreview({headSha:head,mode:"activate",comments:[comment()],checks:[check],...overrides});
test("exact observed Cloudflare metadata resolves version URL, not visible text or alias",()=>{
 expect(select()).toEqual({status:"ready",url:url+"/"});
 expect(select({mode:"rollback"})).toEqual({status:"ready",url:url+"/"});
});
test("missing, stale or running authentic evidence waits without guessing",()=>{
 for(const patch of [{checks:[]},{checks:[{...check,head_sha:old}]},{checks:[{...check,status:"in_progress"}]},{comments:[]},{comments:[comment({...data,rows:[{...row,commit_hash:old}]})]}]){
  expect(select(patch)).toEqual({status:"pending"});
 }
});
test("ignore forged comments and checks; never accept other apps",()=>{
 expect(select({comments:[{...comment(),performed_via_github_app:{id:999,slug:app.slug}}]})).toEqual({status:"pending"});
 expect(select({checks:[{...check,app:{...app,id:999}}]})).toEqual({status:"pending"});
});
test("failed, duplicate, invalid schema and ambiguous evidence block",()=>{
 for(const patch of [{checks:[{...check,conclusion:"failure"}]},{checks:[check,check]},{comments:[comment(),comment()]},{comments:[comment({...data,version:3})]},{comments:[comment({...data,rows:[row,row]})]},{comments:[comment({...data,rows:[{...row,status:"Failed"}]})]},{comments:[{...comment(),body:"[cloudflare-bot-data]: #bad!"}]}]){
  expect(select(patch)).toEqual({status:"failed"});
 }
});
test.each(["https://greater-london-markets-events-calendar.sachinkainth.workers.dev","https://feature-branch-greater-london-markets-events-calendar.sachinkainth.workers.dev","https://example.com","https://989e0f00-greater-london-markets-events-calendar.sachinkainth.workers.dev/?token=x"])("reject unsafe or mutable preview %s",bad=>{
 expect(select({comments:[comment({...data,rows:[{...row,deployment_urls:[bad]}]})]})).toEqual({status:"failed"});
});
function fixture({stale=false,paginated=false}={}){
 const calls=[];let reads=0;
 const p={number:686,state:"open",draft:false,head:{sha:head,repo:{full_name:repo}},base:{ref:"main",repo:{full_name:repo}}};
 const fetchImpl=async(url,opts)=>{
  const path=url.split("/repos/"+repo)[1];
  calls.push({path,method:opts.method});
  const body=path==="/pulls/686"?(++reads===2&&stale?{...p,head:{...p.head,sha:old}}:p):path.startsWith("/issues/")?[comment()]:{total_count:1,check_runs:[check]};
  return {ok:true,status:200,json:async()=>body,headers:{get:()=>paginated&&path.startsWith("/issues/")?'rel="next"':null}};
 };
 return {calls,resolve:createCloudflarePreviewResolver({token:"test",fetchImpl})};
}
const intent={headSha:head,prNumber:686,mode:"activate"};
test("fetch authentic PR and evidence, recheck PR after selection",async()=>{
 const f=fixture();
 expect(await f.resolve(intent)).toEqual({status:"ready",url:url+"/"});
 expect(f.calls.filter(c=>c.path==="/pulls/686")).toHaveLength(2);
 expect(f.calls.every(c=>c.method==="GET")).toBe(true);
});
test("changed PR or incomplete listing cannot authorize preview",async()=>{
 await expect(fixture({stale:true}).resolve(intent)).rejects.toThrow("identity changed");
 await expect(fixture({paginated:true}).resolve(intent)).rejects.toThrow("Incomplete");
});
