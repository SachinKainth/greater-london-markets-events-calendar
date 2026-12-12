// Read-only exercise of the planner against the checked-out repository.
import {execFileSync} from "node:child_process";
import {readFile} from "node:fs/promises";
import {writeFile} from "node:fs/promises";
import process from "node:process";
import assert from "node:assert/strict";
import {ACTIVE_YEAR} from "../../config/calendar.config.js";
import {POSTCODE_RELEASE} from "../../config/postcode.config.js";
import {CUTOVER,planCutover} from "./cutoverPlan.js";
const baseSha=execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim();
const lock=JSON.parse(await readFile(new URL("../../docs/architecture/postcode-published-lock.json",import.meta.url),"utf8"));
const data=JSON.parse(await readFile(new URL("../../data/2027/calendar.json",import.meta.url),"utf8"));
const input={baseSha,year:ACTIVE_YEAR,postcode:POSTCODE_RELEASE,lock,data};
const report={schemaVersion:1,scope:"Read-only dry run; no branch, PR, merge or deployment writes",actual:planCutover({...input,now:new Date()}),simulations:[]};
for(const [time,expected] of [
 ["2026-12-31T23:59:59Z","not-due"],
 [CUTOVER.start,"ready"],
 ["2027-01-01T12:00:00Z","ready"],
 [CUTOVER.end,"blocked"]
]){
 const plan=planCutover({...input,now:new Date(time)});
 const configured=ACTIVE_YEAR===CUTOVER.targetYear && POSTCODE_RELEASE.enabled && POSTCODE_RELEASE.snapshotSha256===CUTOVER.snapshot;
 assert.equal(plan.status,configured?"noop":expected);
 report.simulations.push({time,plan});
}
console.log(JSON.stringify(report,null,2));
if(process.argv[2])await writeFile(process.argv[2],JSON.stringify(report,null,2)+"\n");
// An expired activation window is a valid planning result, not a configuration
// defect. CI must still permit a narrowly scoped rollback after the deadline.
// The execution workflow independently refuses activation outside the window.
assert(report.actual.status!=="blocked"||report.actual.reason==="approved-window-expired","Actual configuration blocked; review cutover plan");
