// Pre-lease admission for the prospective hosted producer. Local Git object
// metadata only: no source retrieval, provider calls, or monitoring secrets.
import {execFileSync} from "node:child_process";
import {realpathSync} from "node:fs";
import process from "node:process";
import {CANONICAL_EVIDENCE_FOLDER,canonicalInventory} from "./sourceMonitoringSnapshotInventory.js";
import {reviewedProducerBudget} from "./sourceMonitoringProducerBudget.js";
import {reviewedPrivateStorageControls} from "./sourceMonitoringPrivateStorage.js";
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
// Four public preflight GETs outside the lease. A cold base snapshot takes
// one main ref, one commit, one tree and one GET per unique blob under lease.
// Measured no-work lifecycle overhead: 53 private calls beyond 4 per public
// call; add 8 more readback calls each for acquire/release. This is a
// provisional conservative admission reserve, NOT an entire-run upper bound.
export const PRODUCER_ADMISSION_LIMITS=Object.freeze({preflightGets:4,baseGets:3,privatePerPublication:4,privateReserve:69});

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
 const git=(...args)=>{
  try{
   return new TextDecoder("utf-8",{fatal:true}).decode(execFileSync("git",["--no-replace-objects","--no-optional-locks",...args],{cwd,timeout:15000,maxBuffer:2*1024*1024,stdio:["ignore","pipe","pipe"],env:{PATH:process.env.PATH,GIT_CONFIG_NOSYSTEM:"1",GIT_TERMINAL_PROMPT:"0"}}));
  }catch{throw Error("Local Git inventory unavailable");}
 };
 need(git("rev-parse","HEAD").trim()===commitSha&&realpathSync(git("rev-parse","--show-toplevel").trim())===cwd,"Producer inventory checkout mismatch");
 return parseProducerInventory(git("ls-tree","-r","-t","-l","-z","--full-tree",commitSha,"--",CANONICAL_EVIDENCE_FOLDER));
}

export function admitProducerInventory({inventory,budget,privateRequestLimit}){
 // Revalidate all metadata, including a supplied test/caller inventory.
 need(Array.isArray(inventory?.files),"Missing producer inventory");
 const validated=canonicalInventory(inventory.files.map(f=>({...f,type:"blob"})),{producerByteLimit:true});
 need(validated.bytes===inventory.bytes&&validated.uniqueBlobs===inventory.uniqueBlobs,"Invalid producer inventory");
 const {preflightGets,baseGets,privatePerPublication,privateReserve}=PRODUCER_ADMISSION_LIMITS;
 const minimumPublicationGets=preflightGets+baseGets+validated.uniqueBlobs;
 need(Number.isSafeInteger(budget?.gets)&&Number.isSafeInteger(budget?.posts)&&budget.posts>=0&&Number.isSafeInteger(privateRequestLimit),"Invalid producer admission budget");
 need(budget.gets>=minimumPublicationGets,"Producer publication budget cannot cover cold snapshot");
 const reservedPrivateRequests=privatePerPublication*(budget.gets-preflightGets+budget.posts)+privateReserve;
 need(reservedPrivateRequests<=privateRequestLimit,"Producer private budget cannot cover publication envelope");
 return {inventory:validated,minimumPublicationGets,reservedPrivateRequests};
}
export function localProducerAdmission({env=process.env,root=process.cwd(),now=Date.now(),readInventory=readProducerInventory}={}){
 const budget=reviewedProducerBudget(env,now),controls=reviewedPrivateStorageControls(env);
 return admitProducerInventory({inventory:readInventory({root,commitSha:env.GITHUB_SHA}),budget,privateRequestLimit:controls.requestLimit});
}

export async function confirmProducerInventory({reader,commitSha,inventory}){
 need(await reader.mainHead()===commitSha,"Hosted monitoring main head changed");
 const remote=await reader.inventory(commitSha);
 need(remote?.commitSha===commitSha&&JSON.stringify(remote.inventory)===JSON.stringify(inventory),"Hosted monitoring inventory mismatch");
 need(await reader.mainHead()===commitSha,"Hosted monitoring main head changed");
}
