// Read-only, explicitly injected stop inspection; no scheduler mutation,
// credentials lookup, continuation, recovery, or billing authority.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {compareMonitoringRetentionCopies} from "./sourceMonitoringRetention.js";
import {MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";

const calendarId=1187438579,root="https://api.github.com/repos/";
const configPath="docs/architecture/source-monitoring-pilot.json";
const stateRef="refs/heads/"+MONITORING_STATE_BRANCH;
const nonterminal=["queued","in_progress","requested","waiting","pending"];
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const positive=v=>Number.isSafeInteger(v)&&v>0;
const token=v=>typeof v==="string"&&v.length>0&&v.length<=1024&&!/\s/.test(v);
const integer=v=>typeof v==="string"&&/^\d+$/.test(v)&&Number.isSafeInteger(Number(v))?Number(v):null;
const digest=v=>createHash("sha256").update(JSON.stringify(v)).digest("hex");
function json(text){try{return JSON.parse(text);}catch{throw Error("Invalid stop inspection JSON");}}
export const MONITORING_STOP_LIMITS=Object.freeze({gets:38,responseBytes:1024*1024,totalResponseBytes:8*1024*1024,requestMs:15000,elapsedMs:300000,quotaReserve:30});

// The controls are independently reviewed immutable identities, not discovered
// from arbitrary mutable refs. The transport must be explicitly supplied.
export async function inspectMonitoringStop({enabled=false,controls,calendarRead,stateRead,fetchImpl,primary,comparison,clock=Date.now}={}){
 if(enabled!==true)return {status:"disabled"};
 need(controls&&Object.keys(controls).sort().join(",")==="auditorWorkflowId,calendarMain,configBlob,genesisCommit,headCommit,producerWorkflowId,stateRepositoryId"&&
  [controls.calendarMain,controls.configBlob,controls.genesisCommit,controls.headCommit].every(sha)&&
  [controls.auditorWorkflowId,controls.producerWorkflowId,controls.stateRepositoryId].every(positive)&&
  controls.auditorWorkflowId!==controls.producerWorkflowId&&controls.stateRepositoryId!==calendarId,"Invalid reviewed stop identities");
 need(token(calendarRead)&&token(stateRead)&&calendarRead!==stateRead&&typeof fetchImpl==="function"&&typeof primary==="function"&&typeof comparison==="function"&&primary!==comparison&&typeof clock==="function","Separate read-only stop capabilities required");
 // Capture reviewed identity before any asynchronous boundary.
 const {calendarMain,configBlob,genesisCommit,headCommit,stateRepositoryId,producerWorkflowId,auditorWorkflowId}=controls;
 const workflows=[[".github/workflows/source-monitoring.yml",producerWorkflowId],[".github/workflows/source-monitoring-audit.yml",auditorWorkflowId]];
 const limits=MONITORING_STOP_LIMITS,started=clock();
 need(Number.isSafeInteger(started)&&started>=0,"Invalid stop inspection clock");
 let last=started,gets=0,bytes=0;
 function time(){
  const now=clock();
  need(Number.isSafeInteger(now)&&now>=last&&now-started<limits.elapsedMs,"Stop inspection deadline or clock regression");
  last=now;return now;
 }
 async function get(target,path){
  const now=time();
  need(gets<limits.gets&&bytes<limits.totalResponseBytes,"Stop inspection read budget exceeded");
  const url=root+(target==="calendar"?CALENDAR_REPOSITORY:MONITORING_PRIVATE_STATE_REPOSITORY)+path;
  gets++;
  const signal=AbortSignal.timeout(Math.min(limits.requestMs,limits.elapsedMs-(now-started)));
  let response;
  try{response=await fetchImpl(url,{method:"GET",redirect:"error",signal,headers:{Authorization:"Bearer "+(target==="calendar"?calendarRead:stateRead),Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});}
  catch{throw Error("Stop inspection transport unconfirmed");}
  try{
   const checkedAt=time(),h=response.headers,remaining=integer(h.get("x-ratelimit-remaining")),limit=integer(h.get("x-ratelimit-limit")),reset=integer(h.get("x-ratelimit-reset"));
   need(!signal.aborted&&!response.redirected&&(!response.url||response.url===url)&&response.status===200&&h.get("retry-after")===null&&h.get("x-ratelimit-resource")==="core"&&positive(limit)&&remaining!==null&&remaining<=limit&&remaining>=limits.quotaReserve+limits.gets-gets&&reset!==null&&reset>=Math.floor(checkedAt/1000),"Stop inspection provider guard rejected");
   need(!/rel\s*=\s*["']?next\b/i.test(h.get("link")??""),"Stop inspection response paginated");
   const reader=response.body?.getReader();need(reader,"Missing stop inspection response");
   const decoder=new TextDecoder("utf-8",{fatal:true});let size=0,text="";
   try{
    for(;;){
     const {done,value}=await reader.read();time();need(!signal.aborted,"Stop inspection request expired");
     if(done)break;
     size+=value.byteLength;bytes+=value.byteLength;
     need(size<=limits.responseBytes&&bytes<=limits.totalResponseBytes,"Stop inspection response byte limit exceeded");
     text+=decoder.decode(value,{stream:true});
    }
    return json(text+decoder.decode());
   }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
  }finally{if(response.body&&!response.body.locked)await response.body.cancel().catch(()=>{});}
 }
 function identity(data,isCalendar){
  need(data?.id===(isCalendar?calendarId:stateRepositoryId)&&data.full_name===(isCalendar?CALENDAR_REPOSITORY:MONITORING_PRIVATE_STATE_REPOSITORY)&&
   data.private===!isCalendar&&data.visibility===(isCalendar?"public":"private")&&data.disabled===false&&data.archived===false&&data.fork===false&&(isCalendar||data.has_pages===false),"Stop inspection repository identity rejected");
 }
 function exactRef(data,ref,commit){
  need(data?.ref===ref&&data.object?.type==="commit"&&data.object.sha===commit,"Stop inspection reviewed ref changed");
 }
 function disabledConfig(data){
  need(data?.type==="file"&&data.path===configPath&&data.sha===configBlob&&data.encoding==="base64"&&typeof data.content==="string"&&data.content.length<=100000,"Stop inspection config identity rejected");
  const encoded=data.content.replace(/\r?\n/g,""),raw=Buffer.from(encoded,"base64"),oid=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
  need(raw.toString("base64")===encoded&&data.size===raw.length&&oid===configBlob,"Stop inspection config bytes rejected");
  const config=json(new TextDecoder("utf-8",{fatal:true}).decode(raw));
  need(config?.schemaVersion===1&&config.enabled===false&&config.approvedForNetwork===false&&config.hostedPilotWindow===null,"Stop inspection committed configuration not disabled");
 }
 async function sweep(){
  identity(await get("calendar",""),true);
  exactRef(await get("calendar","/git/ref/heads/main"),"refs/heads/main",calendarMain);
  disabledConfig(await get("calendar","/contents/"+configPath+"?ref="+calendarMain));
  for(const [path,id] of workflows){
   const url="/actions/workflows/"+id;
   const assertDisabled=wf=>need(wf?.id===id&&wf.path===path&&wf.state==="disabled_manually","Stop inspection workflow not manually disabled");
   assertDisabled(await get("calendar",url));
   for(const status of nonterminal){
    const data=await get("calendar",url+"/runs?status="+status+"&per_page=1");
    need(data?.total_count===0&&Array.isArray(data.workflow_runs)&&data.workflow_runs.length===0,"Stop inspection nonterminal run or incomplete inventory");
   }
   assertDisabled(await get("calendar",url));
  }
  identity(await get("state",""),false);
  exactRef(await get("state","/git/ref/heads/"+MONITORING_STATE_BRANCH),stateRef,headCommit);
 }
 await sweep();
 // Verify the exact remote tip's entire immutable graph in both supplied
 // object stores. Equality is not proof of physical independence/durability.
 let retained;
 try{retained=await compareMonitoringRetentionCopies({genesisCommit,headCommit,primary,comparison,clock:time});}
 catch{throw Error("Stop inspection retained history unconfirmed");}
 await sweep();
 const finished=time();
 const report={schemaVersion:1,status:"stopped-observed",calendarMain,configBlob,stateRepositoryId,headCommit,genesisCommit,workflows:workflows.map(([path,id])=>({path,id,state:"disabled_manually",nonterminalRuns:0})),
  startedAt:started,finishedAt:finished,gets,responseBytes:bytes,retentionReportDigest:retained.report.reportDigest,retentionComparisonVerified:retained.comparisonVerified,retentionStopReasons:retained.report.stopReasons,
  recoveryRequired:retained.report.stopReasons.some(reason=>reason!=="pilot-lifetime-exhausted"),continuationAuthorized:false,recoveryAuthorized:false,accountCapacityVerified:false};
 // Observations are bounded and non-atomic. Never use as a durable lock or
 // authorization to start/reset the pilot or to mutate an unresolved journal.
 return {...report,reportDigest:digest(report)};
}
