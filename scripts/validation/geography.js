import {isBoroughId} from "../../js/core/boroughs.js";
import {validPoint} from "../../js/core/geographyFilter.js";
import {validDate,validUrl} from "./primitives.js";
const record=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const text=v=>typeof v==="string"&&v.trim().length>0;
export function validateGeography(g) {
  const errors=[];
  const fail=(field,message)=>errors.push({field,message});
  const keys=(v,allowed,path)=>{for(const k of Object.keys(v))if(!allowed.includes(k))fail(path+"."+k,"Unknown geography field");};
  const source=(v,path)=>{
    if(!record(v)){fail(path,"Expected source object");return;}
    keys(v,["url","reviewedOn","method"],path);
    if(!validUrl(v.url))fail(path+".url","Expected HTTP(S) source URL");
    if(!validDate(v.reviewedOn))fail(path+".reviewedOn","Expected real review date");
    if(!text(v.method))fail(path+".method","Expected documented attribution method");
  };
  if(g===null||g===undefined)return errors;
  if(!record(g)){fail("","Expected geography object or null");return errors;}
  keys(g,["location","borough","coordinates"],"");
  if(!text(g.location))fail(".location","Expected venue location binding");
  if(g.borough!==null&&g.borough!==undefined){
    const b=g.borough;
    if(!record(b))fail(".borough","Expected borough object or null");
    else {
      keys(b,["id","verification","source"],".borough");
      if(!isBoroughId(b.id))fail(".borough.id","Expected canonical London authority identifier");
      if(!["verified","unverified"].includes(b.verification))fail(".borough.verification","Expected verification status");
      source(b.source,".borough.source");
    }
  }
  if(g.coordinates!==null&&g.coordinates!==undefined){
    const c=g.coordinates;
    if(!record(c))fail(".coordinates","Expected coordinates object or null");
    else {
      keys(c,["latitude","longitude","precision","verification","source"],".coordinates");
      if(!validPoint(c))fail(".coordinates","Expected valid WGS84 latitude/longitude");
      if(!["venue","entrance","postcode-centroid","approximate"].includes(c.precision))fail(".coordinates.precision","Unknown coordinate precision");
      if(!["verified","unverified"].includes(c.verification))fail(".coordinates.verification","Expected verification status");
      source(c.source,".coordinates.source");
    }
  }
  return errors;
}
