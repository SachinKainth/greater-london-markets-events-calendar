// Restricted GitHub writer. Only the annual config PR, never a direct main write.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {CUTOVER} from "./cutoverPlan.js";
import {buildCandidate,assessCandidate} from "./cutoverCandidate.js";
import {createGitHubEvidenceReader} from "./cutoverGitHubEvidence.js";
const repo="SachinKainth/greater-london-markets-events-calendar",api="https://api.github.com/repos/"+repo;
const paths=["config/calendar.config.js","config/postcode.config.js"];
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const id=v=>Number.isSafeInteger(v)&&v>0;
const need=(ok,msg)=>{if(!ok)throw new Error(msg);};
const branchFor=mode=>"ops/calendar-"+CUTOVER.targetYear+"-"+mode;
const marker=mode=>"<!-- annual-cutover:"+CUTOVER.targetYear+":"+mode+" -->";
export function createCutoverWriter({token,fetchImpl=globalThis.fetch,clock=Date.now}){
 need(typeof token==="string"&&token.length>0,"Missing cutover writer credential");
 const evidence=createGitHubEvidenceReader({token,fetchImpl});
 function authorize(mode,baseSha,ledger){
  need(["activate","rollback"].includes(mode)&&sha(baseSha),"Invalid writer intent");
  need(ledger?.schemaVersion===1&&ledger.release==="calendar-"+CUTOVER.targetYear,"Missing release ledger");
  if(mode==="activate"){
   need(clock()>=Date.parse(CUTOVER.start)&&clock()<Date.parse(CUTOVER.end),"Outside approved activation window");
   need(["baseline-verified","activation-pr-open"].includes(ledger.state)&&ledger.baselineSha===baseSha,"Activation ledger not authorized");
  }else need(["activation-merged","rollback-pr-open"].includes(ledger.state)&&ledger.activationSha===baseSha,"Rollback ledger not authorized");
 }
 async function request(method,path,body,allow404=false){
  let res;
  try{res=await fetchImpl(api+path,{method,redirect:"error",signal:AbortSignal.timeout(20000),headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28",...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});}
  catch{throw new Error("GitHub "+method+" transport failed; reconcile before retry");}
  if(allow404&&res.status===404)return null;
  need(res.ok,"GitHub "+method+" HTTP "+res.status);
  need(!res.headers?.get("link")?.includes('rel="next"'),"Incomplete GitHub listing");
  try{return await res.json();}catch{throw new Error("Invalid GitHub writer response");}
 }
 const get=(p,optional=false)=>request("GET",p,null,optional);
 const post=(p,body)=>request("POST",p,body);
 async function assertMain(base){
  const main=await get("/branches/main");
  need(main.commit?.sha===base,"Main advanced; stop cutover");
 }
 async function configAt(ref){
  const result={};
  for(const path of paths){
   const f=await get("/contents/"+path+"?ref="+ref);
   need(f?.type==="file"&&f.path===path&&f.encoding==="base64"&&typeof f.content==="string"&&sha(f.sha),"Invalid config file");
   const bytes=Buffer.from(f.content,"base64");
   need(bytes.length<=16384&&bytes.length===f.size&&createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")===f.sha,"Config integrity mismatch");
   result[path]=bytes.toString("utf8");
  }
  return result;
 }
 async function validateHead(base,head,wanted){
  need(sha(head)&&head!==base,"Invalid candidate head");
  const c=await get("/git/commits/"+head);
  need(c.sha===head&&c.parents?.length===1&&c.parents[0].sha===base,"Unexpected candidate parent");
  const d=await get("/compare/"+base+"..."+head);
  need(d.status==="ahead"&&d.ahead_by===1&&d.behind_by===0&&d.files?.length===2&&paths.every(p=>d.files.some(f=>f.filename===p&&f.status==="modified")),"Unexpected candidate diff");
  const actual=await configAt(head);
  need(paths.every(p=>actual[p]===wanted[p]),"Unexpected candidate content");
 }
 function validatePR(p,mode,base,head){
  need(id(p?.number)&&p.state==="open"&&p.draft===false&&p.head?.ref===branchFor(mode)&&p.head.sha===head&&p.base?.ref==="main"&&p.base.sha===base&&p.head.repo?.full_name===repo&&p.base.repo?.full_name===repo&&typeof p.body==="string"&&p.body.includes(marker(mode)),"Existing release PR identity mismatch");
 }
 async function open({mode,baseSha,ledger}){
  authorize(mode,baseSha,ledger);
  await assertMain(baseSha);
  const wanted=buildCandidate(mode,await configAt(baseSha));
  const branch=branchFor(mode);
  const prs=await get("/pulls?state=all&head="+encodeURIComponent("SachinKainth:"+branch)+"&base=main&per_page=100");
  need(Array.isArray(prs)&&prs.length<=1,"Ambiguous existing release PR");
  const ref=await get("/git/ref/heads/"+branch,true);
  let head=ref?.object?.sha;
  if(prs.length){
   need(ref?.ref==="refs/heads/"+branch,"Existing release branch missing");
   await validateHead(baseSha,head,wanted);
   validatePR(prs[0],mode,baseSha,head);
   await assertMain(baseSha);
   return {prNumber:prs[0].number,headSha:head,baseSha,reused:true};
  }
  need(ledger.state===(mode==="activate"?"baseline-verified":"activation-merged"),"Recorded PR missing; stop");
  if(!ref){
   const base=await get("/git/commits/"+baseSha);
   need(base.sha===baseSha&&sha(base.tree?.sha),"Invalid base commit tree");
   const tree=await post("/git/trees",{base_tree:base.tree.sha,tree:paths.map(path=>({path,mode:"100644",type:"blob",content:wanted[path]}))});
   need(sha(tree.sha),"Invalid created tree");
   const commit=await post("/git/commits",{message:"Annual calendar "+CUTOVER.targetYear+" "+mode,tree:tree.sha,parents:[baseSha]});
   head=commit.sha;
   await validateHead(baseSha,head,wanted);
   await assertMain(baseSha);
   const created=await post("/git/refs",{ref:"refs/heads/"+branch,sha:head});
   need(created.ref==="refs/heads/"+branch&&created.object?.sha===head,"Release branch creation not confirmed");
  }else{
   need(ref.ref==="refs/heads/"+branch,"Unexpected release ref");
   await validateHead(baseSha,head,wanted);
  }
  await assertMain(baseSha);
  authorize(mode,baseSha,ledger);
  const p=await post("/pulls",{title:"Annual calendar "+CUTOVER.targetYear+" "+mode+" (#38)",head:branch,base:"main",draft:false,body:marker(mode)+"\n\nExact configuration-only "+mode+"; protected merge after required verification."});
  validatePR(p,mode,baseSha,head);
  return {prNumber:p.number,headSha:head,baseSha,reused:false};
 }
 async function merge({mode,baseSha,headSha,prNumber,ledger,preview}){
  authorize(mode,baseSha,ledger);
  need(sha(headSha)&&id(prNumber)&&ledger.state===(mode==="activate"?"activation-pr-open":"rollback-pr-open")&&ledger[mode==="activate"?"activationPr":"rollbackPr"]===prNumber,"Merge PR not recorded in ledger");
  const data=await evidence.collect({prNumber,baseSha,headSha});
  const verdict=assessCandidate({...data,mode,preview});
  need(verdict.status==="ready","Candidate blocked: "+verdict.reason);
  validatePR(await get("/pulls/"+prNumber),mode,baseSha,headSha);
  await assertMain(baseSha);
  authorize(mode,baseSha,ledger);
  // GitHub enforces required checks and exact head SHA. No admin/bypass path.
  const merged=await request("PUT","/pulls/"+prNumber+"/merge",{sha:headSha,merge_method:"squash"});
  need(merged.merged===true&&sha(merged.sha),"Protected merge not confirmed; reconcile PR");
  const p=await get("/pulls/"+prNumber);
  need(p.merged===true&&p.merge_commit_sha===merged.sha&&p.head?.sha===headSha,"Merged PR identity uncertain");
  // If a competing merge occurred, never claim release or attempt an unsafe rollback.
  const c=await get("/git/commits/"+merged.sha);
  need(c.parents?.length===1&&c.parents[0].sha===baseSha,"Merged base differs from approved baseline; reconcile and escalate");
  await assertMain(merged.sha);
  return {prNumber,sha:merged.sha};
 }
 // Reconciliation intentionally remains available after the activation window.
 // Only recorded PRs, or the deterministic activation PR during expiry, qualify.
 function reconcileIntent({mode,baseSha,headSha,prNumber,ledger},expiry=false){
  need(["activate","rollback"].includes(mode)&&sha(baseSha)&&sha(headSha)&&id(prNumber),"Invalid reconciliation intent");
  need(ledger?.schemaVersion===1&&ledger.release==="calendar-"+CUTOVER.targetYear,"Missing release ledger");
  const activate=mode==="activate";
  need(ledger[activate?"baselineSha":"activationSha"]===baseSha,"Reconciliation base not recorded");
  if(expiry)need(activate&&ledger.state==="baseline-verified"&&clock()>=Date.parse(CUTOVER.end),"Expiry not authorized");
  else need(ledger.state===(activate?"activation-pr-open":"rollback-pr-open")&&ledger[activate?"activationPr":"rollbackPr"]===prNumber&&ledger[activate?"activationHead":"rollbackHead"]===headSha,"Reconciliation PR not recorded");
 }
 async function inspectIdentity(intent,expiry=false){
  reconcileIntent(intent,expiry);
  const {mode,baseSha,headSha,prNumber}=intent;
  const p=await get("/pulls/"+prNumber);
  need(p.number===prNumber&&p.draft===false&&p.head?.ref===branchFor(mode)&&p.head.sha===headSha&&p.base?.ref==="main"&&p.head.repo?.full_name===repo&&p.base.repo?.full_name===repo&&typeof p.body==="string"&&p.body.includes(marker(mode)),"Reconciliation PR identity mismatch");
  const wanted=buildCandidate(mode,await configAt(baseSha));
  await validateHead(baseSha,headSha,wanted);
  if(p.merged===true){
   need(p.state==="closed"&&sha(p.merge_commit_sha),"Uncertain merged PR status");
   await validateHead(baseSha,p.merge_commit_sha,wanted);
   return {status:"merged",headSha,sha:p.merge_commit_sha,parentSha:baseSha};
  }
  need(p.merged===false&&["open","closed"].includes(p.state),"Uncertain PR status");
  return {status:p.state,headSha};
 }
 async function inspect(intent){return inspectIdentity(intent);}
 async function closeIdentity(intent,expiry=false){
  const before=await inspectIdentity(intent,expiry);
  if(before.status==="closed")return true;
  need(before.status==="open","PR already merged; reconcile before closure");
  // No conditional close endpoint: re-read and reject any merge/identity change.
  await request("PATCH","/pulls/"+intent.prNumber,{state:"closed"});
  const after=await inspectIdentity(intent,expiry);
  need(after.status==="closed","PR closure not confirmed");
  return true;
 }
 async function closeUnmerged(intent){return closeIdentity(intent);}
 async function expireActivation(ledger){
  need(ledger?.schemaVersion===1&&ledger.release==="calendar-"+CUTOVER.targetYear&&ledger.state==="baseline-verified"&&sha(ledger.baselineSha)&&clock()>=Date.parse(CUTOVER.end),"Expiry not authorized");
  const prs=await get("/pulls?state=all&head="+encodeURIComponent("SachinKainth:"+branchFor("activate"))+"&base=main&per_page=100");
  need(Array.isArray(prs)&&prs.length<=1,"Ambiguous activation expiry");
  if(!prs.length)return true; // Branch-only interruption cannot merge itself.
  const p=prs[0];
  return closeIdentity({mode:"activate",baseSha:ledger.baselineSha,headSha:p.head?.sha,prNumber:p.number,ledger},true);
 }
 return {open,merge,inspect,closeUnmerged,expireActivation};
}
