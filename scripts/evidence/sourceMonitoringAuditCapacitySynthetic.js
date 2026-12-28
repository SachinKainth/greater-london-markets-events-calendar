// Generated in memory from valid synthetic histories, never persisted or sent
// to GitHub. Near-ceiling substantive journals plus exact byte-boundary JSON
// whitespace exercise both validated content and the full transport envelope.
import {createHash} from "node:crypto";
import {Buffer} from "node:buffer";
import {initialSharedMonitoringFiles,MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {monitoringRequestState} from "./sourceMonitoringLedger.js";
import {root,now,syntheticMonitoringRoutes} from "./sourceMonitoringSandboxWireFixtures.js";

export const CAPACITY_FIXTURE_LIMITS=Object.freeze({file:512*1024,response:1024*1024});
const hash=v=>createHash("sha256").update(JSON.stringify(v)).digest("hex");
const id=n=>n.toString(16).padStart(64,"0");
const uuid=n=>"aaaaaaaa-aaaa-4aaa-8aaa-"+n.toString(16).padStart(12,"0");
const timestamp=new Date(now-60000).toISOString();
const mutationId=uuid(0),baseCommit="a".repeat(40),headCommit="b".repeat(40);
const byteLength=s=>Buffer.byteLength(s,"utf8");
const need=(condition)=>{if(!condition)throw Error("Invalid capacity fixture");};
const journal=events=>({schemaVersion:1,revision:events.length,events,checksum:hash(events)});
const state=(file,j)=>({...file,mutationId:mutationId,journal:j});
const serialize=v=>JSON.stringify(v)+"\n";
const incremental=(count,sequence)=>Array.from({length:count},(_,i)=>sequence(i+1)).flat();
const runName=i=>"capacity-run:"+i;
const at=i=>now-(10000-i)*1000;

// Binary search a deterministic monotonically growing valid history rather
// than repeatedly replay every prefix or padding an otherwise empty journal.
function largest(file,builder,max){
 let lower=1,upper=max,best=null;
 while(lower<=upper){
  const n=Math.floor((lower+upper)/2),candidate=state(file,builder(n));
  if(byteLength(serialize(candidate))<=CAPACITY_FIXTURE_LIMITS.file){best=candidate;lower=n+1;}
  else upper=n-1;
 }
 need(best&&byteLength(serialize(best))>=CAPACITY_FIXTURE_LIMITS.file*0.95);
 return best;
}
function makePending(count){
 const records=Array.from({length:12},(_,i)=>{
  const url="https://example.invalid/capacity/"+(i+1),sourceId="source:"+url,observationId="monitoring:"+id(i+1);
  const monitoring={schemaVersion:1,anchorObservationId:"synthetic-anchor-"+i,editorialStatus:"not-reviewed",targetYear:2027,consultedAt:timestamp,retrieval:"success",content:"changed",targetYearCoverage:"present-in-extraction",consultationBasis:"retrieval-attempt",rawDigest:id(i+1),priorObservationId:null,candidateClaimKeys:["synthetic-claim"],candidateProductionIds:["synthetic-event"],extractedYears:[2027],excerpts:Array.from({length:100},(_,j)=>({scope:"synthetic:"+String(j).padStart(3,"0")+"s".repeat(100),field:"date",value:"v".repeat(count),truncated:false})),excerptsLimited:true,state:{observationId,sourceId,targetYear:2027,consultedAt:timestamp,retrieval:"success",content:"changed",targetYearCoverage:"present-in-extraction"},review:null};
  return {path:"docs/research/evidence/2027/published-verification/synthetic-"+i+".json",observation:{id:observationId,url,sourceId,consultedOn:timestamp.slice(0,10),publisher:"synthetic",role:"organiser",locator:"synthetic",facts:"synthetic",outcome:"monitoring-success",timePrecision:"date",monitoring}};
 });
 const payload={schemaVersion:1,revision:records.length,baseCommit,records};
 return {...payload,checksum:hash(payload)};
}
function makeFullState(file){
 switch(file.kind){
  case "lease":return largest(file,n=>journal(incremental(n,i=>{
   const holder="synthetic-holder:"+i+":"+"h".repeat(80),leaseId=uuid(i);
   return [{type:"acquire",at:at(i),holder,leaseId},{type:"release",at:at(i),holder,leaseId}];
  })),5000);
  case "runs":return largest(file,n=>journal(incremental(n,i=>[
   {type:"run-started",runId:runName(i),at:at(i),decisions:[]},
   {type:"run-finished",runId:runName(i),at:at(i),recorded:0,skipped:0}
  ])),5000);
  case "requests":return largest(file,n=>{
   const rows=incremental(n,i=>[{runId:runName(i),reservationId:runName(i)+":0",at:at(i),hostname:"example.invalid",kind:"source",sourceId:"source:https://example.invalid/capacity/"+i}]);
   return {revision:rows.length,state:monitoringRequestState(rows)};
  },6000);
  case "reviews":return largest(file,n=>journal(incremental(n,i=>[{type:"reserve",reviewId:"monitoring-review:"+id(i),at:timestamp,value:id(i)}])),10000);
  case "provider":return largest(file,n=>{
   const records=incremental(n,i=>[{key:"source-monitoring:"+id(i),fingerprint:id(i),firstAttemptAt:at(i)}]);
   return {revision:records.length,state:{schemaVersion:1,records,checksum:hash(records)}};
  },10000);
  case "publication":return largest(file,n=>journal(incremental(n,i=>[
   {type:"prepared",proposalDigest:id(i),at:at(i),baseCommit,headCommit,observationIds:["monitoring:"+id(i+10000)]},
   {type:"submitted",proposalDigest:id(i),at:at(i),prNumber:i},
   {type:"published",proposalDigest:id(i),at:at(i),mergeCommit:"c".repeat(40)}
  ])),3333);
  case "pending":return largest(file,makePending,300);
  default:throw Error("Unexpected capacity journal");
 }
}
const fullStateCache=new Map();
function buildFullState(file){
 if(!fullStateCache.has(file.kind))fullStateCache.set(file.kind,makeFullState(file));
 return fullStateCache.get(file.kind);
}
const blob=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");

export function buildCapacityAuditFixture({maxWire=false,overFile=false,overResponse=false,settled=false}={}){
 const routes={...syntheticMonitoringRoutes.healthy},files=[];
 // A second fixture has reconciled provider/review reservations and no
 // pending evidence so a fully successful decision is exercised under load.
 const reviewValue=settled?buildFullState(JSON.parse(initialSharedMonitoringFiles().find(f=>f.path.endsWith("/reviews.json")).content)):null;
 for(const file of initialSharedMonitoringFiles()){
  const initial=JSON.parse(file.content);
  let full=settled&&initial.kind==="pending"?initial:buildFullState(initial);
  if(settled&&initial.kind==="provider"){
   const records=full.journal.state.records.slice(0,reviewValue.journal.revision);
   full=state(initial,{revision:records.length,state:{schemaVersion:1,records,checksum:hash(records)}});
  }
  const json=serialize(full),substantiveBytes=byteLength(json);
  const targetBytes=settled&&full.kind==="pending"?substantiveBytes:CAPACITY_FIXTURE_LIMITS.file+(overFile&&full.kind==="lease"?1:0);
  const bytes=Buffer.from(json+" ".repeat(targetBytes-substantiveBytes),"utf8");
  const fileResponse={type:"file",path:file.path,encoding:"base64",content:bytes.toString("base64"),size:bytes.length,sha:blob(bytes)};
  let wire=JSON.stringify(fileResponse);
  if((maxWire||overResponse)&&!(settled&&full.kind==="pending")){
   const target=CAPACITY_FIXTURE_LIMITS.response+(overResponse&&full.kind==="lease"?1:0);
   wire+=" ".repeat(target-byteLength(wire));
  }
  files.push({kind:full.kind,substantiveBytes,bytes:bytes.length,wireBytes:byteLength(wire),revision:full.journal.revision});
  routes[root+"contents/"+file.path+"?ref="+encodeURIComponent(MONITORING_STATE_BRANCH)]=wire;
 }
 return {routes,files};
}
