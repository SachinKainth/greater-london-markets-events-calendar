// Prioritise remaining reviews without presenting archival coverage as factual verification.
import { completenessAudit, observationReview } from "./completeness.js";
import { fieldProvenanceSummary } from "./fieldProvenance.js";
import { effectiveFactSummary } from "./effectiveFactValidation.js";
import { sourceRegistrySummary } from "./sourceRegistry.js";

const tally=(items,key)=>items.reduce((out,item)=>{
 const k=key(item);out[k]=(out[k]??0)+1;return out;
},{});
const unique=xs=>[...new Set(xs)].sort();
const dateOrHours=r=>["dates","recurrence","hours","exceptions"].includes(r.field);
const visitor=r=>["venue","publicEligibility","admission"].includes(r.field);
const rank=r=>{
 if(r.status==="missing")return "missing-disposition";
 if(r.status==="selected"&&(dateOrHours(r)||visitor(r))&&r.reviewReasons.some(x=>x==="event-field-conflict-lead"||x==="selected-without-exact-dated-observation"||x==="selected-without-source-reference"||x==="selected-without-claim"||x==="decision-claim-missing"))return "material-selected-review";
 if(r.status==="mixed-review"||r.reviewReasons.includes("event-field-conflict-lead")||r.reviewReasons.includes("multiple-selected-representations"))return "conflict-review";
 if(r.status==="unknown"||r.status==="held")return "unresolved-or-held";
 return "other-provenance-review";
};
export function closeoutQueue(rows){
 return rows.filter(r=>r.reviewReasons.length).map(r=>({
  productionId:r.productionId,kind:r.kind,date:r.date,field:r.field,status:r.status,priority:rank(r),
  reviewReasons:r.reviewReasons,decisionIds:r.decisionIds,sourceIds:r.sourceIds,nextReview:r.nextReview
 }));
}
export function closeoutProgress(db,rows,facts,registry){
 const a=completenessAudit(db),p=fieldProvenanceSummary(db,rows),f=effectiveFactSummary(facts),s=sourceRegistrySummary(registry),q=closeoutQueue(rows);
 const metadata=observationReview(db).filter(r=>r.reviewReasons.length);
 const grouped=Object.entries(tally(q,r=>r.priority)).map(([priority,slots])=>({priority,slots,events:unique(q.filter(r=>r.priority===priority).map(r=>r.productionId)).length}));
 const material=q.filter(r=>r.priority==="material-selected-review");
 return {year:2027,identityCoverage:a.identities,fieldDisposition:{total:a.fieldSlots,accounted:a.fieldSlots-a.fieldStatuses.missing,...a.fieldStatuses,byScope:a.fieldsByScope},
  heldFieldDisposition:a.heldFields,legacyReferences:a.legacyReferences,narrativeReview:a.unclassified,
  historicalSourceRegistry:s,observationMetadataGaps:{observations:metadata.length,byReason:tally(metadata.flatMap(r=>r.reviewReasons),x=>x)},
  atomicComparison:{total:f.totalFacts,byStatus:f.byStatus,remainingAttributionQueue:f.remainingAttributionQueue},
  fieldProvenance:{totals:p.totals,reasonCounts:p.reasonCounts},
  reviewQueue:{slots:q.length,distinctEvents:unique(q.map(r=>r.productionId)).length,byPriority:grouped,materialSelectedByField:tally(material,r=>r.field),materialSelectedEvents:unique(material.map(r=>r.productionId)).length},
  freshVerificationPerformed:false,fullClaimLevelCompletion:false,productionChanged:false,
  note:"Counts are overlapping across workstreams; priority groups are mutually exclusive slot counts, not estimates of human effort. Historical claims, unresolved facts, and URL-only leads remain distinct."};
}
