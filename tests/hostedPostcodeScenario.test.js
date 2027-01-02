/** @jest-environment node */
import assert from "node:assert/strict";
import {verifyEnabledPostcodeScenario} from "../scripts/metadata/hostedPostcodeScenario.js";

const digest="a".repeat(64);
const root="/data/postcodes/snapshots/"+digest+"/";
const subpath="/greater-london-markets-events-calendar"+root;
const point={latitude:51.5,longitude:-0.1};

function fixture(base,{counts=[10,4,2,1],fault=null}={}){
 const requests=[],submitted=[],queries=[],results=[];
 const shard=base+"2026-12-10/SW1A.json";
 let value="",status="",expected,boroughIds=[],miles=5,admission="all";
 const field={
  async fill(text){value=text;},
  async press(key){
   assert.equal(key,"Enter");submitted.push(value);
   if(value==="bad"){
    status="Enter a complete UK postcode";
    if(fault==="invalid request")requests.push(base+"manifest.json");
   }else if(value==="SW1A 1AA"){
    status="Radius applied.";
    requests.push(fault==="wrong manifest"?root+"manifest.json":base+"manifest.json",
     fault==="wrong shard"?root+"2026-12-10/SW1A.json":shard);
   }else{
    assert.equal(value,"BT1 5GS");status="Northern Ireland";
    if(fault==="NI request")requests.push(base+"BT1.json");
   }
  },
  async inputValue(){return value;}
 };
 const locators={
  "#filter-postcode":field,
  "#filter-postcode-status":{async textContent(){return fault==="status text"?"stale":status;}},
  "#filter-radius-miles":{async selectOption(v){miles=Number(v);}},
  "#filter-borough-E09000033":{async check(){boroughIds=["E09000033"];}},
  "#filter-admission":{async selectOption(v){admission=v;}}
 };
 const page={
  locator(selector){assert(locators[selector],selector);return locators[selector];},
  async waitForFunction(fn,arg){
   assert.equal(typeof fn,"function");
   if(typeof arg==="string")assert.equal(arg,status);
   else{assert.deepEqual(arg,expected);results.push(arg.count);}
  },
  async waitForResponse(predicate){
   const response={url:()=>"https://example.invalid"+shard,ok:()=>true,
    json:async()=>({units:{"1AA":fault==="bad coordinates"?[NaN,point.longitude]:[point.latitude,point.longitude]}})};
   assert(predicate(response));return response;
  },
  async evaluate(fn,arg){
   assert.equal(typeof fn,"function");
   if(!arg)return fault==="storage"?1:0;
   assert.deepEqual(arg,{point,miles,boroughIds,admission,year:2027});
   queries.push(arg);expected={count:counts[queries.length-1],normal:0};
   return expected;
  },
  getByRole(role,{name,exact}){
   assert.equal(role,"button");assert.equal(exact,true);
   assert(["Clear postcode radius","Clear all filters"].includes(name));
   return {async click(){
    if(name==="Clear all filters"){
     value="";
     if(fault==="reset request")requests.push(base+"extra.json");
    }
   }};
  },
  url(){return "https://example.invalid/"+(fault==="URL leak"?"?radius=5":"");}
 };
 return {page,requests,submitted,queries,results};
}
function run(f,base,preview){
 return verifyEnabledPostcodeScenario({page:f.page,requests:f.requests,base,year:2027,
  requirePositiveInitialCount:!preview,checkPreviewDetails:preview});
}
for(const [base,preview] of [[root,true],[subpath,false]]){
 test("hosted scenario preserves query sequence and two requests: "+(preview?"root preview":"subpath production"),async()=>{
  const f=fixture(base);
  assert.deepEqual(await run(f,base,preview),{initialCount:10,boroughCount:4,quarterCount:2,freeCount:1});
  assert.deepEqual(f.submitted,["bad","SW1A 1AA","BT1 5GS"]);
  assert.deepEqual(f.queries.map(({miles,boroughIds,admission})=>[miles,boroughIds,admission]),
   [[5,[],"all"],[5,["E09000033"],"all"],[0.25,["E09000033"],"all"],[0.25,["E09000033"],"free"]]);
  assert.deepEqual(f.results,[10,4,2,1]);
  assert.deepEqual(f.requests,[base+"manifest.json",base+"2026-12-10/SW1A.json"]);
 });
}
test("zero initial matches are allowed only by the dedicated preview scenario",async()=>{
 const options={counts:[0,0,0,0]};
 assert.equal((await run(fixture(root,options),root,true)).initialCount,0);
 await assert.rejects(run(fixture(subpath,options),subpath,false),/no matches/);
});
for(const fault of ["invalid request","wrong manifest","wrong shard","bad coordinates","NI request","storage","URL leak"]){
 test("hosted scenario rejects "+fault,async()=>{
  await assert.rejects(run(fixture(subpath,{fault}),subpath,false),{name:"AssertionError"});
 });
}
test("rejects increases in counts under narrower filters",async()=>{
 await assert.rejects(run(fixture(subpath,{counts:[10,4,5,1]}),subpath,false),{name:"AssertionError"});
});
test("dedicated preview retains the extra status and final path assertions",async()=>{
 await assert.rejects(run(fixture(root,{fault:"status text"}),root,true),{name:"AssertionError"});
 await assert.rejects(run(fixture(root,{fault:"reset request"}),root,true),{name:"AssertionError"});
 // The general entrypoint independently enforces the final request count after its extra reset check.
 assert.equal((await run(fixture(subpath,{fault:"status text"}),subpath,false)).initialCount,10);
});
