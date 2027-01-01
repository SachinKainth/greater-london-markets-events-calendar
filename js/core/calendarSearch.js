import {buildOccurrenceIndex} from "./occurrenceIndex.js";
import {initialFilterState,readFilterUrl,writeFilterUrl,selectOccurrenceMatches} from "./filterState.js";
import {mountFilterControls} from "./filterControls.js";
import {buildCalendar} from "./calendar.js";
import {resolvedGeography,resolvedBoroughIds} from "./geographyFilter.js";
import {matchAdmission} from "./admissionFilter.js";

export function hasActiveFilters(state){
  const a=state.admission,g=state.geography;
  return Boolean(state.query.trim()||state.categories.length||state.from||state.to||g.boroughIds.length||g.radius||a.status!=="all"||a.minPence!==null||a.maxPence!==null||a.includeUnknown);
}
export function mountCalendarSearch(calendarData,{root,status,coverage,now=()=>new Date(),browser=globalThis.window,postcodeEnabled=false,postcodeLookup,onUrlChange=()=>{}}){
  const radiusEnabled=postcodeEnabled&&typeof postcodeLookup==="function";
  const index=buildOccurrenceIndex(calendarData);
  const known={borough:0,coordinates:0,admission:0};
  for(const entry of index.occurrences){
    const g=resolvedGeography(entry.event);
    if(resolvedBoroughIds(entry.event).length)known.borough++;
    if(g.point)known.coordinates++;
    if(matchAdmission(entry.event.admission).status!=="unknown")known.admission++;
  }
  if(coverage)coverage.textContent="Evidence coverage for "+calendarData.year+" (dated occurrences, including usual patterns): "+known.borough+" of "+index.occurrences.length+" have verified boroughs; "+known.admission+" have verified general admission; "+known.coordinates+" have verified venue coordinates. Missing information is excluded by the corresponding strict filter. "+(radiusEnabled?"Postcode radius uses verified venue points and straight-line distance.":"Postcode search is not enabled.");
  let state=readFilterUrl(index.year,browser.location.search);
  const abort=new browser.AbortController();
  const adapter=mountFilterControls(root,{initialState:state,now,postcodeEnabled:radiusEnabled,postcodeLookup,onChange(next){
    state=next;
    const search=writeFilterUrl(state,browser.location.search);
    browser.history.replaceState(browser.history.state,"",browser.location.pathname+(search?"?"+search:"")+browser.location.hash);
    onUrlChange();
    render();
  }});
  // Results are rendered in their actual calendar dates, not a duplicate list.
  // Offer an explicit jump from the filter summary to the first matched entry.
  const jump=browser.document.createElement("button");
  jump.type="button";jump.className="filter-first-match";jump.textContent="Jump to first matching event";jump.hidden=true;
  status.after(jump);
  let firstMatch=null;
  jump.addEventListener("click",()=>{
    if(!firstMatch)return;
    const day=[...browser.document.querySelectorAll("#calendar .day")].find(node=>node.dataset.date===firstMatch.date);
    if(!day)return;
    const findEntry=()=>[...day.querySelectorAll(".event")].find(node=>node.dataset.occurrenceId===firstMatch.id);
    let entry=findEntry();
    if(!entry&&firstMatch.kind==="normal"){
      const group=day.querySelector(".normal-schedules");
      if(group){
        group.dispatchEvent(new browser.Event("calendar:reveal"));
        entry=findEntry();
      }
    }
    const target=entry??day;
    if(!target.matches("a,button,summary,[tabindex]"))target.tabIndex=-1;
    target.focus({preventScroll:true});target.scrollIntoView?.({block:"nearest"});
  },{signal:abort.signal});
  function render(){
    const active=hasActiveFilters(state),matches=selectOccurrenceMatches(index,state),byDate=new Map();
    const a=state.admission,showAdmission=a.status!=="all"||a.minPence!==null||a.maxPence!==null;
    let normal=0;
    for(const match of matches){
      if(match.occurrence.kind==="normal")normal++;
      const date=match.occurrence.date;
      if(!byDate.has(date))byDate.set(date,[]);
      byDate.get(date).push({...match,showAdmission});
    }
    buildCalendar(calendarData,now(),{index,byDate,showReviews:!active});
    firstMatch=active&&matches.length?matches[0].occurrence:null;
    jump.hidden=!firstMatch;
    const explicit=matches.length-normal;
    status.textContent=matches.length===0?"No matching events. Try clearing filters or broadening your search.":matches.length+" matching occurrences — "+explicit+" dated or legacy recurring; "+normal+" usual market patterns (check before travel).";
    if(active)status.textContent+=" Review-only schedule exceptions are hidden while filtering; clear filters to see them.";
    return matches;
  }
  function restore(){
    state=readFilterUrl(index.year,browser.location.search);
    adapter.setState(state);onUrlChange();render();
  }
  browser.addEventListener("popstate",restore,{signal:abort.signal});
  render();
  // Initial fragments may be parsed before asynchronous annual data arrives.
  const anchor=browser.location.hash.slice(1);
  if(/^(?:today|month(?:[0-9]|1[01]))$/.test(anchor))browser.document.getElementById(anchor)?.scrollIntoView?.();
  return Object.freeze({getState:()=>state,index,clear(){state=initialFilterState(index.year);adapter.setState(state);const search=writeFilterUrl(state,browser.location.search);browser.history.replaceState(browser.history.state,"",browser.location.pathname+(search?"?"+search:"")+browser.location.hash);onUrlChange();render();},dispose(){abort.abort();jump.remove();adapter.dispose();}});
}
