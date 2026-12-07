// Migration-only snapshot. Keep this compatible with the pre-migration tree.
// Run from the checkout root with Node; output deterministic JSON, no timestamps.
import {createHash} from "node:crypto";
import {writeFileSync} from "node:fs";
import process from "node:process";
import {eventCatalog} from "../js/data/eventCatalog.js";
import {getCalendarData} from "../js/data/index.js";
import {getEventsForDate,getScheduleExceptionReviews} from "../js/core/eventEngine.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {formatDate} from "../js/core/dateUtils.js";
import {publishedClaimInventory,readPublishedChecks,auditPublishedClaims,holidayExclusionImpact} from "./evidence/publishedClaimAudit.js";
import {validateEventData} from "./validation/eventData.js";
import {reviewCalendarSemantics} from "./validation/calendarSemantics.js";

function canonical(value,path="$"){
 if(value===null||typeof value==="string"||typeof value==="boolean")return value;
 if(typeof value==="number"&&Number.isFinite(value))return value;
 if(Array.isArray(value))return Array.from(value,(v,i)=>canonical(v,path+"["+i+"]"));
 if(value&&typeof value==="object"&&Object.getPrototypeOf(value)===Object.prototype){
  return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k],path+"."+k)]));
 }
 throw new TypeError("Non-JSON value at "+path);
}
const encode=v=>JSON.stringify(canonical(v));
const digest=v=>createHash("sha256").update(encode(v)).digest("hex");
const years=[2026,2027];
const datasets=await Promise.all(years.map(getCalendarData));
const details={schemaVersion:1,catalogue:eventCatalog,annual:[],publishedAudit:null};
const manifest={schemaVersion:1,catalogue:{records:Object.keys(eventCatalog).length,sha256:digest(eventCatalog)},annual:[]};
for(const data of datasets){
 const index=buildOccurrenceIndex(data),days=[],counts={explicit:0,normal:0,"legacy-weekly":0,"legacy-monthly":0};
 let reviewCount=0;
 for(let d=new Date(data.year,0,1,12);d.getFullYear()===data.year;d=new Date(data.year,d.getMonth(),d.getDate()+1,12)){
  const date=formatDate(d);
  const resolved=getEventsForDate(d,data,true);
  const reviews=getScheduleExceptionReviews(d,data);
  const occurrences=index.getByDate(date).map(({id,eventId,date,kind,sessionId,event,searchText})=>({id,eventId,date,kind,sessionId,event,searchText}));
  for(const entry of occurrences)counts[entry.kind]++;
  reviewCount+=reviews.length;
  days.push({date,resolved,reviews,occurrences});
 }
 const record={year:data.year,data,days};
 details.annual.push(record);
 manifest.annual.push({year:data.year,rawSha256:digest(data),dayCount:days.length,counts,reviewCount,identityCount:new Set(index.occurrences.map(o=>o.eventId)).size,sha256:digest(record),days:days.map(d=>({date:d.date,sha256:digest(d)}))});
}
const validation=validateEventData(eventCatalog,datasets);
if(!validation.errors.length)for(const data of datasets){
 const result=reviewCalendarSemantics(data);
 validation.errors.push(...result.errors);validation.warnings.push(...result.warnings);
}
const inventory=publishedClaimInventory();
const batches=readPublishedChecks(process.cwd());
const audit=auditPublishedClaims(inventory,batches);
details.publishedAudit={claims:inventory.claims,report:audit,holidayImpact:holidayExclusionImpact(),batches};
details.validation=validation;
manifest.validation={errors:validation.errors.length,warnings:validation.warnings.length,sha256:digest(validation)};
manifest.publishedAudit={summary:audit.summary,claimsSha256:digest(inventory.claims),rowsSha256:digest(audit.rows),retiredSha256:digest(audit.retiredExclusions),batchesSha256:digest(batches),sha256:digest(details.publishedAudit)};
manifest.fullSha256=digest(details);
const out=process.argv[2];
if(!out)throw new Error("Usage: node scripts/data-migration-snapshot.mjs <manifest.json> [details.json]");
writeFileSync(out,JSON.stringify(canonical(manifest),null,2)+"\n");
if(process.argv[3])writeFileSync(process.argv[3],encode(details)+"\n");
console.log("MIGRATION_BASELINE "+JSON.stringify({catalogue:manifest.catalogue,annual:manifest.annual.map(a=>({year:a.year,rawSha256:a.rawSha256,dayCount:a.dayCount,counts:a.counts,reviewCount:a.reviewCount,identityCount:a.identityCount,sha256:a.sha256})),validation:manifest.validation,publishedAudit:manifest.publishedAudit,fullSha256:manifest.fullSha256}));
if(validation.errors.length)process.exitCode=1;
