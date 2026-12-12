// Collect authentic GitHub PR/check evidence for assessCandidate. Read only.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
const repository="SachinKainth/greater-london-markets-events-calendar";
const origin="https://api.github.com/repos/"+repository;
const paths=["config/calendar.config.js","config/postcode.config.js"];
const workflowSpecs=[
 ["ci.yml","CI & Deploy","build-test-lint"],
 ["annual-metadata-provenance.yml","Annual metadata provenance","annual-metadata-provenance"],
 ["calendar-search-browser.yml","Calendar search browser checks","browser-search"],
 ["cutover-planner.yml","Annual cutover planner dry run","plan"]
];
const isSha=s=>typeof s==="string"&&/^[a-f0-9]{40}$/.test(s);
const isId=n=>Number.isSafeInteger(n)&&n>0;
function require(ok,message){if(!ok)throw new Error(message);}
export function createGitHubEvidenceReader({token,fetchImpl=globalThis.fetch}){
 require(typeof token==="string"&&token.length>0,"Missing GitHub evidence credential");
 async function get(path){
  let res;
  try{res=await fetchImpl(origin+path,{method:"GET",redirect:"error",signal:AbortSignal.timeout(20000),
   headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28"}});}
  catch{throw new Error("GitHub evidence transport failed");}
  if(!res.ok)throw new Error("GitHub evidence HTTP "+res.status);
  // Avoid partial listings. Any pagination beyond the explicit bound blocks.
  require(!res.headers?.get("link")?.includes('rel="next"'),"GitHub evidence pagination exceeds bound");
  try{return await res.json();}catch{throw new Error("GitHub evidence invalid JSON");}
 }
 async function readConfig(path,ref){
  const f=await get("/contents/"+path+"?ref="+ref);
  require(f?.type==="file"&&f.path===path&&f.encoding==="base64"&&typeof f.content==="string"&&isSha(f.sha),"Invalid config evidence");
  const bytes=Buffer.from(f.content,"base64");
  require(bytes.length<=16384&&bytes.length===f.size,"Invalid config size");
  const hash=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
  require(hash===f.sha,"Config content integrity mismatch");
  return bytes.toString("utf8");
 }
 async function readCheck(pr,headSha,[file,workflow,job]){
  const list=await get("/actions/workflows/"+file+"/runs?event=pull_request&head_sha="+headSha+"&per_page=100");
  require(Array.isArray(list.workflow_runs)&&list.total_count===list.workflow_runs.length,"Incomplete workflow run list");
  const runs=list.workflow_runs.filter(x=>x.head_sha===headSha&&x.event==="pull_request"&&x.path===".github/workflows/"+file&&x.name===workflow&&x.head_repository?.full_name===repository&&x.pull_requests?.some(p=>p.number===pr&&p.head?.sha===headSha));
  if(runs.length===0)return [];
  require(runs.every(x=>isId(x.id)&&isId(x.run_attempt)),"Invalid workflow run identity");
  const latest=[...runs].sort((a,b)=>b.id-a.id)[0];
  const jobs=await get("/actions/runs/"+latest.id+"/attempts/"+latest.run_attempt+"/jobs?per_page=100");
  require(Array.isArray(jobs.jobs)&&jobs.total_count===jobs.jobs.length,"Incomplete job list");
  const matches=jobs.jobs.filter(j=>j.name===job);
  if(matches.length!==1)return [];
  const j=matches[0];
  const match=typeof j.check_run_url==="string"&&j.check_run_url.match(/^https:\/\/api\.github\.com\/repos\/SachinKainth\/greater-london-markets-events-calendar\/check-runs\/([1-9][0-9]*)$/);
  require(match&&j.run_id===latest.id&&j.head_sha===headSha,"Unexpected check run reference");
  const check=await get("/check-runs/"+match[1]);
  require(check.id===Number(match[1])&&check.name===job&&check.head_sha===headSha&&check.app?.slug==="github-actions"&&check.app.id===15368,"Check identity mismatch");
  return [{workflow,job,headSha,event:latest.event,integrationId:check.app.id,
   status:latest.status==="completed"&&j.status==="completed"&&check.status==="completed"?"completed":"pending",
   conclusion:latest.conclusion==="success"&&j.conclusion==="success"&&check.conclusion==="success"?"success":"not-success",
   runId:latest.id,runAttempt:latest.run_attempt,checkId:check.id}];
 }
 async function collect({prNumber,baseSha,headSha}){
  require(isId(prNumber)&&isSha(baseSha)&&isSha(headSha)&&baseSha!==headSha,"Invalid requested PR identity");
  const pull=await get("/pulls/"+prNumber);
  require(pull.number===prNumber&&pull.head?.sha===headSha&&pull.base?.sha===baseSha,"PR identity changed");
  const files=await get("/pulls/"+prNumber+"/files?per_page=100");
  require(Array.isArray(files)&&files.length===pull.changed_files,"Incomplete PR file evidence");
  const baseFiles={},headFiles={};
  for(const path of paths){
   baseFiles[path]=await readConfig(path,baseSha);
   headFiles[path]=await readConfig(path,headSha);
  }
  const checks=(await Promise.all(workflowSpecs.map(spec=>readCheck(prNumber,headSha,spec)))).flat();
  const main=await get("/branches/main");
  require(isSha(main.commit?.sha),"Invalid main identity");
  const after=await get("/pulls/"+prNumber);
  require(after.head?.sha===headSha&&after.base?.sha===baseSha&&after.state===pull.state&&after.draft===pull.draft,"PR changed during evidence collection");
  return {baseSha,headSha,mainSha:main.commit.sha,pull:{state:pull.state,draft:pull.draft,baseRef:pull.base.ref,
   baseSha:pull.base.sha,headSha:pull.head.sha,sameRepository:pull.head.repo?.full_name===repository&&pull.base.repo?.full_name===repository},
   changedFiles:files.map(f=>({path:f.filename,status:f.status})),baseFiles,headFiles,checks};
 }
 return {collect};
}
