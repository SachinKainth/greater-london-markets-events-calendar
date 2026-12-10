/** @jest-environment node */
import {readFileSync} from "node:fs";
import {readMetadataHistory,metadataHistorySummary} from "../scripts/evidence/metadataHistory.js";
const ledger=JSON.parse(readFileSync("docs/research/evidence/metadata-audits/2026-12-10-direct-url-gap-review-105.json","utf8"));
function resolve(ref){
 let value=JSON.parse(readFileSync(ref.path,"utf8"));
 for(const part of ref.pointer.slice(1).split("/"))value=value[part.replace(/~1/g,"/").replace(/~0/g,"~")];
 return value;
}
test("baseline direct URL reviews preserve original records and resolvable links",()=>{
 const gaps=metadataHistorySummary(readMetadataHistory(process.cwd())).gaps;
 expect(ledger.reviews).toHaveLength(50);
 expect(new Set(ledger.reviews.map(r=>r.original.path+r.original.pointer)).size).toBe(50);
 for(const row of ledger.reviews){
  expect(gaps.some(g=>g.path===row.original.path&&g.pointer===row.original.pointer&&g.missingSourceReference)).toBe(true);
  const original=resolve(row.original);
  expect([...row.eventIds].sort()).toEqual([...(original.eventIds??[original.eventId])].sort());
  for(const link of row.links)expect(resolve(link)).toBeDefined();
  if(row.recoveredBulkEvidence){
   expect(row.recoveredBulkEvidence.sha256).toMatch(/^[a-f0-9]{64}$/);
   expect(row.recoveredBulkEvidence.recordIds.length).toBeGreaterThan(0);
  }
 }
 expect(ledger.reviews.filter(r=>r.disposition==="original-bulk-evidence-recovered")).toHaveLength(8);
});
