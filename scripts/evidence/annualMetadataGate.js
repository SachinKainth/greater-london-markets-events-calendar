// Annual overrides require annual/occurrence-scoped evidence, not an unrelated catalogue record.
import {isDeepStrictEqual} from "node:util";
const fields=["borough","boroughs","coordinates","admission"];
const sections=["individualEvents","normalSchedules","monthlyEvents","weeklyEvents"];
const value=(record,field)=>field==="admission"?record?.admission:record?.geography?.[field];
const verified=(v,f)=>f==="admission"?v?.evidence?.verification==="verified"&&["paid","free"].includes(v.status):f==="boroughs"?Array.isArray(v)&&v.some(b=>b?.verification==="verified"):v?.verification==="verified";
const validSource=s=>typeof s?.url==="string"&&/^https?:\/\/[^\s]+$/.test(s.url)&&/^\d{4}-\d{2}-\d{2}$/.test(s.reviewedOn??"");
const sources=(v,f)=>f==="admission"?[v.evidence]:f==="boroughs"?v.filter(b=>b.verification==="verified").map(b=>b.source):[v.source];
function slots(calendar){
 const result=[];
 for(const section of sections)for(const row of calendar[section]??[]){
  const {overrides,overridesByDate,...selector}=row;
  const {eventId,date}=row;
  if(overrides)result.push({year:calendar.year,section,eventId,date:date??null,selector,record:overrides});
  for(const [day,record] of Object.entries(overridesByDate??{}))result.push({year:calendar.year,section,eventId,date:day,selector,record});
 }
 return result;
}
function sameSlot(a,b){
 return a.year===b.year&&a.section===b.section&&a.eventId===b.eventId&&a.date===b.date&&isDeepStrictEqual(a.selector,b.selector);
}
function scopeMatches(entry,slot){
 const row=entry.record;
 if(!row||row.eventId!==slot.eventId)return false;
 if(slot.date){
  if(row.year!==undefined&&row.year!==slot.year)return false;
  if(row.scope?.year!==undefined&&row.scope.year!==slot.year)return false;
  if(row.scope?.selector!==undefined&&!isDeepStrictEqual(row.scope.selector,slot.selector))return false;
  // Session-specific rows must have an explicitly matching selector.
  if((slot.selector.sessionId!==undefined||slot.selector.session!==undefined)&&!isDeepStrictEqual(row.scope?.selector,slot.selector))return false;
  return ["records","admissionRecords","occurrenceGeographyRecords"].includes(entry.section)&&
    (row.date===slot.date||(Array.isArray(row.dates)&&row.dates.includes(slot.date)));
 }
 return ["records","normalRuleGeographyRecords","normalRuleAdmissionRecords","annualRuleMetadataRecords"].includes(entry.section)&&
   row.scope?.year===slot.year&&row.scope?.section===slot.section&&isDeepStrictEqual(row.scope?.selector,slot.selector);
}
function evidenceValue(row,field){
 return field==="admission"?row.admission:row.geography?.[field]??row[field];
}
export function checkNewAnnualMetadata(before,after,evidence){
 const checked=[],failures=[],previous=slots(before);
 for(const slot of slots(after)){
  const prior=previous.find(p=>sameSlot(p,slot));
  for(const field of fields){
   const v=value(slot.record,field);
   if(!verified(v,field))continue;
   if(prior&&isDeepStrictEqual(v,value(prior.record,field))&&slot.record.location===prior.record.location&&slot.record.geography?.location===prior.record.geography?.location)continue;
   const item={year:slot.year,section:slot.section,eventId:slot.eventId,date:slot.date,field,selector:slot.selector};
   if(!sources(v,field).every(validSource)){failures.push({...item,reason:"missing-source-url-or-review-date"});continue;}
   const matches=evidence.filter(e=>scopeMatches(e,slot)&&isDeepStrictEqual(evidenceValue(e.record,field),v)&&
    (field==="admission"||(e.record.geography?.location??e.record.location)===slot.record.geography?.location)&&
    (field!=="admission"||!slot.record.location||e.record.location===slot.record.location||e.record.geography?.location===slot.record.location));
   if(!matches.length){failures.push({...item,reason:"no-exact-annual-evidence-record"});continue;}
   checked.push({...item,evidence:matches.map(e=>({path:e.path,pointer:e.pointer}))});
  }
 }
 return {checked,failures};
}
