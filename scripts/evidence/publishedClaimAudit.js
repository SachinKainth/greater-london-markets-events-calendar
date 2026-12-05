// Audit the live 2027 data through the same resolver used by the public UI.
import {getEventsForDate} from "../../js/core/eventEngine.js";
import {formatDate} from "../../js/core/dateUtils.js";
import {calendarData} from "../../js/data/2027/calendar.js";
import {readFileSync,readdirSync} from "node:fs";
import {join} from "node:path";
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==="object"?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
const same=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
const key=r=>JSON.stringify(canonical([r.productionId,r.scope,r.field,r.value]));
const unique=xs=>[...new Set(xs)].sort();
export function publishedClaimInventory(data=calendarData){
 if(data.year!==2027)throw Error("Expected live 2027 calendar");
 const ids=unique([...data.individualEvents,...data.normalSchedules,...data.monthlyEvents,...data.weeklyEvents].map(e=>e.eventId));
 const days=Array.from({length:365},(_,i)=>new Date(2027,0,i+1,12));
 const groups=new Map(),counts={explicit:0,normal:0,legacy:0};
 const add=(productionId,scope,field,value,dates)=>{
  if(value===null||value===undefined||value==="")return;
  const row={productionId,scope,field,value},k=key(row);
  if(!groups.has(k))groups.set(k,{...row,dates:[]});
  groups.get(k).dates.push(...dates);
 };
 for(const id of ids){
  // Isolate one identity, preserving explicit-vs-normal precedence and all overrides.
  const subset={...data,individualEvents:data.individualEvents.filter(e=>e.eventId===id),normalSchedules:data.normalSchedules.filter(e=>e.eventId===id),monthlyEvents:data.monthlyEvents.filter(e=>e.eventId===id),weeklyEvents:data.weeklyEvents.filter(e=>e.eventId===id)};
  const datesByScope={explicit:[],normal:[],legacy:[]};
  for(const date of days){
   const day=formatDate(date),explicit=subset.individualEvents.some(e=>e.date===day);
   const events=getEventsForDate(date,subset);
   for(const e of events){
    const scope=e.scheduleStatus==="normal"?"normal":explicit?"explicit":"legacy";
    counts[scope]++;datesByScope[scope].push(day);
    for(const [field,value] of [["name",e.name],["venue",e.location],["hours",e.time],["visitorLink",e.link],["category",e.category]])add(id,scope,field,value,[day]);
   }
  }
  if(datesByScope.explicit.length)add(id,"explicit","dates",unique(datesByScope.explicit),datesByScope.explicit);
  for(const rule of subset.normalSchedules){
   const dates=datesByScope.normal;
   const pattern={weekdays:Object.keys(rule.days).map(Number).sort((a,b)=>a-b)};
   for(const k of ["ordinal","ordinals","fortnightlyAnchor"])if(rule[k]!==undefined)pattern[k]=rule[k];
   add(id,"normal","recurrence",pattern,dates);
   if(rule.from||rule.until)add(id,"normal","bounds",{from:rule.from??null,until:rule.until??null},dates);
   if(rule.exclude)add(id,"normal","exclusions",rule.exclude,dates);
   if(rule.hoursByDate)add(id,"normal","exceptionHours",rule.hoursByDate,dates);
  }
  // Any reintroduced legacy rule must be audited, never silently ignored.
  for(const rule of [...subset.monthlyEvents,...subset.weeklyEvents])add(id,"legacy","legacyRule",rule,datesByScope.legacy);
 }
 return {year:2027,identities:ids.length,renderedOccurrences:counts,claims:[...groups.values()].map(r=>({...r,dates:unique(r.dates),claimKey:key(r)})).sort((a,b)=>a.claimKey.localeCompare(b.claimKey))};
}
export function readPublishedChecks(root){
 const folder=join(root,"docs/research/evidence/2027/published-verification");
 return readdirSync(folder).filter(n=>n.endsWith(".json")).sort().map(n=>JSON.parse(readFileSync(join(folder,n),"utf8")));
}
export function auditPublishedClaims(inventory,batches){
 const claims=new Map(inventory.claims.map(r=>[r.claimKey,r])),observations=new Map(),checks=new Map();
 for(const b of batches){
  if(b.year!==2027||b.schemaVersion!==1)throw Error("Invalid published check schema");
  for(const o of b.observations){
   if(!o.id||observations.has(o.id)||o.sourceId!=="source:"+o.url||!/^https?:\/\//.test(o.url)||!/^\d{4}-\d{2}-\d{2}$/.test(o.consultedOn)||!o.publisher||!o.locator||!o.facts||!o.outcome)throw Error("Invalid published observation "+o.id);
   observations.set(o.id,o);
  }
  for(const c of b.checks){
   const k=key(c),row=claims.get(k);
   if(!row||checks.has(k)||!["supported","disputed","not-established","editorial-classification"].includes(c.status)||!c.rationale||!c.observationIds?.length||!c.observationIds.every(id=>observations.has(id)))throw Error("Invalid or stale published check "+k);
   // Explicit editions must be listed exactly; a normal pattern is not a date confirmation.
   if(c.scope==="explicit"&&!same(c.dates,row.dates))throw Error("Explicit scope mismatch "+k);
   if(c.scope==="normal"&&c.scopeBasis!=="standing-pattern-not-confirmed-dates")throw Error("Missing normal scope qualification "+k);
   if(c.status==="supported"&&!c.observationIds.every(id=>observations.get(id).outcome==="retrieved-page-text"))throw Error("Unretrieved source used as confirmation "+k);
   if(c.status==="editorial-classification"&&c.field!=="category")throw Error("Not a classification "+k);
   checks.set(k,c);
  }
 }
 const rows=inventory.claims.map(r=>({...r,verification:checks.get(r.claimKey)??null,status:checks.get(r.claimKey)?.status??"unreviewed"}));
 const byStatus={},byField={};
 for(const r of rows){byStatus[r.status]=(byStatus[r.status]??0)+1;byField[r.field]??={};byField[r.field][r.status]=(byField[r.field][r.status]??0)+1;}
 const outstanding=rows.filter(r=>!["supported","editorial-classification"].includes(r.status));
 return {summary:{year:2027,identities:inventory.identities,renderedOccurrences:inventory.renderedOccurrences,totalClaims:rows.length,byStatus,byField,outstanding:outstanding.length,observations:observations.size,complete:outstanding.length===0},rows,outstanding};
}
