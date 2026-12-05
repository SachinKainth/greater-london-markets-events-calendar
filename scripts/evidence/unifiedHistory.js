// Join historical records and later append-only review ledgers at query time.
import {eventHistory} from "./database.js";
const unique=xs=>[...new Set(xs)];
export function reviewHistoryIndex(rechecks,residualBatches){
 const observations=new Map(),records=[],claimMap=new Map(rechecks.flatMap(b=>b.claims).map(c=>[c.id,c]));
 for(const b of [...rechecks,...residualBatches])for(const o of b.observations){
  if(observations.has(o.id))throw Error("Duplicate observation "+o.id);
  observations.set(o.id,{...o,batch:b.batch??b.purpose});
 }
 const append=(recordType,r,b)=>{
  const linkedClaims=[r.conflictingClaimId,r.proposedClaimId,r.corroboratingClaimId,...(r.corroboratingClaimIds??[])].filter(Boolean).map(id=>claimMap.get(id)).filter(Boolean);
  const observationIds=unique([...(r.observationIds??[]),...linkedClaims.flatMap(c=>c.observationIds??[])]);
  if(observationIds.some(id=>!observations.has(id)))throw Error("Unknown observation in history");
  records.push({recordType,reviewedOn:b.reviewedOn??b.consultedOn??null,batch:b.batch??b.purpose,...r,observationIds});
 };
 for(const b of rechecks){
  for(const c of b.claims)append("recheck-claim",c,b);
  for(const s of b.scopeReviews??[])append("scope-review",s,b);
  for(const s of b.currentConflictReviews??[])append("current-conflict-review",s,b);
  for(const s of b.newValueReviews??[])append("new-value-review",s,b);
 }
 for(const b of residualBatches)for(const s of b.reviews)append("residual-review",s,b);
 return {observations:[...observations.values()],records};
}
export function unifiedEventHistory(db,index,key){
 const historical=eventHistory(db,key);
 if(!historical)return null;
 const ids=new Set([historical.production?.id,...(historical.candidate?.productionIds??[])].filter(Boolean));
 const records=index.records.filter(r=>ids.has(r.productionId)||r.candidateKey===key);
 const observationIds=new Set(records.flatMap(r=>r.observationIds));
 return {...historical,laterReviews:records,laterObservations:index.observations.filter(o=>observationIds.has(o.id)),laterEvidenceNote:"Only explicitly linked later observations are attributed to this event; use source history for other attempts. Historical evidence is not recertified."};
}
export function unifiedSourceHistory(registry,index,url){
 const id=url.startsWith("source:")?url:"source:"+url;
 const historical=registry.find(s=>s.id===id)??null;
 const laterObservations=index.observations.filter(o=>o.sourceId===id);
 if(!historical&&!laterObservations.length)return null;
 const ids=new Set(laterObservations.map(o=>o.id));
 const records=index.records.filter(r=>r.observationIds.some(o=>ids.has(o)));
 return {sourceId:id,historical,laterObservations,laterReviews:records,note:"Source references do not imply that each observation supports every linked field. Unlinked source attempts are retained."};
}
export function exportLaterHistory(index,kind){
 if(kind==="observations")return index.observations;
 if(kind==="reviews")return index.records;
 if(kind==="source-links")return index.records.flatMap(r=>r.observationIds.map(id=>({recordType:r.recordType,productionId:r.productionId,field:r.field,recordId:r.id??null,date:r.date??null,observationId:id,sourceId:index.observations.find(o=>o.id===id).sourceId})));
 throw Error("Unknown later history export "+kind);
}
