/** @jest-environment node */
import {lookupStaticPostcode} from "../js/core/staticPostcodeLookup.js";
const release="2026-11-01",manifest={schemaVersion:1,release,outwardCodes:["SW1A","W3"]};
const shard={schemaVersion:1,release,outward:"SW1A",units:{"1AA":[51.5,-0.1],"2AA":null}};
const response=(body,ok=true)=>({ok,json:async()=>body});
const fixture=(m=manifest,s=shard)=>jest.fn().mockResolvedValueOnce(response(m)).mockResolvedValueOnce(response(s));
test("fetches only version and district, matches full postcode locally",async()=>{
 const fetcher=fixture();
 expect(await lookupStaticPostcode("sw1a1aa",{fetcher})).toEqual({status:"resolved",origin:{latitude:51.5,longitude:-0.1},precision:"postcode-centroid"});
 expect(fetcher.mock.calls.map(c=>c[0])).toEqual(["./data/postcodes/manifest.json","./data/postcodes/2026-11-01/SW1A.json"]);
 for(const [url,options] of fetcher.mock.calls){
  expect(url).not.toContain("1AA");
  expect(options).toMatchObject({credentials:"omit",referrerPolicy:"no-referrer",redirect:"error"});
 }
});
test.each([["bad","invalid"],["BT1 5GS","unsupported-region"]])("invalid or unsupported input never requests network",async(input,status)=>{
 const fetcher=jest.fn();
 expect(await lookupStaticPostcode(input,{fetcher})).toEqual({status});
 expect(fetcher).not.toHaveBeenCalled();
});
test("distinguishes absent units, absent district, missing coordinates and failed shard",async()=>{
 expect(await lookupStaticPostcode("SW1A 3AA",{fetcher:fixture()})).toEqual({status:"not-found"});
 expect(await lookupStaticPostcode("SW1A 2AA",{fetcher:fixture()})).toEqual({status:"no-coordinates"});
 const absent=fixture();expect(await lookupStaticPostcode("EC1A 1BB",{fetcher:absent})).toEqual({status:"not-found"});expect(absent).toHaveBeenCalledTimes(1);
 const failed=jest.fn().mockResolvedValueOnce(response(manifest)).mockResolvedValueOnce(response(null,false));
 expect(await lookupStaticPostcode("SW1A 1AA",{fetcher:failed})).toEqual({status:"unavailable"});
});
test("rejects unsafe manifest, version mismatch and invalid coordinates",async()=>{
 for(const m of [{...manifest,release:"../outside"},{...manifest,outwardCodes:["SW1A","../"]},{...manifest,outwardCodes:["SW1A","SW1A"]}]){
  const fetcher=fixture(m);expect(await lookupStaticPostcode("SW1A 1AA",{fetcher})).toEqual({status:"unavailable"});expect(fetcher).toHaveBeenCalledTimes(1);
 }
 expect(await lookupStaticPostcode("SW1A 1AA",{fetcher:fixture(manifest,{...shard,release:"2026-08-01"})})).toEqual({status:"unavailable"});
 expect(await lookupStaticPostcode("SW1A 1AA",{fetcher:fixture(manifest,{...shard,units:{"1AA":[100,0]}})})).toEqual({status:"no-coordinates"});
});
test("cancellation after manifest prevents shard request",async()=>{
 const controller=new AbortController();
 const fetcher=jest.fn(async()=>{controller.abort();return response(manifest);});
 expect(await lookupStaticPostcode("SW1A 1AA",{fetcher,signal:controller.signal})).toEqual({status:"cancelled"});
 expect(fetcher).toHaveBeenCalledTimes(1);
});

test("reviewed snapshot digest isolates both manifest and shard paths",async()=>{
 const digest="a".repeat(64),other="b".repeat(64);
 for(const snapshotSha256 of [digest,other]){
  const fetcher=fixture();
  expect((await lookupStaticPostcode("SW1A 1AA",{fetcher,snapshotSha256})).status).toBe("resolved");
  expect(fetcher.mock.calls.map(c=>c[0])).toEqual([
   "./data/postcodes/snapshots/"+snapshotSha256+"/manifest.json",
   "./data/postcodes/snapshots/"+snapshotSha256+"/2026-11-01/SW1A.json"
  ]);
 }
 for(const snapshotSha256 of ["../outside","A".repeat(64),"a".repeat(63),123]){
  const fetcher=jest.fn();
  expect(await lookupStaticPostcode("SW1A 1AA",{fetcher,snapshotSha256})).toEqual({status:"unavailable"});
  expect(fetcher).not.toHaveBeenCalled();
 }
});
