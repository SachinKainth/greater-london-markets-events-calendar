// Hosted producer publication capability. The local ceiling is not an
// entitlement or an account-wide reservation; private settlement is separate.
import {Buffer} from "node:buffer";
import {PRODUCER_TIME_LIMITS} from "./sourceMonitoringProducerDeadline.js";
const root="https://api.github.com/repos/SachinKainth/greater-london-markets-events-calendar";
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha="[a-f0-9]{40}";
const ref="ops/source-monitoring-evidence-"+sha;
// The submitter and merge inspector URL-encode the complete head query.
const queryRef="ops%2Fsource-monitoring-evidence-"+sha;
const reads=new RegExp("^(?:/git/ref/heads/(?:main|"+ref+")|/git/commits/"+sha+"|/git/trees/"+sha+"\\?recursive=1|/git/blobs/"+sha+"|/pulls/[1-9][0-9]*|/pulls\\?state=all&head=SachinKainth%3A"+queryRef+"(?:&base=main)?&per_page=100|/commits/"+sha+"/check-runs\\?filter=latest&per_page=100|/compare/"+sha+"\\.\\.\\."+sha+"\\?per_page=1)$");
const scheduledHistory=/^\/actions\/workflows\/source-monitoring\.yml\/runs\?branch=main&event=schedule&per_page=20&created=%3E%3D[0-9]{4}-[0-9]{2}-[0-9]{2}T(?:06|18)%3A17%3A00\.000Z$/;
const branchRead=new RegExp("^/git/ref/heads/"+ref+"$");
const writes=new Set(["/git/trees","/git/commits","/git/refs","/pulls"]);
const day=86400000;
export const PRODUCER_PUBLICATION_LIMITS=Object.freeze({gets:1000,posts:8,quotaReserve:30,bodyBytes:8*1024*1024,aggregateRequestBytes:16*1024*1024,aggregateResponseBytes:64*1024*1024,treeResponseBytes:8*1024*1024,readResponseBytes:4*1024*1024,writeResponseBytes:1024*1024});
const integer=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const numeric=value=>typeof value==="string"&&/^(0|[1-9][0-9]*)$/.test(value)&&Number.isSafeInteger(Number(value))?Number(value):null;
function validateBudget(value,now){
 return value&&Object.keys(value).sort().join(",")==="armedAt,commitSha,gets,posts,stopAt"&&
  typeof value.commitSha==="string"&&new RegExp("^"+sha+"$").test(value.commitSha)&&
  integer(value.armedAt,0,Number.MAX_SAFE_INTEGER)&&integer(value.stopAt,0,Number.MAX_SAFE_INTEGER)&&
  value.stopAt>value.armedAt&&value.stopAt-value.armedAt<=day&&integer(now,value.armedAt,value.stopAt-1)&&
  integer(value.gets,1,PRODUCER_PUBLICATION_LIMITS.gets)&&integer(value.posts,0,PRODUCER_PUBLICATION_LIMITS.posts);
}
export function reviewedProducerBudget(env,now){
 let value;
 try{value=JSON.parse(env.SOURCE_MONITORING_PRODUCER_BUDGET_JSON);}catch{throw Error("Missing reviewed producer capacity controls");}
 need(env.SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED==="true"&&validateBudget(value,now)&&value.commitSha===env.GITHUB_SHA&&
  env.GITHUB_EVENT_NAME==="schedule"&&env.GITHUB_RUN_ATTEMPT==="1","Missing reviewed producer capacity controls");
 return Object.freeze({...value});
}
function validWrite(path,body){
 if(typeof body!=="string"||Buffer.byteLength(body)>PRODUCER_PUBLICATION_LIMITS.bodyBytes)return false;
 let data;
 try{data=JSON.parse(body);}catch{return false;}
 if(path==="/git/refs")return typeof data?.ref==="string"&&new RegExp("^refs/heads/"+ref+"$").test(data.ref)&&data.ref.endsWith(data.sha)&&typeof data.sha==="string"&&new RegExp("^"+sha+"$").test(data.sha);
 if(path==="/pulls")return data?.base==="main"&&typeof data.head==="string"&&new RegExp("^"+ref+"$").test(data.head);
 // The protected evidence stager independently validates append-only content.
 return data!==null&&typeof data==="object"&&!Array.isArray(data);
}
export function createProducerPublicationBudget({budget,privateRequestLimit,token,fetchImpl,clock=Date.now,deadline,scheduleHistoryPath}={}){
 need(typeof clock==="function"&&validateBudget(budget,clock())&&integer(privateRequestLimit,1,1000)&&typeof token==="string"&&token.length>0&&token.length<=1024&&!/\s/.test(token)&&typeof fetchImpl==="function"&&(scheduleHistoryPath===undefined||typeof scheduleHistoryPath==="string"&&scheduledHistory.test(scheduleHistoryPath)),"Invalid publication capacity controls");
 const permit=Object.freeze({...budget});
 let historyRead=false,gets=0,posts=0,requestBodyBytes=0,responseBytes=0,halted=false,quota=null,previousTime=clock(),queue=Promise.resolve();
 function fail(){halted=true;throw Error("Producer publication capacity unavailable");}
 function fresh(){
  const now=deadline?deadline.time(false):clock();
  if(!integer(now,permit.armedAt,permit.stopAt-1)||now<previousTime)fail();
  previousTime=now;return now;
 }
 // Reserve the entire configured private budget conservatively because the
 // credentials may share a primary rate bucket. This is not atomic.
 const required=()=>PRODUCER_PUBLICATION_LIMITS.quotaReserve+permit.gets-gets+permit.posts-posts+privateRequestLimit;
 async function call(url,init){
  if(halted)fail();
  const now=fresh();
  if(typeof url!=="string"||!url.startsWith(root+"/")||init?.redirect!=="error"||new Headers(init.headers).get("authorization")!=="Bearer "+token)fail();
  const path=url.slice(root.length),method=init.method,limits=PRODUCER_PUBLICATION_LIMITS;
  const responseLimit=method==="POST"?limits.writeResponseBytes:path.startsWith("/git/trees/")?limits.treeResponseBytes:limits.readResponseBytes;
  // Do not start a request whose entire route-specific response allowance
  // cannot fit. In particular never create a write without acknowledgement
  // headroom. Bodies may be compressed or lack reliable Content-Length.
  if(responseBytes+responseLimit>limits.aggregateResponseBytes)fail();
  if(deadline)deadline.time(false,PRODUCER_TIME_LIMITS.providerMs);
  const signal=deadline?deadline.signal(false,init.signal):init.signal??AbortSignal.timeout(15000);
  if(signal.aborted)fail();
  if(method==="GET"){
   const slotRead=path===scheduleHistoryPath&&!historyRead;
   if((!reads.test(path)&&!slotRead)||init.body!==undefined||gets>=permit.gets)fail();
   if(slotRead)historyRead=true;
   gets++;
  }else if(method==="POST"){
   // Never send a write before a successful rate-limit observation.
   if(!writes.has(path)||!validWrite(path,init.body)||posts>=permit.posts||!quota||quota.reset<=Math.floor(now/1000)||quota.remaining<required())fail();
   const bytes=Buffer.byteLength(init.body);
   if(requestBodyBytes+bytes>limits.aggregateRequestBytes)fail();
   posts++;requestBodyBytes+=bytes;
  }else fail();
  let response;
  try{
   response=await fetchImpl(url,{...init,signal});
   const observedAt=fresh();
   const headers=response?.headers;
   const remaining=numeric(headers?.get("x-ratelimit-remaining")),limit=numeric(headers?.get("x-ratelimit-limit")),reset=numeric(headers?.get("x-ratelimit-reset"));
   if(response?.redirected===true||(response?.url&&response.url!==url)||headers?.get("retry-after")!==null||
    headers?.get("x-ratelimit-resource")!=="core"||!integer(limit,1,Number.MAX_SAFE_INTEGER)||!integer(remaining,0,limit)||
    !integer(reset,Math.floor(observedAt/1000)+1,Number.MAX_SAFE_INTEGER)||remaining<required())fail();
   if(response.status!==(method==="GET"?200:201)&&!(method==="GET"&&response.status===404&&branchRead.test(path)))fail();
   // Fully consume bounded decoded bytes under the serialized guard.
   // This also accounts for POST acknowledgements and permitted 404s.
   const reader=response.body?.getReader();
   need(reader,"Missing publication response");
   const chunks=[];let size=0;
   try{
    for(;;){
     const {done,value}=await reader.read();fresh();
     if(signal.aborted)fail();
     if(done)break;
     size+=value.byteLength;
     if(size>responseLimit||responseBytes+size>limits.aggregateResponseBytes)fail();
     chunks.push(value);
    }
    responseBytes+=size;
   }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
   fresh();if(signal.aborted)fail();
   quota={remaining,reset};
   return new Response(Buffer.concat(chunks,size),{status:response.status,headers:response.headers});
  }catch{
   try{await response?.body?.cancel();}catch{/* Already consumed or unavailable. */}
   // All attempted writes count, including unknown acknowledgements. Halt
   // even reads on this capability; retain the separate private journal for
   // reconciliation. Never retry a potentially accepted mutation here.
   fail();
  }
 }
 function guardedFetch(url,init){
  const task=queue.then(()=>call(url,init)).catch(()=>fail());
  queue=task.then(()=>{},()=>{});
  return task;
 }
 return Object.freeze({fetchImpl:guardedFetch,counters:()=>({gets,posts,halted,requestBodyBytes,responseBytes})});
}
