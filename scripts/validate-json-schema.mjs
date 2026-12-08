// Independent portable JSON Schema validation; build/CI only.
import process from "node:process";
import {createRequire} from "node:module";
import {readFileSync,readdirSync} from "node:fs";
import {resolve} from "node:path";
import {parseStrictJson} from "./validation/strictJson.js";
import assert from "node:assert/strict";
const tools=process.env.CALENDAR_SCHEMA_TOOLS;
if(!tools)throw new Error("Set CALENDAR_SCHEMA_TOOLS to the directory containing Ajv 8 (see README).");
const require=createRequire(resolve(tools,"package.json"));
const Ajv2020=require("ajv/dist/2020").default;
const ajv=new Ajv2020({allErrors:true,strict:true,strictRequired:false});
const read=path=>parseStrictJson(readFileSync(path,"utf8"),path);
const root=resolve(process.cwd(),"data");
const catalogSchema=read(resolve(root,"schemas/event-catalog.schema.json"));
ajv.addSchema(catalogSchema);
const catalog=ajv.getSchema(catalogSchema.$id);
const annual=ajv.compile(read(resolve(root,"schemas/annual-calendar.schema.json")));
const holiday=ajv.compile(read(resolve(root,"schemas/holiday-review.schema.json")));
function verify(validate,value,path){
 if(!validate(value))throw new Error(path+": "+ajv.errorsText(validate.errors,{separator:"; ",dataVar:"data"}));
}
verify(catalog,read(resolve(root,"event-catalog.json")),"event-catalog.json");
const years=readdirSync(root,{withFileTypes:true}).filter(e=>e.isDirectory()&&/^\d{4}$/.test(e.name)).map(e=>e.name).sort();
assert(years.length>0,"No canonical annual folders");
for(const year of years){
 const folder=resolve(root,year),schedule=read(resolve(folder,"calendar.json"));
 verify(annual,schedule,year+"/calendar.json");assert.equal(schedule.year,Number(year));
 if(readdirSync(folder).includes("holiday-review.json"))verify(holiday,read(resolve(folder,"holiday-review.json")),year+"/holiday-review.json");
}
// Negative controls prove schemas are enforced, not merely parsed.
const valid={year:2027,status:"provisional",individualEvents:[],monthlyEvents:[],weeklyEvents:[]};
assert(annual(valid));
assert(annual({...valid,individualEvents:[{eventId:"sample",date:"2027-06-01",sessionId:"morning",overrides:{time:null,admission:null,geography:null,appendDateToLink:false}}],monthlyEvents:[{eventId:"sample",sunday:1,exclude:{months:[1]}}],normalSchedules:[{eventId:"sample",days:{"0":{opens:"10:00",closes:"16:00"},"1":null,"2":{variable:true}},hoursByDate:{"2027-12-25":null}}]}),"Valid explicit/legacy/normal structures must be accepted");
assert(catalog({sample:{name:"Sample",class:"market",category:"markets",overridesByMonth:{"12":{time:null,link:null}}}}),"Valid shared override must be accepted");
assert(holiday(["sample","another"]),"Valid unique review IDs must be accepted");
assert(!annual({...valid,individualEvents:[{eventId:"sample"}]}));
assert(!annual({...valid,normalSchedules:[{eventId:"sample",days:{"9":null}}]}));
assert(!annual({...valid,holidayReviewEventIds:[]}));
assert(!annual({...valid,individualEvents:[{eventId:"sample",date:"2027-01-01",overrides:{name:7}}]}));
assert(!catalog({sample:{name:"Sample",class:"market",category:"not-a-category"}}));
assert(!catalog({sample:{name:"Sample",class:"market",category:"markets",overridesByMonth:{"13":{name:"bad"}}}}));
assert(!holiday(["sample","sample"]));
console.log("JSON Schema validation passed for catalogue and years "+years.join(", ")+"; four positive controls accepted and seven negative controls rejected.");
