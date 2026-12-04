/** @jest-environment node */
import { readEvidenceDatabase } from "../scripts/evidence/database.js";
import { readSourceRoleReviews, archivedSourceRegistry,sourceRegistrySummary,sourceRegistryExport } from "../scripts/evidence/sourceRegistry.js";
const root=process.cwd(),db=readEvidenceDatabase(root),reviews=readSourceRoleReviews(root),registry=archivedSourceRegistry(db,reviews);
test("reviewed source roles preserve exact historical observation metadata",()=>{
 const obs=new Map(db.manifests.flatMap(m=>m.observations).map(o=>[o.id,o]));
 expect(reviews).toHaveLength(932);
 expect(obs.size).toBe(932);
 expect(new Set(reviews.map(r=>r.observationId))).toEqual(new Set(obs.keys()));
 expect(new Set(reviews.map(r=>r.observationId)).size).toBe(reviews.length);
 for(const r of reviews){const o=obs.get(r.observationId);expect(o.sourceId).toBe(r.sourceId);expect(o.origin.pointer).toBe(r.pointer);expect(o.consultation).toEqual(r.consultation);expect(o.recordedOutcome).toBe(r.recordedOutcome);expect(r.authorityScope).toBeTruthy();}
 const summary=sourceRegistrySummary(registry);expect(summary.reviewedObservationRoles).toBe(reviews.length);expect(summary.freshVerificationPerformed).toBe(false);
});
test("all exact markdown URL occurrences remain leads; never manufacture a retrieval",()=>{
 const leads=sourceRegistryExport(registry,"markdown-leads");
 const expected=db.markdown.flatMap(i=>i.documents.flatMap(d=>d.links.map(l=>[d.archive.path,l.line,l.column,l.url])));
 expect(leads).toHaveLength(expected.length);
 expect(leads.map(l=>[l.archive,l.line,l.column,l.url]).sort()).toEqual(expected.sort());
 expect(leads.every(l=>l.status==="archival-url-lead-not-observation")).toBe(true);
 expect(new Set(registry.map(s=>s.id)).size).toBe(registry.length);
 expect(registry.every(s=>s.id==="source:"+s.url)).toBe(true);
 expect(sourceRegistrySummary(registry).structuredObservationLinks).toBe(db.manifests.flatMap(m=>m.observations).filter(o=>o.sourceId).length);
});
test("conflicting publisher roles and distinct retrievals remain visible",()=>{
 const a=registry.find(r=>r.url==="https://www.actonmarket.co.uk/market-closures-and-bad-weather");
 expect(a.scopeReviews.some(r=>r.authorityScope.includes("closures"))).toBe(true);
 const b=registry.find(r=>r.url==="https://carbootdirectory.co.uk/listings/balham-carboot/");
 expect(b.recordedRoles).toContain("secondary");
 expect(b.scopeReviews.every(r=>r.authorityScope.includes("expected"))).toBe(true);
});
