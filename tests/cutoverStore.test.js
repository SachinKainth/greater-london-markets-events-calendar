import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {createCutoverStore,STATE_BRANCH,STATE_PATH} from "../scripts/ci/cutoverStore.js";
const initial=()=>({schemaVersion:1,release:"calendar-2027",revision:0,history:[]});
const transition=(l,e)=>({...l,revision:l.revision+1,history:[...l.history,e]});
const digest=b=>createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");
const file=ledger=>{
 const b=Buffer.from(JSON.stringify(ledger,null,2)+"\n");
 return {type:"file",path:STATE_PATH,encoding:"base64",content:b.toString("base64"),size:b.length,sha:digest(b)};
};
function fake(mode="normal"){
 let stored=file(initial());
 const calls=[];
 const fetchImpl=async(url,options)=>{
  calls.push({url,method:options.method,body:options.body?JSON.parse(options.body):null});
  const reply=(status,data)=>({ok:status>=200&&status<300,status,json:async()=>data});
  if(options.method==="GET"){
   if(mode==="missing")return reply(404,{});
   if(mode==="corrupt")return reply(200,{...stored,sha:"a".repeat(40)});
   return reply(200,stored);
  }
  const body=JSON.parse(options.body);
  if(mode==="conflict"||body.sha!==stored.sha)return reply(409,{});
  const bytes=Buffer.from(body.content,"base64");
  if(mode!=="no-write")stored={...stored,sha:digest(bytes),content:body.content,size:bytes.length};
  if(mode==="lost-response")throw new Error("secret transport detail");
  return reply(200,{});
 };
 return {store:createCutoverStore({token:"test",fetchImpl}),calls};
}
test("advance exact prior blob and read back committed state on dedicated branch",async()=>{
 const {store,calls}=fake(),before=await store.read();
 const result=await store.advance({expectedBlobSha:before.blobSha,expectedRevision:0,event:"baseline",transition});
 expect(result.ledger).toEqual({...initial(),revision:1,history:["baseline"]});
 expect(result.reconciled).toBe(false);
 const write=calls.find(c=>c.method==="PUT");
 expect(write.body).toMatchObject({branch:STATE_BRANCH,sha:before.blobSha});
 expect(write.url).toContain("/contents/"+STATE_PATH);
 expect(calls.at(-1).method).toBe("GET");
});
test.each(["missing","corrupt"])("fails closed on %s ledger; never creates replacement",async mode=>{
 const {store,calls}=fake(mode);
 await expect(store.read()).rejects.toThrow(mode==="missing"?"HTTP 404":"integrity");
 expect(calls.every(c=>c.method==="GET")).toBe(true);
});
test("stale revision or blob rejects before PUT",async()=>{
 const {store,calls}=fake(),before=await store.read();
 await expect(store.advance({expectedBlobSha:before.blobSha,expectedRevision:1,event:"x",transition})).rejects.toThrow("Stale");
 await expect(store.advance({expectedBlobSha:"a".repeat(40),expectedRevision:0,event:"x",transition})).rejects.toThrow("Stale");
 expect(calls.every(c=>c.method==="GET")).toBe(true);
});
test("lost response reconciles exact intended bytes, without second PUT",async()=>{
 const {store,calls}=fake("lost-response"),before=await store.read();
 const result=await store.advance({expectedBlobSha:before.blobSha,expectedRevision:0,event:"x",transition});
 expect(result.reconciled).toBe(true);
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(1);
});
test.each([["conflict","HTTP 409"],["no-write","readback mismatch"]])("reject %s without blind retries",async(mode,error)=>{
 const {store,calls}=fake(mode),before=await store.read();
 await expect(store.advance({expectedBlobSha:before.blobSha,expectedRevision:0,event:"x",transition})).rejects.toThrow(error);
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(1);
});
test("invalid revision transition cannot write",async()=>{
 const {store,calls}=fake(),before=await store.read();
 await expect(store.advance({expectedBlobSha:before.blobSha,expectedRevision:0,event:"x",transition:l=>l})).rejects.toThrow("exactly one revision");
 expect(calls.every(c=>c.method==="GET")).toBe(true);
});
