// Dispatch only reviewed verification workflows from main; no repository writes.
import {setTimeout as sleep} from "node:timers/promises";
import {hostedStaticPreviewTarget} from "../metadata/hostedStaticPreviewTarget.js";
const repo="SachinKainth/greater-london-markets-events-calendar",repoId=1187438579;
const api="https://api.github.com/repos/"+repo;
const paths={production:"verify-hosted-staged-calendar.yml",privacy:"cloudflare-build-config-audit.yml",preview:"hosted-static-postcode-preview.yml"};
const isSha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const isId=v=>Number.isSafeInteger(v)&&v>0;
const need=(condition,message)=>{if(!condition)throw new Error(message);};
export function createVerificationDispatcher({token,fetchImpl=globalThis.fetch,clock=Date.now,delay=sleep}){
 need(typeof token==="string"&&token.length>0,"Missing verification dispatch credential");
 async function request(path,body){
  const method=body?"POST":"GET";
  let res;
  try{res=await fetchImpl(api+path,{method,redirect:"error",signal:AbortSignal.timeout(20000),headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2026-03-10",...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});}
  catch{throw new Error("Verification "+method+" request failed; do not blindly retry dispatch");}
  need(res.status===200,"Verification "+method+" HTTP "+res.status);
  try{return await res.json();}catch{throw new Error("Invalid verification response");}
 }
 async function assertMain(expectedSha){
  need(isSha(expectedSha),"Invalid expected main SHA");
  const main=await request("/branches/main");
  need(main.commit?.sha===expectedSha,"Main changed; verification must stop");
 }
 async function dispatch({kind,workflowSha,preview}){
  need(Object.hasOwn(paths,kind)&&isSha(workflowSha),"Invalid verification request");
  const inputs=kind==="preview"?(()=>{const t=hostedStaticPreviewTarget(preview?.url,preview?.sha,preview?.mode);return {preview_url:t.url,expected_sha:t.sha,mode:t.mode};})():{strict_production:true};
  await assertMain(workflowSha);
  // API 2026-03-10 returns the exact run ID; never guess via a recent-run search.
  // GitHub REST timestamps have whole-second resolution. Round down only
  // the lower boundary; exact returned run ID and SHA remain mandatory.
  const notBefore=new Date(Math.floor(clock()/1000)*1000).toISOString();
  const result=await request("/actions/workflows/"+paths[kind]+"/dispatches",{ref:"main",inputs});
  need(isId(result.workflow_run_id)&&result.run_url===api+"/actions/runs/"+result.workflow_run_id,"Dispatch run identity missing");
  return {kind,runId:result.workflow_run_id,workflowSha,notBefore};
 }
 async function wait(ticket,{timeoutMs=20*60*1000,pollMs=15000}={}){
  need(Object.hasOwn(paths,ticket?.kind)&&isId(ticket.runId)&&isSha(ticket.workflowSha)&&Number.isFinite(Date.parse(ticket.notBefore)),"Invalid verification ticket");
  need(Number.isSafeInteger(timeoutMs)&&timeoutMs>0&&timeoutMs<=25*60*1000&&Number.isSafeInteger(pollMs)&&pollMs>0&&pollMs<=60000,"Invalid verification timeout");
  const deadline=clock()+timeoutMs;
  while(clock()<deadline){
   const run=await request("/actions/runs/"+ticket.runId);
   need(run.id===ticket.runId&&run.repository?.id===repoId&&run.head_repository?.id===repoId&&run.head_sha===ticket.workflowSha&&run.head_branch==="main"&&run.event==="workflow_dispatch"&&run.path===".github/workflows/"+paths[ticket.kind]&&Date.parse(run.created_at)>=Date.parse(ticket.notBefore),"Dispatched run identity mismatch");
   if(run.status==="completed"){
    need(run.conclusion==="success","Verification workflow did not succeed");
    await assertMain(ticket.workflowSha);
    return ticket;
   }
   await delay(Math.min(pollMs,Math.max(0,deadline-clock())));
  }
  throw new Error("Verification workflow timed out");
 }
 return {dispatch,wait,assertMain};
}
