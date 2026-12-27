/** @jest-environment node */
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {createSharedMonitoringStore,newSharedMonitoringState,MONITORING_STATE_BRANCH,createSharedRequestAccounting,createSharedProviderJournal,createSharedMonitoringLease} from "../scripts/evidence/sourceMonitoringSharedStore.js";
const digest=b=>createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");
import {ISOLATED_MONITORING_DRILL_REPOSITORY} from "../scripts/evidence/sourceMonitoringStorageTarget.js";
const at="2026-12-23T12:00:00.000Z";
const event={reviewId:"monitoring-review:"+"a".repeat(64),at,type:"reserve",value:"b".repeat(64)};
const file=(kind,state)=>{
 const b=Buffer.from(JSON.stringify(state)+"\n");
 return {type:"file",path:"source-monitoring-state/"+kind+".json",encoding:"base64",content:b.toString("base64"),size:b.length,sha:digest(b)};
};
function fixture({kind="reviews",mode="normal",drillBranch=null}={}){
 let stored=file(kind,newSharedMonitoringState(kind)),prior,lag=0;
 const calls=[],delays=[];
 const reply=(status,data)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json"}});
 const fetchImpl=async(url,opts)=>{
  const body=opts.body?JSON.parse(opts.body):null;
  calls.push({url,method:opts.method,body});
  if(opts.method==="GET"){
   if(mode==="missing")return reply(404,{});
   if(mode==="corrupt")return reply(200,{...stored,sha:"0".repeat(40)});
   if(mode==="wrong-path")return reply(200,{...stored,path:"cutover-state/2027.json"});
   if(lag>0){lag--;return reply(200,prior);}
   return reply(200,stored);
  }
  if(body.sha!==stored.sha||mode==="conflict")return reply(409,{});
  if(mode==="lost"){prior=stored;lag=2;}
  if(mode!=="no-write"){
   const bytes=Buffer.from(body.content,"base64");
   stored={...stored,content:body.content,size:bytes.length,sha:digest(bytes)};
  }
  if(mode==="lost")throw Error("private detail");
  return reply(200,{});
 };
 const options={kind,token:"synthetic-token",drillBranch,fetchImpl,delay:async ms=>{delays.push(ms);}};
 return {store:createSharedMonitoringStore(options),options,calls,delays};
}
const advance=(store,before,e=event)=>store.advance({expectedBlobSha:before.blobSha,expectedRevision:before.state.journal.revision,event:e});
test("writes only the isolated branch and exact canonical review transition",async()=>{
 const {store,options,calls}=fixture();
 const before=await store.read(),after=await advance(store,before);
 expect(after.state.journal.events).toEqual([event]);
 expect(after.state.mutationId).toMatch(/^[a-f0-9-]{36}$/);
 expect(calls.find(c=>c.method==="PUT").body).toMatchObject({branch:MONITORING_STATE_BRANCH,sha:before.blobSha});
 expect(calls.every(c=>c.url.includes("/contents/source-monitoring-state/reviews.json"))).toBe(true);
 expect((await createSharedMonitoringStore(options).read()).state).toEqual(after.state);
});
test("run journal uses existing replay rules and isolated drill namespace",async()=>{
 const branch="ops/source-monitoring-storage-drill-123-1",{store,calls}=fixture({kind:"runs",drillBranch:branch});
 const before=await store.read();
 const e={type:"run-started",runId:"fixture",at:Date.parse(at),decisions:[]};
 expect((await advance(store,before,e)).state.journal.events).toEqual([e]);
 expect(calls.find(c=>c.method==="PUT").body.branch).toBe(branch);
 expect(calls.filter(c=>c.method==="GET").every(c=>c.url.endsWith("?ref="+encodeURIComponent(branch)))).toBe(true);
});
test("lost successful response reconciles exact mutation after bounded reads, never a second PUT",async()=>{
 const {store,calls,delays}=fixture({mode:"lost"}),before=await store.read();
 expect((await advance(store,before)).reconciled).toBe(true);
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(1);
 expect(delays).toEqual([250,500]);
});
test.each(["missing","corrupt","wrong-path"])("invalid or missing state (%s) never initializes or writes",async mode=>{
 const {store,calls}=fixture({mode});
 await expect(store.read()).rejects.toThrow();
 expect(calls.every(c=>c.method==="GET")).toBe(true);
});
test.each(["conflict","no-write"])("unconfirmed write (%s) never blindly retries",async mode=>{
 const {store,calls,delays}=fixture({mode}),before=await store.read();
 await expect(advance(store,before)).rejects.toThrow("unconfirmed");
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(1);
 expect(delays).toEqual([250,500,1000,2000]);
});
test("stale or invalid transition cannot write",async()=>{
 const {store,calls}=fixture(),before=await store.read();
 await expect(advance(store,{...before,blobSha:"0".repeat(40)})).rejects.toThrow("Stale");
 await expect(advance(store,before,{...event,type:"accepted"})).rejects.toThrow("Unknown");
 expect(calls.every(c=>c.method==="GET")).toBe(true);
});
test("even identical concurrent transitions have exactly one confirmed writer",async()=>{
 const {store,options,calls}=fixture(),before=await store.read();
 const other=createSharedMonitoringStore(options);
 const results=await Promise.allSettled([advance(store,before),advance(other,before)]);
 expect(results.filter(r=>r.status==="fulfilled")).toHaveLength(1);
 expect(results.filter(r=>r.status==="rejected")).toHaveLength(1);
 expect((await store.read()).state.journal.revision).toBe(1);
 expect(calls.filter(c=>c.method==="PUT").length).toBeLessThanOrEqual(2);
});
test("reject cutover, main and arbitrary file or branch scopes",()=>{
 const {options}=fixture();
 for(const drillBranch of ["main","ops/calendar-2027-cutover-state",MONITORING_STATE_BRANCH,"ops/source-monitoring-storage-drill-1-1/other"])expect(()=>createSharedMonitoringStore({...options,drillBranch})).toThrow("branch");
 expect(()=>createSharedMonitoringStore({...options,kind:"../cutover-state/2027"})).toThrow("kind");
});

