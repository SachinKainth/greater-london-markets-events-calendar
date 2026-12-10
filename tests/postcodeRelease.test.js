/** @jest-environment node */
import {POSTCODE_RELEASE} from "../config/postcode.config.js";
import {postcodeReleaseOptions} from "../js/core/postcodeRelease.js";
test("public release remains disabled and malformed release cannot activate",()=>{
 expect(postcodeReleaseOptions(POSTCODE_RELEASE)).toEqual({postcodeEnabled:false});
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
