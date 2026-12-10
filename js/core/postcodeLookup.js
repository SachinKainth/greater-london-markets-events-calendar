// Optional, explicitly submitted postcode lookup. No storage, analytics,
// background requests or location permission. Keep the provider injectable.
import {validPoint,radiusLimits,normaliseGeographyFilter} from "./geographyFilter.js";
export const postcodeProvider="https://api.postcodes.io";
export const postcodeAttribution="Postcode lookup powered by Postcodes.io; contains Ordnance Survey, Royal Mail and National Statistics data.";
export const postcodeDisclosure="Submitting a postcode sends it to Postcodes.io to find an approximate postcode centre. That external service also receives your IP address and network request information. The calendar does not persist your postcode or coordinates; the provider’s retention period has not been established. Distance is straight-line, not travel distance.";
export function normalisePostcode(input) {
  if(typeof input!=="string")return null;
  const compact=input.trim().toUpperCase().replace(/\s+/g,"");
  // Complete geographic UK unit postcode shape; existence is checked by API.
  if(!/^(?:GIR0AA|[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]?\d[ABD-HJLNP-UW-Z]{2})$/.test(compact))return null;
  return compact.slice(0,-3)+" "+compact.slice(-3);
}
const failure=code=>Object.freeze({status:code});
export async function lookupPostcode(input,{fetcher=globalThis.fetch,signal}={}) {
  const postcode=normalisePostcode(input);
  if(!postcode)return failure("invalid");
  try {
    const response=await fetcher(postcodeProvider+"/postcodes/"+encodeURIComponent(postcode.replace(" ","")),{
      method:"GET",signal,credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer",redirect:"error",headers:{Accept:"application/json"}
    });
    if(response.status===404)return failure("not-found");
    if(response.status===429)return failure("busy");
    if(!response.ok)return failure("unavailable");
    const payload=await response.json(),result=payload?.result;
    if(payload?.status!==200||!result||normalisePostcode(result.postcode)!==postcode)return failure("unavailable");
    if(result.date_of_termination)return failure("not-found");
    if(!validPoint(result))return failure("no-coordinates");
    // Discard the postcode and all unrelated returned demographic data.
    return Object.freeze({status:"resolved",origin:Object.freeze({latitude:result.latitude,longitude:result.longitude}),precision:"postcode-centroid"});
  }catch {
    return failure(signal?.aborted?"cancelled":"unavailable");
  }
}
export const lookupMessages=Object.freeze({
  invalid:"Enter a complete UK postcode, for example SW1A 1AA.",
  "invalid-radius":"Choose a radius between 0.25 and 50 miles.",
  "not-found":"This postcode was not recognised or is no longer active.",
  "unsupported-region":"This release supports Great Britain postcodes only. Northern Ireland postcodes are not supported.",
  busy:"The postcode service is busy. Please try again.",
  unavailable:"Postcode lookup is unavailable. You can still use the other filters.",
  "no-coordinates":"No usable coordinates were returned for this postcode.",
  timeout:"Postcode lookup timed out. Please try again."
});
// The caller owns current filter state. A new search, edit, clear or unmount
// invalidates pending requests; providers that ignore abort cannot commit.
export function createPostcodeController({onState,onRadius,lookup=lookupPostcode,timeoutMs=10000}={}) {
  if(typeof onState!=="function"||typeof onRadius!=="function")throw new TypeError("Postcode callbacks required");
  let generation=0,controller=null,timer=null,origin=null,disposed=false;
  const publish=status=>onState(Object.freeze({status,message:lookupMessages[status]??null}));
  function cancel(){
    generation++;
    if(timer!==null)globalThis.clearTimeout(timer);
    timer=null;
    controller?.abort();
    controller=null;
  }
  function clear(){
    if(disposed)return;
    cancel();origin=null;onRadius(null);publish("idle");
  }
  async function submit(input,miles) {
    if(disposed)return;
    cancel();origin=null;onRadius(null);
    const postcode=normalisePostcode(input);
    if(!postcode){publish("invalid");return;}
    if(!Number.isFinite(miles)||miles<radiusLimits.min||miles>radiusLimits.max){publish("invalid-radius");return;}
    const current=generation;
    controller=new AbortController();
    const signal=controller.signal;
    publish("loading");
    timer=globalThis.setTimeout(()=>{
      if(current!==generation||disposed)return;
      cancel();publish("timeout");
    },timeoutMs);
    let result;
    try{result=await lookup(postcode,{signal});}
    catch{result=failure("unavailable");}
    if(disposed||current!==generation)return;
    cancel();
    if(result?.status!=="resolved"||!validPoint(result.origin)){
      publish(result?.status==="resolved"?"no-coordinates":Object.hasOwn(lookupMessages,result?.status)?result.status:"unavailable");return;
    }
    origin=Object.freeze({latitude:result.origin.latitude,longitude:result.origin.longitude});
    onRadius(normaliseGeographyFilter({radius:{origin,miles}}).radius);publish("resolved");
  }
  function setMiles(miles){
    if(disposed||!origin)return false;
    const radius=normaliseGeographyFilter({radius:{origin,miles}}).radius;
    onRadius(radius);return true;
  }
  function dispose(){if(disposed)return;cancel();origin=null;disposed=true;}
  return Object.freeze({submit,clear,setMiles,dispose});
}
