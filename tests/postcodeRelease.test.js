/** @jest-environment node */
import {readFileSync} from "node:fs";
import {POSTCODE_RELEASE} from "../config/postcode.config.js";
import {postcodeReleaseOptions} from "../js/core/postcodeRelease.js";
test("configured public release is disabled or pins the reviewed immutable release",()=>{
 const lock=JSON.parse(readFileSync("docs/architecture/postcode-published-lock.json","utf8"));
 expect(typeof POSTCODE_RELEASE.enabled).toBe("boolean");
 if(POSTCODE_RELEASE.enabled){
  expect(lock.status).toBe("approved-published");
  expect(POSTCODE_RELEASE.snapshotSha256).toMatch(/^[0-9a-f]{64}$/);
  expect(POSTCODE_RELEASE.snapshotSha256).toBe(lock.provenanceSha256);
  expect(postcodeReleaseOptions(POSTCODE_RELEASE).postcodeEnabled).toBe(true);
 }else{
  expect(POSTCODE_RELEASE.snapshotSha256).toBeNull();
  expect(postcodeReleaseOptions(POSTCODE_RELEASE)).toEqual({postcodeEnabled:false});
 }
});
test("disabled and malformed release cannot activate",()=>{
 expect(postcodeReleaseOptions({enabled:false,snapshotSha256:null})).toEqual({postcodeEnabled:false});
 expect(postcodeReleaseOptions({enabled:false,snapshotSha256:"a".repeat(64)})).toEqual({postcodeEnabled:false});
 for(const value of [null,"", "latest","../other","A".repeat(64)]){
  expect(postcodeReleaseOptions({enabled:true,snapshotSha256:value})).toEqual({postcodeEnabled:false});
 }
});
test("enabled reviewed snapshot uses only digest-specific same-origin lookup",async()=>{
 const sha="a".repeat(64),fetcher=jest.fn().mockResolvedValue({ok:false});
 const options=postcodeReleaseOptions({enabled:true,snapshotSha256:sha},{fetcher});
 expect(options.postcodeEnabled).toBe(true);
 expect(options.postcodePresentation.label).toBe("Great Britain postcode");
 expect(await options.postcodeLookup("BT1 5GS")).toEqual({status:"unsupported-region"});
 expect(fetcher).not.toHaveBeenCalled();
 expect(await options.postcodeLookup("SW1A 1AA")).toEqual({status:"unavailable"});
 expect(fetcher).toHaveBeenCalledTimes(1);
 expect(fetcher.mock.calls[0][0]).toBe("./data/postcodes/snapshots/"+sha+"/manifest.json");
});
