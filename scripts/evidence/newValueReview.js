// Accepted new values are editorial decisions, not publication changes.
export function newValueReviewReport(rows,result,batches){
 const key=r=>JSON.stringify([r.productionId,r.date,r.field]);
 const originals=new Map(rows.map(r=>[key(r),r]));
 const slots=new Map(result.slots.filter(s=>s.rechecks.some(c=>c.status==="new-evidence-review")).map(s=>[key(s),s]));
 const observations=new Map(result.observations.map(o=>[o.id,o]));
 const claims=new Map(batches.flatMap(b=>b.claims).map(c=>[c.id,c]));
 const reviews=batches.flatMap(b=>(b.newValueReviews??[]).map(r=>({...r,reviewedOn:b.reviewedOn})));
 const ids=new Set(),covered=new Map();
 for(const r of reviews){
  if(!r.id||ids.has(r.id)||!/^\d{4}-\d{2}-\d{2}$/.test(r.reviewedOn)||r.disposition!=="accept-advertised-face-value"||r.certainty!=="qualified"||r.publicationAction!=="none"||!r.rationale||!r.followUp||!Array.isArray(r.qualifications)||!r.qualifications.length||!r.qualifications.every(q=>typeof q==="string"&&q.trim()))throw Error("Invalid new value review "+r.id);
  ids.add(r.id);
  const c=claims.get(r.proposedClaimId);
  if(!c||c.status!=="new-evidence-review"||c.productionId!==r.productionId||c.field!==r.field||c.historicalDecisionId!==r.historicalDecisionId||JSON.stringify(c.scope)!==JSON.stringify(r.scope)||JSON.stringify(c.normalizedValue)!==JSON.stringify(r.acceptedValue))throw Error("Invalid new value claim "+r.id);
  if(r.field!=="admission"||r.scope?.year!==2027||r.scope?.kind!=="date-set"||!Array.isArray(r.scope.dates)||!r.scope.dates.length||!r.scope.dates.every(d=>/^2027-\d{2}-\d{2}$/.test(d)))throw Error("Invalid new value scope "+r.id);
  if(!r.observationIds?.length||new Set(r.observationIds).size!==r.observationIds.length||r.observationIds.length!==c.observationIds.length||!r.observationIds.every(id=>c.observationIds.includes(id)&&observations.get(id)?.outcome==="retrieved-page-text"))throw Error("Invalid new value observations "+r.id);
  for(const date of r.scope.dates){
   const k=key({...r,date}),row=originals.get(k),slot=slots.get(k);
   if(covered.has(k)||!row||row.kind!=="occurrence"||row.status!=="unknown"||!row.decisionIds.includes(r.historicalDecisionId)||!slot?.rechecks.some(x=>x.claimId===r.proposedClaimId&&x.status==="new-evidence-review"))throw Error("Invalid new value slot "+r.id);
   covered.set(k,{productionId:r.productionId,date,field:r.field,reviewId:r.id,disposition:r.disposition,certainty:r.certainty,publicationAction:r.publicationAction,acceptedValue:r.acceptedValue,qualifications:r.qualifications});
  }
 }
 return {reviews,slots:[...covered.values()],unreviewed:[...slots.entries()].filter(([k])=>!covered.has(k)).map(([,s])=>s),totalProposalSlots:slots.size,productionChanged:false};
}
