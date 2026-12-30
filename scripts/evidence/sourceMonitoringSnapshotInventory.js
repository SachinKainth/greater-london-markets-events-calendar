// Canonical snapshot metadata shared by the independent remote and local readers.
export const CANONICAL_EVIDENCE_FOLDER="docs/research/evidence/2027/published-verification/";
export const SNAPSHOT_LIMITS=Object.freeze({bytes:32*1024*1024,cacheEntries:1000});
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);

export function canonicalInventory(entries,{producerByteLimit=false}={}){
 const selected=entries.filter(item=>item.path.startsWith(CANONICAL_EVIDENCE_FOLDER)&&item.path.endsWith(".json")).sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0);
 need(selected.length>0,"Missing canonical evidence");
 need(selected.length<=SNAPSHOT_LIMITS.cacheEntries,"Canonical snapshot exceeds file limit");
 let bytes=0;
 const identities=new Map(),paths=new Set();
 const files=selected.map(({path,type,mode,sha:identity,size})=>{
  need(/^[-a-zA-Z0-9._]+\.json$/.test(path.slice(CANONICAL_EVIDENCE_FOLDER.length))&&type==="blob"&&mode==="100644"&&sha(identity)&&Number.isSafeInteger(size)&&size>=0&&size<=2*1024*1024&&!paths.has(path),"Invalid canonical blob");
  paths.add(path);bytes+=size;
  if(producerByteLimit)need(bytes<=SNAPSHOT_LIMITS.bytes,"Canonical snapshot exceeds producer byte limit");
  return {path,mode,sha:identity,size};
 });
 for(const file of files){
  need(!identities.has(file.sha)||identities.get(file.sha)===file.size,"Inconsistent canonical blob size");
  identities.set(file.sha,file.size);
 }
 return {files,bytes,uniqueBlobs:identities.size};
}
