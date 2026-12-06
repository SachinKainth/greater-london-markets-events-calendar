// Generated handoff to #49, not a second evidence database or active monitor.
import {holidayExclusionImpact} from "./publishedClaimAudit.js";
const unique=values=>[...new Set(values)].sort();
const rank=role=>role?.startsWith("primary")?0:1;
export function publishedMonitoringHandoff(inventory,report,batches){
 const observations=new Map(batches.flatMap(b=>b.observations).map(o=>[o.id,o]));
 const impact=new Map(holidayExclusionImpact(inventory.normalContext).map(r=>[r.productionId,r]));
 const claims=[],sources=new Map();
 for(const row of report.rows){
  const v=row.verification;
  const outstanding=!["supported","editorial-classification"].includes(row.status);
  if(!outstanding&&!v?.nextReviewTrigger)continue;
  const ids=unique([...(v?.observationIds??[]),...(v?.reviewHistory??[]).flatMap(h=>h.observationIds??[])]);
  const obs=ids.map(id=>{
   const o=observations.get(id);
   if(!o)throw Error("Unknown monitoring observation "+id);
   return o;
  });
  const exclusion=row.field==="exclusions"?impact.get(row.productionId):null;
  const dates=exclusion?.active??(row.scope==="explicit"?row.dates:[]);
  const candidateSources=unique(obs.map(o=>o.sourceId));
  const claim={
   claimKey:row.claimKey,productionId:row.productionId,scope:row.scope,field:row.field,value:row.value,
   status:row.status,outstanding,scopeBasis:v?.scopeBasis??null,
   lastEditorialReview:v?.reviewedOn??null,
   nextReviewTrigger:v?.nextReviewTrigger??null,
   firstAffectedDate:dates[0]??null,
   effectiveExcludedDates:exclusion?.active??null,
   redundantExcludedDates:exclusion?.redundant??null,
   excludedMonths:exclusion?.months??null,
   candidateSourceIds:candidateSources,observationIds:ids,
   rationale:v?.rationale??null,
   suggestedAction:exclusion?"Verify effective dates/month closures; redundant dates need no closure research.":outstanding?"Investigate or safely qualify the exact current claim.":"Recheck the recorded trigger without automatically changing the selected value."
  };
  claims.push(claim);
  for(const sourceId of candidateSources){
   const relevant=obs.filter(o=>o.sourceId===sourceId);
   if(!sources.has(sourceId))sources.set(sourceId,{sourceId,url:relevant[0].url,publishers:[],roles:[],observations:new Map(),claimKeys:[],productionIds:[],effectiveExcludedDates:[]});
   const group=sources.get(sourceId);
   for(const o of relevant){group.publishers.push(o.publisher);group.roles.push(o.role??"unknown");group.observations.set(o.id,{id:o.id,consultedOn:o.consultedOn,outcome:o.outcome});}
   group.claimKeys.push(row.claimKey);group.productionIds.push(row.productionId);
   group.effectiveExcludedDates.push(...(exclusion?.active??[]));
  }
 }
 const groups=[...sources.values()].map(g=>({...g,publishers:unique(g.publishers),roles:unique(g.roles),observations:[...g.observations.values()].sort((a,b)=>b.consultedOn.localeCompare(a.consultedOn)||a.id.localeCompare(b.id)),claimKeys:unique(g.claimKeys),productionIds:unique(g.productionIds),effectiveExcludedDates:unique(g.effectiveExcludedDates)}))
  .sort((a,b)=>Math.min(...a.roles.map(rank))-Math.min(...b.roles.map(rank))||b.claimKeys.length-a.claimKeys.length||a.sourceId.localeCompare(b.sourceId));
 return {year:inventory.year,monitoringIssue:49,generatedFrom:"published-claim-audit",monitoringImplemented:false,
  summary:{outstandingClaims:claims.filter(c=>c.outstanding).length,additionalReviewTriggers:claims.filter(c=>!c.outstanding).length,sourceGroups:groups.length,claimsWithoutSources:claims.filter(c=>!c.candidateSourceIds.length).length,claimsWithoutRecordedTrigger:claims.filter(c=>!c.nextReviewTrigger).length,holidayClaims:claims.filter(c=>c.field==="exclusions").length},
  claims,sources:groups};
}
