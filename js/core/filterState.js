// Query/category/date slice. More criteria will be added to the same contract.
import {normaliseSearch} from "./occurrenceIndex.js";
export const categories=Object.freeze(["markets","makers-artisan","art-markets","fairs","exhibitions","pop-ups"]);
const dateKey=(value,year)=>{
  if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value)||!value.startsWith(year+"-"))return false;
  const parsed=new Date(value+"T00:00:00Z");
  return !Number.isNaN(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;
};
const freeze=s=>Object.freeze({...s,categories:Object.freeze([...s.categories])});
export function initialFilterState(year) {
  if(!Number.isInteger(year)||year<1900||year>9999)throw new RangeError("Invalid calendar year");
  return freeze({year,query:"",categories:[],from:null,to:null});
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
    case "clear":return initialFilterState(state.year);
    default:throw new Error("Unknown filter action");
  }
}
export function selectOccurrences(index,state) {
  if(index.year!==state.year)throw new RangeError("Filter year does not match index");
  const terms=normaliseSearch(state.query).split(" ").filter(Boolean);
  return index.occurrences.filter(o=>
    (!state.from||o.date>=state.from)&&(!state.to||o.date<=state.to)&&
    (!state.categories.length||state.categories.includes(o.event.category))&&
    terms.every(term=>o.searchText.includes(term)));
}
// Only owned non-sensitive query parameters are modified; preserve other
// parameters and existing month/Today fragments when integrating the UI.
export function readFilterUrl(year,search) {
  let state=initialFilterState(year);
  const p=new URLSearchParams(search);
  state=reduceFilters(state,{type:"query",value:p.get("q")??""});
  state=reduceFilters(state,{type:"categories",value:p.getAll("cat").filter(c=>categories.includes(c))});
  const from=p.get("from"),to=p.get("to");
  try {state=checkedDates(state,from,to);}catch {/* Ignore invalid/reversed URL ranges as a pair. */}
  return state;
}
export function writeFilterUrl(state,search="") {
  const p=new URLSearchParams(search);
  for(const key of ["q","cat","from","to"])p.delete(key);
  if(state.query.trim())p.set("q",state.query);
  for(const c of state.categories)p.append("cat",c);
  if(state.from)p.set("from",state.from);
  if(state.to)p.set("to",state.to);
  return p.toString();
}
