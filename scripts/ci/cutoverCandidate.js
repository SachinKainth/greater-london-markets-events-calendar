// Pure release-candidate construction and pre-merge guard. No writes.
import {CUTOVER} from "./cutoverPlan.js";
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const calendar="config/calendar.config.js",postcode="config/postcode.config.js";
const expectedPaths=[calendar,postcode].sort();
const yearLine=y=>"export const ACTIVE_YEAR = "+y+";";
const gateLine=enabled=>"export const POSTCODE_RELEASE = Object.freeze({enabled:"+enabled+",snapshotSha256:"+(enabled?JSON.stringify(CUTOVER.snapshot):"null")+"});";
function fail(message){throw new Error(message);}
function replaceLine(text,before,after){
 if(typeof text!=="string")fail("Missing config text");
 const lines=text.split("\n"),matches=lines.map((s,i)=>s===before?i:-1).filter(i=>i>=0);
 if(matches.length!==1||lines.includes(after))fail("Unexpected configuration declaration");
 lines[matches[0]]=after;
 return lines.join("\n");
}
export function buildCandidate(mode,files){
 if(mode!=="activate"&&mode!=="rollback")fail("Unknown release mode");
 if(!files||Object.keys(files).sort().join("|")!==expectedPaths.join("|"))fail("Unexpected config files");
 const activate=mode==="activate";
 return {[calendar]:replaceLine(files[calendar],yearLine(activate?CUTOVER.previousYear:CUTOVER.targetYear),yearLine(activate?CUTOVER.targetYear:CUTOVER.previousYear)),
 [postcode]:replaceLine(files[postcode],gateLine(!activate),gateLine(activate))};
}
const required=[
 ["CI & Deploy","build-test-lint"],
 ["Annual metadata provenance","annual-metadata-provenance"],
 ["Calendar search browser checks","browser-search"],
 ["Annual cutover planner dry run","plan"]
];
export function assessCandidate({mode,baseSha,headSha,mainSha,pull,baseFiles,headFiles,changedFiles,checks,preview}){
 const reject=reason=>({status:"blocked",reason});
 if(mode!=="activate"&&mode!=="rollback")return reject("invalid-mode");
 if(!sha(baseSha)||!sha(headSha)||baseSha===headSha||mainSha!==baseSha)return reject("stale-or-invalid-commit");
 if(!pull||pull.state!=="open"||pull.draft!==false||pull.baseRef!=="main"||pull.baseSha!==baseSha||pull.headSha!==headSha||pull.sameRepository!==true)return reject("unexpected-pull-request");
 if(!Array.isArray(changedFiles)||changedFiles.length!==2||changedFiles.map(f=>f.path).sort().join("|")!==expectedPaths.join("|")||changedFiles.some(f=>f.status!=="modified"))return reject("unexpected-diff");
 let wanted;
 try{wanted=buildCandidate(mode,baseFiles);}catch{return reject("unexpected-base-config");}
 if(!headFiles||Object.keys(headFiles).sort().join("|")!==expectedPaths.join("|")||expectedPaths.some(path=>headFiles[path]!==wanted[path]))return reject("unexpected-candidate-config");
 // Evidence collector must resolve authentic latest runs from GitHub, with
 // exact PR head association, and not accept statuses posted by other apps.
 for(const [workflow,job] of required){
  const rows=Array.isArray(checks)?checks.filter(c=>c.workflow===workflow&&c.job===job):[];
  if(rows.length!==1)return reject("missing-or-ambiguous-check:"+job);
  const c=rows[0];
  if(c.headSha!==headSha||c.event!=="pull_request"||c.integrationId!==15368||c.status!=="completed"||c.conclusion!=="success")return reject("check-not-passed:"+job);
 }
 if(!preview||preview.sha!==headSha||preview.status!=="passed"||preview.year!==(mode==="activate"?CUTOVER.targetYear:CUTOVER.previousYear)||preview.enabled!==(mode==="activate")||preview.snapshotSha256!==(mode==="activate"?CUTOVER.snapshot:null))return reject("exact-hosted-preview-not-verified");
 return {status:"ready",reason:"exact-config-diff-and-required-evidence"};
}
