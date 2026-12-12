// Actual GitHub storage drill on a unique orphan branch containing only synthetic state.
import process from "node:process";
import {writeFile} from "node:fs/promises";
import {newLedger,nextLedger} from "./cutoverLedger.js";
import {createCutoverStore,STATE_PATH} from "./cutoverStore.js";
const token=process.env.GH_TOKEN,runId=process.env.GITHUB_RUN_ID,attempt=process.env.GITHUB_RUN_ATTEMPT;
const repo="SachinKainth/greater-london-markets-events-calendar";
const api="https://api.github.com/repos/"+repo;
const report={schemaVersion:1,scope:"Isolated synthetic state only; no calendar configuration, release state or production mutation",status:"failed",checks:{}};
function need(ok,msg){if(!ok)throw new Error(msg);}
async function request(method,path,body,allowed){
 let response;
 try{response=await fetch(api+path,{method,redirect:"error",signal:AbortSignal.timeout(20000),headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28",...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});}
 catch{throw new Error("Storage drill "+method+" transport failed");}
 need(allowed.includes(response.status),"Storage drill "+method+" HTTP "+response.status);
 if(response.status===404||response.status===204)return null;
 try{return await response.json();}catch{throw new Error("Storage drill invalid response");}
}
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
try{
 need(process.env.GITHUB_REPOSITORY===repo&&process.env.GITHUB_REF==="refs/heads/main"&&token&&/^[1-9][0-9]*$/.test(runId??"")&&/^[1-9][0-9]*$/.test(attempt??""),"Invalid trusted drill context");
 const branch="ops/cutover-storage-drill-"+runId+"-"+attempt;
 const ref="refs/heads/"+branch;
 report.branch=branch;
 need(await request("GET","/git/ref/heads/"+branch,null,[404])===null,"Drill branch already exists");
 const t=await request("POST","/git/trees",{tree:[{path:STATE_PATH,mode:"100644",type:"blob",content:JSON.stringify(newLedger(),null,2)+"\n"}]},[201]);
 need(sha(t.sha),"Invalid drill tree");
 const root=await request("POST","/git/commits",{message:"Isolated synthetic cutover storage drill "+runId,tree:t.sha,parents:[]},[201]);
 need(sha(root.sha),"Invalid drill commit");
 const created=await request("POST","/git/refs",{ref,sha:root.sha},[201]);
 need(created.ref===ref&&created.object?.sha===root.sha,"Drill branch creation unconfirmed");
 report.checks.isolatedBranch="passed";
 const store=createCutoverStore({token,drillBranch:branch});
 const before=await store.read();
 need(before.ledger.revision===0&&before.ledger.state==="planned","Incorrect initial ledger");
 const event=type=>({type,runId,at:new Date().toISOString()});
 const first=await store.advance({expectedBlobSha:before.blobSha,expectedRevision:0,event:event("blocked"),transition:nextLedger});
 need(first.ledger.revision===1&&first.ledger.state==="blocked"&&!first.reconciled,"Unexpected first state write");
 report.checks.compareAndSwap="passed";
 let stale=false;
 try{await store.advance({expectedBlobSha:before.blobSha,expectedRevision:0,event:event("blocked"),transition:nextLedger});}
 catch(error){stale=error.message==="Stale ledger identity";}
 need(stale,"Stale identity was not rejected");
 report.checks.staleWriterRejected="passed";
 // Inject a lost HTTP response after the real GitHub PUT completes.
 let writes=0;
 const transport=async(url,options)=>{
  const response=await fetch(url,options);
  if(options.method==="PUT"){writes++;if(response.ok)throw new Error("Synthetic lost response");}
  return response;
 };
 const recovering=createCutoverStore({token,drillBranch:branch,fetchImpl:transport});
 const second=await recovering.advance({expectedBlobSha:first.blobSha,expectedRevision:1,event:event("notification-failed"),transition:nextLedger});
 need(second.reconciled&&writes===1&&second.ledger.revision===2&&second.ledger.notification==="failed","Lost response reconciliation failed");
 report.checks.lostResponseReconciled="passed";
 const final=await store.read();
 need(final.blobSha===second.blobSha&&final.ledger.state==="blocked","Restart readback failed");
 report.checks.restartReadback="passed";
 report.finalBlobSha=final.blobSha;
 const lastRef=await request("GET","/git/ref/heads/"+branch,null,[200]);
 need(lastRef.ref===ref&&sha(lastRef.object?.sha),"Drill branch identity uncertain");
 const tip=await request("GET","/git/commits/"+lastRef.object.sha,null,[200]);
 need(tip.sha===lastRef.object.sha&&tip.parents?.length===1,"Unexpected drill branch tip");
 const parent=await request("GET","/git/commits/"+tip.parents[0].sha,null,[200]);
 need(parent.parents?.length===1&&parent.parents[0].sha===root.sha,"Unexpected drill ancestry");
 report.finalCommit=tip.sha;
 // Unique drill run owns this ref. Never delete any other branch.
 await request("DELETE","/git/refs/heads/"+branch,null,[204]);
 need(await request("GET","/git/ref/heads/"+branch,null,[404])===null,"Drill cleanup not confirmed");
 report.checks.cleanup="passed";
 report.status="passed";
}catch(error){report.error=error instanceof Error?error.message:"Unknown storage drill failure";process.exitCode=1;}
console.log(JSON.stringify(report,null,2));
if(process.argv[2])await writeFile(process.argv[2],JSON.stringify(report,null,2)+"\n");
