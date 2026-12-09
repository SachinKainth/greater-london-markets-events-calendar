import {mountFilterControls} from "../js/core/filterControls.js";
import {initialFilterState,reduceFilters,writeFilterUrl} from "../js/core/filterState.js";
let adapter,root,lookup;
const field=id=>document.getElementById(id);
const set=(id,value,type="input")=>{const node=field(id);node.value=value;node.dispatchEvent(new Event(type,{bubbles:true}));};
const click=label=>[...root.querySelectorAll("button")].find(b=>b.textContent===label).click();
const flush=async()=>{await Promise.resolve();await Promise.resolve();};
beforeEach(()=>{
 document.body.innerHTML='<div id="filters"></div>';
 root=field("filters");
 lookup=jest.fn().mockResolvedValue({status:"resolved",origin:{latitude:51.5,longitude:-0.1}});
 adapter=mountFilterControls(root,{initialState:initialFilterState(2027),onChange:jest.fn(),postcodeEnabled:true,postcodeLookup:lookup});
});
afterEach(()=>adapter.dispose());
test("postcode lookup requires explicit submission; radius and borough intersect without storing origin in URL",async()=>{
 set("filter-query","market");field("filter-borough-E09000033").click();
 set("filter-postcode","sw1a1aa");expect(lookup).not.toHaveBeenCalled();
 click("Apply postcode radius");await flush();
 expect(lookup).toHaveBeenCalledTimes(1);
 expect(lookup.mock.calls[0][0]).toBe("SW1A 1AA");
 expect(adapter.getState().geography).toMatchObject({boroughIds:["E09000033"],radius:{origin:{latitude:51.5,longitude:-0.1},miles:5}});
 set("filter-radius-miles","2","change");expect(adapter.getState().geography.radius.miles).toBe(2);expect(lookup).toHaveBeenCalledTimes(1);
 expect(writeFilterUrl(adapter.getState())).toBe("q=market&borough=E09000033");
 click("Clear postcode radius");expect(field("filter-postcode").value).toBe("");expect(adapter.getState().geography.radius).toBeNull();expect(adapter.getState().query).toBe("market");
});
test("invalid postcode, errors and stale lookup preserve unrelated filters",async()=>{
 set("filter-query","books");set("filter-postcode","bad");click("Apply postcode radius");await flush();
 expect(lookup).not.toHaveBeenCalled();expect(field("filter-postcode").getAttribute("aria-invalid")).toBe("true");
 let complete;lookup.mockImplementationOnce(()=>new Promise(resolve=>{complete=resolve;}));
 set("filter-postcode","SW1A 1AA");click("Apply postcode radius");
 expect(field("filter-postcode-status").textContent).toContain("Looking");
 set("filter-postcode","EC1A 1BB");complete({status:"resolved",origin:{latitude:51.5,longitude:-0.1}});await flush();
 expect(adapter.getState().geography.radius).toBeNull();
 lookup.mockResolvedValueOnce({status:"not-found"});click("Apply postcode radius");await flush();
 expect(field("filter-postcode-status").textContent).toContain("not recognised");
 expect(adapter.getState().query).toBe("books");
});
test("clear all and restored URL state cancel pending work and erase postcode text",async()=>{
 let complete;lookup.mockImplementationOnce(()=>new Promise(resolve=>{complete=resolve;}));
 set("filter-postcode","SW1A 1AA");click("Apply postcode radius");click("Clear all filters");
 complete({status:"resolved",origin:{latitude:51.5,longitude:-0.1}});await flush();
 expect(adapter.getState()).toEqual(initialFilterState(2027));expect(field("filter-postcode").value).toBe("");
 set("filter-postcode","SW1A 1AA");click("Apply postcode radius");await flush();
 adapter.setState(reduceFilters(initialFilterState(2027),{type:"query",value:"art"}));
 expect(field("filter-postcode").value).toBe("");expect(adapter.getState().geography.radius).toBeNull();
});
