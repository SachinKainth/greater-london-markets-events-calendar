// Dedicated non-production ledger storage. No CLI entry point, branch creation,
// auto-initialization or writes to main. Caller must supply a trusted transition
// function, serialize release writers, and reconcile external side effects.
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
export const STATE_BRANCH="ops/calendar-2027-cutover-state";
export const STATE_PATH="cutover-state/2027.json";
const endpoint="https://api.github.com/repos/SachinKainth/greater-london-markets-events-calendar/contents/"+STATE_PATH;
const shaPattern=/^[a-f0-9]{40}$/;
const maxBytes=128*1024;
const blobSha=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
function checked(condition,message){if(!condition)throw new Error(message);}
function validate(ledger){
 checked(ledger?.schemaVersion===1&&ledger.release==="calendar-2027","Wrong release ledger");
 checked(Number.isSafeInteger(ledger.revision)&&ledger.revision>=0&&Array.isArray(ledger.history)&&ledger.history.length===ledger.revision,"Invalid ledger revision");
}
function encode(ledger){
 validate(ledger);
 const bytes=Buffer.from(JSON.stringify(ledger,null,2)+"\n","utf8");
 checked(bytes.length<=maxBytes,"Ledger too large");
 return bytes;
}
export function createCutoverStore({token,fetchImpl=globalThis.fetch}){
 checked(typeof token==="string"&&token.length>0,"Missing release storage credential");
 checked(typeof fetchImpl==="function","Missing transport");
 async function request(method,url,body){
  let response;
  try{
   response=await fetchImpl(url,{method,redirect:"error",signal:AbortSignal.timeout(15000),headers:{
    Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28",
    ...(body?{"Content-Type":"application/json"}:{})
   },...(body?{body:JSON.stringify(body)}:{})});
  }catch{throw new Error("Ledger "+method+" transport failed");}
  if(!response.ok)throw new Error("Ledger "+method+" HTTP "+response.status);
  try{return await response.json();}catch{throw new Error("Ledger "+method+" invalid response");}
 }
 async function read(){
  const result=await request("GET",endpoint+"?ref="+encodeURIComponent(STATE_BRANCH));
  checked(result?.type==="file"&&result.path===STATE_PATH&&result.encoding==="base64"&&typeof result.content==="string"&&shaPattern.test(result.sha??""),"Invalid ledger file response");
  const bytes=Buffer.from(result.content,"base64");
  checked(bytes.length<=maxBytes&&bytes.length===result.size&&blobSha(bytes)===result.sha,"Ledger content integrity mismatch");
  let ledger;
  try{ledger=JSON.parse(bytes.toString("utf8"));}catch{throw new Error("Invalid ledger JSON");}
  validate(ledger);
  return {ledger,blobSha:result.sha};
 }
 async function advance({expectedBlobSha,expectedRevision,event,transition}){
  checked(shaPattern.test(expectedBlobSha??"")&&Number.isSafeInteger(expectedRevision)&&typeof transition==="function","Missing expected ledger identity");
  const before=await read();
  checked(before.blobSha===expectedBlobSha&&before.ledger.revision===expectedRevision,"Stale ledger identity");
  const next=transition(before.ledger,event,expectedRevision);
  const bytes=encode(next);
  checked(next.revision===expectedRevision+1,"Transition must advance exactly one revision");
  const wanted=blobSha(bytes);
  // Never retry a PUT blindly. A lost response may mean the write succeeded.
  let writeError=null;
  try{
   await request("PUT",endpoint,{message:"Record 2027 cutover revision "+next.revision,branch:STATE_BRANCH,sha:before.blobSha,content:bytes.toString("base64")});
  }catch(error){writeError=error;}
  const after=await read();
  if(after.blobSha===wanted&&after.ledger.revision===next.revision)
   return {...after,reconciled:writeError!==null};
  if(writeError)throw writeError;
  throw new Error("Ledger write readback mismatch");
 }
 return {read,advance};
}
