/** @jest-environment node */
import {normalisePostcode,lookupPostcode,createPostcodeController} from "../js/core/postcodeLookup.js";
import {initialFilterState,reduceFilters,writeFilterUrl} from "../js/core/filterState.js";
const response=(status,result)=>({status,ok:status===200,json:async()=>({status,result})});
const point={latitude:51.5,longitude:-0.1};
const resolved={status:"resolved",origin:point,precision:"postcode-centroid"};
const defer=()=>{let resolve;const promise=new Promise(r=>{resolve=r;});return {promise,resolve};};
test.each([[" sw1a1aa ","SW1A 1AA"],["w3  6bd","W3 6BD"],["EC1A 1BB","EC1A 1BB"],["gir0aa","GIR 0AA"]])("normalises complete postcode %s",(input,expected)=>expect(normalisePostcode(input)).toBe(expected));
test.each(["","W3","W3 6","https://example.com","W3/6BD","ZZ1 1ZZ","W3 6CI",null])("invalid input never requests network: %p",async input=>{
 const fetcher=jest.fn();expect(await lookupPostcode(input,{fetcher})).toEqual({status:"invalid"});expect(fetcher).not.toHaveBeenCalled();
});
test("lookup uses fixed HTTPS endpoint and discards postcode and unrelated data",async()=>{
 const fetcher=jest.fn(async()=>response(200,{postcode:"SW1A 1AA",...point,extra:"discard"}));
 const result=await lookupPostcode("sw1a1aa",{fetcher});
 expect(result).toEqual(resolved);
 expect(fetcher).toHaveBeenCalledWith("https://api.postcodes.io/postcodes/SW1A1AA",expect.objectContaining({credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer",redirect:"error"}));
 expect(JSON.stringify(result)).not.toContain("SW1A");
});
test.each([[404,"not-found"],[429,"busy"],[500,"unavailable"],[400,"unavailable"]])("handles HTTP %i",async(status,expected)=>{
 expect(await lookupPostcode("W3 6BD",{fetcher:async()=>response(status,null)})).toEqual({status:expected});
});
test("null coordinates, different postcode, terminated result and malformed response fail safely",async()=>{
 const lookup=result=>lookupPostcode("W3 6BD",{fetcher:async()=>response(200,result)});
 expect(await lookup({postcode:"W3 6BD",latitude:null,longitude:null})).toEqual({status:"no-coordinates"});
 expect(await lookup({postcode:"SW1A 1AA",...point})).toEqual({status:"unavailable"});
 expect(await lookup({postcode:"W3 6BD",...point,date_of_termination:"202601"})).toEqual({status:"not-found"});
 expect(await lookup(null)).toEqual({status:"unavailable"});
 expect(await lookupPostcode("W3 6BD",{fetcher:async()=>{throw Error("network");}})).toEqual({status:"unavailable"});
});
test("stale success cannot overwrite newer resolved origin even if abort ignored",async()=>{
 const a=defer(),b=defer(),onState=jest.fn(),onRadius=jest.fn(),lookup=jest.fn().mockReturnValueOnce(a.promise).mockReturnValueOnce(b.promise);
 const c=createPostcodeController({lookup,onState,onRadius});
 const p=c.submit("W3 6BD",5),q=c.submit("SW1A 1AA",10);
 expect(lookup.mock.calls[0][1].signal.aborted).toBe(true);
 b.resolve(resolved);await q;
 a.resolve({...resolved,origin:{latitude:0,longitude:0}});await p;
 expect(onRadius).toHaveBeenLastCalledWith({origin:point,miles:10});
 expect(onState).toHaveBeenLastCalledWith({status:"resolved",message:null});
 expect(c.setMiles(2)).toBe(true);
 expect(onRadius).toHaveBeenLastCalledWith({origin:point,miles:2});
 expect(lookup).toHaveBeenCalledTimes(2);
 c.dispose();
});
test("clear and dispose invalidate pending work, preserve other filters",async()=>{
 const pending=defer(),onState=jest.fn();
 let s=reduceFilters(initialFilterState(2027),{type:"query",value:"art"});
 const c=createPostcodeController({lookup:()=>pending.promise,onState,onRadius:radius=>{s=reduceFilters(s,{type:"geography",value:{...s.geography,radius}});}});
 const p=c.submit("W3 6BD",5);c.clear();pending.resolve(resolved);await p;
 expect(s.geography.radius).toBeNull();expect(s.query).toBe("art");expect(onState).toHaveBeenLastCalledWith({status:"idle",message:null});
 expect(c.setMiles(2)).toBe(false);expect(writeFilterUrl(s)).toBe("q=art");c.dispose();
});
test("timeout invalidates late results without disabling other filters",async()=>{
 jest.useFakeTimers();
 try{
  const pending=defer(),onState=jest.fn(),onRadius=jest.fn(),c=createPostcodeController({lookup:()=>pending.promise,onState,onRadius,timeoutMs:100});
  const p=c.submit("W3 6BD",5);jest.advanceTimersByTime(100);
  expect(onState.mock.calls.at(-1)[0].status).toBe("timeout");
  pending.resolve(resolved);await p;
  expect(onRadius).toHaveBeenCalledTimes(1);expect(onRadius).toHaveBeenLastCalledWith(null);c.dispose();
 }finally{jest.useRealTimers();}
});
test("invalid inputs do not start lookup and failed searches clear old radius",async()=>{
 const lookup=jest.fn(async()=>({status:"busy"})),onRadius=jest.fn(),onState=jest.fn(),c=createPostcodeController({lookup,onRadius,onState});
 await c.submit("W3",5);expect(lookup).not.toHaveBeenCalled();
 await c.submit("W3 6BD",0);expect(lookup).not.toHaveBeenCalled();
 await c.submit("W3 6BD",5);expect(onRadius).toHaveBeenLastCalledWith(null);expect(onState.mock.calls.at(-1)[0].status).toBe("busy");c.dispose();
});
