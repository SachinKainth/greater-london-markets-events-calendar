import {CUTOVER} from "../scripts/ci/cutoverPlan.js";
import {buildCandidate,assessCandidate} from "../scripts/ci/cutoverCandidate.js";
const a="a".repeat(40),b="b".repeat(40);
const year="config/calendar.config.js",gate="config/postcode.config.js";
const old={[year]:"// Calendar\nexport const ACTIVE_YEAR = 2026;\n",[gate]:"// Pin\nexport const POSTCODE_RELEASE = Object.freeze({enabled:false,snapshotSha256:null});\n"};
const checks=[
 ["CI & Deploy","build-test-lint"],["Annual metadata provenance","annual-metadata-provenance"],
 ["Calendar search browser checks","browser-search"],["Annual cutover planner dry run","plan"]
].map(([workflow,job])=>({workflow,job,headSha:b,event:"pull_request",integrationId:15368,status:"completed",conclusion:"success"}));
function fixture(mode="activate"){
 const active=mode==="activate";
 const baseFiles=active?old:buildCandidate("activate",old);
 return {mode,baseSha:a,headSha:b,mainSha:a,pull:{state:"open",draft:false,baseRef:"main",baseSha:a,headSha:b,sameRepository:true},
 baseFiles,headFiles:buildCandidate(mode,baseFiles),changedFiles:[{path:year,status:"modified"},{path:gate,status:"modified"}],
 checks:checks.map(x=>({...x})),preview:{sha:b,status:"passed",year:active?2027:2026,enabled:active,snapshotSha256:active?CUTOVER.snapshot:null}};
}
test("activation and rollback are exact reversible config changes",()=>{
 const activated=buildCandidate("activate",old);
 expect(activated[year]).toBe("// Calendar\nexport const ACTIVE_YEAR = 2027;\n");
 expect(activated[gate]).toContain(CUTOVER.snapshot);
 expect(buildCandidate("rollback",activated)).toEqual(old);
 expect(assessCandidate(fixture()).status).toBe("ready");
 expect(assessCandidate(fixture("rollback")).status).toBe("ready");
});
test.each([
 ["unknown mode",f=>{f.mode="other";}],
 ["advanced main",f=>{f.mainSha=b;}],
 ["stale head",f=>{f.pull.headSha=a;}],
 ["fork",f=>{f.pull.sameRepository=false;}],
 ["draft",f=>{f.pull.draft=true;}],
 ["extra file",f=>{f.changedFiles.push({path:"other",status:"modified"});}],
 ["wrong status",f=>{f.changedFiles[0].status="renamed";}],
 ["unapproved config",f=>{f.headFiles[year]+="// extra\n";}],
 ["missing check",f=>{f.checks.pop();}],
 ["ambiguous check",f=>{f.checks.push({...f.checks[0]});}],
 ["failed check",f=>{f.checks[0].conclusion="failure";}],
 ["stale check",f=>{f.checks[0].headSha=a;}],
 ["wrong integration",f=>{f.checks[0].integrationId=1;}],
 ["wrong event",f=>{f.checks[0].event="push";}],
 ["stale preview",f=>{f.preview.sha=a;}],
 ["incorrect gate",f=>{f.preview.enabled=false;}],
 ["missing snapshot",f=>{f.preview.snapshotSha256=null;}]
])("blocks %s",(_name,mutate)=>{
 const f=fixture();mutate(f);expect(assessCandidate(f).status).toBe("blocked");
});
test("refuse missing, repeated or already changed declaration",()=>{
 expect(()=>buildCandidate("activate",{[year]:old[year]})).toThrow();
 expect(()=>buildCandidate("activate",{...old,[year]:old[year]+old[year]})).toThrow();
 expect(()=>buildCandidate("activate",buildCandidate("activate",old))).toThrow();
});
