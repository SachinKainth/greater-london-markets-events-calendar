// Append-only source observations; keep frozen history and new checks separate.
import {readFileSync,readdirSync} from "node:fs";
import {join} from "node:path";
const base="docs/research/evidence/2027/rechecks";
export function readRechecks(root){
 return readdirSync(join(root,base)).filter(n=>n.endsWith(".json")).sort().map(n=>JSON.parse(readFileSync(join(root,base,n),"utf8")));
}
export function recheckCoverage(db,rows,batches){
 const decisions=new Map(db.curated.flatMap(b=>b.decisions.map(d=>[d.id,d])));
 const observations=new Map(),claims=new Set(),slots=new Map(),scopeReviews=[];
 const fail=message=>{throw new Error(message);};
 for(const b of batches){
  if(b.schemaVersion!==1||b.year!==2027)fail("Unsupported recheck schema");
  scopeReviews.push(...(b.scopeReviews??[]));
  for(const o of b.observations){
   if(observations.has(o.id)||o.sourceId!=="source:"+o.url||!/^https?:\/\//.test(o.url)||!/^\d{4}-\d{2}-\d{2}$/.test(o.consultedOn)||o.timePrecision!=="date")fail("Invalid observation "+o.id);
   observations.set(o.id,o);
  }
  for(const c of b.claims){
   if(claims.has(c.id))fail("Duplicate recheck claim "+c.id);
   claims.add(c.id);
   const d=decisions.get(c.historicalDecisionId);
   const normal=c.scope.kind==="normal-series";
   if(!d||d.productionId!==c.productionId||d.candidateKey!==c.candidateKey||d.field!==c.field||c.scope.year!==2027||(normal?(d.scope.kind!=="normal-series"||c.scope.dates!==undefined||c.scope.weekdays!==undefined||d.scope.weekdays!==undefined):c.scope.kind!=="date-set"||!Array.isArray(c.scope.dates)||!c.scope.dates.length))fail("Invalid decision link "+c.id);
   if(!["corroborates-selected","still-unknown","new-evidence-review","conflicting-selected-review"].includes(c.status))fail("Invalid recheck status "+c.id);
   const exactValue=JSON.stringify(c.normalizedValue)===JSON.stringify(d.selectedValue);
   const scopedDateValue=!normal&&c.field==="dates"&&Array.isArray(d.selectedValue)&&Array.isArray(c.normalizedValue)&&JSON.stringify([...c.normalizedValue].sort())===JSON.stringify([...c.scope.dates].sort())&&c.normalizedValue.every(date=>d.selectedValue.includes(date));
   if(c.status==="corroborates-selected"&&(d.status!=="selected"||(!exactValue&&!scopedDateValue)))fail("Selected value differs "+c.id);
   if(c.status==="still-unknown"&&(d.status!=="unknown"||c.normalizedValue!==null))fail("Unknown disposition differs "+c.id);
   if(c.status==="new-evidence-review"&&(d.status!=="unknown"||c.normalizedValue==null||!c.note))fail("New evidence must link an unknown historical decision and supply a proposed value "+c.id);
   if(c.status==="conflicting-selected-review"&&(d.status!=="selected"||c.normalizedValue==null||exactValue||scopedDateValue||!c.note))fail("Conflict review must supply a differing selected value "+c.id);
   if(!c.observationIds.length||!c.observationIds.every(id=>observations.get(id)?.outcome==="retrieved-page-text"))fail("Missing retrieved evidence "+c.id);
   for(const date of normal?[null]:c.scope.dates){
    const row=rows.find(r=>r.kind===(normal?"normal-rule":"occurrence")&&r.productionId===c.productionId&&r.date===date&&r.field===c.field&&r.decisionIds.includes(d.id));
    if(!row)fail("Recheck outside decision scope "+c.id+" "+date);
    const key=JSON.stringify([row.productionId,row.date,row.field]);
    if(!slots.has(key))slots.set(key,{kind:row.kind,productionId:row.productionId,date,field:row.field,historicalStatus:row.status,historicalReviewReasons:row.reviewReasons,rechecks:[]});
    slots.get(key).rechecks.push({claimId:c.id,status:c.status,normalizedValue:c.normalizedValue,observationIds:c.observationIds,note:c.note});
   }
  }
 }
 return {observations:[...observations.values()],slots:[...slots.values()],scopeReviews};
}
export function recheckSummary(result){
 return {observations:result.observations.length,retrieved:result.observations.filter(o=>o.outcome==="retrieved-page-text").length,slots:result.slots.length,corroboratedSelected:result.slots.filter(s=>s.rechecks.some(c=>c.status==="corroborates-selected")).length,stillUnknown:result.slots.filter(s=>s.rechecks.some(c=>c.status==="still-unknown")).length,newEvidenceReview:result.slots.filter(s=>s.rechecks.some(c=>c.status==="new-evidence-review")).length,conflictingSelectedReview:result.slots.filter(s=>s.rechecks.some(c=>c.status==="conflicting-selected-review")).length,productionChanged:false};
}
