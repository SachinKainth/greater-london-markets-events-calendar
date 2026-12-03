// Preserve historical metadata, reviewed source roles and URL-only leads separately.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { evidenceSources } from "./database.js";
const base="docs/research/evidence/2027/source-role-review";
const unique=values=>[...new Set(values.filter(Boolean))].sort();
export function readSourceRoleReviews(root){
 return readdirSync(join(root,base)).filter(n=>n.endsWith(".json")).sort().flatMap(n=>JSON.parse(readFileSync(join(root,base,n),"utf8")).records);
}
export function archivedSourceRegistry(db,reviews=[]){
 const sources=new Map();
 function ensure(id,url){if(!sources.has(id))sources.set(id,{id,url,classifications:[],observations:[],heldReferences:[],curatedReferences:[],markdownLeads:[]});return sources.get(id);}
 for(const s of evidenceSources(db))ensure(s.id,s.url).classifications=s.classifications;
 const reviewed=new Map(reviews.map(r=>[r.observationId,r]));
 for(const m of db.manifests)for(const o of m.observations){
   if(!o.sourceId)continue;
   const r=ensure(o.sourceId,o.sourceId.slice(7));
   r.observations.push({id:o.id,archive:m.archive.path,pointer:o.origin.pointer,publisher:o.recordedPublisher,sourceType:o.recordedSourceType,consultation:o.consultation,outcome:o.recordedOutcome,locator:o.locator,publicationDate:o.publicationDate,review:reviewed.get(o.id)??null});
 }
 for(const h of db.heldCandidates)for(const o of h.observations)if(o.sourceId)ensure(o.sourceId,o.sourceId.slice(7)).heldReferences.push({candidateKey:h.candidateKey,path:o.path,pointer:o.pointer});
 for(const b of db.curated)for(const c of b.claims)for(const r of c.evidenceRefs)for(const id of r.sourceIds??[]){
   ensure(id,id.slice(7)).curatedReferences.push({claimId:c.id,path:r.path,pointer:r.pointer??null,lineStart:r.lineStart??null,lineEnd:r.lineEnd??null,attribution:r.attribution??null});
 }
 for(const index of db.markdown)for(const doc of index.documents)for(const l of doc.links){
   ensure("source:"+l.url,l.url).markdownLeads.push({archive:doc.archive.path,blobSha:doc.archive.blobSha,line:l.line,column:l.column,headingLine:l.headingLine??null,status:"archival-url-lead-not-observation"});
 }
 return [...sources.values()].sort((a,b)=>a.id.localeCompare(b.id)).map(s=>{
   const recordedPublishers=unique([...s.classifications.map(c=>c.publisher),...s.observations.flatMap(o=>[o.publisher,o.review?.publisher])]);
   const recordedRoles=unique([...s.classifications.map(c=>c.type),...s.observations.flatMap(o=>[o.sourceType,o.review?.sourceRole])]);
   const scopeReviews=s.observations.filter(o=>o.review).map(o=>({observationId:o.id,authorityScope:o.review.authorityScope}));
   const reviewReasons=[...(!recordedPublishers.length?["publisher-unrecorded"]:[]),...(!recordedRoles.length?["role-unrecorded"]:[]),...(!scopeReviews.length&&!s.classifications.some(c=>c.authority)?["authority-scope-unreviewed"]:[]),...(!s.observations.length?["no-structured-observation"]:[])];
   return {...s,recordedPublishers,recordedRoles,scopeReviews,reviewReasons,verificationState:"historical-not-recertified"};
 });
}
export function sourceRegistrySummary(registry){
 const count=(key)=>registry.reduce((n,r)=>n+r[key].length,0);
 return {uniqueExactUrls:registry.length,structuredObservationLinks:count("observations"),heldReferenceLinks:count("heldReferences"),curatedReferenceLinks:count("curatedReferences"),markdownUrlOccurrences:count("markdownLeads"),reviewedObservationRoles:count("scopeReviews"),urlsWithoutStructuredObservation:registry.filter(r=>!r.observations.length).length,urlsWithoutPublisher:registry.filter(r=>!r.recordedPublishers.length).length,urlsWithoutRole:registry.filter(r=>!r.recordedRoles.length).length,urlsWithoutReviewedAuthorityScope:registry.filter(r=>r.reviewReasons.includes("authority-scope-unreviewed")).length,freshVerificationPerformed:false};
}
export function sourceRegistryExport(registry,kind){
 if(kind==="sources")return registry.map(s=>({id:s.id,url:s.url,publishers:s.recordedPublishers,roles:s.recordedRoles,scopeReviews:s.scopeReviews,observationCount:s.observations.length,heldReferenceCount:s.heldReferences.length,curatedReferenceCount:s.curatedReferences.length,markdownLeadCount:s.markdownLeads.length,reviewReasons:s.reviewReasons}));
 if(kind==="observations")return registry.flatMap(s=>s.observations.map(o=>({sourceId:s.id,url:s.url,...o})));
 if(kind==="markdown-leads")return registry.flatMap(s=>s.markdownLeads.map(l=>({sourceId:s.id,url:s.url,...l})));
 if(kind==="source-gaps")return sourceRegistryExport(registry,"sources").filter(s=>s.reviewReasons.length);
 throw new Error("Unknown source registry export: "+kind);
}
