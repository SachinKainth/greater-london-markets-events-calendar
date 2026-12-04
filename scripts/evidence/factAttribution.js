import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const base="docs/research/evidence/2027/attribution-review";
export function readAttributionReviews(root){
 return readdirSync(join(root,base)).filter(n=>n.endsWith(".json")).sort()
  .flatMap(n=>JSON.parse(readFileSync(join(root,base,n),"utf8")).records);
}
export function factAttribution(db,reviews,overlays){
 const claims=new Map(db.manifests.flatMap(m=>m.claims.map(c=>[c.id,c])));
 const candidates=new Map(db.inventory.candidates.map(c=>[c.key,c]));
 const byFact=new Map();
 for(const overlay of overlays){
  if(byFact.has(overlay.factId))throw new Error("Duplicate attribution: "+overlay.factId);
  byFact.set(overlay.factId,overlay);
 }
 return reviews.flatMap(r=>{
  const subject=claims.get(r.legacyClaimId).subject;
  const productionIds=[...new Set(subject.productionIds)];
  const candidateKeys=[...new Set(subject.candidateKeys)];
  return r.facts.map(f=>{
   const overlay=byFact.get(f.id),candidate=candidateKeys.length===1?candidates.get(candidateKeys[0]):null;
   let attribution;
   if(overlay) attribution={status:overlay.status,productionId:overlay.productionId,candidateKey:overlay.candidateKey,basis:"explicit-fact-crosswalk",contextKind:overlay.contextKind??null,contextProductionIds:overlay.contextProductionIds??[]};
   else if(productionIds.length===1) attribution={status:"production-attributed",productionId:productionIds[0],candidateKey:candidate?.key??null,basis:"original-production-link"};
   else if(productionIds.length>1) attribution={status:"ambiguous-production",productionId:null,candidateKey:null,basis:"original-multiple-links"};
   else if(candidate?.recordedDisposition==="Held"&&candidate.productionIds.length===0) attribution={status:"held-candidate",productionId:null,candidateKey:candidate.key,basis:"original-held-candidate-link"};
   else attribution={status:"unassigned",productionId:null,candidateKey:null,basis:"no-unique-supported-link"};
   return {factId:f.id,legacyClaimId:r.legacyClaimId,sourceId:r.sourceId,consultation:r.consultation,archive:r.archive,
    pointer:r.pointer,field:f.field,value:f.value,scope:f.scope,disposition:f.disposition,
    originalProductionIds:productionIds,originalCandidateKeys:candidateKeys,...attribution};
  });
 });
}
export function attributionSummary(rows){
 const byStatus={},byBasis={};
 for(const row of rows){
  byStatus[row.status]=(byStatus[row.status]??0)+1;
  byBasis[row.basis]=(byBasis[row.basis]??0)+1;
 }
 return {totalFacts:rows.length,byStatus,byBasis,freshVerificationPerformed:false,productionChanged:false};
}
