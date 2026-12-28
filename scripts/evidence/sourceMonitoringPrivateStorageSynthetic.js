// Offline private repository/CAS integration. All identities and
// credentials are synthetic. Every attempted provider operation is checked.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {createPrivateMonitoringStorage,PRIVATE_STORAGE_LIMITS} from "./sourceMonitoringPrivateStorage.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY,ISOLATED_MONITORING_DRILL_REPOSITORY} from "./sourceMonitoringStorageTarget.js";
import {MONITORING_STATE_BRANCH,initialSharedMonitoringFiles,createSharedMonitoringStore,createSharedMonitoringLease} from "./sourceMonitoringSharedStore.js";
import {inspectMonitoringRecovery} from "./sourceMonitoringRecoveryReport.js";

const api="https://api.github.com/repos/",root=api+MONITORING_PRIVATE_STATE_REPOSITORY;
const id=987654321,credential="fixture-private-state",now=Date.parse("2026-12-28T09:00:00Z");
const branchPath="/branches/"+encodeURIComponent(MONITORING_STATE_BRANCH),query="?ref="+encodeURIComponent(MONITORING_STATE_BRANCH);
const blob=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
const event={type:"acquire",holder:"fixture:producer",leaseId:"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",at:now};
const storePath="/contents/source-monitoring-state/lease.json";
export const PRIVATE_STORAGE_EXPECTATIONS=Object.freeze({
 inspection:["no-observed-blocker",29,0,0],
 lease:["finished",21,2,2],
 cas:["confirmed",9,1,1],
 "lost-ack":["reconciled",9,1,1],
 conflict:["rejected",9,1,1],
 "unapplied-write":["rejected",17,1,0],
 "read-only-write":["rejected",5,0,0],
 "wrong-id":["rejected",1,0,0],
 public:["rejected",1,0,0],
 pages:["rejected",1,0,0],
 archived:["rejected",1,0,0],
 "identity-moved":["rejected",6,0,0],
 "wrong-branch":["rejected",2,0,0],
 "missing-branch":["rejected",2,0,0],
 "missing-quota":["rejected",1,0,0],
 "quota-low":["rejected",1,0,0],
 "quota-before-write":["rejected",6,0,0],
 "redirect":["rejected",1,0,0],
 "oversized-metadata":["rejected",1,0,0],
 "corrupt-journal":["rejected",3,0,0],
 "missing-journal":["rejected",3,0,0],
 "unreviewed-route":["rejected",0,0,0],
 "other-repository":["rejected",0,0,0],
 "create-only-put":["rejected",0,0,0],
 "insufficient-write-budget":["rejected",5,0,0],
 "wrong-ref":["rejected",0,0,0],
 "wrong-method":["rejected",0,0,0],
 "wrong-adapter-token":["rejected",0,0,0],
 "invalid-controls":["rejected",0,0,0]
});

