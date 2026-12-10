/** @jest-environment node */
import {readGapReviews,summarizeGapReviews,eventGapReviews,sourceGapReviews} from "../scripts/evidence/metadataGapReviews.js";
import {readMetadataHistory,metadataHistorySummary} from "../scripts/evidence/metadataHistory.js";
test("raw gap count remains distinct from reviewed and incomplete lookup detail",()=>{
 const reviews=readGapReviews(process.cwd());
 const {gaps}=metadataHistorySummary(readMetadataHistory(process.cwd()));
 const summary=summarizeGapReviews(gaps,reviews);
 expect(summary.reviewed).toBe(50);
 expect(summary.linkedOrDispositioned).toBe(48);
 expect(summary.historicalLookupIncomplete).toBe(2);
 expect(summary.rawGaps).toBe(summary.reviewed+summary.unreviewed);
 expect(summary.stale).toEqual([]);
 expect(eventGapReviews(reviews,["hackneyFlea"])).toHaveLength(2);
 expect(sourceGapReviews(reviews,"https://ratings.food.gov.uk/business/1631545")).toHaveLength(1);
});
test("stale identity and duplicate reviews cannot silently count as closed",()=>{
 const gap={path:"x",pointer:"/r/0",eventIds:["a"]};
 const review={original:{path:"x",pointer:"/r/0"},eventIds:["b"],disposition:"earlier-ledger-linked"};
 expect(summarizeGapReviews([gap],[review])).toMatchObject({reviewed:0,unreviewed:1,stale:[expect.objectContaining({reason:"event-identity-changed"})]});
 expect(()=>summarizeGapReviews([gap],[review,review])).toThrow("Duplicate");
});
