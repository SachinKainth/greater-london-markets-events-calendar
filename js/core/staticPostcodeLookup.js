// Experimental same-origin postcode adapter. No dataset or production wiring.
// Only a district/outward code appears in a request; match the full unit locally.
import {normalisePostcode} from "./postcodeLookup.js";
import {validPoint} from "./geographyFilter.js";
export const staticPostcodePresentation=Object.freeze({
  label:"Great Britain postcode",
  disclosure:"Your full postcode is matched on your device using a static dataset. The website host receives a request for the outward postcode district and network information such as your IP address. The calendar does not persist your full postcode or coordinates. Distance is straight-line, not travel distance.",
  attribution:"Contains OS data © Crown copyright and database right 2026; Royal Mail data © Royal Mail copyright and database right 2026; National Statistics data © Crown copyright and database right 2026. Open Government Licence v3.0.",
  licenceUrl:"https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"
});
const fail=status=>Object.freeze({status});
const outwardPattern=/^(?:GIR|[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]?)$/;
const releasePattern=/^\d{4}-\d{2}-\d{2}$/;
const snapshotPattern=/^[0-9a-f]{64}$/;
const record=value=>value!==null&&typeof value==="object"&&!Array.isArray(value);
const fetchOptions=signal=>({method:"GET",signal,credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",headers:{Accept:"application/json"}});
export async function lookupStaticPostcode(input,{fetcher=globalThis.fetch,signal,snapshotSha256=null}={}){
 const postcode=normalisePostcode(input);
 if(!postcode)return fail("invalid");
 const [outward,inward]=postcode.split(" ");
 if(outward.startsWith("BT"))return fail("unsupported-region");
 if(!outwardPattern.test(outward))return fail("invalid");
 if(signal?.aborted)return fail("cancelled");
 if(snapshotSha256!==null&&(typeof snapshotSha256!=="string"||!snapshotPattern.test(snapshotSha256)))return fail("unavailable");
 const root=snapshotSha256===null?"./data/postcodes/":"./data/postcodes/snapshots/"+snapshotSha256+"/";
 try{
  const response=await fetcher(root+"manifest.json",fetchOptions(signal));
  if(!response.ok)return fail("unavailable");
  const manifest=await response.json();
  if(manifest?.schemaVersion!==1||!releasePattern.test(manifest.release)||!Array.isArray(manifest.outwardCodes)||
      !manifest.outwardCodes.every(code=>typeof code==="string"&&outwardPattern.test(code))||
      new Set(manifest.outwardCodes).size!==manifest.outwardCodes.length)return fail("unavailable");
  if(signal?.aborted)return fail("cancelled");
  if(!manifest.outwardCodes.includes(outward))return fail("not-found");
  const shardResponse=await fetcher(root+manifest.release+"/"+outward+".json",fetchOptions(signal));
  if(!shardResponse.ok)return fail("unavailable");
  const shard=await shardResponse.json();
  if(signal?.aborted)return fail("cancelled");
  if(shard?.schemaVersion!==1||shard.release!==manifest.release||shard.outward!==outward||!record(shard.units))return fail("unavailable");
  if(!Object.hasOwn(shard.units,inward))return fail("not-found");
  const coordinates=shard.units[inward];
  if(coordinates===null)return fail("no-coordinates");
  if(!Array.isArray(coordinates)||coordinates.length!==2)return fail("unavailable");
  const origin={latitude:coordinates[0],longitude:coordinates[1]};
  if(!validPoint(origin))return fail("no-coordinates");
  return Object.freeze({status:"resolved",origin:Object.freeze(origin),precision:"postcode-centroid"});
 }catch{
  return fail(signal?.aborted?"cancelled":"unavailable");
 }
}
