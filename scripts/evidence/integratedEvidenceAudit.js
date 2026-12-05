// Integrate append-only review ledgers without rewriting the frozen historical archive.
import {readFileSync,readdirSync} from "node:fs";
import {join} from "node:path";
import {closeoutQueue} from "./closeoutProgress.js";
import {targetedReviewQueue,targetedQueueSummary} from "./recheckQueue.js";
import {currentConflictReviewReport} from "./currentConflictReview.js";
import {newValueReviewReport} from "./newValueReview.js";
const key=r=>JSON.stringify([r.kind,r.productionId,r.date,r.field]);
const tally=(rs,fn)=>rs.reduce((m,r)=>{const k=fn(r);m[k]=(m[k]??0)+1;return m;},{});
export function readResidualReviews(root){
 const dir=join(root,"docs/research/evidence/2027/residual-reviews");
 return readdirSync(dir).filter(n=>n.endsWith(".json")).sort().map(n=>JSON.parse(readFileSync(join(dir,n),"utf8")));
}
export function integratedEvidenceAudit(db,rows,result,rechecks,residualBatches){
 const queue=closeoutQueue(rows),originals=new Map(rows.map(r=>[key(r),r]));
 const expected=new Map(queue.filter(r=>["other-provenance-review","conflict-review"].includes(r.priority)).map(r=>[key(r),r]));
 const decisions=new Map(db.curated.flatMap(b=>b.decisions.map(d=>[d.id,d])));
 const residual=new Map(),observations=new Map(result.observations.map(o=>[o.id,o]));
 for(const b of residualBatches){
  if(b.schemaVersion!==1||b.year!==2027||!/^\d{4}-\d{2}-\d{2}$/.test(b.consultedOn))throw Error("Invalid residual batch");
  for(const o of b.observations){
   if(observations.has(o.id)||o.sourceId!=="source:"+o.url||!/^https?:\/\//.test(o.url)||o.consultedOn!==b.consultedOn||o.timePrecision!=="date"||!o.facts||!["retrieved-page-text","page-inaccessible-via-retrieval-tool"].includes(o.outcome)||(o.outcome==="retrieved-page-text"&&!o.locator))throw Error("Invalid residual observation "+o.id);
   observations.set(o.id,o);
  }
  for(const r of b.reviews){
   const k=key(r),row=originals.get(k),e=expected.get(k);
   if(!e||!row||residual.has(k)||r.historicalStatus!==row.status||JSON.stringify(r.decisionIds)!==JSON.stringify(row.decisionIds)||!r.rationale||!r.disposition||r.publicationAction!=="none")throw Error("Invalid residual review "+k);
   if(!r.observationIds?.length||!r.observationIds.every(id=>b.observations.some(o=>o.id===id)))throw Error("Invalid residual review observation "+k);
   const leads=row.atomicFieldLeads.filter(f=>["source-conflict","difference"].includes(f.status)).map(f=>f.factId).sort();
   if(e.priority==="conflict-review"&&JSON.stringify([...(r.factIds??[])].sort())!==JSON.stringify(leads))throw Error("Invalid residual conflict facts "+k);
   let boroughComparison=null;
   if(r.field==="borough"){
    if(!r.observedBorough||!Array.isArray(r.additionalBoroughs)||!r.observationIds.some(id=>observations.get(id)?.outcome==="retrieved-page-text"))throw Error("Invalid borough evidence "+k);
    const historical=r.decisionIds.map(id=>decisions.get(id)?.selectedValue);
    boroughComparison={historical,observed:r.observedBorough,additional:r.additionalBoroughs,status:historical.every(v=>v===r.observedBorough)?r.additionalBoroughs.length?"matches-with-boundary-qualification":"matches":"different"};
   }
   residual.set(k,{...r,boroughComparison,priority:e.priority});
  }
 }
 const targeted=targetedReviewQueue(rows,result),targetedSummary=targetedQueueSummary(targeted);
 const conflict=currentConflictReviewReport(rows,result,rechecks),newValues=newValueReviewReport(rows,result,rechecks);
 const editorialKeys=new Set(conflict.slots.map(key));
 const pendingTargeted=targeted.filter(r=>!["corroborated-provenance-gap","corroborated-conflict-scope-reviewed"].includes(r.recheckStatus)&&!(r.recheckStatus==="current-source-conflict-review-required"&&editorialKeys.has(key(r))));
 const missingResidual=[...expected.entries()].filter(([k])=>!residual.has(k)).map(([,r])=>r);
 const boroughs=[...residual.values()].filter(r=>r.boroughComparison);
 const unresolvedOrHeld=queue.filter(r=>r.priority==="unresolved-or-held");
 const reviewedTargeted=targeted.length-pendingTargeted.length;
 const reviewPassComplete=pendingTargeted.length===0&&missingResidual.length===0&&conflict.unreviewed.length===0&&newValues.unreviewed.length===0;
 return {summary:{year:2027,totalFields:rows.length,structuralMissingFields:rows.filter(r=>r.status==="missing").length,
  priority:{total:targeted.length,reviewed:reviewedTargeted,pending:pendingTargeted.length,corroborated:targetedSummary.corroboratedProvenanceGapSlots,disputedEditorialReviewed:conflict.slots.length},
  residual:{total:expected.size,reviewed:residual.size,pending:missingResidual.length,byDisposition:tally([...residual.values()],r=>r.disposition)},
  borough:{reviewed:boroughs.length,byComparison:tally(boroughs,r=>r.boroughComparison.status)},
  newValues:{reviewed:newValues.slots.length,pending:newValues.unreviewed.length},
  recordedObservations:{total:observations.size,byOutcome:tally([...observations.values()],o=>o.outcome)},
  historicalUnresolvedOrHeld:{total:unresolvedOrHeld.length,byField:tally(unresolvedOrHeld,r=>r.field)},
  stillUnknownRecheckSlots:result.slots.filter(s=>s.rechecks.some(c=>c.status==="still-unknown")).length,
  reviewPassComplete,fullClaimLevelCompletion:false,productionChanged:false,freshVerificationPerformedByAudit:false},
  pendingTargeted,missingResidual,residualReviews:[...residual.values()],currentConflicts:conflict.slots,newValues:newValues.slots,unresolvedOrHeld};
}
