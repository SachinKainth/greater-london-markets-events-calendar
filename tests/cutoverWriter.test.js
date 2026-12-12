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

const mergedSha="d".repeat(40);
const recorded={...intent,prNumber:7,headSha:head,ledger:{...ledger,state:"activation-pr-open",activationPr:7,activationHead:head}};
function reconcileFixture(initial="open",now=Date.parse("2027-01-02T00:00:00Z")){
 let state=initial, calls=[];
 const fetchImpl=async(url,opts)=>{
  const path=url.split("/repos/"+repo)[1];
  calls.push({path,method:opts.method,body:opts.body?JSON.parse(opts.body):null});
  const reply=data=>({ok:true,status:200,json:async()=>data});
  const snapshot=()=>({...pr,number:7,state:state==="merged"?"closed":state==="changed"?"open":state,merged:state==="merged",merge_commit_sha:state==="merged"?mergedSha:null,head:{...pr.head,sha:state==="changed"?tree:head}});
  if(path==="/pulls/7"){
   if(opts.method==="PATCH"){state=state==="race"?"merged":"closed";return reply(snapshot());}
   return reply(state==="race"?{...snapshot(),state:"open"}:snapshot());
  }
  if(path.startsWith("/pulls?"))return reply(state==="absent"?[]:[snapshot()]);
  if(path.startsWith("/contents/")){
   const [name,query]=path.slice(10).split("?"),bytes=Buffer.from((query==="ref="+base?configs:wanted)[name]);
   return reply({type:"file",path:name,encoding:"base64",content:bytes.toString("base64"),size:bytes.length,sha:createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")});
  }
  if(path.startsWith("/git/commits/"))return reply({sha:path.split("/").pop(),parents:[{sha:base}]});
  if(path.startsWith("/compare/"))return reply({status:"ahead",ahead_by:1,behind_by:0,files:[y,p].map(filename=>({filename,status:"modified"}))});
  throw Error("Unexpected request "+path);
 };
 return {writer:createCutoverWriter({token:"test",fetchImpl,clock:()=>now}),calls};
}
test("inspect recorded merged PR after activation window, verifying exact squash and original candidate",async()=>{
 const {writer,calls}=reconcileFixture("merged");
 expect(await writer.inspect(recorded)).toEqual({status:"merged",headSha:head,sha:mergedSha,parentSha:base});
 expect(calls.some(c=>c.path==="/compare/"+base+"..."+mergedSha)).toBe(true);
 expect(calls.every(c=>c.method==="GET")).toBe(true);
 await expect(writer.closeUnmerged(recorded)).rejects.toThrow("already merged");
});
test("close only the recorded unmerged PR, confirm readback, retry without another write",async()=>{
 const {writer,calls}=reconcileFixture();
 expect(await writer.inspect(recorded)).toEqual({status:"open",headSha:head});
 expect(await writer.closeUnmerged(recorded)).toBe(true);
 expect(await writer.closeUnmerged(recorded)).toBe(true);
 expect(calls.filter(c=>c.method==="PATCH")).toEqual([{path:"/pulls/7",method:"PATCH",body:{state:"closed"}}]);
});
test("reject changed head, unrecorded PR or merge racing closure",async()=>{
 const changed=reconcileFixture("changed");
 await expect(changed.writer.closeUnmerged(recorded)).rejects.toThrow("identity mismatch");
 expect(changed.calls.every(c=>c.method==="GET")).toBe(true);
 const other=reconcileFixture();
 await expect(other.writer.inspect({...recorded,prNumber:8})).rejects.toThrow("not recorded");
 expect(other.calls).toHaveLength(0);
 await expect(reconcileFixture("race").writer.closeUnmerged(recorded)).rejects.toThrow("closure not confirmed");
});
test("expiry reconciles deterministic orphan PR, does not create or merge a candidate",async()=>{
 const absent=reconcileFixture("absent");
 expect(await absent.writer.expireActivation(ledger)).toBe(true);
 expect(absent.calls).toHaveLength(1);
 const open=reconcileFixture();
 expect(await open.writer.expireActivation(ledger)).toBe(true);
 expect(open.calls.filter(c=>c.method!=="GET").map(c=>c.method)).toEqual(["PATCH"]);
 await expect(reconcileFixture("merged").writer.expireActivation(ledger)).rejects.toThrow("already merged");
 await expect(reconcileFixture("open",start).writer.expireActivation(ledger)).rejects.toThrow("Expiry not authorized");
});
