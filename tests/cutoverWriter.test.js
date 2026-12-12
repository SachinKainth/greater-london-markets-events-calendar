import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {createCutoverWriter} from "../scripts/ci/cutoverWriter.js";
import {buildCandidate} from "../scripts/ci/cutoverCandidate.js";
const base="a".repeat(40),head="b".repeat(40),tree="c".repeat(40),repo="SachinKainth/greater-london-markets-events-calendar";
const y="config/calendar.config.js",p="config/postcode.config.js";
const configs={[y]:"export const ACTIVE_YEAR = 2026;\n",[p]:"export const POSTCODE_RELEASE = Object.freeze({enabled:false,snapshotSha256:null});\n"};
const wanted=buildCandidate("activate",configs);
const ledger={schemaVersion:1,release:"calendar-2027",state:"baseline-verified",baselineSha:base};
const intent={mode:"activate",baseSha:base,ledger};
const start=Date.parse("2027-01-01T00:00:00Z");
const branch="ops/calendar-2027-activate",ref="refs/heads/"+branch;
const pr={number:7,state:"open",draft:false,head:{ref:branch,sha:head,repo:{full_name:repo}},base:{ref:"main",sha:base,repo:{full_name:repo}},body:"<!-- annual-cutover:2027:activate -->"};
function fixture(mode="new",now=start){
 const calls=[];let currentRef=["existing","closed","branch-only","bad-head"].includes(mode),existing=["existing","closed","bad-head"].includes(mode);
 const fetchImpl=async(url,opts)=>{
  const path=url.split("/repos/"+repo)[1],body=opts.body?JSON.parse(opts.body):null;
  calls.push({method:opts.method,path,body});
  const reply=(data,status=200)=>({ok:status>=200&&status<300,status,json:async()=>data});
  if(path==="/branches/main")return reply({commit:{sha:mode==="advanced"?head:base}});
  if(path.startsWith("/contents/")){
   const [pathName,query]=path.slice(10).split("?"),text=(query==="ref="+base?configs:wanted)[pathName];
   const bytes=Buffer.from(text);
   return reply({type:"file",path:pathName,encoding:"base64",content:bytes.toString("base64"),size:bytes.length,sha:createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")});
  }
  if(path.startsWith("/pulls?"))return reply(existing?[{...pr,state:mode==="closed"?"closed":"open"}]:[]);
  if(path==="/git/ref/heads/"+branch)return currentRef?reply({ref,object:{sha:head}}):reply({},404);
  if(path==="/git/commits/"+base)return reply({sha:base,tree:{sha:tree}});
  if(path==="/git/trees")return reply({sha:tree},201);
  if(path==="/git/commits")return reply({sha:head},201);
  if(path==="/git/commits/"+head)return reply({sha:head,parents:[{sha:mode==="bad-head"?head:base}]});
  if(path.startsWith("/compare/"))return reply({status:"ahead",ahead_by:1,behind_by:0,files:[y,p].map(filename=>({filename,status:"modified"}))});
  if(path==="/git/refs"){currentRef=true;return reply({ref,object:{sha:head}},201);}
  if(path==="/pulls"){existing=true;return reply(pr,201);}
  return reply({},404);
 };
 return {writer:createCutoverWriter({token:"test",fetchImpl,clock:()=>now}),calls};
}
test("create a single exact-config commit and protected-branch PR, then reuse on restart",async()=>{
 const {writer,calls}=fixture();
 expect(await writer.open(intent)).toEqual({prNumber:7,headSha:head,baseSha:base,reused:false});
 const writes=calls.filter(c=>c.method==="POST");
 expect(writes.map(c=>c.path)).toEqual(["/git/trees","/git/commits","/git/refs","/pulls"]);
 expect(writes[0].body.tree.map(x=>[x.path,x.content])).toEqual([[y,wanted[y]],[p,wanted[p]]]);
 expect(writes[1].body.parents).toEqual([base]);
 expect(writes[2].body).toEqual({ref,sha:head});
 expect(writes[3].body).toMatchObject({head:branch,base:"main",draft:false});
 expect((await writer.open(intent)).reused).toBe(true);
 expect(calls.filter(c=>c.method==="POST")).toHaveLength(4);
});
test("resume branch-only interruption without recreating branch or commit",async()=>{
 const {writer,calls}=fixture("branch-only");
 expect((await writer.open(intent)).prNumber).toBe(7);
 expect(calls.filter(c=>c.method==="POST").map(c=>c.path)).toEqual(["/pulls"]);
});
test.each([["advanced","Main advanced"],["closed","Existing release PR identity mismatch"],["bad-head","Unexpected candidate parent"]])("reject %s release",async(mode,message)=>{
 const {writer,calls}=fixture(mode);
 await expect(writer.open(intent)).rejects.toThrow(message);
 expect(calls.every(c=>c.method==="GET")).toBe(true);
});
test("no write outside activation window or after terminal ledger",async()=>{
 const {writer,calls}=fixture("new",start-1000);
 await expect(writer.open(intent)).rejects.toThrow("Outside approved");
 expect(calls).toHaveLength(0);
 const f=fixture();
 await expect(f.writer.open({...intent,ledger:{...ledger,state:"rolled-back"}})).rejects.toThrow("not authorized");
 await expect(f.writer.merge({...intent,headSha:head,prNumber:7})).rejects.toThrow("not recorded");
 expect(f.calls).toHaveLength(0);
});