const reservation={runId:"fixture",reservationId:"fixture:0",sourceId:"source:https://example.org/",hostname:"example.org",kind:"robots",at:1000};
const providerReservation={key:"source-monitoring:"+"a".repeat(64),fingerprint:"b".repeat(64),firstAttemptAt:1000};
const providerReceipt={...providerReservation,providerId:"12345678-abcd-4321-abcd-123456789abc"};
test("shared request accounting charges exactly one durable reservation, even across instances",async()=>{
 const {options,calls}=fixture({kind:"requests"});
 const ledger=createSharedRequestAccounting(options),before=await ledger.read();
 const after=await ledger.reserve({expectedBlobSha:before.blobSha,expectedRevision:before.revision,reservation});
 expect(after.rows).toEqual([reservation]);
 expect(after.revision).toBe(1);
 expect(await createSharedRequestAccounting(options).read()).toEqual(after);
 await expect(ledger.reserve({expectedBlobSha:before.blobSha,expectedRevision:before.revision,reservation})).rejects.toThrow("Stale");
 await expect(ledger.reserve({expectedBlobSha:after.blobSha,expectedRevision:after.revision,reservation})).rejects.toThrow("ledger");
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(1);
});
test("request reservation with lost response is confirmed by exact readback only",async()=>{
 const {options,calls}=fixture({kind:"requests",mode:"lost"});
 const ledger=createSharedRequestAccounting(options),before=await ledger.read();
 expect((await ledger.reserve({expectedBlobSha:before.blobSha,expectedRevision:before.revision,reservation})).rows).toEqual([reservation]);
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(1);
});
test("provider reservation and accepted receipt persist across independent clients; replay is read-only",async()=>{
 const {options,calls,store}=fixture({kind:"provider"});
 const first=createSharedProviderJournal(options);
 expect(await first.reserve(providerReservation)).toEqual(providerReservation);
 const second=createSharedProviderJournal(options);
 expect(await second.reserve({...providerReservation,firstAttemptAt:2000})).toEqual(providerReservation);
 expect(await second.accept(providerReceipt)).toEqual(providerReceipt);
 expect(await createSharedProviderJournal(options).reserve(providerReservation)).toEqual(providerReceipt);
 expect(await first.accept(providerReceipt)).toEqual(providerReceipt);
 expect((await store.read()).state.journal.revision).toBe(2);
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(2);
 expect(calls.every(c=>c.url.includes("/contents/source-monitoring-state/provider.json"))).toBe(true);
});
test("provider conflicts and unconfirmed writes cannot authorize a send",async()=>{
 const {options,calls}=fixture({kind:"provider"});
 const journal=createSharedProviderJournal(options);
 await expect(journal.accept(providerReceipt)).rejects.toThrow("Missing");
 await journal.reserve(providerReservation);
 await expect(journal.reserve({...providerReservation,fingerprint:"c".repeat(64)})).rejects.toThrow("Conflicting");
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(1);
 const failed=fixture({kind:"provider",mode:"no-write"});
 await expect(createSharedProviderJournal(failed.options).reserve(providerReservation)).rejects.toThrow("unconfirmed");
 expect(failed.calls.filter(c=>c.method==="PUT")).toHaveLength(1);
});

