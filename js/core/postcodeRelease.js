import {lookupStaticPostcode,staticPostcodePresentation} from "./staticPostcodeLookup.js";
export function postcodeReleaseOptions(release,{fetcher=globalThis.fetch}={}){
 if(release?.enabled!==true)return Object.freeze({postcodeEnabled:false});
 if(typeof release.snapshotSha256!=="string"||!/^[0-9a-f]{64}$/.test(release.snapshotSha256))return Object.freeze({postcodeEnabled:false});
 const snapshotSha256=release.snapshotSha256;
 return Object.freeze({postcodeEnabled:true,postcodePresentation:staticPostcodePresentation,
   postcodeLookup:(input,{signal}={})=>lookupStaticPostcode(input,{signal,fetcher,snapshotSha256})});
}
