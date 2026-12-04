import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const base="docs/research/evidence/2027/atomic-review";
export function readAtomicReviews(root){
 return readdirSync(join(root,base)).filter(n=>n.endsWith(".json")).sort().flatMap(n=>JSON.parse(readFileSync(join(root,base,n),"utf8")).records);
}
export function atomicReviewCoverage(db,reviews){
 const byId=new Map(reviews.map(r=>[r.legacyClaimId,r]));
 return db.manifests.flatMap(m=>m.claims.filter(c=>c.field.startsWith("unclassified")).map(c=>({legacyClaimId:c.id,archive:m.archive.path,pointer:c.origin.pointer,review:byId.get(c.id)??null,status:byId.has(c.id)?"historical-atomic-reviewed":"pending-atomic-review"})));
}
export function atomicReviewSummary(db,reviews){
 const rows=atomicReviewCoverage(db,reviews);
 return {totalNarratives:rows.length,reviewedNarratives:rows.filter(r=>r.review).length,pendingNarratives:rows.filter(r=>!r.review).length,atomicFacts:reviews.reduce((n,r)=>n+r.facts.length,0),freshVerificationPerformed:false,fullClaimLevelCompletion:false};
}
