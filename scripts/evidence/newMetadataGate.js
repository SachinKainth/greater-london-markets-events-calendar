import {isDeepStrictEqual} from "node:util";
const fields=["borough","boroughs","coordinates","admission"];
const claim=(event,field)=>field==="admission"?event?.admission:event?.geography?.[field];
const provenance=(value,field)=>field==="admission"?[value?.evidence]:field==="boroughs"?value.filter(b=>b?.verification==="verified").map(b=>b.source):[value?.source];
const dated=source=>typeof source?.url==="string"&&/^https?:\/\/[^\s]+$/.test(source.url)&&/^\d{4}-\d{2}-\d{2}$/.test(source.reviewedOn??"");
const verified=(value,field)=>field==="admission"?value?.evidence?.verification==="verified"&&["free","paid"].includes(value.status):field==="boroughs"?Array.isArray(value)&&value.some(b=>b?.verification==="verified"):value?.verification==="verified";
function supportingValue(entry,field){
 const row=entry.record;
 if(!row||typeof row!=="object"||row.date||row.dates||row.scope?.date||row.scope?.year)return undefined;
 if(field==="admission"&&["admissionRecords","records"].includes(entry.section))return row.admission;
 if(field!=="admission"&&entry.section==="records")return row.geography?.[field]??row[field];
}
export function checkNewCatalogueMetadata(before,after,evidence){
 const checked=[],failures=[];
 for(const [eventId,event] of Object.entries(after)){
  for(const field of fields){
   const value=claim(event,field);
   if(!verified(value,field))continue;
   const changed=!isDeepStrictEqual(value,claim(before[eventId],field))||
     (field!=="admission"&&event.geography?.location!==before[eventId]?.geography?.location);
   if(!changed)continue;
   const item={eventId,field};
   if(!provenance(value,field).every(dated)){failures.push({...item,reason:"missing-source-url-or-review-date"});continue;}
   const matches=evidence.filter(e=>e.eventIds.includes(eventId)&&e.record?.eventId===eventId&&
     isDeepStrictEqual(supportingValue(e,field),value)&&
     (field==="admission"||(e.record.geography?.location??e.record.location)===event.geography?.location));
   if(!matches.length){failures.push({...item,reason:"no-exact-catalogue-evidence-record"});continue;}
   checked.push({...item,evidence:matches.map(e=>({path:e.path,pointer:e.pointer}))});
  }
 }
 return {checked,failures};
}
