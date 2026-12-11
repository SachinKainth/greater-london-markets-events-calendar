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
// Classify the purpose of references, without inventing missing consultation dates,
// authority, outcomes, or a claim-level verification. Keep the raw audit intact.
function referenceRole(pointer){
 if(/\/(?:licence|license)$/.test(pointer))return "licence-reference";
 if(/^\/previous(?:Admission|Coordinates)(?:\/|$)/.test(pointer))return "historical-claim-reference";
 if(/\/(?:bookingUrl)$/.test(pointer))return "booking-reference";
 if(/\/(?:dataset\/url|extractUrl)$/.test(pointer))return "bulk-dataset-reference";
 if(/\/(?:corroboratingUrls|additionalUrls|additionalSources)\/\d+$/.test(pointer)||
    /\/(?:corroboratingUrl|additionalCorroboratingUrl|additionalUrl|additionalSource|alternativeSource)$/.test(pointer))return "corroborating-reference";
 if(/\/(?:admission|borough|boroughs|coordinates)(?:\/|$)/.test(pointer)||
    /\/(?:datedOffer|datedAdmissionObservation)\/url$/.test(pointer))return "claim-source-reference";
 if(/\/(?:observations|additionalSourceObservations)\/\d+\/url$/.test(pointer))return "observation-reference";
 return "unclassified-reference";
}
export function metadataReferenceClassification(entries,triage=metadataDocumentationTriage(entries)){
 const byEntry=new Map(entries.map(e=>[JSON.stringify([e.path,e.pointer]),e]));
 const byRole={},byDisposition={},rows=[];
 let directSourceGapEntries=0,referenceEntries=0;
 for(const row of triage.queue){
  const entry=byEntry.get(JSON.stringify([row.path,row.pointer]));
  if(!entry)throw Error("Missing metadata entry "+row.path+row.pointer);
  const details=new Map(referenceDocumentation(entry.record).map(r=>[r.pointer,r]));
  const explicit=[...details.values()].filter(r=>r.level==="explicit-consultation-record");
  if(row.missingSourceReference)directSourceGapEntries++;
  if(row.remainingReferences.length)referenceEntries++;
  const classified=row.remainingReferences.map(ref=>{
   const detail=details.get(ref.pointer);
   const role=referenceRole(ref.pointer);
   // A matching dated general admission claim source can be linked to the
   // corresponding explicit admission observation, but the two retain their
   // separate identities. Never match different dates, fields or records.
   const date=detail?.date??null;
   const admissionClaim=ref.pointer==="/admission/evidence/url";
   const linked=admissionClaim&&date?explicit.filter(x=>{
    if(x.url!==ref.url||x.date!==date)return false;
    const pointer=x.pointer.slice(0,-4);
    let observation=entry.record;
    for(const token of pointer.slice(1).split("/"))observation=observation?.[token.replace(/~1/g,"/").replace(/~0/g,"~")];
    return observation?.field==="admission"&&observation?.outcome==="retrieved-page-text";
   }):[];
   const disposition=linked.length?"same-record-dated-admission-observation-linked":
    role==="licence-reference"||role==="booking-reference"?"reference-purpose-classified":
    date?"dated-reference-needs-documentation-review":"reference-needs-documentation-review";
   byRole[role]=(byRole[role]??0)+1;
   byDisposition[disposition]=(byDisposition[disposition]??0)+1;
   return {...ref,role,disposition,recordedDate:date,documentationLevel:detail?.level??"unclassified-reference",
    ...(linked.length?{observationPointers:linked.map(x=>x.pointer)}:{})};
  });
  rows.push({path:row.path,pointer:row.pointer,eventIds:row.eventIds,section:row.section,
   missingSourceReference:row.missingSourceReference,references:classified});
 }
 return {queuedEntries:rows.length,directSourceGapEntries,referenceEntries,
  referenceCount:rows.reduce((n,r)=>n+r.references.length,0),byRole,byDisposition,rows,
  note:"Reference purpose and same-record links are documentation classifications, not proof of independent consultation or current claim accuracy. Direct-source gaps are reconciled separately; unresolved references remain visible."};
}
// Preserve legacy narrative evidence without promoting it to an explicit
// consultation or silently assigning the batch date to an individual lookup.
function atPointer(value,pointer){
 if(pointer==="")return value;
 for(const token of pointer.slice(1).split("/"))value=value?.[token.replace(/~1/g,"/").replace(/~0/g,"~")];
 return value;
}
const nonblank=v=>typeof v==="string"&&v.trim().length>0;
export function metadataHistoricalReferenceDispositions(entries,classification=metadataReferenceClassification(entries)){
 const byEntry=new Map(entries.map(e=>[JSON.stringify([e.path,e.pointer]),e]));
 const counts={},rows=[];
 let total=0,remaining=0;
 for(const row of classification.rows){
  const entry=byEntry.get(JSON.stringify([row.path,row.pointer]));
  if(!entry)throw Error("Missing historical metadata entry "+row.path+row.pointer);
  const references=row.references.map(ref=>{
   if(!ref.disposition.endsWith("-review"))return {...ref,historicalDisposition:"already-classified"};
   const parentPointer=ref.pointer.slice(0,ref.pointer.lastIndexOf("/"));
   const parent=atPointer(entry.record,parentPointer);
   let historicalDisposition="manual-review-required",narrativePointer=null,linkedClaimPointer=null;
   // Claim-source objects with their own method or observation preserve the
   // written finding; this does not establish the precise retrieval outcome.
   if(ref.role==="claim-source-reference"&&parent?.url===ref.url){
    for(const field of ["method","observation"]){
     if(nonblank(parent[field])){narrativePointer=parentPointer+"/"+field;historicalDisposition="historical-claim-narrative-recorded";break;}
    }
    // An admission evidence reference belongs to the enclosing admission;
    // notes are evidence context, not a substitute for a consultation record.
    if(!narrativePointer&&ref.pointer==="/admission/evidence/url"&&nonblank(entry.record.admission?.notes)){
     narrativePointer="/admission/notes";historicalDisposition="historical-claim-narrative-recorded";
    }
   }
   // A top-level alias to the same recorded admission claim is a linkage,
   // not an additional consultation. Do not merge distinct dates or scopes.
   if(ref.pointer==="/url"&&entry.record.admission?.evidence?.url===ref.url&&
      nonblank(entry.record.admission?.notes)&&
      (!entry.record.reviewedOn||entry.record.reviewedOn===entry.record.admission.evidence.reviewedOn)){
    historicalDisposition="historical-admission-alias-linked";linkedClaimPointer="/admission/evidence/url";narrativePointer="/admission/notes";
   }
   // Supporting links and superseded claims remain discoverable as references.
   // Their exact historical consultation details may still be absent.
   if(historicalDisposition==="manual-review-required"&&["corroborating-reference","historical-claim-reference"].includes(ref.role))
    historicalDisposition="supporting-reference-retained";
   if(historicalDisposition==="manual-review-required"&&ref.pointer==="/url"&&nonblank(entry.record.reason)&&
      ["deferred","admissionRechecks"].includes(entry.section)){
    historicalDisposition="historical-deferral-narrative-recorded";narrativePointer="/reason";
   }
   // Legacy sources with their own recorded observation or resolution.
   // Preserve the finding, not an inferred individual consultation.
   const record=entry.record;
   if(historicalDisposition==="manual-review-required"&&parent?.url===ref.url&&nonblank(parent.observation)){
    historicalDisposition="historical-source-observation-recorded";narrativePointer=parentPointer+"/observation";
   }
   if(historicalDisposition==="manual-review-required"&&ref.pointer==="/sourceUrl"&&nonblank(record.observation)){
    historicalDisposition="historical-source-observation-recorded";narrativePointer="/observation";
   }
   if(historicalDisposition==="manual-review-required"&&ref.pointer==="/resolutionSource"&&nonblank(record.resolution)){
    historicalDisposition="historical-resolution-narrative-recorded";narrativePointer="/resolution";
   }
   if(historicalDisposition==="manual-review-required"&&ref.pointer==="/additions/admission/evidence/url"&&
      nonblank(record.additions?.admission?.notes)){
    historicalDisposition="historical-claim-narrative-recorded";narrativePointer="/additions/admission/notes";
   }
   if(historicalDisposition==="manual-review-required"&&/^\/admission\/options\/\d+\/evidence\/url$/.test(ref.pointer)&&
      nonblank(record.admission?.observation)&&parent?.url===ref.url){
    historicalDisposition="historical-option-source-retained";narrativePointer="/admission/observation";
   }
   // A candidate list is a research lead, never verified geography. Retain
   // its recorded identifier and exact source without assuming retrieval.
   if(historicalDisposition==="manual-review-required"&&entry.section==="candidates"&&
      ((Array.isArray(record.sourceObjectIds)&&record.sourceObjectIds.length&&nonblank(record.decision))||
       (Array.isArray(record.fhrsIds)&&record.fhrsIds.length)||
       (Array.isArray(record.candidates)&&record.candidates.length&&record.status==="review-only"))&&
      (/^\/(?:url|sourceUrl|source\/url|sources\/\d+)$/.test(ref.pointer))){
    historicalDisposition="historical-candidate-lead-retained";
   }
   // Bulk references: require an exact recorded digest or FHRS identifier;
   // this links provenance, not a fresh download or a verified point.
   const digest=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
   if(historicalDisposition==="manual-review-required"&&
      ((ref.pointer==="/extractUrl"&&(digest(record.extractSha256)||digest(record.sha256)))||
       (ref.pointer==="/dataset/url"&&digest(record.dataset?.sha256))||
       (ref.pointer==="/sourceRecord"&&typeof record.fhrsId==="string"&&
        ref.url==="https://ratings.food.gov.uk/business/"+record.fhrsId))){
    historicalDisposition="historical-bulk-reference-linked";
   }
   if(historicalDisposition==="manual-review-required"&&nonblank(record.reason)&&
      (entry.section==="deferred"||record.status==="deferred")&&
      /^\/(?:url|sourceRecord|urls\/\d+)$/.test(ref.pointer)){
    historicalDisposition="historical-deferral-narrative-recorded";narrativePointer="/reason";
   }
   // A historical unknown admission record may carry its own conflicting
   // source and reason. Preserve that deferral even when later evidence exists.
   if(historicalDisposition==="manual-review-required"&&ref.pointer==="/admission/url"&&
      record.admission?.status==="not-established"&&record.admission.url===ref.url&&nonblank(record.admission.reason)){
    historicalDisposition="historical-deferral-narrative-recorded";narrativePointer="/admission/reason";
   }
   // Reconciliation rows explicitly document a retained or rejected lead.
   // A rejected/not-selected source is NOT an established consultation.
   if(historicalDisposition==="manual-review-required"&&entry.section==="reconciliation"&&
      ref.pointer==="/source"&&record.source===ref.url&&nonblank(record.decision)){
    historicalDisposition="historical-reconciliation-lead-retained";narrativePointer="/decision";
   }
   return {...ref,historicalDisposition,recordedBatchDate:entry.recordedBatchDate,
    ...(narrativePointer?{narrativePointer}:{}),...(linkedClaimPointer?{linkedClaimPointer}:{})};
  });
  for(const ref of references){total++;counts[ref.historicalDisposition]=(counts[ref.historicalDisposition]??0)+1;if(ref.historicalDisposition==="manual-review-required")remaining++;}
  rows.push({path:row.path,pointer:row.pointer,eventIds:row.eventIds,section:row.section,missingSourceReference:row.missingSourceReference,references});
 }
 return {referenceCount:total,manualReviewReferences:remaining,byDisposition:counts,rows,
  note:"Historical narrative and supporting-reference dispositions preserve recorded context, not proof of independent consultation, recertification or full historical lookup detail. Exact observation dates remain separate from batch dates. Direct-source gaps remain in the separate gap audit."};
}
export function metadataHistorySummary(entries){
 const triage=metadataDocumentationTriage(entries);
 const classification=metadataReferenceClassification(entries,triage);
 const gaps=entries.filter(e=>e.eventIds.length&&(!e.sourceReferences.length||!/^\d{4}-\d{2}-\d{2}$/.test(e.recordedBatchDate??"")))
 .map(e=>({path:e.path,pointer:e.pointer,eventIds:e.eventIds,section:e.section,missingSourceReference:!e.sourceReferences.length,missingBatchDate:!/^\d{4}-\d{2}-\d{2}$/.test(e.recordedBatchDate??"")}));
 return {files:unique(entries.map(e=>e.path)).length,entries:entries.length,eventIds:unique(entries.flatMap(e=>e.eventIds)).length,
 uniqueExactUrls:unique(entries.flatMap(e=>e.sourceReferences.map(r=>r.url))).length,sourceReferences:entries.reduce((n,e)=>n+e.sourceReferences.length,0),
 gaps,documentation:metadataDocumentationAudit(entries),documentationTriage:triage,documentationReferenceClassification:classification,documentationHistoricalReferenceDispositions:metadataHistoricalReferenceDispositions(entries,classification),note:"Recorded references only, not proof of consultation or verification. Gaps include intentionally deferred records and require disposition, not invented URLs or dates."};
}
export function attachMetadataHistory(historical,entries,{eventKey,source}){
 const metadataEvidence=source!==undefined?metadataSourceHistory(entries,source):metadataEventHistory(entries,[eventKey,historical?.production?.id,...(historical?.candidate?.productionIds??[])].filter(Boolean));
 if(!historical&&!metadataEvidence.length)return null;
 return {...(historical??{}),metadataEvidence,metadataEvidenceNote:"Recorded metadata ledger entries with exact JSON pointers, original scope and source-reference paths. URLs are not automatically classified as consulted or authoritative; no historical claim is recertified."};
}
