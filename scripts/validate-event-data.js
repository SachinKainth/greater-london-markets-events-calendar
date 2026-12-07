import process from "node:process";
import {readdirSync,readFileSync} from "node:fs";
import {parseStrictJson} from "./validation/strictJson.js";
import {eventCatalog} from "../js/data/eventCatalog.js";
import {getCalendarData} from "../js/data/index.js";
import {validateEventData} from "./validation/eventData.js";
import {reviewCalendarSemantics} from "./validation/calendarSemantics.js";

// Detect repeated keys in the canonical source before accepting imported data.
const rawCatalog=parseStrictJson(readFileSync(new URL("../data/event-catalog.json",import.meta.url),"utf8"),"data/event-catalog.json");
if(JSON.stringify(rawCatalog)!==JSON.stringify(eventCatalog))throw new Error("Catalogue adapter differs from canonical JSON");
const years=readdirSync(new URL("../data/",import.meta.url),{withFileTypes:true})
  .filter(entry=>entry.isDirectory() && /^\d{4}$/.test(entry.name))
  .map(entry=>Number(entry.name)).sort((a,b)=>a-b);
if (!years.length) throw new Error("No annual datasets found");
const calendars=await Promise.all(years.map(getCalendarData));
// All canonical annual sources now live under data/. Check strict JSON before
// semantic validation, including optional separately generated review metadata.
for(const calendar of calendars){
  const folder="../data/"+calendar.year+"/";
  const read=name=>parseStrictJson(readFileSync(new URL(folder+name,import.meta.url),"utf8"),folder+name);
  const raw=read("calendar.json");
  const files=readdirSync(new URL(folder,import.meta.url));
  if(files.includes("holiday-review.json")){
    if(Object.hasOwn(raw,"holidayReviewEventIds"))throw new Error("Duplicate review metadata source for "+calendar.year);
    raw.holidayReviewEventIds=read("holiday-review.json");
  }
  // Compare recursively sorted object keys, preserving array order.
  const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==="object"?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
  if(JSON.stringify(canonical(raw))!==JSON.stringify(canonical(calendar)))throw new Error("Annual adapter differs from canonical JSON for "+calendar.year);
}
const result=validateEventData(eventCatalog,calendars);
if (!result.errors.length) for (const calendar of calendars) {
  const resolved=reviewCalendarSemantics(calendar);
  result.errors.push(...resolved.errors);
  result.warnings.push(...resolved.warnings);
}
for(const [severity,issues] of [["ERROR",result.errors],["WARNING",result.warnings]]) {
  for(const issue of issues) process.stdout.write(severity+" "+(issue.year??"shared")+" "+(issue.eventId??"(dataset)")+" "+issue.field+": "+issue.message+(issue.date?" ["+issue.date+"]":issue.month?" [month "+issue.month+"]":issue.dates?" ["+issue.dateCount+" shared dates: "+issue.dates.join(", ")+"]":"")+"\n");
}
process.stdout.write("Event data validation: "+years.join(", ")+"; "+result.errors.length+" errors, "+result.warnings.length+" warnings.\n");
if(result.errors.length) process.exitCode=1;
