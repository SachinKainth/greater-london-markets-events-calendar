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
// Classify source references by recorded documentation, never by assumed retrieval.
function referenceDocumentation(record){
 const result=[];
 function visit(v,pointer=""){
  if(Array.isArray(v)){v.forEach((x,i)=>visit(x,pointer+"/"+i));return;}
  if(!object(v))return;
  if(url(v.url)){
   const date=v.consultedOn??v.reviewedOn??null;
   const hasDate=typeof date==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(date);
   const hasOutcome=typeof v.outcome==="string"&&v.outcome.trim().length>0;
   const hasRole=typeof v.sourceRole==="string"&&v.sourceRole.trim().length>0;
   const hasField=typeof v.field==="string"&&v.field.trim().length>0;
   const hasObservation=v.observedValue!==undefined||v.rawRecord!==undefined||typeof v.observation==="string";
   result.push({pointer:pointer+"/url",url:v.url,date,outcome:v.outcome??null,
    level:hasDate&&hasOutcome&&hasRole&&hasField&&hasObservation?"explicit-consultation-record":hasDate?"dated-reference":"undated-reference"});
  }
  for(const [k,x] of Object.entries(v))visit(x,pointer+"/"+escapePointer(k));
 }
 visit(record);
 return result;
}
// Same-record URL aliases are not additional independent consultations.
export function metadataDocumentationTriage(entries){
 const counts={explicitReferences:0,linkedAliasReferences:0,remainingReferences:0};
 const queue=[],aliases=[];
 for(const entry of entries){
  const details=new Map(referenceDocumentation(entry.record).map(r=>[r.pointer,r]));
  const explicit=[...details.values()].filter(r=>r.level==="explicit-consultation-record");
  const unresolved=[];
  for(const ref of entry.sourceReferences){
   const detail=details.get(ref.pointer);
   if(detail?.level==="explicit-consultation-record"){counts.explicitReferences++;continue;}
   // Only known bare alias fields; a separate claim's dated source is not an alias.
   const aliasField=(ref.pointer==="/url"||/^\/corroboratingUrls\/\d+$/.test(ref.pointer));
   const matching=aliasField?explicit.filter(x=>x.url===ref.url&&(!detail?.date||x.date===detail.date)):[];
   if(matching.length){
    counts.linkedAliasReferences++;
    aliases.push({path:entry.path,pointer:entry.pointer,reference:ref,observationPointers:matching.map(x=>x.pointer)});
   }else{counts.remainingReferences++;unresolved.push(ref);}
  }
  if(entry.eventIds.length&&(unresolved.length||!entry.sourceReferences.length))queue.push({path:entry.path,pointer:entry.pointer,eventIds:entry.eventIds,section:entry.section,remainingReferences:unresolved,missingSourceReference:!entry.sourceReferences.length});
 }
 return {...counts,queuedEntries:queue.length,aliases,queue,note:"Exact same-record top-level URL and corroboratingUrls aliases only. No cross-event, cross-date or claim-level inference. Raw reference counts and prior gap dispositions remain unchanged; linkage is not verification."};
}
export function metadataDocumentationAudit(entries){
 const counts={explicitConsultationRecords:0,datedReferences:0,undatedOrUnclassifiedReferences:0};
 const queue=[];
 for(const entry of entries){
  const details=new Map(referenceDocumentation(entry.record).map(r=>[r.pointer,r]));
  for(const ref of entry.sourceReferences){
   const detail=details.get(ref.pointer);
   if(detail?.level==="explicit-consultation-record")counts.explicitConsultationRecords++;
   else if(detail?.level==="dated-reference")counts.datedReferences++;
   else counts.undatedOrUnclassifiedReferences++;
  }
  if(entry.eventIds.length&&(!entry.sourceReferences.length||entry.sourceReferences.some(r=>details.get(r.pointer)?.level!=="explicit-consultation-record"))){
   queue.push({path:entry.path,pointer:entry.pointer,eventIds:entry.eventIds,section:entry.section,
    missingSourceReference:entry.sourceReferences.length===0,
    references:entry.sourceReferences.map(r=>details.get(r.pointer)??{...r,level:"unclassified-reference"})});
  }
 }
 const bySection={};
 for(const row of queue)bySection[row.section]=(bySection[row.section]??0)+1;
 return {...counts,queuedEntries:queue.length,bySection,queue,
  note:"A documentation queue, not a count of missing consultations. Corroborating links, licence references and dataset URLs may legitimately remain references; verify or disposition each without inventing past retrievals."};
}
export function metadataHistorySummary(entries){
 const gaps=entries.filter(e=>e.eventIds.length&&(!e.sourceReferences.length||!/^\d{4}-\d{2}-\d{2}$/.test(e.recordedBatchDate??"")))
 .map(e=>({path:e.path,pointer:e.pointer,eventIds:e.eventIds,section:e.section,missingSourceReference:!e.sourceReferences.length,missingBatchDate:!/^\d{4}-\d{2}-\d{2}$/.test(e.recordedBatchDate??"")}));
 return {files:unique(entries.map(e=>e.path)).length,entries:entries.length,eventIds:unique(entries.flatMap(e=>e.eventIds)).length,
 uniqueExactUrls:unique(entries.flatMap(e=>e.sourceReferences.map(r=>r.url))).length,sourceReferences:entries.reduce((n,e)=>n+e.sourceReferences.length,0),
 gaps,documentation:metadataDocumentationAudit(entries),documentationTriage:metadataDocumentationTriage(entries),note:"Recorded references only, not proof of consultation or verification. Gaps include intentionally deferred records and require disposition, not invented URLs or dates."};
}
export function attachMetadataHistory(historical,entries,{eventKey,source}){
 const metadataEvidence=source!==undefined?metadataSourceHistory(entries,source):metadataEventHistory(entries,[eventKey,historical?.production?.id,...(historical?.candidate?.productionIds??[])].filter(Boolean));
 if(!historical&&!metadataEvidence.length)return null;
 return {...(historical??{}),metadataEvidence,metadataEvidenceNote:"Recorded metadata ledger entries with exact JSON pointers, original scope and source-reference paths. URLs are not automatically classified as consulted or authoritative; no historical claim is recertified."};
}
