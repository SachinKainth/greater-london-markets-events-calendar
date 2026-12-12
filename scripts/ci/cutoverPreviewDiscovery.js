// Discover immutable Workers preview URLs from the authenticated GitHub App.
// The bot's embedded metadata is not a documented API contract: fail closed on
// schema changes. Discovery is not proof of deployment; hosted verification is.
import {Buffer} from "node:buffer";
import {hostedStaticPreviewTarget} from "../metadata/hostedStaticPreviewTarget.js";
const repo="SachinKainth/greater-london-markets-events-calendar",api="https://api.github.com/repos/"+repo;
const worker="greater-london-markets-events-calendar",appId=85455,botId=73139402;
const need=(ok,msg)=>{if(!ok)throw new Error(msg);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const id=v=>Number.isSafeInteger(v)&&v>0;
const app=a=>a?.id===appId&&a.slug==="cloudflare-workers-and-pages";
export function selectCloudflarePreview({headSha,mode,comments,checks}){
 need(sha(headSha)&&["activate","rollback"].includes(mode)&&Array.isArray(comments)&&Array.isArray(checks),"Invalid preview discovery evidence");
 const matching=checks.filter(c=>c.name==="Workers Builds: "+worker&&c.head_sha===headSha&&app(c.app));
 if(matching.length===0)return {status:"pending"};
 if(matching.length!==1)return {status:"failed"};
 const check=matching[0];
 if(check.status!=="completed")return {status:"pending"};
 if(check.conclusion!=="success")return {status:"failed"};
 const bot=comments.filter(c=>c.user?.id===botId&&c.user.login==="cloudflare-workers-and-pages[bot]"&&c.user.type==="Bot"&&app(c.performed_via_github_app));
 const rows=[];
 for(const c of bot){
  if(typeof c.body!=="string"||c.body.length>65536)return {status:"failed"};
  const lines=c.body.split(/\r?\n/).filter(line=>line.startsWith("[cloudflare-bot-data]:"));
  if(lines.length!==1)return {status:"failed"};
  const match=lines[0].match(/^\[cloudflare-bot-data\]: #([A-Za-z0-9+/]+={0,2})$/);
  if(!match)return {status:"failed"};
  let data;
  try{
   const bytes=Buffer.from(match[1],"base64");
   if(bytes.toString("base64")!==match[1])return {status:"failed"};
   data=JSON.parse(bytes.toString("utf8"));
  }catch{return {status:"failed"};}
  if(data?.version!==2||data.worker_name!==worker||!Array.isArray(data.rows))return {status:"failed"};
  rows.push(...data.rows.filter(r=>r?.commit_hash===headSha));
 }
 if(rows.length===0)return {status:"pending"};
 if(rows.length!==1)return {status:"failed"};
 const row=rows[0];
 if(row.status!=="Deployed"||!Array.isArray(row.deployment_urls)||row.deployment_urls.length!==1)return {status:"failed"};
 try{
  const t=hostedStaticPreviewTarget(row.deployment_urls[0],headSha,mode==="activate"?"enabled":"disabled");
  // Only immutable version-prefix URLs, not mutable branch aliases.
  if(!/^[a-f0-9]{8}-greater-london-markets-events-calendar\.sachinkainth\.workers\.dev$/.test(new URL(t.url).hostname))return {status:"failed"};
  return {status:"ready",url:t.url};
 }catch{return {status:"failed"};}
}
export function createCloudflarePreviewResolver({token,fetchImpl=globalThis.fetch}){
 need(typeof token==="string"&&token.length>0,"Missing preview discovery credential");
 async function get(path){
  let res;
  try{res=await fetchImpl(api+path,{method:"GET",redirect:"error",signal:AbortSignal.timeout(20000),headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28"}});}
  catch{throw Error("Preview discovery transport failed");}
  need(res.ok,"Preview discovery HTTP "+res.status);
  need(!res.headers?.get("link")?.includes('rel="next"'),"Incomplete preview discovery listing");
  return res.json();
 }
 return async function resolvePreview({headSha,prNumber,mode}){
  need(sha(headSha)&&id(prNumber)&&["activate","rollback"].includes(mode),"Invalid preview discovery intent");
  const validate=p=>need(p.number===prNumber&&p.state==="open"&&p.draft===false&&p.head?.sha===headSha&&p.head.repo?.full_name===repo&&p.base?.ref==="main"&&p.base.repo?.full_name===repo,"Preview PR identity changed");
  validate(await get("/pulls/"+prNumber));
  const [comments,checks]=await Promise.all([get("/issues/"+prNumber+"/comments?per_page=100"),get("/commits/"+headSha+"/check-runs?filter=latest&per_page=100")]);
  need(Array.isArray(checks.check_runs)&&checks.total_count===checks.check_runs.length,"Incomplete preview check list");
  const result=selectCloudflarePreview({headSha,mode,comments,checks:checks.check_runs});
  validate(await get("/pulls/"+prNumber));
  return result;
 };
}
