// Read-only, bounded GitHub transport for immutable canonical snapshots.
// No credentials are persisted and no branch protection is bypassed.
import {createHash} from "node:crypto";
import {Buffer} from "node:buffer";
const root="https://api.github.com/repos/SachinKainth/greater-london-markets-events-calendar";
import {canonicalInventory,SNAPSHOT_LIMITS} from "./sourceMonitoringSnapshotInventory.js";
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const need=(ok,message)=>{if(!ok)throw Error(message);};
// Producer-only provisional limits. Operators retain independent blob reads.
export const PUBLICATION_SNAPSHOT_LIMITS=SNAPSHOT_LIMITS;
// Exact checkout bytes are eligible only after matching the independently
// confirmed inventory. Validate, copy, and bound them before use; no mutable
// Git ref, tree, proposal, or parsed evidence object is cached.
export function validatePublicationBlobSeeds(seeds,inventory=null){
 need(Array.isArray(seeds)&&seeds.length<=SNAPSHOT_LIMITS.cacheEntries,"Invalid publication blob seeds");
 const expected=inventory?new Map(inventory.files.map(f=>[f.sha,f.size])):null;
 if(expected)need(seeds.length===expected.size,"Incomplete publication blob seeds");
 const seen=new Set(),validated=[];
 let total=0;
 for(const seed of seeds){
  need(seed&&sha(seed.sha)&&!seen.has(seed.sha)&&Buffer.isBuffer(seed.bytes)&&seed.bytes.length<=2*1024*1024,"Invalid publication blob seed");
  const bytes=Buffer.from(seed.bytes);
  total+=bytes.length;
  need(total<=SNAPSHOT_LIMITS.bytes&&(!expected||expected.get(seed.sha)===bytes.length),"Publication blob seed capacity or inventory mismatch");
  need(createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")===seed.sha,"Publication blob seed integrity mismatch");
  try{JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));}catch{throw Error("Invalid publication blob seed JSON");}
  seen.add(seed.sha);validated.push({sha:seed.sha,bytes});
 }
 return validated;
}

export function createMonitoringPublicationReader({token,fetchImpl=globalThis.fetch,cacheValidatedBlobs=false,seedBlobs=[]}={}){
 need(typeof token==="string"&&token.length>0&&token.length<=1024&&!/[\r\n]/.test(token)&&typeof fetchImpl==="function"&&typeof cacheValidatedBlobs==="boolean","Invalid publication reader configuration");
 // A reader is scoped to one invocation. Cache only raw, digest-verified
 // immutable bytes, never mutable refs, PR/checks, commit or tree responses,
 // or objects a caller could mutate. Insertion order bounds cache eviction.
 need(Array.isArray(seedBlobs)&&(cacheValidatedBlobs||seedBlobs.length===0),"Publication blob seeds require a bounded cache");
 const immutableBlobs=new Map();
 let cachedBytes=0;
 function remember(identity,bytes){
  if(!cacheValidatedBlobs)return;
  while(immutableBlobs.size>=PUBLICATION_SNAPSHOT_LIMITS.cacheEntries||cachedBytes+bytes.length>PUBLICATION_SNAPSHOT_LIMITS.bytes){
   const oldest=immutableBlobs.keys().next().value;
   cachedBytes-=immutableBlobs.get(oldest).length;immutableBlobs.delete(oldest);
  }
  immutableBlobs.set(identity,bytes);cachedBytes+=bytes.length;
 }
 for(const seed of validatePublicationBlobSeeds(seedBlobs))remember(seed.sha,seed.bytes);
 async function get(path,limit=8*1024*1024){
  const response=await fetchImpl(root+path,{method:"GET",redirect:"error",signal:AbortSignal.timeout(15000),headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});
  need(response.status===200,"Publication GitHub read failed");
  const reader=response.body?.getReader();need(reader,"Missing GitHub response");
  const chunks=[];let size=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;need(size<=limit,"Publication response exceeds limit");chunks.push(Buffer.from(value));}
   return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(Buffer.concat(chunks)));
  }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
 }
 async function tree(commitSha){
  need(sha(commitSha),"Invalid immutable commit");
  const commit=await get("/git/commits/"+commitSha);
  need(commit.sha===commitSha&&sha(commit.tree?.sha),"Commit identity mismatch");
  const result=await get("/git/trees/"+commit.tree.sha+"?recursive=1");
  need(result.sha===commit.tree.sha&&result.truncated===false&&Array.isArray(result.tree)&&result.tree.length<=100000,"Incomplete Git tree");
  const files=new Map();
  for(const item of result.tree){
   need(typeof item.path==="string"&&!files.has(item.path)&&sha(item.sha)&&["blob","tree","commit"].includes(item.type)&&typeof item.mode==="string","Invalid Git tree entry");
   files.set(item.path,item);
  }
  return files;
 }
 async function inventory(commitSha){
  const entries=await tree(commitSha);
  return {commitSha,inventory:canonicalInventory([...entries.values()],{producerByteLimit:true})};
 }
 async function snapshot(commitSha){
  const entries=await tree(commitSha),files=[];
  const selected=canonicalInventory([...entries.values()],{producerByteLimit:cacheValidatedBlobs});
  for(const item of selected.files){
   const {path}=item;
   let bytes=immutableBlobs.get(item.sha);
   if(bytes){
    need(bytes.length===item.size,"Cached blob size mismatch");
    // Refresh LRU order without changing cache usage.
    immutableBlobs.delete(item.sha);immutableBlobs.set(item.sha,bytes);
   }else{
    const blob=await get("/git/blobs/"+item.sha,4*1024*1024);
    need(blob.sha===item.sha&&blob.encoding==="base64"&&typeof blob.content==="string"&&blob.size===item.size,"Blob identity mismatch");
    bytes=Buffer.from(blob.content,"base64");
    need(bytes.length===item.size&&createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")===item.sha,"Blob integrity mismatch");
   }
   const batch=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
   if(!immutableBlobs.has(item.sha))remember(item.sha,bytes);
   files.push({path,batch});
  }
  return {commitSha,files};
 }
 async function changedPaths(base,head){
  const [a,b]=await Promise.all([tree(base),tree(head)]);
  return [...new Set([...a.keys(),...b.keys()])].filter(path=>{
   const x=a.get(path),y=b.get(path);
   if(x?.type==="tree"&&y?.type==="tree")return false;
   if((!x&&y?.type==="tree")||(!y&&x?.type==="tree"))return false;
   return x?.sha!==y?.sha||x?.mode!==y?.mode||x?.type!==y?.type;
  }).sort();
 }
 async function mainHead(){
  const ref=await get("/git/ref/heads/main");
  need(ref.ref==="refs/heads/main"&&ref.object?.type==="commit"&&sha(ref.object.sha),"Invalid main reference");
  return ref.object.sha;
 }
 return {snapshot,changedPaths,mainHead,inventory};
}