test("shared lease spans awaited work and rejects a competing runner",async()=>{
 const {options,store,calls}=fixture({kind:"lease"});
 const first=createSharedMonitoringLease({...options,holder:"workflow:1",clock:()=>1000});
 const second=createSharedMonitoringLease({...options,holder:"workflow:2",clock:()=>1000});
 let expired;
 const result=await first.withLease(async guard=>{
  expired=guard.assertOwned;
  await guard.assertOwned();
  const rival=jest.fn();
  await expect(second.withLease(rival)).rejects.toThrow("already held");
  expect(rival).not.toHaveBeenCalled();
  return "done";
 });
 expect(result).toBe("done");
 await expect(expired()).rejects.toThrow("no longer active");
 expect((await store.read()).state.journal.events.map(e=>e.type)).toEqual(["acquire","release"]);
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(2);
 expect(await second.withLease(async()=>"next")).toBe("next");
});
test("failed or interrupted operation leaves lease held across instances",async()=>{
 const {options,store}=fixture({kind:"lease"});
 const first=createSharedMonitoringLease({...options,holder:"workflow:1",clock:()=>1000});
 await expect(first.withLease(async()=>{throw Error("fixture failure");})).rejects.toThrow("fixture failure");
 const rival=jest.fn();
 const second=createSharedMonitoringLease({...options,holder:"workflow:2",clock:()=>1000+86400000});
 await expect(second.withLease(rival)).rejects.toThrow("already held");
 expect(rival).not.toHaveBeenCalled();
 expect((await store.read()).state.journal.events.map(e=>e.type)).toEqual(["acquire"]);
});
test("uncertain acquisition never invokes work",async()=>{
 const {options,calls}=fixture({kind:"lease",mode:"no-write"});
 const lease=createSharedMonitoringLease({...options,holder:"workflow:1",clock:()=>1000});
 const work=jest.fn();
 await expect(lease.withLease(work)).rejects.toThrow("unconfirmed");
 expect(work).not.toHaveBeenCalled();
 expect(calls.filter(c=>c.method==="PUT")).toHaveLength(1);
});
test("ownership changed by explicit reconciliation fails closed before release",async()=>{
 const {options,store}=fixture({kind:"lease"});
 const lease=createSharedMonitoringLease({...options,holder:"workflow:1",clock:()=>1000});
 await expect(lease.withLease(async guard=>{
  const current=await store.read();
  await advance(store,current,{type:"reconcile",holder:"workflow:1",leaseId:guard.leaseId,at:1000,evidenceDigest:"a".repeat(64)});
  await guard.assertOwned();
 })).rejects.toThrow("ownership unconfirmed");
 expect((await store.read()).state.journal.events.map(e=>e.type)).toEqual(["acquire","reconcile"]);
});

