/** @jest-environment node */
import {publishedClaimInventory,readPublishedChecks,auditPublishedClaims} from "../scripts/evidence/publishedClaimAudit.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {getEventsForDate} from "../js/core/eventEngine.js";
const inventory=publishedClaimInventory(),batches=readPublishedChecks(process.cwd()),report=auditPublishedClaims(inventory,batches);
test("live rendered values and dates are enumerated, not inferred from the frozen archive",()=>{
 expect(inventory.identities).toBe(328);
 expect(inventory.renderedOccurrences.explicit).toBe(622);
 expect(inventory.renderedOccurrences.legacy).toBe(0);
 const all=Array.from({length:365},(_,i)=>new Date(2027,0,i+1,12)).reduce((n,d)=>n+getEventsForDate(d,calendarData).length,0);
 expect(Object.values(inventory.renderedOccurrences).reduce((a,b)=>a+b,0)).toBe(all);
 expect(new Set(inventory.claims.map(r=>r.claimKey)).size).toBe(inventory.claims.length);
 expect(inventory.claims.some(r=>r.productionId==="sevenSistersMarket"&&r.field==="exceptionHours")).toBe(true);
 expect(inventory.claims.some(r=>r.productionId==="maltbyStreetMarket"&&r.scope==="explicit"&&r.field==="hours")).toBe(false);
 expect(report.rows.find(r=>r.productionId==="actonGeneralMarket"&&r.field==="hours").status).toBe("disputed");
 expect(report.rows.find(r=>r.productionId==="actonGeneralMarket"&&r.field==="bounds").status).toBe("not-established");
 expect(report.summary.complete).toBe(false);
 expect(report.summary.outstanding).toBeGreaterThan(0);
 expect(report.summary.byStatus.supported).toBeGreaterThan(0);
 console.log("PUBLISHED_VERIFICATION_CHECKPOINT "+JSON.stringify(report.summary));
 for(const r of report.outstanding)console.log("PUBLISHED_VERIFICATION_SLOT "+JSON.stringify({productionId:r.productionId,scope:r.scope,field:r.field,value:r.value,status:r.status,dates:r.scope==="explicit"?r.dates:undefined}));
});
test.each([false,true])("reject stale values, wrong date scope, duplicate reviews and unsuccessful retrieval as support (reverse batches: %s)",reverse=>{
 const mutate=fn=>{
  const copy=JSON.parse(JSON.stringify(batches));
  if(reverse)copy.reverse();
  fn(copy);
  return copy;
 };
 expect(()=>auditPublishedClaims(inventory,mutate(b=>{
  b.flatMap(batch=>batch.checks).find(c=>c.field==="name").value="Changed name";
 }))).toThrow("stale");
 expect(()=>auditPublishedClaims(inventory,mutate(b=>{
  b.flatMap(batch=>batch.checks).find(c=>c.scope==="explicit").dates=[];
 }))).toThrow("Explicit scope mismatch");
 expect(()=>auditPublishedClaims(inventory,mutate(b=>{
  const batch=b.find(x=>x.checks.length);
  batch.checks.push(batch.checks[0]);
 }))).toThrow("Invalid or stale");
 expect(()=>auditPublishedClaims(inventory,mutate(b=>{
  const id=b.flatMap(batch=>batch.checks).find(c=>c.status==="supported").observationIds[0];
  b.flatMap(batch=>batch.observations).find(o=>o.id===id).outcome="blocked";
 }))).toThrow("Unretrieved source");
});
