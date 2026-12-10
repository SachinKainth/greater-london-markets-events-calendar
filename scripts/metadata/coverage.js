import {resolvedBoroughIds,resolvedGeography} from "../../js/core/geographyFilter.js";
import {matchAdmission} from "../../js/core/admissionFilter.js";
import {buildOccurrenceIndex} from "../../js/core/occurrenceIndex.js";

const fields=["borough","coordinates","admission"];
function availability(event){
  return {borough:resolvedBoroughIds(event).length>0,coordinates:resolvedGeography(event).point!==null,admission:matchAdmission(event.admission).status!=="unknown"};
}
function totals(rows){
  const out={total:rows.length};
  for(const field of fields)out[field]=rows.filter(r=>r.available[field]).length;
  return out;
}
// Count resolved occurrences, not raw rules or the mere presence of metadata.
// Distinguish fully covered series from series with only some covered dates.
export function summarizeMetadata(catalog,calendar){
  const catalogue=Object.entries(catalog).map(([eventId,event])=>({eventId,available:availability(event)}));
  const index=buildOccurrenceIndex(calendar);
  const rows=index.occurrences.map(o=>({eventId:o.eventId,date:o.date,location:o.event.location??null,available:availability(o.event)}));
  const byId=new Map();
  const queue=new Map();
  for(const row of rows){
    if(!byId.has(row.eventId))byId.set(row.eventId,[]);
    byId.get(row.eventId).push(row);
    const missing=fields.filter(f=>!row.available[f]);
    if(!missing.length)continue;
    const key=JSON.stringify([row.eventId,row.location,missing]);
    if(!queue.has(key))queue.set(key,{eventId:row.eventId,location:row.location,missing,occurrences:0,firstDate:row.date,lastDate:row.date});
    const item=queue.get(key);
    item.occurrences++;
    item.lastDate=row.date;
  }
  const series={total:byId.size};
  for(const field of fields){
    const count={all:0,partial:0,none:0};
    for(const entries of byId.values()){
      const n=entries.filter(e=>e.available[field]).length;
      count[n===0?"none":n===entries.length?"all":"partial"]++;
    }
    series[field]=count;
  }
  // A moving series can be fully resolved without a fabricated catalogue venue.
  // Keep raw catalogue totals unchanged and report annual operational coverage separately.
  const occurrenceOnly=catalogue.filter(r=>!r.available.borough&&byId.has(r.eventId)&&byId.get(r.eventId).every(e=>e.available.borough)).map(r=>r.eventId).sort();
  const direct=catalogue.filter(r=>r.available.borough).length;
  const boroughResolution={total:catalogue.length,direct,occurrenceOnly,covered:direct+occurrenceOnly.length,
    unresolved:catalogue.filter(r=>!r.available.borough&&!occurrenceOnly.includes(r.eventId)).map(r=>r.eventId).sort()};
  return {year:calendar.year,catalogue:totals(catalogue),occurrences:totals(rows),series,boroughResolution,
    missing:[...queue.values()].sort((a,b)=>a.firstDate.localeCompare(b.firstDate)||a.eventId.localeCompare(b.eventId)||String(a.location).localeCompare(String(b.location)))};
}
