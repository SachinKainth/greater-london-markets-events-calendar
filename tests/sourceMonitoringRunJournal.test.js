/** @jest-environment node */
import {mkdtemp,rm,writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {newMonitoringRunJournal,replayMonitoringRunJournal,appendMonitoringRunCheckpoint,initializeMonitoringRunJournal,createMonitoringRunJournal} from "../scripts/evidence/sourceMonitoringRunJournal.js";
const sourceId="source:https://example.org/events",at=Date.parse("2026-12-23T12:00:00Z");
const start=(runId="one")=>({type:"run-started",runId,at,decisions:[{sourceId,dueAt:at,lastReservationAt:null,reason:"selected"}]});
const event=(type,extra={})=>({runId:"one",at,type,...extra});
const intent=event("source-started",{sourceId});
const finish=event("source-finished",{sourceId,status:"recorded",observationId:"monitoring:"+"a".repeat(64),retrieval:"success",content:"unchanged"});
const terminal=event("run-finished",{recorded:1,skipped:0});
const append=appendMonitoringRunCheckpoint;
let dir,path;
beforeEach(async()=>{dir=await mkdtemp(join(tmpdir(),"monitoring-run-journal-"));path=join(dir,"runs.json");});
afterEach(async()=>rm(dir,{recursive:true,force:true}));
test("durable execution and reused run identity survive restart",async()=>{
 await initializeMonitoringRunJournal(path);
 const journal=createMonitoringRunJournal(path);
 expect(await journal.recordCheckpoint(start())).toBe(false);
 await journal.withRunLease(async()=>{
  for(const e of [start(),intent,finish,terminal])expect(await journal.recordCheckpoint(e)).toBe(true);
  return {runId:"one"};
 });
 const restarted=createMonitoringRunJournal(path);
 expect(replayMonitoringRunJournal(await restarted.read())[0]).toMatchObject({runId:"one",status:"finished",outcomes:[finish]});
 await expect(restarted.withRunLease(()=>restarted.recordCheckpoint(start()))).rejects.toThrow("already started");
 await expect(initializeMonitoringRunJournal(path)).rejects.toMatchObject({code:"EEXIST"});
});
test("interruption blocks new runs until explicit reconciliation, never replays old ID",async()=>{
 await initializeMonitoringRunJournal(path);
 const journal=createMonitoringRunJournal(path);
 await expect(journal.withRunLease(async()=>{
  await journal.recordCheckpoint(start());await journal.recordCheckpoint(intent);throw Error("simulated crash");
 })).rejects.toThrow("simulated crash");
 const restarted=createMonitoringRunJournal(path);
 const work=jest.fn();
 await expect(restarted.withRunLease(work)).rejects.toThrow("Unresolved");
 expect(work).not.toHaveBeenCalled();
 await expect(restarted.reconcile({runId:"one",at,evidenceDigest:"bad"})).rejects.toThrow("reconciliation");
 expect(await restarted.reconcile({runId:"one",at,evidenceDigest:"b".repeat(64)})).toBe(true);
 expect(replayMonitoringRunJournal(await restarted.read())[0]).toMatchObject({status:"reconciled",activeSource:sourceId});
 await expect(restarted.withRunLease(()=>restarted.recordCheckpoint(start()))).rejects.toThrow("already started");
});
test("stale or concurrent lock is never removed automatically",async()=>{
 await initializeMonitoringRunJournal(path);
 const journal=createMonitoringRunJournal(path),other=createMonitoringRunJournal(path);
 await journal.withRunLease(async()=>{
  await expect(other.withRunLease(jest.fn())).rejects.toMatchObject({code:"EEXIST"});
  for(const e of [start(),intent,finish,terminal])await journal.recordCheckpoint(e);
  return {runId:"one"};
 });
 await writeFile(path+".run.lock","");
 await expect(other.withRunLease(jest.fn())).rejects.toMatchObject({code:"EEXIST"});
});
test("rejects corrupt journal, missing state, invalid source order and false terminal summaries",async()=>{
 const journal=createMonitoringRunJournal(path);
 await expect(journal.withRunLease(jest.fn())).rejects.toMatchObject({code:"ENOENT"});
 const state=append(newMonitoringRunJournal(),start());
 expect(()=>append(state,finish)).toThrow("completion");
 expect(()=>append(state,terminal)).toThrow("Incomplete");
 expect(()=>append(state,{...intent,sourceId:"source:https://example.net/"})).toThrow("intent");
 expect(()=>append(state,{...intent,at:at-1})).toThrow("chronology");
 await writeFile(path,JSON.stringify({...state,checksum:"bad"}));
 await expect(journal.withRunLease(jest.fn())).rejects.toThrow("Invalid run journal");
});
test("records skipped candidates and preserves failed run until reconciliation",()=>{
 let state=append(newMonitoringRunJournal(),start());
 state=append(state,event("source-skipped",{sourceId,status:"skipped",reason:"disabled"}));
 state=append(state,event("run-finished",{recorded:0,skipped:1}));
 expect(replayMonitoringRunJournal(state)[0].status).toBe("finished");
 state=append(newMonitoringRunJournal(),start());
 state=append(state,intent);
 state=append(state,event("run-failed",{sourceId,reason:"source-execution-unconfirmed"}));
 expect(()=>append(state,start("two"))).toThrow("unresolved");
 expect(replayMonitoringRunJournal(state)[0].status).toBe("failed");
});

test("run journal accepts reordered exact keys and rejects missing and extra fields",()=>{
 const reordered=Object.fromEntries(Object.entries(start()).reverse());
 expect(replayMonitoringRunJournal(append(newMonitoringRunJournal(),reordered))[0].selected).toEqual([sourceId]);
 const {decisions,...missing}=start();
 expect(()=>append(newMonitoringRunJournal(),missing)).toThrow("Invalid run selection");
 expect(()=>append(newMonitoringRunJournal(),{...start(),extra:decisions})).toThrow("Invalid run selection");
});
test("single-pass selection keeps distinct schema, duplicate, maximum and due-time guards",()=>{
 const decision=start().decisions[0];
 const selections=decisions=>append(newMonitoringRunJournal(),{...start(),decisions});
 expect(()=>selections([{...decision,extra:"unexpected"}])).toThrow("Invalid run selection");
 expect(()=>selections([decision,decision])).toThrow("Invalid run selection");
 expect(()=>selections([{...decision,dueAt:at+1}])).toThrow("Invalid selected sources");
 expect(()=>selections(Array.from({length:5},(_,i)=>({...decision,sourceId:sourceId+i})))).toThrow("Invalid selected sources");
 const selected=Array.from({length:4},(_,i)=>({...decision,sourceId:sourceId+i}));
 const candidate={...decision,sourceId:sourceId+"/manual",dueAt:at+1,reason:"manual-only"};
 const state=selections([...selected,candidate]);
 expect(replayMonitoringRunJournal(state)[0].selected).toEqual(selected.map(d=>d.sourceId));
});
test("mixed terminal outcome counts remain independently verified",()=>{
 const secondSource=sourceId+"/second";
 const s={...start(),decisions:[...start().decisions,{...start().decisions[0],sourceId:secondSource}]};
 let state=append(newMonitoringRunJournal(),s);
 state=append(state,intent);
 state=append(state,finish);
 state=append(state,event("source-skipped",{sourceId:secondSource,status:"skipped",reason:"disabled"}));
 expect(()=>append(state,event("run-finished",{recorded:2,skipped:0}))).toThrow("Incomplete run summary");
 const completed=append(state,event("run-finished",{recorded:1,skipped:1}));
 expect(replayMonitoringRunJournal(completed)[0]).toMatchObject({status:"finished",selected:[sourceId,secondSource]});
});
