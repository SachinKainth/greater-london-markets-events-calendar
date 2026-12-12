import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {createDirectEmailJournal} from "../scripts/ci/cutoverDirectEmailJournal.js";
const key="calendar-2027:1:succeeded",first={key,fingerprint:"a".repeat(64),firstAttemptAt:1000},receipt={...first,providerId:"12345678-abcd-4321-abcd-123456789abc"};
function fixture(){
 const files=new Map();let puts=0,lost=false,missing=false;
 const fetchImpl=async(url,opts)=>{
  const path=url.split("/contents/")[1].split("?")[0];
  const response=(data,status=200)=>({ok:status<300,status,json:async()=>data});
  if(opts.method==="GET")return files.has(path)?response(files.get(path)):response({},404);
  puts++;const body=JSON.parse(opts.body);
  expect(body.branch).toBe("ops/calendar-2027-cutover-state");expect(body.sha).toBeUndefined();
  if(missing)return response({},404);
  if(files.has(path))return response({},409);
  const bytes=Buffer.from(body.content,"base64");
  files.set(path,{path,type:"file",encoding:"base64",content:body.content,size:bytes.length,sha:createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")});
  if(lost)throw Error("lost acknowledgement");
  return response({},201);
 };
 return {journal:()=>createDirectEmailJournal({token:"test",fetchImpl,delay:async()=>{}}),files,puts:()=>puts,lost:v=>{lost=v;},missing:v=>{missing=v;}};
}
test("restart preserves first reservation and accepted receipt without rewriting",async()=>{
 const f=fixture();await expect(f.journal().reserve(first)).resolves.toEqual(first);
 await expect(f.journal().reserve({...first,firstAttemptAt:2000})).resolves.toEqual(first);
 await expect(f.journal().accept(receipt)).resolves.toEqual(receipt);
 await expect(f.journal().reserve({...first,firstAttemptAt:9999})).resolves.toEqual(receipt);
 await expect(f.journal().accept(receipt)).resolves.toEqual(receipt);expect(f.puts()).toBe(2);
});
test("reconcile lost reserve and acceptance acknowledgements without another write",async()=>{
 const f=fixture();f.lost(true);await expect(f.journal().reserve(first)).resolves.toEqual(first);await expect(f.journal().accept(receipt)).resolves.toEqual(receipt);expect(f.puts()).toBe(2);
});
test("missing state branch or uncertain write blocks sending",async()=>{
 const f=fixture();f.missing(true);await expect(f.journal().reserve(first)).rejects.toThrow("write uncertain");expect(f.puts()).toBe(1);
});
test("conflicting fingerprints and receipts rejected",async()=>{
 const f=fixture();await f.journal().reserve(first);await expect(f.journal().reserve({...first,fingerprint:"b".repeat(64)})).rejects.toThrow("Conflicting");
 await expect(f.journal().accept({...receipt,firstAttemptAt:2000})).rejects.toThrow("conflicting");
 await f.journal().accept(receipt);await expect(f.journal().accept({...receipt,providerId:"22345678-abcd-4321-abcd-123456789abc"})).rejects.toThrow("Conflicting");expect(f.puts()).toBe(2);
});
test("corrupt or orphaned record fails closed",async()=>{
 const f=fixture();await f.journal().reserve(first);await f.journal().accept(receipt);
 const path=[...f.files.keys()].find(p=>p.endsWith(".reserved.json"));const saved=f.files.get(path);f.files.set(path,{...saved,sha:"0".repeat(40)});
 await expect(f.journal().reserve(first)).rejects.toThrow("integrity");f.files.delete(path);await expect(f.journal().reserve(first)).rejects.toThrow("Orphaned");expect(f.puts()).toBe(2);
});
