// Pre-lease admission for the prospective hosted producer. Local Git object
// metadata and immutable local blob objects: no source retrieval, provider calls, or monitoring secrets.
import {Buffer} from "node:buffer";
import {execFileSync} from "node:child_process";
import {realpathSync} from "node:fs";
import process from "node:process";
import {CANONICAL_EVIDENCE_FOLDER,canonicalInventory} from "./sourceMonitoringSnapshotInventory.js";
import {validatePublicationBlobSeeds} from "./sourceMonitoringPublicationReader.js";
import {validBudget} from "./sourceMonitoringRequestPolicy.js";
import {admitProducerSlot} from "./sourceMonitoringProducerSchedule.js";
import {reviewedProducerBudget} from "./sourceMonitoringProducerBudget.js";
import {reviewedPrivateStorageControls,PRIVATE_STORAGE_LIMITS} from "./sourceMonitoringPrivateStorage.js";
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
function localGit(cwd,args,{input,maxBuffer=2*1024*1024}={}){
 try{return execFileSync("git",["--no-replace-objects","--no-optional-locks",...args],{cwd,input,timeout:15000,maxBuffer,stdio:[input===undefined?"ignore":"pipe","pipe","pipe"],env:{PATH:process.env.PATH,GIT_CONFIG_NOSYSTEM:"1",GIT_CONFIG_GLOBAL:"/dev/null",GIT_TERMINAL_PROMPT:"0",GIT_NO_LAZY_FETCH:"1",GIT_ALLOW_PROTOCOL:""}});}
 catch{throw Error("Local Git inventory unavailable");}
}
// A single selected source reserves a robots/source pair. The measured
// full lifecycle previously consumed 58 publication GETs, 4 POSTs and 557 private
// operations. Keep a cold unique-blob allowance on top of the seeded path;
// 325 private nonpublication calls plus 8 extra readbacks for each of the
// 11 observed PUTs (including acquisition/release), plus 12 guarded reads
// for the six other private journals. This is a conservative
// admission floor for the measured path, NOT a proof of all recovery paths.
export const PRODUCER_ADMISSION_LIMITS=Object.freeze({preflightGets:5,oneSourceGets:59,oneSourcePosts:4,privatePerPublication:4,privateReserve:413+PRIVATE_STORAGE_LIMITS.producerAdmissionReads,maxSourceRequestsPerRun:2});

export function requireProducerBatch(config){
 need(validBudget(config?.budget)&&config.budget.maxRequestsPerRun<=PRODUCER_ADMISSION_LIMITS.maxSourceRequestsPerRun,"Hosted producer batch exceeds reviewed single-source limit");
}

export function parseProducerInventory(output){
 need(typeof output==="string"&&output.endsWith("\0"),"Invalid local Git inventory");
 const entries=output.slice(0,-1).split("\0").map(row=>{
  const match=/^([0-7]{6}) (blob|tree|commit) ([a-f0-9]{40}) +([0-9]+|-)\t([^\r\n\t]+)$/.exec(row);
  need(match,"Invalid local Git inventory");
  need(match[5].startsWith(CANONICAL_EVIDENCE_FOLDER)||(match[2]==="tree"&&CANONICAL_EVIDENCE_FOLDER.startsWith(match[5]+"/")),"Invalid local Git inventory");
  const [,mode,type,identity,size,path]=match;
  return {path,mode,type,sha:identity,size:size==="-"?null:Number(size)};
 });
 return canonicalInventory(entries,{producerByteLimit:true});
}

export function readProducerInventory({root,commitSha}){
 need(sha(commitSha),"Invalid producer inventory commit");
 const cwd=realpathSync(root);
 const git=(...args)=>new TextDecoder("utf-8",{fatal:true}).decode(localGit(cwd,args));
 need(git("rev-parse","HEAD").trim()===commitSha&&realpathSync(git("rev-parse","--show-toplevel").trim())===cwd,"Producer inventory checkout mismatch");
 return parseProducerInventory(git("ls-tree","-r","-t","-l","-z","--full-tree",commitSha,"--",CANONICAL_EVIDENCE_FOLDER));
}

