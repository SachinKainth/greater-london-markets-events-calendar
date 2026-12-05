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
 const validatedRepresentationReviewIds=[];
 for(const review of scopeReviews.filter(r=>r.representationReview)){
  const proof=review.representationReview,invalid=()=>fail("Invalid representation review "+review.id);
  if(review.kind!=="normal-rule"||review.field!=="hours"||review.disposition!=="selected-scope-supported"||!proof.note||!Array.isArray(proof.weekdayDecisionIds)||!proof.weekdayDecisionIds.length||!Array.isArray(proof.exceptionDecisions))invalid();
  const row=rows.find(r=>r.kind==="normal-rule"&&r.productionId===review.productionId&&r.date===null&&r.field===review.field);
  const ids=[proof.aggregateDecisionId,...proof.weekdayDecisionIds,...proof.exceptionDecisions.map(e=>e.decisionId)];
  if(!row||!row.reviewReasons.includes("multiple-selected-representations")||new Set(ids).size!==ids.length||JSON.stringify([...ids].sort())!==JSON.stringify([...row.decisionIds].sort()))invalid();
  const get=id=>{const d=decisions.get(id);if(!d||d.status!=="selected"||d.productionId!==review.productionId||d.field!==review.field||d.scope.year!==2027)invalid();return d;};
  const aggregate=get(proof.aggregateDecisionId);
  if(aggregate.scope.kind!=="normal-series"||aggregate.scope.weekdays!==undefined||!aggregate.selectedValue||typeof aggregate.selectedValue!=="object"||Array.isArray(aggregate.selectedValue))invalid();
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const covered=new Set();
  for(const id of proof.weekdayDecisionIds){
   const d=get(id);
   if(d.scope.kind!=="normal-series"||!Array.isArray(d.scope.weekdays)||!d.scope.weekdays.length)invalid();
   for(const day of d.scope.weekdays){
    if(!Number.isInteger(day)||day<0||day>6||covered.has(String(day))||!same(d.selectedValue,aggregate.selectedValue[day]))invalid();
    covered.add(String(day));
   }
  }
  if(!same([...covered].sort(),Object.keys(aggregate.selectedValue).sort()))invalid();
  for(const e of proof.exceptionDecisions){
   const d=get(e.decisionId);
   if(d.scope.kind!=="exception"||!Array.isArray(e.dates)||!e.dates.length||!same(e.dates,d.scope.dates)||!same(e.value,d.selectedValue))invalid();
  }
  const slot=slots.get(JSON.stringify([review.productionId,null,review.field]));
  if(!slot?.rechecks.some(c=>review.corroboratingClaimIds.includes(c.claimId)&&c.status==="corroborates-selected"&&same(c.normalizedValue,aggregate.selectedValue)))invalid();
  validatedRepresentationReviewIds.push(review.id);
 }
 return {observations:[...observations.values()],slots:[...slots.values()],scopeReviews,validatedRepresentationReviewIds};
}
export function recheckSummary(result){
 return {observations:result.observations.length,retrieved:result.observations.filter(o=>o.outcome==="retrieved-page-text").length,slots:result.slots.length,corroboratedSelected:result.slots.filter(s=>s.rechecks.some(c=>c.status==="corroborates-selected")).length,stillUnknown:result.slots.filter(s=>s.rechecks.some(c=>c.status==="still-unknown")).length,newEvidenceReview:result.slots.filter(s=>s.rechecks.some(c=>c.status==="new-evidence-review")).length,conflictingSelectedReview:result.slots.filter(s=>s.rechecks.some(c=>c.status==="conflicting-selected-review")).length,productionChanged:false};
}
