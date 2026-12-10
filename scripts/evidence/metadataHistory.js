// Index recorded metadata without recertifying historical assertions or inventing missing observations.
import {readFileSync,readdirSync} from "node:fs";
import {join} from "node:path";
const directory="docs/research/evidence/metadata";
const unique=xs=>[...new Set(xs)].sort();
const escapePointer=key=>String(key).replace(/~/g,"~0").replace(/\//g,"~1");
const object=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const url=v=>typeof v==="string"&&/^https?:\/\/[^\s]+$/.test(v);
function references(value,pointer="",out={eventIds:[],sources:[]}){
 if(Array.isArray(value)){value.forEach((v,i)=>references(v,pointer+"/"+i,out));return out;}
 if(object(value)){
  for(const [key,v] of Object.entries(value)){
   if(key==="eventId"&&typeof v==="string")out.eventIds.push(v);
   if(key==="eventIds"&&Array.isArray(v))out.eventIds.push(...v.filter(x=>typeof x==="string"));
   references(v,pointer+"/"+escapePointer(key),out);
  }
 }else if(url(value))out.sources.push({url:value,pointer});
 return out;
}
export function indexMetadataBatches(batches){
 const entries=[],seen=new Set();
 for(const {path,data} of batches){
  if(seen.has(path)||!object(data))throw Error("Invalid or duplicate metadata batch "+path);
  seen.add(path);
  for(const [section,value] of Object.entries(data)){
   if(["schemaVersion","reviewedOn","scope"].includes(section))continue;
   const rows=Array.isArray(value)?value:[value];
   rows.forEach((record,i)=>{
    const pointer="/"+escapePointer(section)+(Array.isArray(value)?"/"+i:"");
    const refs=references(record);
    entries.push({path,pointer,section,recordedBatchDate:data.reviewedOn??null,scope:data.scope??null,
      eventIds:unique(refs.eventIds),sourceReferences:refs.sources,record});
   });
  }
 }
 return entries;
}
export function readMetadataHistory(root){
 const files=readdirSync(join(root,directory)).filter(n=>n.endsWith(".json")).sort();
 return indexMetadataBatches(files.map(n=>{const path=directory+"/"+n;return {path,data:JSON.parse(readFileSync(join(root,path),"utf8"))};}));
}
export function metadataEventHistory(entries,ids){
 const keys=new Set(ids);
 return entries.filter(e=>e.eventIds.some(id=>keys.has(id)));
}
export function metadataSourceHistory(entries,source){
 const exact=source.startsWith("source:")?source.slice(7):source;
 return entries.filter(e=>e.sourceReferences.some(r=>r.url===exact));
}
export function metadataHistorySummary(entries){
 const gaps=entries.filter(e=>e.eventIds.length&&(!e.sourceReferences.length||!/^\d{4}-\d{2}-\d{2}$/.test(e.recordedBatchDate??"")))
 .map(e=>({path:e.path,pointer:e.pointer,eventIds:e.eventIds,section:e.section,missingSourceReference:!e.sourceReferences.length,missingBatchDate:!/^\d{4}-\d{2}-\d{2}$/.test(e.recordedBatchDate??"")}));
 return {files:unique(entries.map(e=>e.path)).length,entries:entries.length,eventIds:unique(entries.flatMap(e=>e.eventIds)).length,
 uniqueExactUrls:unique(entries.flatMap(e=>e.sourceReferences.map(r=>r.url))).length,sourceReferences:entries.reduce((n,e)=>n+e.sourceReferences.length,0),
 gaps,note:"Recorded references only, not proof of consultation or verification. Gaps include intentionally deferred records and require disposition, not invented URLs or dates."};
}
export function attachMetadataHistory(historical,entries,{eventKey,source}){
 const metadataEvidence=source!==undefined?metadataSourceHistory(entries,source):metadataEventHistory(entries,[eventKey,historical?.production?.id,...(historical?.candidate?.productionIds??[])].filter(Boolean));
 if(!historical&&!metadataEvidence.length)return null;
 return {...(historical??{}),metadataEvidence,metadataEvidenceNote:"Recorded metadata ledger entries with exact JSON pointers, original scope and source-reference paths. URLs are not automatically classified as consulted or authoritative; no historical claim is recertified."};
}
