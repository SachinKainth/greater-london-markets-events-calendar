// Write-ahead terminal email body, independent of provider acknowledgements.
// A deterministic key identifies one immutable body for all delivery retries.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {setTimeout as sleep} from "node:timers/promises";
import {STATE_BRANCH} from "./cutoverStore.js";
const api="https://api.github.com/repos/SachinKainth/greater-london-markets-events-calendar/contents/";
const need=(ok,msg)=>{if(!ok)throw Error(msg);};
const valid=(email,key)=>email?.key===key&&typeof email.subject==="string"&&email.subject.length>0&&email.subject.length<=200&&!/[\r\n]/.test(email.subject)&&typeof email.text==="string"&&email.text.length>0&&email.text.length<=20000&&Object.keys(email).sort().join(",")==="key,subject,text";
const gitBlob=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
export function createTerminalEmailSnapshot({token,fetchImpl=globalThis.fetch,delay=sleep}){
 need(typeof token==="string"&&token.length>0,"Missing email snapshot credential");
 async function request(method,path,body){
  const r=await fetchImpl(api+path,{method,redirect:"error",signal:AbortSignal.timeout(15000),headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});
  if(method==="GET"&&r.status===404)return null;
  need(r.ok,"Email snapshot HTTP "+r.status);
  return r.json();
 }
 return async function freeze(key,build){
  need(typeof key==="string"&&/^calendar-2027:[1-9][0-9]*:(succeeded|premerge-failed|rolled-back|rollback-failed|blocked)$/.test(key)&&typeof build==="function","Invalid terminal email snapshot key");
  const path="cutover-state/notification/"+createHash("sha256").update(key).digest("hex")+".json";
  async function read(){
   const f=await request("GET",path+"?ref="+encodeURIComponent(STATE_BRANCH));
   if(!f)return null;
   need(f.type==="file"&&f.path===path&&f.encoding==="base64"&&typeof f.content==="string","Invalid email snapshot file");
   const bytes=Buffer.from(f.content,"base64");
   need(bytes.length<=100000&&f.size===bytes.length&&gitBlob(bytes)===f.sha,"Email snapshot integrity mismatch");
   const email=JSON.parse(bytes.toString("utf8"));
   need(valid(email,key),"Invalid email snapshot body");
   return email;
  }
  const existing=await read();
  if(existing)return existing;
  const email=await build();
  need(valid(email,key),"Invalid terminal email body");
  const bytes=Buffer.from(JSON.stringify(email)+"\n");
  try{await request("PUT",path,{branch:STATE_BRANCH,message:"Freeze terminal cutover notification "+key,content:bytes.toString("base64")});}catch{/* Read back, never repeat a write blindly. */}
  let after=await read();
  for(const ms of [250,500,1000,2000,4000]){if(after)break;await delay(ms);after=await read();}
  need(after&&after.subject===email.subject&&after.text===email.text,"Email snapshot write uncertain or conflicting");
  return after;
 };
}
