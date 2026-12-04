/** @jest-environment node */
import {compareAtomicFact,frozenFactValidation,frozenFactSummary} from "../scripts/evidence/frozenFactValidation.js";
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
const production={id:"market",normalRule:{days:{1:{opens:"10:00",closes:"15:00"},2:{opens:"10:00",closes:"15:00"}},ordinal:2},explicitOccurrences:[{date:"2027-03-08",overrides:{time:"10:00–15:00"}},{date:"2027-04-12"}]};
const record={productionId:"market",rawValue:{days:[1,2]}};
const subject={productionIds:["market"],candidateKeys:[]};
const compare=(field,value,scope="recorded observation",disposition="historical-only",s=subject)=>compareAtomicFact(record,{field,value,scope,disposition},s,production);
test("date membership does not assert completeness or access",()=>{
 expect(compare("dates",["2027-03-08"]).status).toBe("agreement");
 expect(compare("dates",["2027-03-08","2027-03-09"]).status).toBe("not-in-snapshot");
 expect(compare("dates",["2027-02-30"]).status).toBe("manual-review");
 expect(compare("dates",["2027-03-08"],"private preview").status).toBe("manual-review");
 expect(compare("dates",["2027-03-08"],"parent festival").status).toBe("manual-review");
});
test("recurring groups and ordinals compared without treating a subset as complete",()=>{
 expect(compare("recurrence",[1],"weekday numbers; Sunday=0").status).toBe("agreement");
 expect(compare("recurrence",[3],"weekday numbers; Sunday=0").status).toBe("difference");
 expect(compare("recurrence",{day:1,ordinals:[2]},"weekday number Sunday=0; monthly ordinal").status).toBe("agreement");
 expect(compare("recurrence",{day:1,ordinals:[3]},"weekday number Sunday=0; monthly ordinal").status).toBe("difference");
 expect(compare("hours",{opens:"10:00",closes:"15:00"},"weekdays 1,2").status).toBe("agreement");
 expect(compare("hours",{opens:"10:00",closes:"16:00"},"weekdays 1,2").status).toBe("difference");
 expect(compare("hours",{opens:"10:00",closes:"15:00"},"weekdays 3").status).toBe("not-in-snapshot");
});
test("date hours compare only explicit scoped overrides",()=>{
 expect(compare("hours","10:00–15:00","2027-03-08; recorded session terms").status).toBe("agreement");
 expect(compare("hours","10:00–16:00","2027-03-08; recorded session terms").status).toBe("difference");
 expect(compare("hours","10:00–15:00 (private preview)","2027-03-08; recorded session terms").status).toBe("manual-review");
 expect(compare("hours","10:00–15:00","2027-04-12; recorded session terms").status).toBe("not-in-snapshot");
 expect(compare("hours","10:00–15:00","public hours").status).toBe("manual-review");
});
test("source disputes and identity ambiguity do not become agreements",()=>{
 expect(compare("dates","2027-03-08","recorded observation","conflict").status).toBe("source-conflict");
 expect(compare("hours",null,"recorded observation","unresolved").status).toBe("source-unresolved");
 expect(compare("admission",5,"seller","not-visitor-fact").status).toBe("non-visitor");
 expect(compare("dates","2027-03-08","recorded observation","historical-only",{productionIds:["market","other"]}).status).toBe("ambiguous-link");
 expect(compare("dates","2027-03-08","recorded observation","historical-only",{productionIds:[]}).status).toBe("unlinked");
});
test("every historical atomic fact gets exactly one reproducible validation row",()=>{
 const db=readEvidenceDatabase(process.cwd()),reviews=readAtomicReviews(process.cwd());
 const rows=frozenFactValidation(db,reviews),summary=frozenFactSummary(rows);
 expect(reviews).toHaveLength(1103);
 expect(rows).toHaveLength(reviews.reduce((n,r)=>n+r.facts.length,0));
 expect(new Set(rows.map(r=>r.factId)).size).toBe(rows.length);
 expect(Object.values(summary.byStatus).reduce((n,x)=>n+x,0)).toBe(rows.length);
 expect(summary.byStatus.agreement).toBeGreaterThan(0);
 expect(summary.byStatus["source-conflict"]).toBeGreaterThan(0);
 expect(summary.byStatus["source-unresolved"]).toBeGreaterThan(0);
 expect(summary.freshVerificationPerformed).toBe(false);
 expect(summary.fullClaimLevelCompletion).toBe(false);
 expect(summary.productionChanged).toBe(false);
});
