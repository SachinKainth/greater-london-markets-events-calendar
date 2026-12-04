/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
import {readAttributionReviews} from "../scripts/evidence/factAttribution.js";
import {frozenFactValidation} from "../scripts/evidence/frozenFactValidation.js";
import {effectiveFactValidation,effectiveFactSummary} from "../scripts/evidence/effectiveFactValidation.js";
const root=process.cwd(),db=readEvidenceDatabase(root),reviews=readAtomicReviews(root),overlays=readAttributionReviews(root);
test("effective validation retains every fact, original link, disposition and source",()=>{
  const original=frozenFactValidation(db,reviews),rows=effectiveFactValidation(db,reviews,overlays);
  expect(rows).toHaveLength(original.length);
  rows.forEach((row,i)=>{
    const old=original[i];
    for(const k of ["factId","legacyClaimId","sourceId","consultation","archive","productionIds","candidateKeys","value","scope","disposition"])
      expect(row[k]).toEqual(old[k]);
    expect(row.originalStatus).toBe(old.status);
    if(!["unlinked","ambiguous-link"].includes(old.status)) expect(row.status).toBe(old.status);
    if(row.status==="held-candidate") expect(row.effectiveProductionId).toBeNull();
  });
  expect(rows.some(r=>r.originalStatus==="unlinked" && r.status==="held-candidate")).toBe(true);
  expect(rows.some(r=>r.originalStatus==="unlinked" && r.attributionBasis==="explicit-fact-crosswalk" && r.status!=="unlinked" && r.effectiveProductionId)).toBe(true);
  const summary=effectiveFactSummary(rows);
  expect(Object.values(summary.transitions).reduce((a,b)=>a+b,0)).toBe(rows.length);
  expect(original.filter(r=>["unlinked","ambiguous-link"].includes(r.status))).toHaveLength(799);
  expect(summary.remainingAttributionQueue).toBe(0);
  expect(summary.freshVerificationPerformed).toBe(false);
  expect(summary.productionChanged).toBe(false);
});
test("attributed dates use only their own event, and held and conflict facts are not promoted",()=>{
  const production=[{id:"a",explicitOccurrences:[{date:"2027-01-02"}]},{id:"b",explicitOccurrences:[{date:"2027-01-03"}]}];
  const subject={productionIds:[],candidateKeys:[]};
  const fixture={inventory:{production,candidates:[]},manifests:[{claims:[{id:"c",subject}]}]};
  const base={field:"dates",scope:"public dates",value:"2027-01-02",disposition:"historical"};
  const records=[{legacyClaimId:"c",productionId:null,sourceId:"s",facts:[
    {...base,id:"a-date"},{...base,id:"b-date"},{...base,id:"held"},{...base,id:"conflict",disposition:"conflict"},
    {...base,id:"old-comparison",comparison:{path:["explicitOccurrences"],expectedFrozenValue:[]}}]}];
  const overlay=(factId,productionId)=>({factId,productionId,candidateKey:null,status:"production-attributed"});
  const rows=effectiveFactValidation(fixture,records,[overlay("a-date","a"),overlay("b-date","b"),
    {factId:"held",productionId:null,candidateKey:"h",status:"held-candidate"},overlay("conflict","a"),overlay("old-comparison","a")]);
  expect(rows.map(r=>r.status)).toEqual(["agreement","not-in-snapshot","held-candidate","source-conflict","manual-review"]);
  expect(subject.productionIds).toEqual([]);
});

test("shared parent programme dates never compare as individual occurrences",()=>{
 const rows=effectiveFactValidation(db,reviews,overlays);
 const shared=rows.filter(r=>r.attributionStatus==="shared-context");
 expect(shared.length).toBeGreaterThan(0);
 expect(shared.every(r=>r.effectiveProductionId===null&&r.contextProductionIds.length>1)).toBe(true);
 expect(shared.filter(r=>r.originalStatus==="ambiguous-link").every(r=>r.status==="shared-context"&&r.comparison===null)).toBe(true);
 expect(shared.some(r=>r.scope.includes("parent")&&r.field==="dates"&&r.status==="shared-context")).toBe(true);
});

test("context-only facts are not production comparisons",()=>{
 const rows=effectiveFactValidation(db,reviews,overlays).filter(r=>r.attributionStatus==="context-only");
 expect(rows).toHaveLength(28);
 expect(rows.every(r=>r.status==="context-only"&&r.effectiveProductionId===null&&r.comparison===null)).toBe(true);
});
