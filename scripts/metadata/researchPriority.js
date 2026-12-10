// Rank unresolved fields by actual occurrence impact, not by raw catalogue frequency.
const fields=["borough","coordinates","admission"];
export function prioritizeResearch(coverage,history){
 const histories=new Map();
 for(const record of history)for(const id of record.eventIds){
  if(!histories.has(id))histories.set(id,[]);
  histories.get(id).push(record);
 }
 return coverage.map(year=>{
  const work={};
  for(const field of fields){
   const groups=new Map();
   for(const row of year.missing){
    if(!row.missing.includes(field))continue;
    const key=JSON.stringify([row.eventId,row.location]);
    if(!groups.has(key))groups.set(key,{eventId:row.eventId,location:row.location,field,occurrences:0,firstDate:row.firstDate,lastDate:row.lastDate});
    const target=groups.get(key);
    target.occurrences+=row.occurrences;
    if(row.firstDate<target.firstDate)target.firstDate=row.firstDate;
    if(row.lastDate>target.lastDate)target.lastDate=row.lastDate;
   }
   const items=[...groups.values()].sort((a,b)=>b.occurrences-a.occurrences||a.eventId.localeCompare(b.eventId)||String(a.location).localeCompare(String(b.location)));
   for(const item of items){
    item.history=(histories.get(item.eventId)??[]).map(r=>({path:r.path,pointer:r.pointer,section:r.section,recordedBatchDate:r.recordedBatchDate,sourceReferences:r.sourceReferences}));
   }
   const missingOccurrences=items.reduce((n,r)=>n+r.occurrences,0);
   if(missingOccurrences!==year.occurrences.total-year.occurrences[field])throw Error("Coverage impact mismatch for "+year.year+" "+field);
   work[field]={missingOccurrences,targets:items.length,items};
  }
  return {year:year.year,fields:work,note:"Ranked by missing occurrence count within each field, not guaranteed gains. History is event-wide context, not proof that the source supports this field, venue or date. A single occurrence may need multiple fields; do not sum across fields."};
 });
}
