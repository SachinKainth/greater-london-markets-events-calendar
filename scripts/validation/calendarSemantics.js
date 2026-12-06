// Offline, non-mutating review diagnostics using the actual calendar resolver.
// Only run after structural validation succeeds.
import {getEventsForDate,getNormalScheduleEvents,getRecurringEvents} from "../../js/core/eventEngine.js";
import {formatDate} from "../../js/core/dateUtils.js";

const normalise = text => (text??"").normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().replace(/&/g," and ").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const words = text => new Set(normalise(text).split(" ").filter(w=>w && !["the","and","at","in","of","a","market","fair","festival","london"].includes(w)));
function similarName(a,b) {
  const aa=words(a),bb=words(b);
  const common=[...aa].filter(w=>bb.has(w)).length;
  return common>0 && common/Math.max(aa.size,bb.size)>=0.6;
}
function linkKey(value) {
  if (!value) return null;
  try {
    const u=new URL(value);
    for (const k of [...u.searchParams.keys()]) if (/^(utm_.*|aff|fbclid|gclid)$/i.test(k)) u.searchParams.delete(k);
    u.searchParams.sort();
    u.hash="";
    return u.hostname.toLowerCase().replace(/^www\./,"")+u.pathname.replace(/\/+$/,"")+u.search;
  } catch {return null;}
}
function specificLink(value) {
  if (!value) return false;
  try {
    return /\/(?:e|events?|tickets?|whats-on|event-details)\/[^/]+/i.test(new URL(value).pathname);
  } catch {return false;}
}
function disjoint(a,b) {
  // Only plain complete intervals prove non-overlap; qualified session text
  // may describe a wider programme or priority entry and stays ambiguous.
  const plain=/^(\d{2}:\d{2})[–—-](\d{2}:\d{2})$/;
  const aa=plain.exec(a??""),bb=plain.exec(b??"");
  return aa && bb && (aa[2]<=bb[1] || bb[2]<=aa[1]);
}
function match(a,b) {
  if (a.eventId===b.eventId || !normalise(a.event.location) ||
      normalise(a.event.location)!==normalise(b.event.location) || disjoint(a.event.time,b.event.time)) return null;
  const an=normalise(a.event.name),bn=normalise(b.event.name);
  const al=linkKey(a.event.link),bl=linkKey(b.event.link);
  if (an && an===bn) return "same normalised name and venue";
  if (al && al===bl && specificLink(a.event.link)) return "same event-specific visitor URL and venue";
  if (al && al===bl && similarName(a.event.name,b.event.name)) return "similar name and same visitor URL and venue";
  return null;
}
function scoped(data,group,rule) {
  const copy={...data,individualEvents:[],normalSchedules:[],monthlyEvents:[],weeklyEvents:[]};
  copy[group]=[rule];
  // Normal rules must retain explicit precedence for the same identity.
  if (group==="normalSchedules") copy.individualEvents=data.individualEvents.filter(e=>e.eventId===rule.eventId);
  return copy;
}
function render(data,group,rule,date) {
  const s=scoped(data,group,rule);
  if (group==="normalSchedules") return getNormalScheduleEvents(date,s);
  if (group==="individualEvents") return getEventsForDate(date,s);
  return getRecurringEvents(date,s);
}
function allDays(year) {
  const days=[];
  for(let d=new Date(year,0,1,12);d.getFullYear()===year;d=new Date(year,d.getMonth(),d.getDate()+1,12)) days.push(d);
  return days;
}
const atDate=key=>new Date(key+"T12:00:00");
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

export function reviewCalendarSemantics(data) {
  const errors=[],warnings=[],byDate=new Map(),pairs=new Map(),days=allDays(data.year);
  const warn=(eventId,field,message,details={})=>warnings.push({year:data.year,eventId,field,message,...details});
  for(const group of ["individualEvents","monthlyEvents","weeklyEvents","normalSchedules"]) {
    for(const [index,rule] of (data[group]??[]).entries()) {
      const path=group+"["+index+"]";
      const dates=group==="individualEvents"?[atDate(rule.date)]:days;
      let missingLocationReported=false;
      for(const date of dates) {
        const key=formatDate(date);
        for(const event of render(data,group,rule,date)) {
          if(!missingLocationReported && (typeof event.location!=="string" || !event.location.trim())) {
            errors.push({year:data.year,eventId:rule.eventId,field:path+".resolved.location",message:"Rendered occurrence requires a venue",date:key});
            missingLocationReported=true;
          }
          if(!byDate.has(key)) byDate.set(key,[]);
          byDate.get(key).push({eventId:rule.eventId,group,event});
        }
      }
      // Compare single exclusions with the real resolver rather than merely
      // matching a weekday. Bounds, ordinals and explicit precedence matter.
      for(const key of new Set(rule.exclude?.dates??[])) {
        const revised={...rule,exclude:{...rule.exclude,dates:rule.exclude.dates.filter(d=>d!==key)}};
        if(same(render(data,group,rule,atDate(key)),render(data,group,revised,atDate(key))))
          warn(rule.eventId,path+".exclude.dates","Date exclusion has no effect on resolved occurrences",{date:key});
      }
      for(const month of new Set(rule.exclude?.months??[])) {
        const revised={...rule,exclude:{...rule.exclude,months:rule.exclude.months.filter(m=>m!==month)}};
        if(!days.some(d=>d.getMonth()+1===month && !same(render(data,group,rule,d),render(data,group,revised,d))))
          warn(rule.eventId,path+".exclude.months","Month exclusion has no effect on resolved occurrences",{month});
      }
      for(const field of ["overridesByDate","hoursByDate"]) {
        for(const key of Object.keys(rule[field]??{})) {
          const date=atDate(key),actual=render(data,group,rule,date);
          const revised={...rule,[field]:Object.fromEntries(Object.entries(rule[field]).filter(([k])=>k!==key))};
          if(!actual.length) warn(rule.eventId,path+"."+field,"Date override targets no rendered occurrence",{date:key});
          else if(same(actual,render(data,group,revised,date))) warn(rule.eventId,path+"."+field,"Date override does not change resolved occurrence",{date:key});
        }
      }
    }
  }
  for(const [date,entries] of byDate) {
    const venues=new Map();
    for(const e of entries) {
      const venue=normalise(e.event.location);
      if(!venue) continue;
      if(!venues.has(venue)) venues.set(venue,[]);
      venues.get(venue).push(e);
    }
    for(const candidates of venues.values()) for(let i=0;i<candidates.length;i++) for(let j=i+1;j<candidates.length;j++) {
      const a=candidates[i],b=candidates[j],reason=match(a,b);
      if(!reason) continue;
      const ids=[a.eventId,b.eventId].sort(),key=ids.join("|");
      if(!pairs.has(key)) pairs.set(key,{ids,reasons:new Set(),dates:new Set(),names:[a.event.name,b.event.name],venue:a.event.location});
      const p=pairs.get(key);p.reasons.add(reason);p.dates.add(date);
    }
  }
  for(const [key,p] of [...pairs.entries()].sort(([a],[b])=>a.localeCompare(b))) {
    const dates=[...p.dates].sort();
    warn(key,"possibleDuplicate","Possible duplicate: "+p.names.join(" / ")+" at "+p.venue+" ("+[...p.reasons].sort().join("; ")+")",
      {eventIds:p.ids,dateCount:dates.length,dates});
  }
  return {errors,warnings};
}
