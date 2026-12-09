import {boroughs,isBoroughId} from "./boroughs.js";

export const radiusLimits=Object.freeze({min:0.25,max:50});
const object=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const text=v=>typeof v==="string"&&v.trim().length>0;
export const validPoint=p=>object(p)&&Number.isFinite(p.latitude)&&Number.isFinite(p.longitude)&&Math.abs(p.latitude)<=90&&Math.abs(p.longitude)<=180;
export const defaultGeographyFilter=Object.freeze({boroughIds:Object.freeze([]),radius:null});
export function normaliseGeographyFilter(value={}) {
  const {boroughIds=[],radius=null}=value;
  if(!Array.isArray(boroughIds)||boroughIds.some(id=>!isBoroughId(id)))throw new RangeError("Invalid London authority");
  if(radius!==null&&(!validPoint(radius.origin)||!Number.isFinite(radius.miles)||radius.miles<radiusLimits.min||radius.miles>radiusLimits.max))throw new RangeError("Invalid radius or origin");
  return Object.freeze({boroughIds:Object.freeze(boroughs.map(b=>b.id).filter(id=>boroughIds.includes(id))),
    radius:radius===null?null:Object.freeze({origin:Object.freeze({latitude:radius.origin.latitude,longitude:radius.origin.longitude}),miles:radius.miles})});
}
// Mean Earth radius, great-circle straight-line distance; not driving distance.
export function distanceMiles(a,b) {
  if(!validPoint(a)||!validPoint(b))throw new RangeError("Invalid coordinates");
  const rad=n=>n*Math.PI/180;
  const dLat=rad(b.latitude-a.latitude),dLon=rad(b.longitude-a.longitude);
  const h=Math.sin(dLat/2)**2+Math.cos(rad(a.latitude))*Math.cos(rad(b.latitude))*Math.sin(dLon/2)**2;
  return 3958.7613*2*Math.asin(Math.sqrt(Math.max(0,Math.min(1,h))));
}
// Keep the existing single-borough/point API stable. Multi-borough
// footprints have their own set-valued resolver and no single radius point.
export function resolvedBoroughIds(event) {
  const g=event?.geography;
  if(!object(g)||!text(g.location)||g.location!==event.location)return [];
  if(g.boroughs!==undefined&&g.boroughs!==null){
    if(g.borough!=null||!Array.isArray(g.boroughs)||g.boroughs.length<2||
       new Set(g.boroughs.map(b=>b?.id)).size!==g.boroughs.length||
       g.boroughs.some(b=>!isBoroughId(b?.id)))return [];
    return boroughs.map(b=>b.id).filter(id=>g.boroughs.some(b=>b.id===id&&b.verification==="verified"));
  }
  return g.borough?.verification==="verified"&&isBoroughId(g.borough.id)?[g.borough.id]:[];
}
export function resolvedGeography(event) {
  const g=event?.geography;
  // A location override must not accidentally inherit a different venue's
  // coordinates or borough, even if the underlying series identity matches.
  if(!object(g)||!text(g.location)||g.location!==event.location)return {boroughId:null,point:null};
  if(g.boroughs!=null)return {boroughId:null,point:null};
  const boroughId=resolvedBoroughIds(event)[0]??null;
  const c=g.coordinates;
  const point=c?.verification==="verified"&&["venue","entrance"].includes(c.precision)&&validPoint(c)?
    {latitude:c.latitude,longitude:c.longitude}:null;
  return {boroughId,point};
}
export function matchGeography(event,filter=defaultGeographyFilter) {
  const {boroughId,point}=resolvedGeography(event);
  const distance=filter.radius&&point?distanceMiles(filter.radius.origin,point):null;
  const boroughIds=resolvedBoroughIds(event);
  if(filter.boroughIds.length&&!boroughIds.some(id=>filter.boroughIds.includes(id)))
    return {matches:false,boroughId,distance,reason:boroughIds.length?"borough-outside":"borough-unknown"};
  if(filter.radius&&distance===null)return {matches:false,boroughId,distance,reason:"coordinates-unknown"};
  if(filter.radius&&distance>filter.radius.miles+1e-9)return {matches:false,boroughId,distance,reason:"radius-outside"};
  return {matches:true,boroughId,distance,reason:null};
}