// Read one bounded cat-file batch by immutable object ID, not working-tree
// paths. The returned header, size, trailing newline, bytes and exact
// inventory must all agree. Missing or partial-clone objects never trigger
// a remote fallback.
export function parseProducerBlobBatch(output,inventory){
 need(Buffer.isBuffer(output),"Invalid local Git blob batch");
 const expected=new Map(inventory.files.map(f=>[f.sha,f.size]));
 let cursor=0;
 const seeds=[];
 for(const [identity,size] of expected){
  const end=output.indexOf(10,cursor);
  need(end>=cursor&&end-cursor<=80&&output.subarray(cursor,end).equals(Buffer.from(identity+" blob "+size)),"Invalid local Git blob header");
  cursor=end+1;
  need(cursor+size<output.length&&output[cursor+size]===10,"Incomplete local Git blob");
  seeds.push({sha:identity,bytes:output.subarray(cursor,cursor+size)});
  cursor+=size+1;
 }
 need(cursor===output.length,"Unexpected local Git blob data");
 return validatePublicationBlobSeeds(seeds,inventory);
}

export function readProducerBlobSeeds({root,commitSha,inventory}){
 const actual=readProducerInventory({root,commitSha});
 need(JSON.stringify(actual)===JSON.stringify(inventory),"Local producer blob inventory mismatch");
 const unique=[...new Set(actual.files.map(f=>f.sha))];
 const output=localGit(realpathSync(root),["cat-file","--batch"],{input:unique.join("\n")+"\n",maxBuffer:actual.bytes+unique.length*82});
 return parseProducerBlobBatch(output,actual);
}

export function admitProducerInventory({inventory,budget,privateRequestLimit}){
 // Revalidate all metadata, including a supplied test/caller inventory.
 need(Array.isArray(inventory?.files),"Missing producer inventory");
 const validated=canonicalInventory(inventory.files.map(f=>({...f,type:"blob"})),{producerByteLimit:true});
 need(validated.bytes===inventory.bytes&&validated.uniqueBlobs===inventory.uniqueBlobs,"Invalid producer inventory");
 const {preflightGets,oneSourceGets,oneSourcePosts,privatePerPublication,privateReserve}=PRODUCER_ADMISSION_LIMITS;
 const minimumPublicationGets=oneSourceGets+validated.uniqueBlobs;
 need(Number.isSafeInteger(budget?.gets)&&Number.isSafeInteger(budget?.posts)&&budget.posts>=0&&Number.isSafeInteger(privateRequestLimit),"Invalid producer admission budget");
 need(budget.gets>=minimumPublicationGets&&budget.posts>=oneSourcePosts,"Producer publication budget cannot cover single-source lifecycle");
 const reservedPrivateRequests=privatePerPublication*(budget.gets-preflightGets+budget.posts)+privateReserve;
 need(reservedPrivateRequests<=privateRequestLimit,"Producer private budget cannot cover publication envelope");
 return {inventory:validated,minimumPublicationGets,reservedPrivateRequests};
}
// Read the reviewed window from the exact committed config, not an env
// permit, working-tree file or daily renewal. No claim report is needed.
export function readCommittedPilotWindow({root,commitSha}){
 need(sha(commitSha),"Invalid reviewed pilot config commit");
 const cwd=realpathSync(root);
 const git=(...args)=>new TextDecoder("utf-8",{fatal:true}).decode(localGit(cwd,args));
 need(git("rev-parse","HEAD").trim()===commitSha&&realpathSync(git("rev-parse","--show-toplevel").trim())===cwd,"Producer pilot config checkout mismatch");
 let config;
 try{config=JSON.parse(git("show",commitSha+":docs/architecture/source-monitoring-pilot.json"));}catch{throw Error("Reviewed pilot config unavailable");}
 need(config?.schemaVersion===1&&config.enabled===true&&config.approvedForNetwork===true,"Committed monitoring pilot not approved");
 return config.hostedPilotWindow;
}

export function localProducerAdmission({env=process.env,root=process.cwd(),now=Date.now(),readInventory=readProducerInventory}={}){
 const budget=reviewedProducerBudget(env,now),controls=reviewedPrivateStorageControls(env);
 admitProducerSlot({env,budget,now,pilotWindow:readCommittedPilotWindow({root,commitSha:env.GITHUB_SHA}),privateRequestLimit:controls.requestLimit});
 return admitProducerInventory({inventory:readInventory({root,commitSha:env.GITHUB_SHA}),budget,privateRequestLimit:controls.requestLimit});
}

export async function confirmProducerInventory({reader,commitSha,inventory}){
 need(await reader.mainHead()===commitSha,"Hosted monitoring main head changed");
 const remote=await reader.inventory(commitSha);
 need(remote?.commitSha===commitSha&&JSON.stringify(remote.inventory)===JSON.stringify(inventory),"Hosted monitoring inventory mismatch");
 need(await reader.mainHead()===commitSha,"Hosted monitoring main head changed");
}
