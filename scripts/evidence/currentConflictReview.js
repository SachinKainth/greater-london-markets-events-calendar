// Review current conflicts separately from factual corroboration and publication.
export function currentConflictReviewReport(rows,result,batches){
 const key=r=>JSON.stringify([r.productionId,r.date,r.field]);
 const originals=new Map(rows.map(r=>[key(r),r]));
 const slots=new Map(result.slots.filter(s=>s.rechecks.some(c=>c.status==="conflicting-selected-review")).map(s=>[key(s),s]));
 const observations=new Map(result.observations.map(o=>[o.id,o]));
 const reviews=batches.flatMap(b=>(b.currentConflictReviews??[]).map(r=>({...r,reviewedOn:b.reviewedOn})));
 const ids=new Set(),covered=new Map();
 for(const r of reviews){
  if(!r.id||ids.has(r.id)||!/^\d{4}-\d{2}-\d{2}$/.test(r.reviewedOn)||!["retain-selected-provisional","hold-unresolved"].includes(r.disposition)||r.certainty!=="disputed"||r.publicationAction!=="none"||!r.rationale||!r.followUp)throw Error("Invalid current conflict review "+r.id);
  ids.add(r.id);
  const normal=r.scope?.kind==="normal-series";
  if(r.scope?.year!==2027||(normal?r.scope.dates!==undefined||r.scope.weekdays!==undefined:r.scope.kind!=="date-set"||!Array.isArray(r.scope.dates)||!r.scope.dates.length||r.scope.dates.some(d=>!/^2027-\d{2}-\d{2}$/.test(d))))throw Error("Invalid current conflict scope "+r.id);
  const raw=batches.flatMap(b=>b.claims).find(c=>c.id===r.conflictingClaimId);
  if(!raw||raw.status!=="conflicting-selected-review"||raw.historicalDecisionId!==r.historicalDecisionId||raw.productionId!==r.productionId||raw.field!==r.field||JSON.stringify(raw.scope)!==JSON.stringify(r.scope))throw Error("Invalid current conflict claim "+r.id);
  if(!r.observationIds?.length||new Set(r.observationIds).size!==r.observationIds.length||r.observationIds.length!==raw.observationIds.length||!r.observationIds.every(id=>raw.observationIds.includes(id)&&observations.get(id)?.outcome==="retrieved-page-text"))throw Error("Invalid current conflict observations "+r.id);
  for(const date of normal?[null]:r.scope.dates){
   const k=key({...r,date}),row=originals.get(k),slot=slots.get(k);
   if(covered.has(k)||!row||row.kind!==(normal?"normal-rule":"occurrence")||!row.decisionIds.includes(r.historicalDecisionId)||!slot?.rechecks.some(c=>c.claimId===r.conflictingClaimId&&c.status==="conflicting-selected-review"))throw Error("Invalid current conflict slot "+r.id);
   const facts=(row.atomicFieldLeads??[]).filter(f=>["source-conflict","difference"].includes(f.status)).map(f=>f.factId);
   if(!facts.length||!r.factIds?.length||new Set(r.factIds).size!==r.factIds.length||!facts.every(id=>r.factIds.includes(id))||!r.factIds.every(id=>facts.includes(id)))throw Error("Invalid current conflict facts "+r.id);
   covered.set(k,{kind:row.kind,productionId:r.productionId,date,field:r.field,reviewId:r.id,disposition:r.disposition,certainty:r.certainty,publicationAction:r.publicationAction});
  }
 }
 return {reviews,slots:[...covered.values()],unreviewed:[...slots.entries()].filter(([k])=>!covered.has(k)).map(([,s])=>s),totalConflictSlots:slots.size,productionChanged:false};
}
