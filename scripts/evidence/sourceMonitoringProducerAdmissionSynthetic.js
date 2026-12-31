// Offline tests of exact local tree admission and remote metadata-only
// preflight through the real guarded publication transport.
import assert from "node:assert/strict";
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {mkdirSync,mkdtempSync,rmSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {admitProducerInventory,confirmProducerInventory,localProducerAdmission,parseProducerInventory,readProducerInventory,readProducerBlobSeeds,parseProducerBlobBatch} from "./sourceMonitoringProducerAdmission.js";
import {CANONICAL_EVIDENCE_FOLDER} from "./sourceMonitoringSnapshotInventory.js";
import {createMonitoringPublicationReader,validatePublicationBlobSeeds} from "./sourceMonitoringPublicationReader.js";
import {createProducerPublicationBudget} from "./sourceMonitoringProducerBudget.js";
const folder=CANONICAL_EVIDENCE_FOLDER,commit="a".repeat(40),tree="b".repeat(40),blob="c".repeat(40),now=Date.parse("2026-12-30T06:17:00Z");
const permit={commitSha:commit,armedAt:now-1000,stopAt:now+3600000,gets:60,posts:4};
const row=(name,identity=blob,size=2,mode="100644",type="blob")=>mode+" "+type+" "+identity+" "+size+"\t"+folder+name+"\0";
const sample=()=>parseProducerInventory(row("a.json")+row("b.json"));
function admit(inventory=sample(),budget=permit,privateRequestLimit=661){
 return admitProducerInventory({inventory,budget,privateRequestLimit});
}
export async function runSyntheticProducerAdmission(){
 const scenarios=[];
 function passed(name){scenarios.push({scenario:name,status:"passed",externalRequests:0});}
 const root=mkdtempSync(join(tmpdir(),"monitoring-admission-"));
 try{
  const git=(...args)=>execFileSync("git",args,{cwd:root,encoding:"utf8",stdio:["ignore","pipe","pipe"],timeout:15000});
  git("init","-q");mkdirSync(join(root,folder),{recursive:true});
  for(const name of ["b.json","a.json"])writeFileSync(join(root,folder,name),"{}");
  writeFileSync(join(root,folder,"README.md"),"ignored");
  mkdirSync(join(root,"docs/architecture"),{recursive:true});
  writeFileSync(join(root,"docs/architecture/source-monitoring-pilot.json"),JSON.stringify({schemaVersion:1,enabled:true,approvedForNetwork:true,hostedPilotWindow:{firstSlot:now,slotCount:8,publicationGets:60,publicationPosts:4,privateRequests:661}}));
  git("add",".");git("-c","user.name=Admission fixture","-c","user.email=fixture@example.org","commit","-qm","fixture");
  const actual=git("rev-parse","HEAD").trim(),inventory=readProducerInventory({root,commitSha:actual});
  assert.equal(inventory.bytes,4);assert.equal(inventory.uniqueBlobs,1);
  assert.deepEqual(inventory.files.map(f=>f.path),[folder+"a.json",folder+"b.json"]);
  assert.throws(()=>readProducerInventory({root,commitSha:commit}),/checkout mismatch/);
  const env={GITHUB_ACTIONS:"true",GITHUB_REPOSITORY:"SachinKainth/greater-london-markets-events-calendar",GITHUB_REPOSITORY_ID:"1187438579",GITHUB_REF:"refs/heads/main",GITHUB_WORKFLOW_REF:"SachinKainth/greater-london-markets-events-calendar/.github/workflows/source-monitoring.yml@refs/heads/main",GITHUB_WORKFLOW_SHA:actual,GITHUB_RUN_ID:"123",GITHUB_SHA:actual,GITHUB_EVENT_NAME:"schedule",GITHUB_RUN_ATTEMPT:"1",SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED:"true",SOURCE_MONITORING_PRODUCER_BUDGET_JSON:JSON.stringify({...permit,commitSha:actual}),SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID:"987654321",SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT:"661"};
  Object.defineProperty(env,"SOURCE_MONITORING_PUBLICATION_TOKEN",{get(){throw Error("credential accessed");}});
  Object.defineProperty(env,"SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN",{get(){throw Error("credential accessed");}});
  assert.equal(localProducerAdmission({env,root,now}).reservedPrivateRequests,661);
  // A working-tree edit cannot widen or replace the reviewed config.
  writeFileSync(join(root,"docs/architecture/source-monitoring-pilot.json"),"{}");
  assert.equal(localProducerAdmission({env,root,now}).reservedPrivateRequests,661);passed("exact-committed-pilot-window");
  // Read immutable committed objects, not a mutable working-tree replacement.
  writeFileSync(join(root,folder,"a.json"),"different working tree");
  assert.deepEqual(readProducerInventory({root,commitSha:actual}),inventory);
  passed("exact-local-git-tree");
  const seeds=readProducerBlobSeeds({root,commitSha:actual,inventory});
  assert.equal(seeds.length,1);assert.equal(seeds[0].bytes.toString(),"{}");
  assert.equal(seeds[0].sha,inventory.files[0].sha);
  assert.throws(()=>readProducerBlobSeeds({root,commitSha:actual,inventory:{...inventory,bytes:5}}),/inventory mismatch/);
  assert.throws(()=>readProducerBlobSeeds({root,commitSha:commit,inventory}),/checkout mismatch/);
  passed("exact-local-immutable-blob-not-working-tree");
  const {sha,bytes}=seeds[0],wire=Buffer.concat([Buffer.from(sha+" blob 2\n"),bytes,Buffer.from("\n")]);
  assert.deepEqual(parseProducerBlobBatch(wire,inventory),seeds);
  for(const [name,input,error] of [
   ["missing",Buffer.from(sha+" missing\n"),/blob header/],
   ["wrong-type",Buffer.concat([Buffer.from(sha+" tree 2\n"),bytes,Buffer.from("\n")]),/blob header/],
   ["truncated",wire.subarray(0,-1),/Incomplete local Git blob/],
   ["extra",Buffer.concat([wire,Buffer.from("extra")]),/Unexpected local Git blob data/],
   ["corrupt",Buffer.concat([Buffer.from(sha+" blob 2\n[]\n")]),/integrity mismatch/]
  ]){
   assert.throws(()=>parseProducerBlobBatch(input,inventory),error);passed("local-blob-batch-"+name);
  }
  for(const [name,input,error] of [
   ["incomplete",[],/Incomplete publication blob seeds/],
   ["unknown-hash",[{sha:"f".repeat(40),bytes}],/inventory mismatch/],
   ["wrong-size",[{sha,bytes:Buffer.from("[] ")}],/inventory mismatch/],
   ["wrong-digest",[{sha,bytes:Buffer.from("[]")}],/integrity mismatch/]
  ]){
   assert.throws(()=>validatePublicationBlobSeeds(input,inventory),error);passed("blob-seed-"+name);
  }
  const invalid=Buffer.from([255]),invalidHash=createHash("sha1").update("blob 1\0").update(invalid).digest("hex");
  assert.throws(()=>validatePublicationBlobSeeds([{sha:invalidHash,bytes:invalid}]),/Invalid publication blob seed JSON/);passed("blob-seed-invalid-utf8");
  assert.throws(()=>validatePublicationBlobSeeds([seeds[0],seeds[0]]),/Invalid publication blob seed/);passed("blob-seed-duplicate");
  assert.throws(()=>createMonitoringPublicationReader({token:"fixture",seedBlobs:seeds}),/require a bounded cache/);passed("blob-seed-requires-bounded-cache");
 }finally{rmSync(root,{recursive:true,force:true});}
 const initial=admit();assert.equal(initial.minimumPublicationGets,60);assert.equal(initial.reservedPrivateRequests,661);passed("duplicate-blobs-counted-once");
 assert.throws(()=>admit(sample(),{...permit,gets:59}),/cannot cover single-source lifecycle/);passed("publication-cap-short");
 assert.throws(()=>admit(sample(),{...permit,posts:3}),/cannot cover single-source lifecycle/);passed("publication-write-cap-short");
 assert.throws(()=>admit(sample(),permit,660),/cannot cover publication envelope/);passed("private-cap-short");
 assert.throws(()=>admit(sample(),{...permit,gets:1000,posts:8},1000),/cannot cover publication envelope/);passed("impossible-reviewed-envelope");
 assert.throws(()=>admit(parseProducerInventory(Array.from({length:1000},(_,i)=>row(i+".json",i.toString(16).padStart(40,"0"))).join("")),{...permit,gets:1000,posts:4},1000),/cannot cover single-source lifecycle/);passed("1000-unique-cold-snapshot");
 for(const [name,input,problem] of [
  ["nested-path",row("nested/a.json"),/Invalid canonical blob/],
  ["symlink",row("a.json",blob,2,"120000"),/Invalid canonical blob/],
  ["json-tree",row("a.json",blob,"-","040000","tree"),/Invalid canonical blob/],
  ["duplicate-path",row("a.json")+row("a.json"),/Invalid canonical blob/],
  ["inconsistent-size",row("a.json")+row("b.json",blob,3),/Inconsistent canonical blob size/],
  ["invalid-git-output",row("a.json").slice(0,-1),/Invalid local Git inventory/],
  ["file-limit",Array.from({length:1001},(_,i)=>row(i+".json")).join(""),/file limit/],
  ["individual-byte-limit",row("a.json",blob,2*1024*1024+1),/Invalid canonical blob/],
  ["total-byte-limit",Array.from({length:17},(_,i)=>row(i+".json",blob,2*1024*1024)).join(""),/producer byte limit/]
 ]){
  assert.throws(()=>parseProducerInventory(input),problem);passed(name);
 }
 assert.equal(parseProducerInventory(Array.from({length:16},(_,i)=>row(i+".json",blob,2*1024*1024)).join("")).bytes,32*1024*1024);passed("exact-total-byte-limit");
 for(const problem of ["none","mismatch","moved","truncated","quota"]){
  const paths=[],entries=sample().files.map(file=>({...file,type:"blob"}));
  const guard=createProducerPublicationBudget({budget:permit,privateRequestLimit:661,token:"fixture",clock:()=>now,fetchImpl:async(url,init)=>{
   assert.equal(init.method,"GET");assert.equal(new Headers(init.headers).get("authorization"),"Bearer fixture");
   const path=url.split("/greater-london-markets-events-calendar")[1];paths.push(path);
   const payload=path==="/git/ref/heads/main"?{ref:"refs/heads/main",object:{type:"commit",sha:problem==="moved"&&paths.length===4?tree:commit}}:
    path==="/git/commits/"+commit?{sha:commit,tree:{sha:tree}}:
    path==="/git/trees/"+tree+"?recursive=1"?{sha:tree,truncated:problem==="truncated",tree:problem==="mismatch"?entries.map(file=>({...file,sha:tree})):entries}:null;
   assert.ok(payload,"No blobs or unrelated endpoints may be read");
   return new Response(JSON.stringify(payload),{status:200,headers:{"x-ratelimit-resource":"core","x-ratelimit-limit":"5000","x-ratelimit-remaining":problem==="quota"?"0":"4500","x-ratelimit-reset":String(now/1000+3600)}});
  }});
  const reader=createMonitoringPublicationReader({token:"fixture",fetchImpl:guard.fetchImpl});
  const check=()=>confirmProducerInventory({reader,commitSha:commit,inventory:sample()});
  if(problem==="none")await check();
  else await assert.rejects(check,problem==="mismatch"?/inventory mismatch/:problem==="moved"?/main head changed/:problem==="truncated"?/Incomplete Git tree/:/capacity unavailable/);
  assert.equal(paths.length,problem==="quota"?1:["truncated","mismatch"].includes(problem)?3:4);
  assert.equal(guard.counters().posts,0);assert.equal(guard.counters().gets,paths.length);
  scenarios.push({scenario:"remote-"+problem,status:"passed",publicationGets:paths.length,privateCalls:0,externalRequests:0});
 }
 return scenarios;
}
