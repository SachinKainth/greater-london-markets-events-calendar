// Prospective private-state transport for the producer and operator/recovery
// CAS stores. No env/credential lookup, initialization, public fallback or
// workflow wiring. The old store sees only fixed routes + a dummy token.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {PRODUCER_TIME_LIMITS} from "./sourceMonitoringProducerDeadline.js";
import {replayMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";
import {MONITORING_STATE_BRANCH,initialSharedMonitoringFiles,PRODUCER_STATE_LIMITS} from "./sourceMonitoringSharedStore.js";

const api="https://api.github.com/repos/",calendarRoot=api+CALENDAR_REPOSITORY,stateRoot=api+MONITORING_PRIVATE_STATE_REPOSITORY;
const adapterToken="internal-private-state-adapter";
const calendarId=1187438579;
const paths=new Set(initialSharedMonitoringFiles().map(f=>"/contents/"+f.path));
const branchPath="/branches/"+encodeURIComponent(MONITORING_STATE_BRANCH);
const query="?ref="+encodeURIComponent(MONITORING_STATE_BRANCH);
const leasePath="/contents/source-monitoring-state/lease.json";
const positive=v=>Number.isSafeInteger(v)&&v>0;
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const token=v=>typeof v==="string"&&v.length>0&&v.length<=1024&&!/\s/.test(v)&&v!==adapterToken;
const integer=v=>typeof v==="string"&&/^\d+$/.test(v)&&Number.isSafeInteger(Number(v))?Number(v):null;
const need=(ok,message)=>{if(!ok)throw Error(message);};
export const PRIVATE_STORAGE_LIMITS=Object.freeze({maxRequests:1000,quotaReserve:30,metadataBytes:256*1024,fileBytes:512*1024,
 // Before PUT, reserve its identity check, the PUT itself and all five
 // possible readbacks (each with its own identity check). Never retry a PUT.
 writeAllowance:12,
 // Initial GET (3), CAS pre-read (2), write+five readbacks (12), ownership GET (2).
 leaseAcquisition:19,
 // Six remaining validated journals, each with its repository identity GET.
 producerAdmissionReads:12,
 // Final ownership GET (2), CAS pre-read (2), write+five readbacks (12).
 leaseSettlement:16});


// Parse canonical reviewed controls without reading environment implicitly.
// The ready attestation is separate and must not substitute for identity,
// permission, isolation and capacity review.
export function reviewedPrivateStorageControls(env={}){
 const repositoryId=integer(env.SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID);
 const requestLimit=integer(env.SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT);
 need(positive(repositoryId)&&repositoryId!==calendarId&&String(repositoryId)===env.SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID&&
  positive(requestLimit)&&requestLimit<=PRIVATE_STORAGE_LIMITS.maxRequests&&String(requestLimit)===env.SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT,"Missing reviewed private storage controls");
 return {repositoryId,requestLimit};
}

async function cancel(response){if(response?.body&&!response.body.locked)await response.body.cancel().catch(()=>{});}
async function metadata(response){
 const reader=response.body?.getReader();need(reader,"Private storage metadata missing");
 const decoder=new TextDecoder("utf-8",{fatal:true});let bytes=0,result="";
 try{
  for(;;){
   const {done,value}=await reader.read();if(done)break;
   bytes+=value.byteLength;need(bytes<=PRIVATE_STORAGE_LIMITS.metadataBytes,"Private storage metadata too large");
   result+=decoder.decode(value,{stream:true});
  }
  return JSON.parse(result+decoder.decode());
 }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
}
function validRepo(repo,id){
 return repo?.id===id&&repo.full_name===MONITORING_PRIVATE_STATE_REPOSITORY&&repo.private===true&&repo.visibility==="private"&&repo.disabled===false&&repo.archived===false&&repo.fork===false&&repo.has_pages===false;
}
function validWrite(body,path,maxFileBytes=PRIVATE_STORAGE_LIMITS.fileBytes){
 if(typeof body!=="string"||Buffer.byteLength(body)>2*maxFileBytes)return false;
 try{
  const v=JSON.parse(body);
  if(!v||Object.keys(v).sort().join(",")!=="branch,content,message,sha"||v.branch!==MONITORING_STATE_BRANCH||!sha(v.sha)||
   typeof v.message!=="string"||v.message.length>512||typeof v.content!=="string"||v.content.length>Math.ceil(maxFileBytes/3)*4)return false;
  const bytes=Buffer.from(v.content,"base64");
  if(bytes.length>maxFileBytes||bytes.toString("base64")!==v.content)return false;
  const data=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
  return data?.schemaVersion===1&&path==="/contents/source-monitoring-state/"+data.kind+".json"&&
   typeof data.mutationId==="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(data.mutationId)&&positive(data.journal?.revision);
 }catch{return false;}
}

// The returned storage options can be passed unchanged to the existing
// producer/recovery composition, which retains journal validation, CAS,
// lease and lost-ack reconciliation. Separate read/write instances are
// required; caller must review actual credential scopes and deployment
// isolation before any live use. A private name/ID is not authorization.
export function createPrivateMonitoringStorage({repositoryId,credential,mode,requestLimit,fetchImpl,clock=Date.now,reserveLeaseSettlement=false,producerCapacityAdmission=false,deadline}={}){
 need(positive(repositoryId)&&repositoryId!==calendarId&&token(credential)&&["read","write"].includes(mode)&&
  positive(requestLimit)&&requestLimit<=PRIVATE_STORAGE_LIMITS.maxRequests&&typeof fetchImpl==="function"&&typeof clock==="function"&&typeof reserveLeaseSettlement==="boolean"&&typeof producerCapacityAdmission==="boolean"&&(!producerCapacityAdmission||reserveLeaseSettlement)&&
  (!reserveLeaseSettlement||mode==="write"&&requestLimit>=PRIVATE_STORAGE_LIMITS.leaseAcquisition+PRIVATE_STORAGE_LIMITS.leaseSettlement),"Invalid private storage controls");
 let requests=0,reads=0,writes=0,checks=0,branchChecked=false,halted=false,queue=Promise.resolve();
 const reserve=reserveLeaseSettlement?PRIVATE_STORAGE_LIMITS.leaseSettlement:0;
 let settlement=null,responseBytes=0,requestBodyBytes=0;
 const limits=PRODUCER_STATE_LIMITS;
 const responseCeiling=()=>limits.aggregateResponseBytes-(settlement?0:reserve*limits.responseBytes);
 // Charge actual accepted decoded GET bytes. Before each operation reserve
 // a full response allowance, including all possible CAS readbacks; do not
 // rely on Content-Length, compression or provider-reported byte counts.
 async function boundedResponse(response,signal){
  const reader=response.body?.getReader();need(reader,"Private storage response missing");
  const chunks=[];let size=0;
  try{
   for(;;){
    const {done,value}=await reader.read();
    if(deadline)deadline.time(Boolean(settlement));
    if(signal.aborted)fail();
    if(done)break;
    size+=value.byteLength;
    need(size<=limits.responseBytes&&responseBytes+size<=responseCeiling(),"Private producer response capacity exceeded");
    chunks.push(value);
   }
   responseBytes+=size;
   return new Response(Buffer.concat(chunks,size),{status:response.status,headers:response.headers});
  }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
 }
 const fail=()=>{halted=true;throw Error("Private storage guard rejected");};
 const ceiling=()=>settlement?Math.min(requestLimit,settlement.start+reserve):requestLimit-reserve;
 const budget=n=>{if(halted||requests+n>ceiling())fail();};
 function timeBudget(required=1){
  try{if(deadline)deadline.time(Boolean(settlement),required);}catch{fail();}
 }
 const routeFailure=()=>{halted=true;throw Error("Disallowed private storage route");};
 async function call(path,method,body,headroom,signal,guard=false){
  budget(1);timeBudget(method==="PUT"?(headroom+1)*PRODUCER_TIME_LIMITS.providerMs+PRODUCER_TIME_LIMITS.casDelayMs:1);
  try{signal=deadline?deadline.signal(Boolean(settlement),signal):signal??AbortSignal.timeout(15000);}catch{fail();}
  if(signal.aborted)fail();
  requests++;if(method==="GET")reads++;else {writes++;if(producerCapacityAdmission)requestBodyBytes+=Buffer.byteLength(body);}
  if(guard)checks++;
  const url=stateRoot+path;
  let response;
  try{
   response=await fetchImpl(url,{method,redirect:"error",signal,headers:{Authorization:"Bearer "+credential,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(body?{"Content-Type":"application/json"}:{})},...(body?{body}:{})});
  }catch{
   // An uncertain write must be reconciled by the existing CAS readback,
   // not retried. A failed guard/read never authorizes subsequent activity.
   if(method==="PUT")throw Error("Private storage write acknowledgement uncertain");
   fail();
  }
  try{
   const headers=response?.headers,remaining=integer(headers?.get("x-ratelimit-remaining")),limit=integer(headers?.get("x-ratelimit-limit")),reset=integer(headers?.get("x-ratelimit-reset"));
   timeBudget();
   const now=clock();
   if(signal.aborted||!response||response.redirected===true||(response.url&&response.url!==url)||response.status>=300&&response.status<400||
    response.status===403||response.status===429||headers?.get("retry-after")!==null||
    headers?.get("x-ratelimit-resource")!=="core"||!positive(limit)||remaining===null||remaining>limit||
    !Number.isSafeInteger(now)||now<0||reset===null||reset<Math.floor(now/1000)||
    remaining<PRIVATE_STORAGE_LIMITS.quotaReserve+(settlement?Math.max(headroom,ceiling()-requests):headroom+reserve))fail();
   if(method==="GET"&&response.status!==200||method==="PUT"&&response.status===201)fail();
   if(producerCapacityAdmission){
    if(method==="GET"){const accepted=await boundedResponse(response,signal);timeBudget();if(signal.aborted)fail();return accepted;}
    // PUT acknowledgements are status-only; their payloads are not consumed.
    await cancel(response);timeBudget();
   }
   return response;
  }catch{await cancel(response);fail();}
 }
 async function guard(path,headroom){
  const response=await call(path,"GET",undefined,headroom,undefined,true);
  try{return await metadata(response);}catch{fail();}
 }
 function validRelease(body){
  try{
   const v=JSON.parse(body),next=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(Buffer.from(v.content,"base64")));
   const event=next.journal.events.at(-1);
   const priorChecksum=createHash("sha256").update(JSON.stringify(next.journal.events.slice(0,-1))).digest("hex");
   return v.sha===settlement.blobSha&&next.journal.revision===settlement.revision+1&&
    event?.type==="release"&&event.holder===settlement.holder&&event.leaseId===settlement.leaseId&&
    priorChecksum===settlement.journalChecksum&&replayMonitoringLeaseState(next.journal)===null;
  }catch{return false;}
 }
 async function dispatch(url,options,settling=false){
  if(settling!==Boolean(settlement))routeFailure();
  const method=options?.method;
  if(typeof url!=="string"||!url.startsWith(calendarRoot+"/")||options?.redirect!=="error"||options.headers?.Authorization!=="Bearer "+adapterToken)routeFailure();
  const suffix=url.slice(calendarRoot.length);
  const path=method==="GET"&&suffix.endsWith(query)?suffix.slice(0,-query.length):suffix;
  if(!paths.has(path)||method==="GET"&&suffix!==path+query||method==="GET"&&options.body!==undefined||
   method==="PUT"&&(mode!=="write"||suffix!==path||!validWrite(options.body,path,producerCapacityAdmission?limits.writeBytes:PRIVATE_STORAGE_LIMITS.fileBytes))||!["GET","PUT"].includes(method))routeFailure();
  if(settling&&(path!==leasePath||method==="PUT"&&(settlement.putAttempted||!validRelease(options.body))))routeFailure();
  const allowance=method==="PUT"?PRIVATE_STORAGE_LIMITS.writeAllowance:2;
  const operationAllowance=allowance+(branchChecked?0:1);
  budget(operationAllowance);
  // A PUT must start with enough time for the entire guarded operation and
  // five possible CAS readbacks (including backoff), not just its own I/O.
  if(method==="PUT")timeBudget(operationAllowance*PRODUCER_TIME_LIMITS.providerMs+PRODUCER_TIME_LIMITS.casDelayMs);
  else timeBudget(operationAllowance*PRODUCER_TIME_LIMITS.providerMs);
  if(producerCapacityAdmission&&(responseBytes+operationAllowance*limits.responseBytes>responseCeiling()||
   method==="PUT"&&writes+1>limits.writeAttempts-(settling?0:1)))fail();
  if(!validRepo(await guard("",allowance-1+(branchChecked?0:1)),repositoryId))fail();
  if(!branchChecked){
   const branch=await guard(branchPath,allowance-1);
   if(branch?.name!==MONITORING_STATE_BRANCH||!sha(branch.commit?.sha))fail();
   branchChecked=true;
  }
  if(settling&&method==="PUT")settlement.putAttempted=true;
  return call(suffix,method,options.body,method==="PUT"?PRIVATE_STORAGE_LIMITS.writeAllowance-2:0,options.signal);
 }
 function submit(work){
  const result=queue.then(work);queue=result.then(()=>{},()=>{});return result;
 }
 const boundFetch=(url,options)=>submit(()=>dispatch(url,options));
 const storage=Object.freeze({token:adapterToken,fetchImpl:boundFetch});
 // Only the lease manager receives this one-shot capability. At transition
 // the ordinary transport is permanently closed, both share one counter,
 // and settlement can access only the exact acquired lease, not other journals.
 function beginLeaseSettlement({holder,leaseId,blobSha,revision,journalChecksum}={}){
  return submit(()=>{
   if(!reserveLeaseSettlement||settlement||!branchChecked||halted||typeof holder!=="string"||!/^[a-zA-Z0-9][a-zA-Z0-9:._-]{0,199}$/.test(holder)||
    typeof leaseId!=="string"||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(leaseId)||!sha(blobSha)||!positive(revision)||
    typeof journalChecksum!=="string"||!/^[a-f0-9]{64}$/.test(journalChecksum)||requests+reserve>requestLimit)fail();
   settlement={holder,leaseId,blobSha,revision,journalChecksum,start:requests,putAttempted:false};
   timeBudget(reserve*PRODUCER_TIME_LIMITS.providerMs+PRODUCER_TIME_LIMITS.casDelayMs);
   return Object.freeze({token:adapterToken,fetchImpl:(url,options)=>submit(()=>dispatch(url,options,true))});
  });
 }
 return Object.freeze({storage,...(reserveLeaseSettlement?{beginLeaseSettlement}:{}),counters:()=>({requests,reads,writes,checks,halted,...(producerCapacityAdmission?{responseBytes,requestBodyBytes}:{})})});
}
