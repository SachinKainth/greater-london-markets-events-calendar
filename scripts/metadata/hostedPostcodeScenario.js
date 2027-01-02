// Shared enabled-mode scenario for real hosted browser checks. Callers own host, build and gate validation.
import assert from "node:assert/strict";

export async function verifyEnabledPostcodeScenario({page,requests,year,base,requirePositiveInitialCount,checkPreviewDetails}){
 const field=page.locator("#filter-postcode"),radius=page.locator("#filter-radius-miles");
 const status=checkPreviewDetails?page.locator("#filter-postcode-status"):null;
 async function submit(value,message){
  await field.fill(value);await field.press("Enter");
  await page.waitForFunction(t=>document.getElementById("filter-postcode-status")?.textContent.includes(t),message);
  if(status)assert((await status.textContent()).includes(message));
 }
 async function expectMatches(point,miles,boroughIds=[],admission="all"){
  const expected=await page.evaluate(async({point,miles,boroughIds,admission,year})=>{
   const {getCalendarData}=await import("./js/data/index.js");
   const {buildOccurrenceIndex}=await import("./js/core/occurrenceIndex.js");
   const {initialFilterState,reduceFilters,selectOccurrenceMatches}=await import("./js/core/filterState.js");
   const index=buildOccurrenceIndex(await getCalendarData(year));
   let state=reduceFilters(initialFilterState(year),{type:"geography",value:{radius:{origin:point,miles},boroughIds}});
   state=reduceFilters(state,{type:"admission",value:{status:admission}});
   const matches=selectOccurrenceMatches(index,state);
   return {count:matches.length,normal:matches.filter(x=>x.occurrence.kind==="normal").length};
  },{point,miles,boroughIds,admission,year});
  await page.waitForFunction(({count,normal})=>{
   const text=document.getElementById("filterResults")?.textContent??"";
   return count===0?text.startsWith("No matching events"):text.startsWith(count+" matching occurrences — "+(count-normal)+" dated or legacy recurring; "+normal+" usual market patterns");
  },expected);
  return expected.count;
 }
 await submit("bad","Enter a complete UK postcode");assert.deepEqual(requests,[]);
 const shardResponse=page.waitForResponse(res=>new URL(res.url()).pathname.endsWith("/SW1A.json")&&res.ok());
 await submit("SW1A 1AA","Radius applied.");
 const shard=await (await shardResponse).json();
 assert(Array.isArray(shard.units?.["1AA"]));
 const [latitude,longitude]=shard.units["1AA"],point={latitude,longitude};
 assert(Number.isFinite(latitude)&&Number.isFinite(longitude));
 assert.equal(requests.length,2);assert.equal(requests[0],base+"manifest.json");
 assert(requests[1].startsWith(base)&&/\/\d{4}-\d{2}-\d{2}\/SW1A\.json$/.test(requests[1]));
 const initialCount=await expectMatches(point,5);
 if(requirePositiveInitialCount)assert(initialCount>0,"Enabled release has no matches for public reference postcode");
 await page.locator("#filter-borough-E09000033").check();
 const boroughCount=await expectMatches(point,5,["E09000033"]);
 await radius.selectOption("0.25");
 const quarterCount=await expectMatches(point,0.25,["E09000033"]);
 await page.locator("#filter-admission").selectOption("free");
 const freeCount=await expectMatches(point,0.25,["E09000033"],"free");
 assert(freeCount<=quarterCount&&quarterCount<=boroughCount&&boroughCount<=initialCount);
 assert.equal(requests.length,2);
 await page.getByRole("button",{name:"Clear postcode radius",exact:true}).click();
 await submit("BT1 5GS","Northern Ireland");assert.equal(requests.length,2);
 await page.getByRole("button",{name:"Clear all filters",exact:true}).click();
 assert.equal(await field.inputValue(),"");
 if(checkPreviewDetails)assert(requests.every(p=>p===base+"manifest.json"||p===requests[1]));
 assert(!/SW1A|1AA|latitude|radius=/.test(page.url()));
 assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
 return {initialCount,boroughCount,quarterCount,freeCount};
}
