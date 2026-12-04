// Audit existing decisions, not a fresh verification or publication mechanism.
import {fieldCoverage} from "./completeness.js";
import {effectiveFactValidation} from "./effectiveFactValidation.js";
const uniq=xs=>[...new Set(xs)].sort();
const key=(...xs)=>JSON.stringify(xs);
const fieldAliases={publicEligibility:["eligibility","public-access","publicEligibility"],venue:["venue"],borough:["borough"],admission:["admission"],dates:["dates"],hours:["hours"],recurrence:["recurrence"],exceptions:["exceptions"]};
const containsPointer=(a,b)=>a===b||b.startsWith(a+"/");
export function fieldProvenance(db,reviews,overlays){
 const claims=new Map(db.curated.flatMap(b=>b.claims.map(c=>[c.id,c])));
 const decisions=new Map(db.curated.flatMap(b=>b.decisions.map(d=>[d.id,d])));
 const observations=new Map();
 for(const m of db.manifests)for(const o of m.observations){
  const k=key(m.archive.path,o.sourceId);
  if(!observations.has(k))observations.set(k,[]);
  observations.get(k).push(o);
 }
 const factsByIdentity=new Map();
 for(const f of effectiveFactValidation(db,reviews,overlays)){
  if(!f.effectiveProductionId||f.attributionStatus!=="production-attributed")continue;
  const k=f.effectiveProductionId;
  if(!factsByIdentity.has(k))factsByIdentity.set(k,[]);
  factsByIdentity.get(k).push(f);
 }
 const refsFor=c=>(c.evidenceRefs??[]).flatMap(r=>{
  if(!(r.sourceIds??[]).length)return [{claimId:c.id,path:r.path,pointer:r.pointer??null,lineStart:r.lineStart??null,lineEnd:r.lineEnd??null,sourceId:null,attribution:r.attribution??null,observations:[],status:"reference-without-source"}];
  return r.sourceIds.map(sourceId=>{
   // URL and archive alone are insufficient to infer an observation or date.
   const hits=r.pointer===undefined?[]:(observations.get(key(r.path,sourceId))??[]).filter(o=>containsPointer(o.origin.pointer,r.pointer));
   return {claimId:c.id,path:r.path,pointer:r.pointer??null,lineStart:r.lineStart??null,lineEnd:r.lineEnd??null,sourceId,attribution:r.attribution??null,
    observations:hits.map(o=>({id:o.id,consultation:o.consultation,recordedOutcome:o.recordedOutcome})),
    status:hits.length===1?"exact-observation-link":hits.length>1?"ambiguous-observation-link":r.lineStart!==undefined?"historical-line-reference":"source-reference-without-matched-observation"};
  });
 });
 const rows=fieldCoverage(db).map(slot=>{
  const ds=slot.decisionIds.map(id=>decisions.get(id));
  const claimIds=uniq(ds.flatMap(d=>d?.claimIds??[]));
  const missingClaimIds=claimIds.filter(id=>!claims.has(id));
  const refs=claimIds.filter(id=>claims.has(id)).flatMap(id=>refsFor(claims.get(id)));
  const matching=(factsByIdentity.get(slot.productionId)??[]).filter(f=>(fieldAliases[slot.field]??[slot.field]).includes(f.field));
  // A field match is a review lead ONLY; no date/weekday applicability is inferred.
  const leads=matching.map(f=>({factId:f.factId,field:f.field,scope:f.scope,value:f.value,sourceId:f.sourceId,consultation:f.consultation,archive:f.archive,pointer:f.pointer,status:f.status}));
  const sourceIds=uniq(refs.map(r=>r.sourceId).filter(Boolean));
  const reasons=[...slot.reviewReasons];
  if(missingClaimIds.length)reasons.push("decision-claim-missing");
  if(slot.status==="selected"&&!claimIds.length)reasons.push("selected-without-claim");
  if(slot.status==="selected"&&!sourceIds.length)reasons.push("selected-without-source-reference");
  if(slot.status==="selected"&&sourceIds.length&&!refs.some(r=>r.status==="exact-observation-link"&&r.observations[0].consultation?.value))reasons.push("selected-without-exact-dated-observation");
  if(leads.some(f=>f.status==="source-conflict"||f.status==="difference"))reasons.push("event-field-conflict-lead");
  return {...slot,claimIds,missingClaimIds,sourceIds,references:refs,atomicFieldLeads:leads,reviewReasons:uniq(reasons)};
 });
 return rows;
}
export function fieldProvenanceSummary(db,rows){
 const count=(rs)=>({slots:rs.length,selected:rs.filter(r=>r.status==="selected").length,missing:rs.filter(r=>r.status==="missing").length,unknown:rs.filter(r=>r.status==="unknown").length,held:rs.filter(r=>r.status==="held").length,mixed:rs.filter(r=>r.status==="mixed-review").length,withSourceReference:rs.filter(r=>r.sourceIds.length).length,withExactDatedObservation:rs.filter(r=>r.references.some(x=>x.status==="exact-observation-link"&&x.observations[0].consultation?.value)).length,withAtomicFieldLeads:rs.filter(r=>r.atomicFieldLeads.length).length,needsReview:rs.filter(r=>r.reviewReasons.length).length});
 const byEvent=db.inventory.production.map(p=>({productionId:p.id,...count(rows.filter(r=>r.productionId===p.id))}));
 const reasonCounts={};for(const r of rows)for(const reason of r.reviewReasons)reasonCounts[reason]=(reasonCounts[reason]??0)+1;
 return {year:2027,productionIdentities:byEvent.length,totals:count(rows),byScope:Object.fromEntries(["occurrence","normal-rule"].map(k=>[k,count(rows.filter(r=>r.kind===k))])),byField:Object.fromEntries(uniq(rows.map(r=>r.field)).map(f=>[f,count(rows.filter(r=>r.field===f))])),reasonCounts,byEvent,freshVerificationPerformed:false,fullClaimLevelCompletion:false,productionChanged:false};
}
