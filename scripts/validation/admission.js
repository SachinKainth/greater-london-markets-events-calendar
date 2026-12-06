// Future-facing optional admission metadata. No default price is inferred.
import {validDate,validUrl} from "./primitives.js";
const object = v => v !== null && typeof v === "object" && !Array.isArray(v);
const text = v => typeof v === "string" && v.trim().length > 0;
const pence = v => Number.isSafeInteger(v) && v >= 0;
const statuses = ["free","paid","unknown","tbc"];
const audiences = ["general","child","concession","member","restricted"];
const purposes = ["admission","optional-extra","voluntary-donation"];

export function validateAdmission(value) {
  const errors=[];
  const fail=(field,message)=>errors.push({field,message});
  function allowed(v,keys,path) {
    for(const key of Object.keys(v)) if(!keys.includes(key)) fail(path+"."+key,"Unknown admission field");
  }
  function source(v,path,required=false) {
    if(v===undefined && !required) return;
    if(!object(v)) {fail(path,"Expected evidence object");return;}
    allowed(v,["url","reviewedOn","verification","sourceId"],path);
    if(!validUrl(v.url)) fail(path+".url","Expected absolute HTTP(S) evidence URL");
    if(!validDate(v.reviewedOn)) fail(path+".reviewedOn","Expected real ISO review date");
    if(!["verified","unverified"].includes(v.verification)) fail(path+".verification","Expected verified or unverified");
    if(required && v.verification!=="verified") fail(path+".verification","Published price requires verified evidence");
    if(v.sourceId!==undefined && v.sourceId!=="source:"+v.url) fail(path+".sourceId","Source identity does not match URL");
  }
  function price(v,path) {
    if(!object(v)) {fail(path,"Expected structured price");return null;}
    const keys={fixed:["kind","amountPence"],range:["kind","minPence","maxPence"],from:["kind","minPence"],"up-to":["kind","maxPence"]};
    if(!Object.hasOwn(keys,v.kind)) {fail(path+".kind","Expected fixed, range, from or up-to");return null;}
    allowed(v,keys[v.kind],path);
    for(const key of keys[v.kind].slice(1)) if(!pence(v[key])) fail(path+"."+key,"Expected non-negative safe integer pence");
    if(v.kind==="range" && pence(v.minPence) && pence(v.maxPence) && v.minPence>v.maxPence) fail(path,"Reversed price range");
    if(keys[v.kind].slice(1).some(k=>!pence(v[k]))) return null;
    return {min:v.kind==="fixed"?v.amountPence:v.minPence??null,max:v.kind==="fixed"?v.amountPence:v.maxPence??null};
  }
  // Missing metadata is not free. Null explicitly clears a previous default.
  if(value===undefined || value===null) return errors;
  if(!object(value)) {fail("","Expected admission object or null");return errors;}
  allowed(value,["status","currency","options","evidence","bookingUrl","notes"],"");
  if(!statuses.includes(value.status)) fail(".status","Expected free, paid, unknown or tbc");
  if(value.currency!==undefined && value.currency!=="GBP") fail(".currency","Expected GBP");
  if(value.notes!==undefined && !text(value.notes)) fail(".notes","Expected nonblank notes");
  if(value.bookingUrl!==undefined && !validUrl(value.bookingUrl)) fail(".bookingUrl","Expected absolute HTTP(S) booking URL");
  source(value.evidence,".evidence");
  const options=value.options??[];
  if(!Array.isArray(options) || value.options===null) {fail(".options","Expected an array");return errors;}
  if(options.length && value.currency!=="GBP") fail(".currency","Priced options require GBP");
  const general=[];
  options.forEach((o,index)=>{
    const path=".options["+index+"]";
    if(!object(o)) {fail(path,"Expected ticket option");return;}
    allowed(o,["label","audience","purpose","session","status","price","mandatoryFeePence","evidence"],path);
    if(!text(o.label)) fail(path+".label","Expected nonblank ticket label");
    if(!audiences.includes(o.audience)) fail(path+".audience","Unknown ticket audience");
    if(!purposes.includes(o.purpose)) fail(path+".purpose","Unknown ticket purpose");
    if(o.session!==undefined && !text(o.session)) fail(path+".session","Expected nonblank session description");
    if(!["free","paid"].includes(o.status)) fail(path+".status","Priced option must be free or paid");
    const bounds=price(o.price,path+".price");
    if(o.purpose==="admission" && o.mandatoryFeePence!==null && !pence(o.mandatoryFeePence))
      fail(path+".mandatoryFeePence","Expected known non-negative fee in pence, or null for unknown");
    if(o.purpose!=="admission" && o.mandatoryFeePence!==undefined)
      fail(path+".mandatoryFeePence","Mandatory entry fee belongs to admission, not extras or donations");
    if(o.purpose==="voluntary-donation" && o.status!=="paid")
      fail(path+".status","Donation option describes a suggested amount, not free entry");
    const evidence=o.evidence??value.evidence;
    source(evidence,o.evidence!==undefined?path+".evidence":path+".inheritedEvidence",true);
    if(bounds) {
      const fee=o.mandatoryFeePence;
      if(o.status==="free" && (o.price.kind!=="fixed" || bounds.min!==0 || (o.purpose==="admission" && fee!==0)))
        fail(path+".status","Free requires an exact zero price and zero mandatory entry fees");
      if(o.status==="paid" && !(fee>0 || bounds.min>0 || (o.price.kind==="up-to" && bounds.max>0)))
        fail(path+".status","Paid requires a positive lower bound, positive mandatory fee, or explicit positive up-to price; split free and paid options");
      if(pence(fee) && [bounds.min,bounds.max].some(n=>n!==null&&!Number.isSafeInteger(n+fee)))
        fail(path+".mandatoryFeePence","Total price exceeds safe integer pence");
    }
    if(o.audience==="general" && o.purpose==="admission") general.push(o.status);
  });
  const expected=general.includes("free")?"free":general.includes("paid")?"paid":null;
  if(expected && value.status!==expected) fail(".status","General admission options imply "+expected+" status");
  if(!expected && ["free","paid"].includes(value.status)) fail(".status","Known general admission requires an eligible priced admission option");
  return errors;
}
