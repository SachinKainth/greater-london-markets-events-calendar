// Shared query/category/date/admission/geography state.
import {normaliseSearch} from "./occurrenceIndex.js";
import {isBoroughId} from "./boroughs.js";
import {defaultGeographyFilter,normaliseGeographyFilter,matchGeography} from "./geographyFilter.js";
import {admissionStatuses,defaultAdmissionFilter,normaliseAdmissionFilter,matchAdmission} from "./admissionFilter.js";
export const categories=Object.freeze(["markets","makers-artisan","art-markets","fairs","exhibitions","pop-ups"]);
const dateKey=(value,year)=>{
  if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value)||!value.startsWith(year+"-"))return false;
  const parsed=new Date(value+"T00:00:00Z");
  return !Number.isNaN(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;
};
const freeze=s=>Object.freeze({...s,categories:Object.freeze([...s.categories])});
export function initialFilterState(year) {
  if(!Number.isInteger(year)||year<1900||year>9999)throw new RangeError("Invalid calendar year");
  return freeze({year,query:"",categories:[],from:null,to:null,admission:defaultAdmissionFilter,geography:defaultGeographyFilter});
}
function checkedDates(state,from,to) {
  if((from!==null&&!dateKey(from,state.year))||(to!==null&&!dateKey(to,state.year))||(from&&to&&from>to))throw new RangeError("Invalid filter date range");
  return freeze({...state,from,to});
}
export function reduceFilters(state,action) {
  switch(action.type) {
    case "query":
      if(typeof action.value!=="string")throw new TypeError("Search query must be text");
      return freeze({...state,query:action.value.slice(0,200)});
    case "categories":
      if(!Array.isArray(action.value)||action.value.some(v=>!categories.includes(v)))throw new RangeError("Unsupported category");
      return freeze({...state,categories:categories.filter(c=>action.value.includes(c))});
    case "dates":return checkedDates(state,action.from??null,action.to??null);
    case "admission":return freeze({...state,admission:normaliseAdmissionFilter(action.value)});
    case "geography":return freeze({...state,geography:normaliseGeographyFilter(action.value)});
    case "clear":return initialFilterState(state.year);
    default:throw new Error("Unknown filter action");
  }
}
// Match detail is retained so calendar/list/map can label possible/unknown
// numeric matches instead of independently reimplementing price rules.
export function selectOccurrenceMatches(index,state) {
  if(index.year!==state.year)throw new RangeError("Filter year does not match index");
  const terms=normaliseSearch(state.query).split(" ").filter(Boolean);
  const candidates=index.occurrences.filter(o=>
    (!state.from||o.date>=state.from)&&(!state.to||o.date<=state.to)&&
    (!state.categories.length||state.categories.includes(o.event.category))&&
    terms.every(term=>o.searchText.includes(term)));
  const matches=[];
  for(const occurrence of candidates) {
    const admission=matchAdmission(occurrence.event.admission,state.admission);
    if(!admission.matches)continue;
    const geography=matchGeography(occurrence.event,state.geography);
    if(geography.matches)matches.push({occurrence,admission,geography});
  }
  return matches;
}
export function selectOccurrences(index,state) {
  return selectOccurrenceMatches(index,state).map(m=>m.occurrence);
}
// Only owned non-sensitive query parameters are modified; preserve other
// parameters and existing month/Today fragments when integrating the UI.
export function readFilterUrl(year,search) {
  let state=initialFilterState(year);
  const p=new URLSearchParams(search);
  state=reduceFilters(state,{type:"query",value:p.get("q")??""});
  state=reduceFilters(state,{type:"categories",value:p.getAll("cat").filter(c=>categories.includes(c))});
  state=reduceFilters(state,{type:"geography",value:{boroughIds:p.getAll("borough").filter(isBoroughId)}});
  const from=p.get("from"),to=p.get("to");
  try {state=checkedDates(state,from,to);}catch {/* Ignore invalid/reversed URL ranges as a pair. */}
  const status=p.get("admission");
  const parseBound=key=>{
    const value=p.get(key);
    if(value===null)return null;
    if(!/^\d+$/.test(value)||!Number.isSafeInteger(Number(value)))throw new RangeError("Invalid URL price");
    return Number(value);
  };
  const safeStatus=admissionStatuses.includes(status)?status:"all";
  try {
    state=reduceFilters(state,{type:"admission",value:{status:safeStatus,minPence:parseBound("minPrice"),maxPence:parseBound("maxPrice"),includeUnknown:p.get("includeUnknownPrice")==="1"}});
  }catch {
    // Keep an otherwise valid status, discard malformed numeric pair.
    state=reduceFilters(state,{type:"admission",value:{status:safeStatus}});
  }
  return state;
}
export function writeFilterUrl(state,search="") {
  const p=new URLSearchParams(search);
  for(const key of ["q","cat","from","to","admission","minPrice","maxPrice","includeUnknownPrice","borough"])p.delete(key);
  if(state.query.trim())p.set("q",state.query);
  for(const c of state.categories)p.append("cat",c);
  if(state.from)p.set("from",state.from);
  if(state.to)p.set("to",state.to);
  const a=state.admission;
  if(a.status!=="all")p.set("admission",a.status);
  if(a.minPence!==null)p.set("minPrice",String(a.minPence));
  if(a.maxPence!==null)p.set("maxPrice",String(a.maxPence));
  if(a.includeUnknown)p.set("includeUnknownPrice","1");
  for(const id of state.geography.boroughIds)p.append("borough",id);
  // Origin coordinates and radius are deliberately transient, never serialized.
  return p.toString();
}
