/** @jest-environment node */
import {readFileSync} from "node:fs";
import {readMetadataHistory,metadataHistorySummary} from "../scripts/evidence/metadataHistory.js";
import {readGapReviews,summarizeGapReviews} from "../scripts/evidence/metadataGapReviews.js";
const ledger=JSON.parse(readFileSync("docs/research/evidence/metadata-audits/2026-12-11-screen-gap-review-182.json","utf8"));
const original=JSON.parse(readFileSync(ledger.reviews[0].original.path,"utf8"));
test("all 23 diagnostic rows link to the original checksummed source",()=>{
 expect(ledger.reviews).toHaveLength(23);
 expect(ledger.sourceArtifact.screenJsonSha256).toBe(original.sourceArtifact.screenJsonSha256);
 expect(ledger.sourceArtifact.zipSha256).toBe(original.sourceArtifact.zipSha256);
 expect(new Set(ledger.reviews.map(r=>r.original.pointer)).size).toBe(23);
 for(const [i,row] of ledger.reviews.entries()){
  expect(row.eventIds).toEqual([original.existingScreen[i].eventId]);
  expect(row.original.pointer).toBe("/existingScreen/"+i);
  expect(row.screenResult).toMatchObject(original.existingScreen[i]);
  expect(row.recoveredBulkEvidence.pointer).toBe("/existingVerifiedFhrsCatalogueDefaults/"+i);
  expect(row.recoveredBulkEvidence.sha256).toBe(original.sourceArtifact.screenJsonSha256);
  for(const link of row.links){
   let value=JSON.parse(readFileSync(link.path,"utf8"));
   for(const part of link.pointer.slice(1).split("/"))value=value[part];
   expect(value).toBeDefined();
  }
 }
});
test("raw source gaps remain visible but no screening gap is unreviewed",()=>{
 const gaps=metadataHistorySummary(readMetadataHistory(process.cwd())).gaps;
 const summary=summarizeGapReviews(gaps,readGapReviews(process.cwd()));
 expect(summary.unreviewedRecords.filter(g=>g.path===ledger.reviews[0].original.path)).toEqual([]);
 expect(summary.reviewedRecords.filter(x=>x.gap.path===ledger.reviews[0].original.path)).toHaveLength(23);
 expect(summary.historicalLookupIncomplete).toBeGreaterThanOrEqual(1);
});
