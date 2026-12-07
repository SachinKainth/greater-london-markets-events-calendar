// Framework-independent, per-year index. Does not render or change schedules.
import {getEventsForDate,getScheduleExceptionReviews} from "./eventEngine.js";
import {formatDate} from "./dateUtils.js";
import {resolvedGeography} from "./geographyFilter.js";
import {boroughName} from "./boroughs.js";

export function normaliseSearch(value) {
  return typeof value==="string" ? value.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().trim().replace(/\s+/g," ") : "";
}
function immutableCopy(value) {
  if(Array.isArray(value))return Object.freeze(value.map(immutableCopy));
  if(value!==null&&typeof value==="object")return Object.freeze(Object.fromEntries(Object.entries(value).map(([k,v])=>[k,immutableCopy(v)])));
  return value;
}
export function occurrenceKey(eventId,date,kind,sessionId=null) {
  if(typeof eventId!=="string"||!eventId.trim())throw new TypeError("Invalid event identity");
  if(sessionId!==null&&(typeof sessionId!=="string"||!sessionId.trim()))throw new TypeError("Invalid session identity");
  return JSON.stringify([eventId,date,kind,sessionId]);
}
export function buildOccurrenceIndex(calendarData) {
  const year=calendarData.year;
  if(!Number.isInteger(year)||year<1900||year>9999)throw new RangeError("Invalid calendar year");
  const occurrences=[],byId=new Map(),byDate=new Map(),reviewByDate=new Map();
  for(let d=new Date(year,0,1,12);d.getFullYear()===year;d=new Date(year,d.getMonth(),d.getDate()+1,12)) {
    const date=formatDate(d),day=[];
    for(const resolved of getEventsForDate(d,calendarData,true)) {
      const {eventId,kind,sessionId,event}=resolved;
      const id=occurrenceKey(eventId,date,kind,sessionId);
      if(byId.has(id))throw new Error("Ambiguous occurrence identity: "+id+"; provide distinct source session IDs");
      const entry=Object.freeze({id,eventId,date,kind,sessionId,event:immutableCopy(event),
        searchText:normaliseSearch([event.name,event.location,event.organiser,boroughName(resolvedGeography(event).boroughId),event.neighbourhood].filter(v=>typeof v==="string").join(" "))});
      day.push(entry);occurrences.push(entry);byId.set(id,entry);
    }
    byDate.set(date,Object.freeze(day));
    const review=getScheduleExceptionReviews(d,calendarData);
    if(review.length)reviewByDate.set(date,immutableCopy(review));
  }
  const empty=Object.freeze([]);
  return Object.freeze({year,occurrences:Object.freeze(occurrences),
    getById:id=>byId.get(id),
    getByDate:date=>byDate.get(date)??empty,
    getReviews:date=>reviewByDate.get(date)??empty});
}
