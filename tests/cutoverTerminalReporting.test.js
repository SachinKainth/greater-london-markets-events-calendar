import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {createTerminalEmailSnapshot} from "../scripts/ci/cutoverTerminalEmailSnapshot.js";
import {createTerminalNotifier} from "../scripts/ci/cutoverNotification.js";
import {terminalEvidenceLines,createTerminalEvidenceReader} from "../scripts/ci/cutoverTerminalEvidence.js";
import {newLedger,nextLedger} from "../scripts/ci/cutoverLedger.js";
const at="2027-01-01T00:00:00.000Z",commit="a".repeat(40),key="calendar-2027:1:premerge-failed";
const diagnostic={hosts:{"github-pages":"checks-passed-in-failed-run","cloudflare-production":"checks-incomplete"},artifact:{kind:"production",runId:17,runAttempt:1,artifactId:22,workflowSha:commit,digest:"sha256:"+"b".repeat(64)}};
const terminal=()=>nextLedger(newLedger(),{type:"premerge-failed",at,runId:"7"},0);
const record={schemaVersion:1,release:"calendar-2027",revision:0,attempt:1,at,commit,year:2026,postcode:{enabled:false,snapshotSha256:null},hosts:{"github-pages":"unconfirmed","cloudflare-production":"unconfirmed"},privacy:"unconfirmed",artifacts:[],diagnostics:diagnostic};
const blob=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
test("failed baseline diagnostic identifies attempted commit but cannot claim baseline authorization",()=>{
 const r={...record,digest:"sha256:"+"c".repeat(64)};
 const report=terminalEvidenceLines(terminal(),[r]).join("\n");
 expect(report).toContain("Attempted baseline SHA (not authorized): "+commit);
 expect(report).toContain("failed-run diagnostics (not release proof)");
 expect(report).toContain("Cloudflare checks-incomplete");
 expect(report).toContain("actions/runs/17");
 expect(terminalEvidenceLines(terminal(),[r,{...r,commit:"d".repeat(40)}])).toContain("Baseline diagnostic identity ambiguous; review ledger evidence manually");
});
test("pinned evidence reader preserves sanitized failed-run artifact and rejects altered content",async()=>{
 const bytes=Buffer.from(JSON.stringify(record)+"\n"),name=createHash("sha256").update(bytes).digest("hex")+".json",path="cutover-state/deployment-evidence/"+name,sha=blob(bytes);
 let tamper=false;
 const fetchImpl=async url=>{
  let data;
  if(url.includes("/git/ref/"))data={ref:"refs/heads/ops/calendar-2027-cutover-state",object:{sha:commit}};
  else if(url.includes("/"+name+"?")){expect(url).toContain("?ref="+commit);data={type:"file",path,sha,encoding:"base64",content:tamper?"e30=":bytes.toString("base64"),size:bytes.length};}
  else {expect(url).toContain("?ref="+commit);data=[{type:"file",name,path,sha}];}
  return {ok:true,json:async()=>data};
 };
 const read=createTerminalEvidenceReader({token:"test",fetchImpl});
 expect(await read()).toMatchObject([{diagnostics:diagnostic,commit}]);
 tamper=true;await expect(read()).rejects.toThrow("integrity mismatch");
});
function snapshots(){
 let file=null,writes=0;
 const fetchImpl=async(url,opts)=>{
  const path=url.split("/contents/")[1].split("?")[0];
  if(opts.method==="GET")return file?{ok:true,json:async()=>file}:{status:404};
  writes++;
  const body=JSON.parse(opts.body),bytes=Buffer.from(body.content,"base64");
  expect(body.branch).toBe("ops/calendar-2027-cutover-state");expect(body.sha).toBeUndefined();
  file={type:"file",path,encoding:"base64",content:body.content,size:bytes.length,sha:blob(bytes)};
  throw Error("lost response");
 };
 return {freeze:createTerminalEmailSnapshot({token:"test",fetchImpl,delay:async()=>{}}),writes:()=>writes};
}
test("lost snapshot write response reconciles; restart reuses exact body before send",async()=>{
 const f=snapshots();let ledger=terminal(),reads=0;
 const store={read:async()=>({ledger,blobSha:"a".repeat(40)}),advance:async({event,expectedRevision,transition})=>{ledger=transition(ledger,event,expectedRevision);return {ledger};}};
 const messages=[];
 const notify=createTerminalNotifier({store,clock:()=>Date.parse(at),freezeEmail:f.freeze,readEvidence:async()=>["detail "+(++reads)],send:async e=>{messages.push({...e});return {accepted:messages.length>1,key:e.key};}});
 await notify({runId:"8"});await notify({runId:"9"});
 expect(ledger.notification).toBe("sent");
 expect(messages[0]).toEqual(messages[1]);expect(messages[0].key).toBe(key);
 expect(reads).toBe(1);expect(f.writes()).toBe(1);
});
