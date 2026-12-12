import {CUTOVER,planCutover} from "../scripts/ci/cutoverPlan.js";
const fixture = () => ({
 now:new Date(CUTOVER.start),baseSha:"a".repeat(40),year:2026,
 postcode:{enabled:false,snapshotSha256:null},
 lock:{schemaVersion:1,status:"approved-published",scope:"GB",releaseId:CUTOVER.releaseId,
 provenanceSha256:CUTOVER.snapshot,tag:"postcode-gb-"+CUTOVER.snapshot,archiveSha256:"b".repeat(64),
 archiveBytes:100,independentVerificationRun:1,independentVerificationArtifact:2},
 data:{year:2027,individualEvents:[{date:"2027-01-01",eventId:"fixture"}]}
});
test("2027 cutover plans exactly two reviewed config changes at midnight",()=>{
 const input=fixture(),original=JSON.stringify(input);
 expect(planCutover(input)).toEqual({status:"ready",reason:"approved-window",targetYear:2027,baseSha:input.baseSha,changes:[
 {path:"config/calendar.config.js",before:2026,after:2027},
 {path:"config/postcode.config.js",before:{enabled:false,snapshotSha256:null},after:{enabled:true,snapshotSha256:CUTOVER.snapshot}}
 ]});
 expect(JSON.stringify(input)).toBe(original);
});
test.each([
 ["2026-12-31T23:59:59.999Z","not-due"],
 ["2027-01-01T00:00:00Z","ready"],
 ["2027-01-01T23:59:59.999Z","ready"],
 ["2027-01-02T00:00:00Z","blocked"],
 ["2028-01-01T00:00:00Z","blocked"]
])("approved window is bounded: %s", (date,status)=>{
 const plan=planCutover({...fixture(),now:new Date(date)});
 expect(plan.status).toBe(status);
 if(status!=="ready")expect(plan.changes).toEqual([]);
});
test("already configured is a no-op, not proof of successful live deployment",()=>{
 expect(planCutover({...fixture(),year:2027,postcode:{enabled:true,snapshotSha256:CUTOVER.snapshot}})).toMatchObject({status:"noop",changes:[]});
});
test.each([
 ["bad SHA",{baseSha:"abc"}],["bad clock",{now:new Date("invalid")}],
 ["missing data",{data:null}],["empty data",{data:{year:2027,individualEvents:[]}}],
 ["wrong year",{year:2028}],["partial activation",{year:2027}],
 ["unexpected postcode gate",{postcode:{enabled:true,snapshotSha256:CUTOVER.snapshot}}],
 ["unapproved lock",{lock:{...fixture().lock,status:"draft"}}],
 ["changed digest",{lock:{...fixture().lock,provenanceSha256:"c".repeat(64)}}],
 ["changed release",{lock:{...fixture().lock,releaseId:2}}],
 ["missing provenance",{lock:{...fixture().lock,independentVerificationArtifact:null}}]
])("fails closed for %s",(_label,override)=>{
 expect(planCutover({...fixture(),...override})).toMatchObject({status:"blocked",changes:[]});
});