export async function runSyntheticPrivateStorage(scenario){
 if(!Object.hasOwn(PRIVATE_STORAGE_EXPECTATIONS,scenario))throw Error("Unknown private storage fixture");
 const files=new Map(initialSharedMonitoringFiles().map(f=>["/contents/"+f.path,Buffer.from(f.content,"utf8")]));
 let calls=0,puts=0,repoChecks=0,violations=0,work=0,delayCalls=0;
 const urls=[];
 const transport=async(url,options)=>{
  calls++;urls.push(url);
  const path=url.slice(root.length);
  if(!url.startsWith(root)||options.redirect!=="error"||options.headers.Authorization!=="Bearer "+credential||!["GET","PUT"].includes(options.method)){violations++;throw Error("Synthetic route rejected");}
  const headers={"x-ratelimit-remaining":"900","x-ratelimit-limit":"1000","x-ratelimit-reset":String(Math.floor(now/1000)+3600),"x-ratelimit-resource":"core"};
  let status=200,body;
  if(path===""&&options.method==="GET"){
   repoChecks++;
   body={id:scenario==="wrong-id"||scenario==="identity-moved"&&repoChecks===3?id+1:id,full_name:MONITORING_PRIVATE_STATE_REPOSITORY,private:scenario!=="public",visibility:scenario==="public"?"public":"private",disabled:false,archived:scenario==="archived",fork:false,has_pages:scenario==="pages"};
   if(scenario==="missing-quota")delete headers["x-ratelimit-remaining"];
   if(scenario==="quota-low"||scenario==="quota-before-write"&&repoChecks===3)headers["x-ratelimit-remaining"]="31";
   if(scenario==="redirect")status=302;
   if(scenario==="oversized-metadata")body=" ".repeat(PRIVATE_STORAGE_LIMITS.metadataBytes+1);
  }else if(path===branchPath&&options.method==="GET"){
   body={name:scenario==="wrong-branch"?"main":MONITORING_STATE_BRANCH,commit:{sha:"a".repeat(40)}};
   if(scenario==="missing-branch")status=404;
  }else if(options.method==="GET"&&path.endsWith(query)&&files.has(path.slice(0,-query.length))){
   const p=path.slice(0,-query.length),bytes=files.get(p);
   body={type:"file",path:p.slice("/contents/".length),encoding:"base64",content:bytes.toString("base64"),size:bytes.length,sha:scenario==="corrupt-journal"?"0".repeat(40):blob(bytes)};
   if(scenario==="missing-journal")status=404;
  }else if(options.method==="PUT"&&files.has(path)&&path===storePath){
   puts++;
   const v=JSON.parse(options.body);
   if(v.branch!==MONITORING_STATE_BRANCH||v.sha!==blob(files.get(path))||!v.content){violations++;throw Error("Synthetic CAS route rejected");}
   if(scenario==="unapplied-write")status=409;
   else{
    let bytes=Buffer.from(v.content,"base64");
    if(scenario==="conflict"){
     const c=JSON.parse(bytes.toString("utf8"));c.mutationId="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";bytes=Buffer.from(JSON.stringify(c)+"\n","utf8");status=409;
    }
    files.set(path,bytes);
    if(scenario==="lost-ack")throw Error("Synthetic lost write acknowledgement");
   }
   body={};
  }else{violations++;throw Error("Synthetic endpoint rejected");}
  return new Response(typeof body==="string"?body:JSON.stringify(body),{status,headers});
 };
 let binding,status;
 try{
  binding=createPrivateMonitoringStorage({repositoryId:scenario==="invalid-controls"?1187438579:id,credential,
   mode:["inspection","read-only-write"].includes(scenario)?"read":"write",
   requestLimit:scenario==="insufficient-write-budget"?10:200,fetchImpl:transport,clock:()=>now});
  const storage={...binding.storage,delay:async()=>{delayCalls++;}};
  const lease=createSharedMonitoringStore({...storage,kind:"lease"});
  if(scenario==="inspection")status=(await inspectMonitoringRecovery({enabled:true,storage})).status;
  else if(scenario==="lease"){
   const managed=createSharedMonitoringLease({...storage,holder:"fixture:producer",clock:()=>now});
   await managed.withLease(async({assertOwned})=>{await assertOwned();work++;});
   status="finished";
  }else if(scenario==="unreviewed-route"||scenario==="other-repository"||scenario==="create-only-put"||scenario==="wrong-ref"||scenario==="wrong-method"||scenario==="wrong-adapter-token"){
   const path=scenario==="unreviewed-route"?"/git/refs":storePath;
   const method=scenario==="create-only-put"?"PUT":scenario==="wrong-method"?"DELETE":"GET";
   const target=api+(scenario==="other-repository"?ISOLATED_MONITORING_DRILL_REPOSITORY:CALENDAR_REPOSITORY)+path+(method==="GET"?(scenario==="wrong-ref"?"?ref=main":query):"");
   await storage.fetchImpl(target,{method,redirect:"error",headers:{Authorization:"Bearer "+(scenario==="wrong-adapter-token"?"wrong":storage.token)},...(method==="PUT"?{body:JSON.stringify({branch:MONITORING_STATE_BRANCH,content:"",message:"fixture"})}:{})});
   status="unexpected";
  }else{
   const before=await lease.read();
   const after=await lease.advance({expectedBlobSha:before.blobSha,expectedRevision:before.state.journal.revision,event});
   status=after.reconciled?"reconciled":"confirmed";
  }
 }catch{status="rejected";}
 const revision=JSON.parse(files.get(storePath).toString("utf8")).journal.revision;
 return {status,calls,puts,revision,work,violations,delayCalls,distinctRoutes:urls.every(u=>u===root||u.startsWith(root+"/")),counters:binding?.counters()??{requests:0,reads:0,writes:0,checks:0,halted:false},externalRequests:0};
}
