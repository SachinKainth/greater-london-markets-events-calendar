// Synthetic stop checks against two in-memory immutable Git object stores.
// No real credential, API, scheduler or operational journal is used.
import assert from "node:assert/strict";
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {initialSharedMonitoringFiles,MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {advanceMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";
import {inspectMonitoringStop,MONITORING_STOP_LIMITS} from "./sourceMonitoringStopAttestation.js";

const calendar="https://api.github.com/repos/"+CALENDAR_REPOSITORY,state="https://api.github.com/repos/"+MONITORING_PRIVATE_STATE_REPOSITORY;
const configPath="docs/architecture/source-monitoring-pilot.json",main="a".repeat(40),stateId=987654321,producerId=1,auditorId=2;
const stamp=Date.parse("2027-01-01T07:03:00Z");
const activeConfig={schemaVersion:1,enabled:true,approvedForNetwork:true,hostedPilotWindow:null};
const disabledConfig={...activeConfig,enabled:false,approvedForNetwork:false};
const oid=(type,bytes)=>createHash("sha1").update(type+" "+bytes.length+"\0").update(bytes).digest("hex");
const entry=(mode,name,sha)=>Buffer.concat([Buffer.from(mode+" "+name+"\0"),Buffer.from(sha,"hex")]);
function graph(held){
 const objects=new Map();
 function put(type,value){
  const bytes=Buffer.isBuffer(value)?value:Buffer.from(value),sha=oid(type,bytes);
  objects.set(sha,{type,bytes});return sha;
 }
 const files=initialSharedMonitoringFiles(),blobs=files.map(f=>({name:f.path.split("/").at(-1),sha:put("blob",f.content)}));
 function commit(parent,message){
  const child=put("tree",Buffer.concat(blobs.sort((a,b)=>a.name<b.name?-1:1).map(f=>entry("100644",f.name,f.sha))));
  const root=put("tree",entry("40000","source-monitoring-state",child));
  return put("commit","tree "+root+"\n"+(parent?"parent "+parent+"\n":"")+"author Fixture <fixture@example.invalid> 1700000000 +0000\ncommitter Fixture <fixture@example.invalid> 1700000000 +0000\n\n"+message+"\n");
 }
 const genesis=commit(null,"Initialize fresh private source monitoring journals");let head=genesis;
 if(held){
  const old=JSON.parse(files.find(f=>f.path.endsWith("/lease.json")).content);
  const event={type:"acquire",at:stamp-46*60000,holder:"github:1:1",leaseId:"aaaaaaaa-aaaa-4aaa-8aaa-000000000001"};
  const next={...old,mutationId:"aaaaaaaa-aaaa-4aaa-8aaa-000000000002",journal:advanceMonitoringLeaseState(old.journal,event)};
  blobs.find(f=>f.name==="lease.json").sha=put("blob",JSON.stringify(next)+"\n");
  head=commit(genesis,"Record source monitoring lease revision 1");
 }
 const reader=copy=>({type,oid:sha,maxBytes})=>{
  const object=copy.get(sha);
  assert.ok(object&&object.type===type&&object.bytes.length<=maxBytes);
  return Buffer.from(object.bytes);
 };
 return {genesis,head,primary:reader(objects),comparison:reader(new Map([...objects].map(([key,v])=>[key,{type:v.type,bytes:Buffer.from(v.bytes)}])))};
}
const exactRef=(ref,sha)=>({ref,object:{type:"commit",sha}});
export async function runSyntheticMonitoringStop(){
 const results=[];
 async function run(scenario,expectedError){
  const held=scenario==="held",g=graph(held),config=Buffer.from(JSON.stringify(scenario==="enabled-config"?activeConfig:disabledConfig)),configBlob=oid("blob",config);
  const controls={calendarMain:main,configBlob,genesisCommit:g.genesis,headCommit:g.head,stateRepositoryId:stateId,producerWorkflowId:producerId,auditorWorkflowId:auditorId};
  let calls=0,calendarCalls=0,stateCalls=0,violations=0,now=stamp,producerChecks=0,privateRefs=0;
  const bad=()=>{violations++;throw Error("Unexpected synthetic stop request");};
  const fetchImpl=async(url,options)=>{
   calls++;
   const isCalendar=url===calendar||url.startsWith(calendar+"/"),isState=url===state||url.startsWith(state+"/");
   if(!(isCalendar||isState)||options.method!=="GET"||options.redirect!=="error"||options.body!==undefined||options.headers.Authorization!=="Bearer "+(isCalendar?"calendar-read":"private-read")||options.signal?.aborted)bad();
   if(isCalendar)calendarCalls++;else stateCalls++;
   const route=url.slice((isCalendar?calendar:state).length);let body;
   if(route===""){
    body={id:isCalendar?1187438579:stateId,full_name:isCalendar?CALENDAR_REPOSITORY:MONITORING_PRIVATE_STATE_REPOSITORY,private:!isCalendar,visibility:isCalendar?"public":"private",disabled:false,archived:false,fork:false,has_pages:isCalendar};
    if(scenario==="wrong-repository"&&isState)body.id++;
    if(scenario==="public-state"&&isState)body.private=false;
   }else if(isCalendar&&route==="/git/ref/heads/main")body=exactRef("refs/heads/main",scenario==="drift-main"&&calls>19?"b".repeat(40):main);
   else if(isCalendar&&route==="/contents/"+configPath+"?ref="+main){
    body={type:"file",path:configPath,sha:configBlob,encoding:"base64",size:config.length,content:config.toString("base64")};
    if(scenario==="corrupt-config")body.content=Buffer.from("different bytes").toString("base64");
    if(scenario==="wrong-config-sha")body.sha="c".repeat(40);
   }else if(isCalendar&&/^\/actions\/workflows\/[12]$/.test(route)){
    const id=Number(route.at(-1));
    if(id===producerId)producerChecks++;
    const active=(scenario==="active-producer"&&id===producerId)||(scenario==="active-auditor"&&id===auditorId)||(scenario==="reenabled-before-readback"&&id===producerId&&producerChecks===2)||(scenario==="reenabled-after-retention"&&id===producerId&&producerChecks===3);
    body={id,path:".github/workflows/source-monitoring"+(id===auditorId?"-audit":"")+".yml",state:active?"active":"disabled_manually"};
    if(scenario==="wrong-workflow")body.path=".github/workflows/other.yml";
    if(scenario==="auto-disabled")body.state="disabled_inactivity";
   }else if(isCalendar&&/^\/actions\/workflows\/[12]\/runs\?status=(queued|in_progress|requested|waiting|pending)&per_page=1$/.test(route)){
    body={total_count:0,workflow_runs:[]};
    if(scenario.startsWith("nonterminal-")&&route.includes("status="+scenario.slice(12)+"&"))body={total_count:1,workflow_runs:[{id:3}]};
    if(scenario==="incomplete-inventory")body={total_count:1,workflow_runs:[]};
   }else if(isState&&route==="/git/ref/heads/"+MONITORING_STATE_BRANCH){
    privateRefs++;
    body=exactRef("refs/heads/"+MONITORING_STATE_BRANCH,scenario==="drift-private-head"&&privateRefs===2?"d".repeat(40):g.head);
   }else bad();
   if(scenario==="expired")now+=MONITORING_STOP_LIMITS.elapsedMs;
   if(scenario==="clock-regression")now--;
   const headers={"x-ratelimit-resource":"core","x-ratelimit-limit":"1000","x-ratelimit-remaining":scenario==="quota"?"30":"900","x-ratelimit-reset":String(Math.floor(stamp/1000)+3600)};
   if(scenario==="unknown-quota")delete headers["x-ratelimit-remaining"];
   if(scenario==="paginated")headers.link='<https://api.github.com/example?page=2>; rel="next"';
   if(scenario==="retry-after")headers["retry-after"]="1";
   if(scenario==="aggregate-bytes")body.padding="x".repeat(512*1024);
   const response=new Response(scenario==="malformed-json"?"not-json fixture":scenario==="oversized"?JSON.stringify({padding:"x".repeat(MONITORING_STOP_LIMITS.responseBytes)}):JSON.stringify(body),{status:scenario==="http-error"?503:200,headers});
   if(scenario==="redirected")Object.defineProperty(response,"redirected",{value:true});
   return response;
  };
  const args={enabled:scenario!=="disabled",controls,calendarRead:"calendar-read",stateRead:scenario==="same-token"?"calendar-read":"private-read",primary:g.primary,comparison:scenario==="bad-comparison"?()=>{throw Error("Synthetic missing retained object");}:g.comparison,fetchImpl,clock:()=>now};
  if(scenario==="same-reader")args.comparison=args.primary;
  if(scenario==="invalid-controls")controls.auditorWorkflowId=producerId;
  if(scenario==="missing-transport")delete args.fetchImpl;
  if(expectedError)await assert.rejects(inspectMonitoringStop(args),expectedError);
  else{
   const report=await inspectMonitoringStop(args);
   if(scenario==="disabled")assert.deepEqual(report,{status:"disabled"});
   else{
    assert.equal(report.status,"stopped-observed");assert.equal(report.gets,38);assert.equal(calls,38);assert.equal(calendarCalls,34);assert.equal(stateCalls,4);
    assert.equal(report.headCommit,g.head);assert.equal(report.retentionComparisonVerified,true);
    assert.deepEqual(report.retentionStopReasons,held?["lease-held"]:[]);
    assert.equal(report.recoveryRequired,held);assert.equal(report.recoveryAuthorized,false);assert.equal(report.continuationAuthorized,false);assert.equal(report.accountCapacityVerified,false);
    assert.match(report.reportDigest,/^[a-f0-9]{64}$/);assert.equal(JSON.stringify(report).includes("private-read"),false);
   }
  }
  assert.equal(violations,0);assert.ok(calls<=MONITORING_STOP_LIMITS.gets);
  if(["invalid-controls","same-token","same-reader","missing-transport","disabled"].includes(scenario))assert.equal(calls,0);
  results.push({scenario,gets:calls,status:expectedError?"rejected":scenario==="disabled"?"disabled":"stopped-observed",externalRequests:0});
 }
 await run("disabled");await run("clean");await run("held");
 for(const [scenario,error] of [
  ["same-token",/Separate read-only/],["same-reader",/Separate read-only/],["invalid-controls",/reviewed stop identities/],["missing-transport",/Separate read-only/],
  ["wrong-repository",/repository identity/],["public-state",/repository identity/],["drift-main",/ref changed/],["drift-private-head",/ref changed/],
  ["enabled-config",/configuration not disabled/],["wrong-config-sha",/config identity/],["corrupt-config",/config bytes/],
  ["active-producer",/workflow not manually disabled/],["active-auditor",/workflow not manually disabled/],["auto-disabled",/workflow not manually disabled/],["wrong-workflow",/workflow not manually disabled/],
  ["reenabled-before-readback",/workflow not manually disabled/],["reenabled-after-retention",/workflow not manually disabled/],
  ...["queued","in_progress","requested","waiting","pending"].map(s=>["nonterminal-"+s,/nonterminal run/]),
  ["incomplete-inventory",/nonterminal run/],["bad-comparison",/retained history unconfirmed/],
  ["quota",/provider guard/],["unknown-quota",/provider guard/],["retry-after",/provider guard/],["http-error",/provider guard/],
  ["paginated",/paginated/],["redirected",/provider guard/],["malformed-json",/Invalid stop inspection JSON/],["oversized",/byte limit/],["aggregate-bytes",/byte limit/],["expired",/deadline/],["clock-regression",/clock regression/]
 ])await run(scenario,error);
 return results;
}