test("separate repository is restricted to explicitly named drill branches only",async()=>{
 const {options,calls}=fixture();
 const branch="ops/source-monitoring-storage-drill-123-1";
 expect(()=>createSharedMonitoringStore({...options,drillRepository:ISOLATED_MONITORING_DRILL_REPOSITORY})).toThrow("repository or branch");
 expect(()=>createSharedMonitoringStore({...options,drillBranch:branch,drillRepository:"other/repository"})).toThrow("repository or branch");
 expect(calls).toHaveLength(0);
 const store=createSharedMonitoringStore({...options,drillBranch:branch,drillRepository:ISOLATED_MONITORING_DRILL_REPOSITORY});
 const before=await store.read();await advance(store,before);
 expect(calls.every(c=>c.url.startsWith("https://api.github.com/repos/"+ISOLATED_MONITORING_DRILL_REPOSITORY+"/contents/"))).toBe(true);
 expect(calls.find(c=>c.method==="PUT").body.branch).toBe(branch);
});

test("recovery reads exact bytes twice and reuses only the fully validated snapshot",async()=>{
 const f=fixture({kind:"requests"});
 await createSharedRequestAccounting(f.options).reserve({
  expectedBlobSha:(await f.store.read()).blobSha,expectedRevision:0,reservation
 });
 f.calls.length=0;
 const snapshot=await f.store.readForRecovery();
 expect(snapshot.validatedJournal).toEqual([reservation]);
 expect(snapshot.state.journal.revision).toBe(1);
 await snapshot.confirmUnchanged();
 expect(f.calls.map(c=>c.method)).toEqual(["GET","GET"]);
});

test.each(["changed","same-revision","bad-sha","bad-path","missing"])("recovery confirmation rejects %s second read",async mode=>{
 const kind="reviews",state=newSharedMonitoringState(kind),initial=file(kind,state);
 let reads=0;
 const fetchImpl=async()=>{
  if(++reads===1)return new Response(JSON.stringify(initial));
  if(mode==="missing")return new Response("{}",{status:404});
  let response;
  if(mode==="changed"){
   const updated={...state,mutationId:"12345678-abcd-4321-abcd-123456789abc"};
   // A changed blob is unsafe regardless of its journal semantics.
   response=file(kind,updated);
  }else if(mode==="same-revision"){
   const bytes=Buffer.from(JSON.stringify(state,null,2)+"\n");
   response={...initial,content:bytes.toString("base64"),size:bytes.length,sha:digest(bytes)};
  }else if(mode==="bad-sha"){
   response={...initial,sha:"0".repeat(40)};
  }else response={...initial,path:"source-monitoring-state/lease.json"};
  return new Response(JSON.stringify(response));
 };
 const store=createSharedMonitoringStore({kind,token:"synthetic-token",fetchImpl});
 const snapshot=await store.readForRecovery();
 await expect(snapshot.confirmUnchanged()).rejects.toThrow();
 expect(reads).toBe(2);
});

