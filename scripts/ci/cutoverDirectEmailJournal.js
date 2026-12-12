// Append-only direct email reservation and acceptance receipts on existing
// cutover state branch. Never create or initialize that branch here.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {setTimeout as sleep} from "node:timers/promises";
import {STATE_BRANCH} from "./cutoverStore.js";
const api="https://api.github.com/repos/SachinKainth/greater-london-markets-events-calendar/contents/";
const need=(ok,msg)=>{if(!ok)throw Error(msg);};
const keyPattern=/^calendar-2027:[1-9][0-9]*:(succeeded|premerge-failed|rolled-back|rollback-failed|blocked)$/;
const hex=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
const providerId=v=>typeof v==="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(v);
const blob=b=>createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");
const encode=r=>Buffer.from(JSON.stringify(r)+"\n","utf8");
function validate(r,key,receipt){
 const fields=receipt?"firstAttemptAt,fingerprint,key,providerId":"firstAttemptAt,fingerprint,key";
 need(r&&Object.keys(r).sort().join(",")===fields&&keyPattern.test(key)&&r.key===key&&hex(r.fingerprint)&&Number.isSafeInteger(r.firstAttemptAt)&&r.firstAttemptAt>=0&&(!receipt||providerId(r.providerId)),"Invalid direct email journal record");
 return r;
}
function matches(a,b){return a.key===b.key&&a.fingerprint===b.fingerprint&&a.firstAttemptAt===b.firstAttemptAt;}
export function createDirectEmailJournal({token,fetchImpl=globalThis.fetch,delay=sleep}){
 need(typeof token==="string"&&token.length>0,"Missing direct email journal credential");
 let queue=Promise.resolve();
 function serialize(fn){const result=queue.then(fn);queue=result.catch(()=>{});return result;}
 function path(key,receipt){
  need(typeof key==="string"&&keyPattern.test(key),"Invalid terminal email key");
  return "cutover-state/email-delivery/"+createHash("sha256").update(key).digest("hex")+(receipt?".accepted.json":".reserved.json");
 }
 async function request(method,p,body){
  let r;
  try{r=await fetchImpl(api+p,{method,redirect:"error",signal:AbortSignal.timeout(15000),headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});}
  catch{throw Error("Direct email journal transport failed");}
  if(method==="GET"&&r.status===404)return null;
  need(r.ok,"Direct email journal HTTP "+r.status);
  return r.json();
 }
 async function read(key,receipt){
  const p=path(key,receipt),f=await request("GET",p+"?ref="+encodeURIComponent(STATE_BRANCH));
  if(!f)return null;
  need(f.type==="file"&&f.path===p&&f.encoding==="base64"&&typeof f.content==="string","Invalid direct email journal response");
  const bytes=Buffer.from(f.content,"base64");
  need(bytes.length<=4096&&bytes.length===f.size&&blob(bytes)===f.sha,"Direct email journal integrity mismatch");
  return {record:validate(JSON.parse(bytes.toString("utf8")),key,receipt),sha:f.sha};
 }
 async function write(record,receipt){
  const p=path(record.key,receipt),bytes=encode(validate(record,record.key,receipt)),wanted=blob(bytes);
  try{await request("PUT",p,{branch:STATE_BRANCH,message:"Record cutover email "+(receipt?"acceptance":"reservation"),content:bytes.toString("base64")});}catch{/* exact readback only */}
  let after=await read(record.key,receipt);
  for(const ms of [250,500,1000,2000,4000]){if(after)break;await delay(ms);after=await read(record.key,receipt);}
  need(after?.sha===wanted,"Direct email journal write uncertain or conflicting");
  return after.record;
 }
 function reserve(input){return serialize(async()=>{
  validate(input,input.key,false);
  let prior=await read(input.key,false);
  // An acceptance without its reservation is invalid and must not trigger a send.
  const accepted=await read(input.key,true);
  need(!accepted||prior,"Orphaned direct email receipt");
  if(!prior)prior={record:await write(input,false)};
  need(prior.record.fingerprint===input.fingerprint,"Conflicting direct email reservation");
  if(accepted){need(matches(prior.record,accepted.record),"Conflicting direct email receipt");return accepted.record;}
  return prior.record;
 });}
 function accept(input){return serialize(async()=>{
  validate(input,input.key,true);
  const prior=await read(input.key,false);
  need(prior&&matches(prior.record,input),"Missing or conflicting direct email reservation");
  const accepted=await read(input.key,true);
  if(accepted){need(matches(accepted.record,input)&&accepted.record.providerId===input.providerId,"Conflicting direct email receipt");return accepted.record;}
  return write(input,true);
 });}
 return {reserve,accept};
}
