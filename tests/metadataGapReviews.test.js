/** @jest-environment node */
import {readGapReviews,summarizeGapReviews,eventGapReviews,sourceGapReviews} from "../scripts/evidence/metadataGapReviews.js";
import {readMetadataHistory,metadataHistorySummary} from "../scripts/evidence/metadataHistory.js";
test("raw gap count remains distinct from reviewed and incomplete lookup detail",()=>{
 const reviews=readGapReviews(process.cwd());
 const {gaps}=metadataHistorySummary(readMetadataHistory(process.cwd()));
 const baseline=reviews.filter(r=>r.reviewRef.path.endsWith("direct-url-gap-review-105.json"));
 const summary=summarizeGapReviews(gaps,baseline);
 expect(summary.reviewed).toBe(50);
 expect(summary.linkedOrDispositioned).toBe(48);
 expect(summary.historicalLookupIncomplete).toBe(2);
 expect(summary.rawGaps).toBe(summary.reviewed+summary.unreviewed);
 expect(summary.stale).toEqual([]);
 expect(eventGapReviews(baseline,["hackneyFlea"])).toHaveLength(2);
 expect(sourceGapReviews(baseline,"https://ratings.food.gov.uk/business/1631545")).toHaveLength(1);
});
test("stale identity and duplicate reviews cannot silently count as closed",()=>{
 const gap={path:"x",pointer:"/r/0",eventIds:["a"]};
 const review={original:{path:"x",pointer:"/r/0"},eventIds:["b"],disposition:"earlier-ledger-linked"};
 expect(summarizeGapReviews([gap],[review])).toMatchObject({reviewed:0,unreviewed:1,stale:[expect.objectContaining({reason:"event-identity-changed"})]});
 expect(()=>summarizeGapReviews([gap],[review,review])).toThrow("Duplicate");
});

test("explicit supersession preserves history while using the latest disposition",()=>{
 const gap={path:"x",pointer:"/r/0",eventIds:["a"]};
 const initial={original:{path:"x",pointer:"/r/0"},eventIds:["a"],disposition:"historical-candidate-id-only",reviewRef:{path:"prior",pointer:"/reviews/0"}};
 const next={...initial,reviewRef:{path:"next",pointer:"/reviews/0"},supersedes:initial.reviewRef,disposition:"original-bulk-evidence-recovered"};
 expect(summarizeGapReviews([gap],[initial,next])).toMatchObject({reviewed:1,linkedOrDispositioned:1,historicalLookupIncomplete:0,stale:[]});
 expect(eventGapReviews([initial,next],["a"])).toHaveLength(2);
 expect(()=>summarizeGapReviews([gap],[next])).toThrow("Superseded");
 expect(()=>summarizeGapReviews([gap],[initial,{...next,supersedes:{path:"wrong",pointer:"/reviews/0"}}])).toThrow("Duplicate");
});
test("all current follow-up dispositions can be applied without duplicate or stale reviews",()=>{
 const reviews=readGapReviews(process.cwd()),{gaps}=metadataHistorySummary(readMetadataHistory(process.cwd()));
 const summary=summarizeGapReviews(gaps,reviews);
 expect(summary.reviewed).toBe(73);
 expect(summary.linkedOrDispositioned).toBe(72);
 expect(summary.unreviewed).toBe(0);
 expect(summary.stale).toEqual([]);
 expect(summary.historicalLookupIncomplete).toBe(reviews.some(r=>r.disposition==="original-bulk-evidence-recovered"&&r.eventIds.includes("hackneyFlea"))?1:2);
});
