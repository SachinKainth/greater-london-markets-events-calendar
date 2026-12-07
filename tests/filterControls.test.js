import {mountFilterControls} from "../js/core/filterControls.js";
import {initialFilterState,reduceFilters} from "../js/core/filterState.js";
import {shortcutRange} from "../js/core/dateShortcuts.js";
let root,adapter,change;
beforeEach(()=>{
 document.body.innerHTML='<div id="filters"></div>';
 root=document.getElementById("filters");change=jest.fn();
 adapter=mountFilterControls(root,{initialState:initialFilterState(2027),onChange:change,now:()=>new Date(2027,5,15,12)});
});
afterEach(()=>adapter.dispose());
const field=id=>document.getElementById(id);
function set(id,value,type="change"){const node=field(id);node.value=value;node.dispatchEvent(new Event(type,{bubbles:true}));}
function click(label,within=root){const b=[...within.querySelectorAll("button")].find(b=>b.textContent===label);b.click();}
test("search updates immediately without replacing the input or losing focus",()=>{
 const node=field("filter-query");node.focus();set(node.id,"  Art","input");
 expect(adapter.getState().query).toBe("  Art");
 expect(document.activeElement).toBe(node);expect(field(node.id)).toBe(node);
 expect(change).toHaveBeenCalledTimes(1);
});
test("date shortcuts, inclusive custom ranges and invalid ranges",()=>{
 click("This weekend");expect(adapter.getState()).toMatchObject({from:"2027-06-19",to:"2027-06-20"});
 set("filter-to","2027-06-18");expect(adapter.getState().to).toBe("2027-06-20");
 expect(field("filter-date-error").textContent).toContain("previous valid");
 expect(field("filter-to").getAttribute("aria-invalid")).toBe("true");
 click("Next 7 days");expect(adapter.getState()).toMatchObject({from:"2027-06-15",to:"2027-06-21"});
 expect(field("filter-date-error").textContent).toBe("");
 click("Any date");expect(adapter.getState().from).toBeNull();
});
test("date shortcuts clip boundaries and reject unavailable year",()=>{
 expect(shortcutRange(2027,"next7",new Date(2027,11,30))).toEqual({from:"2027-12-30",to:"2027-12-31"});
 expect(shortcutRange(2027,"today",new Date(2026,11,31))).toBeNull();
 expect(shortcutRange(2027,"weekend",new Date(2027,5,20))).toEqual({from:"2027-06-19",to:"2027-06-20"});
 expect(shortcutRange(2027,"next30",new Date(2026,11,25))).toEqual({from:"2027-01-01",to:"2027-01-23"});
 expect(()=>shortcutRange(2027,"bad")).toThrow();
});
test("category and borough selections combine without clearing other groups",()=>{
 field("filter-category-fairs").click();field("filter-borough-E09000009").click();field("filter-borough-E09000007").click();
 expect(adapter.getState().categories).toEqual(["fairs"]);
 expect(adapter.getState().geography.boroughIds).toEqual(["E09000007","E09000009"]);
 const box=field("filter-borough-E09000009").closest("fieldset");
 click("Select all",box);expect(adapter.getState().geography.boroughIds).toHaveLength(33);
 click("Clear selection",box);expect(adapter.getState().geography.boroughIds).toEqual([]);
 expect(adapter.getState().categories).toEqual(["fairs"]);
});
test("exact price, invalid bounds and unknown status",()=>{
 click("£10–£25");expect(adapter.getState().admission).toMatchObject({minPence:1000,maxPence:2500});
 set("filter-max-price","9.99");expect(adapter.getState().admission.maxPence).toBe(2500);
 expect(field("filter-price-error").textContent).toContain("previous valid");
 set("filter-admission","unknown");expect(adapter.getState().admission).toMatchObject({status:"unknown",minPence:null,maxPence:null});
 expect(field("filter-min-price").disabled).toBe(true);
 click("Up to £10");expect(adapter.getState().admission.maxPence).toBe(1000);
 field("filter-include-unknown").click();expect(adapter.getState().admission.includeUnknown).toBe(true);
});
test("external state restoration, clear all, labels and disposal",()=>{
 const s=reduceFilters(initialFilterState(2027),{type:"query",value:"books"});
 adapter.setState(s);expect(field("filter-query").value).toBe("books");
 for(const node of root.querySelectorAll("input,select"))expect(node.labels.length).toBeGreaterThan(0);
 click("Clear all filters");expect(adapter.getState()).toEqual(initialFilterState(2027));
 expect(root.querySelector(".filter-applied").textContent).toBe("No filters applied");
 expect(root.querySelectorAll("input[autocomplete],input[name=postcode]")).toHaveLength(0);
 const old=field("filter-query"),calls=change.mock.calls.length;
 adapter.dispose();old.dispatchEvent(new Event("input",{bubbles:true}));
 expect(root.children).toHaveLength(0);expect(change).toHaveBeenCalledTimes(calls);
});