test("recovery confirms identical verified bytes despite a differently wrapped Base64 response",async()=>{
 const kind="reviews",initial=file(kind,newSharedMonitoringState(kind));
 let reads=0;
 const fetchImpl=async()=>{
  const body=++reads===1?initial:{...initial,content:initial.content.match(/.{1,12}/g).join("\n")};
  return new Response(JSON.stringify(body));
 };
 const snapshot=await createSharedMonitoringStore({kind,token:"synthetic-token",fetchImpl}).readForRecovery();
 await snapshot.confirmUnchanged();
 expect(reads).toBe(2);
});
test("same claimed SHA and size do not permit different encoded bytes",async()=>{
 const kind="reviews",initial=file(kind,newSharedMonitoringState(kind));
 let reads=0;
 const fetchImpl=async()=>{
  const body=++reads===1?initial:{...initial,content:(initial.content[0]==="A"?"B":"A")+initial.content.slice(1)};
  return new Response(JSON.stringify(body));
 };
 const snapshot=await createSharedMonitoringStore({kind,token:"synthetic-token",fetchImpl}).readForRecovery();
 await expect(snapshot.confirmUnchanged()).rejects.toThrow("integrity mismatch");
 expect(reads).toBe(2);
});
function responseChunks(chunks){
 return new Response(new ReadableStream({start(controller){
  for(const chunk of chunks)controller.enqueue(chunk);
  controller.close();
 }}));
}
test("bounded response decoder preserves UTF-8 code points split across chunks",async()=>{
 const kind="reviews",initial=file(kind,newSharedMonitoringState(kind));
 const body=Buffer.from(JSON.stringify({...initial,name:"evidence 😊"}));
 const split=body.indexOf(Buffer.from("😊"));
 const fetchImpl=async()=>responseChunks([body.subarray(0,split+1),body.subarray(split+1,split+3),body.subarray(split+3)]);
 const store=createSharedMonitoringStore({kind,token:"synthetic-token",fetchImpl});
 expect((await store.read()).state).toEqual(newSharedMonitoringState(kind));
});
test.each(["invalid UTF-8","truncated UTF-8","oversized"])("bounded response decoder fails closed on %s",async mode=>{
 const kind="reviews",initial=file(kind,newSharedMonitoringState(kind));
 const prefix=Buffer.from(JSON.stringify(initial).slice(0,-1)+',"name":"');
 const suffix=Buffer.from('"}');
 const chunks=mode==="invalid UTF-8"?[prefix,Buffer.from([255]),suffix]:
  mode==="truncated UTF-8"?[prefix,Buffer.from([0xf0,0x9f,0x98])]:
   [prefix,Buffer.alloc(1024*1024,65),suffix];
 const store=createSharedMonitoringStore({kind,token:"synthetic-token",fetchImpl:async()=>responseChunks(chunks)});
 await expect(store.read()).rejects.toThrow(mode==="oversized"?"response exceeds limit":undefined);
});

test("recovery accepts equivalent JSON serialization after an independent bounded read",async()=>{
 const kind="reviews",initial=file(kind,newSharedMonitoringState(kind));
 let reads=0;
 const fetchImpl=async()=>{
  const text=++reads===1?JSON.stringify(initial):JSON.stringify({...initial,name:"updated metadata"},null,2);
  const bytes=Buffer.from(text);
  return responseChunks([bytes.subarray(0,17),bytes.subarray(17)]);
 };
 const snapshot=await createSharedMonitoringStore({kind,token:"synthetic-token",fetchImpl}).readForRecovery();
 await snapshot.confirmUnchanged();
 expect(reads).toBe(2);
});
test.each(["invalid JSON","invalid UTF-8","truncated UTF-8","oversized"])("recovery confirmation still rejects %s after a valid first response",async mode=>{
 const kind="reviews",initial=file(kind,newSharedMonitoringState(kind)),text=JSON.stringify(initial);
 const prefix=Buffer.from(text.slice(0,-1)+',"name":"');
 let reads=0;
 const fetchImpl=async()=>{
  if(++reads===1)return new Response(text);
  const chunks=mode==="invalid JSON"?[Buffer.from(text+"!")]:
   mode==="invalid UTF-8"?[prefix,Buffer.from([255]),Buffer.from('"}')]:
   mode==="truncated UTF-8"?[prefix,Buffer.from([0xf0,0x9f,0x98])]:
   [prefix,Buffer.alloc(1024*1024,65),Buffer.from('"}')];
  return responseChunks(chunks);
 };
 const snapshot=await createSharedMonitoringStore({kind,token:"synthetic-token",fetchImpl}).readForRecovery();
 await expect(snapshot.confirmUnchanged()).rejects.toThrow(mode==="oversized"?"response exceeds limit":undefined);
 expect(reads).toBe(2);
});
