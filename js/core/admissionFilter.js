// Pure admission matching for the validated #43 contract. Never infer free
// admission from missing data or restricted tickets.
export const admissionStatuses=Object.freeze(["all","free","paid","unknown"]);
const pence=v=>Number.isSafeInteger(v)&&v>=0;
export const defaultAdmissionFilter=Object.freeze({status:"all",minPence:null,maxPence:null,includeUnknown:false});

export function normaliseAdmissionFilter(value={}) {
  const {status="all",minPence=null,maxPence=null,includeUnknown=false}=value;
  if(!admissionStatuses.includes(status))throw new RangeError("Invalid admission status");
  if((minPence!==null&&!pence(minPence))||(maxPence!==null&&!pence(maxPence))||
     (minPence!==null&&maxPence!==null&&minPence>maxPence))
    throw new RangeError("Invalid admission price range");
  if(typeof includeUnknown!=="boolean")throw new TypeError("Invalid unknown-price option");
  // Unknown is an explicit status search, not a numeric claim.
  if(status==="unknown"&&(minPence!==null||maxPence!==null))
    throw new RangeError("Unknown admission cannot be combined with numeric bounds");
  return Object.freeze({status,minPence,maxPence,includeUnknown});
}

// Decimal UI inputs are converted without floating-point multiplication.
export function parsePounds(value) {
  if(typeof value!=="string")throw new TypeError("Price must be text");
  const s=value.trim();
  if(!s)return null;
  if(!/^\d+(?:\.\d{1,2})?$/.test(s))throw new RangeError("Enter pounds with up to two decimal places");
  const [whole,fraction=""]=s.split(".");
  const n=Number(whole+fraction.padEnd(2,"0"));
  if(!pence(n))throw new RangeError("Price exceeds safe integer pence");
  return n;
}
function eligibleOptions(admission) {
  if(admission?.currency!=="GBP"||!Array.isArray(admission.options))return [];
  return admission.options.filter(o=>o?.audience==="general"&&o.purpose==="admission"&&
    ["free","paid"].includes(o.status)&&(o.evidence??admission.evidence)?.verification==="verified");
}
function totals(option) {
  const price=option.price,fee=option.mandatoryFeePence;
  if(!price||!["fixed","range","from","up-to"].includes(price.kind))return null;
  let min=price.kind==="fixed"?price.amountPence:price.kind==="up-to"?null:price.minPence;
  let max=price.kind==="fixed"?price.amountPence:price.kind==="from"?null:price.maxPence;
  if((price.kind!=="up-to"&&!pence(min))||(price.kind!=="from"&&!pence(max))||
     (min!==null&&max!==null&&min>max))return null;
  if(option.status==="free"&&(price.kind!=="fixed"||min!==0||fee!==0))return null;
  if(option.status==="paid"&&!(fee>0||min>0||(price.kind==="up-to"&&max>0)))return null;
  if(fee===null) {
    // At least the advertised lower bound is payable; actual total unknown.
    return {min:min??1,max:null,unknownFee:true,exact:false};
  }
  if(!pence(fee))return null;
  // A paid up-to offer has no published lower bound. Keep it open unless a
  // known mandatory fee supplies a lower bound. It is never a free ticket.
  min=min===null?(fee>0?fee:null):min+fee;
  max=max===null?null:max+fee;
  if((min!==null&&!pence(min))||(max!==null&&!pence(max)))return null;
  return {min,max,unknownFee:false,exact:price.kind==="fixed"};
}
const noMatch=status=>({matches:false,certainty:"none",status,options:[]});

// Status filters are exclusive event-level statuses: an event with a verified
// general free option is "free", even if priority entry also costs money.
// Numeric filters examine eligible options, not the event status alone.
// "possible" is overlap with advertised range, not a confirmed exact price.
export function matchAdmission(admission,filter=defaultAdmissionFilter) {
  const options=eligibleOptions(admission).map(option=>({option,total:totals(option)})).filter(o=>o.total);
  const status=options.some(o=>o.option.status==="free")?"free":options.some(o=>o.option.status==="paid")?"paid":"unknown";
  const bounded=filter.minPence!==null||filter.maxPence!==null;
  if(filter.status!=="all"&&filter.status!==status)return noMatch(status);
  if(!bounded)return {matches:true,certainty:status==="unknown"?"unknown":"status",status,options:options.map(o=>o.option)};
  if(status==="unknown")return filter.includeUnknown?{matches:true,certainty:"unknown",status,options:[]}:noMatch(status);
  const candidates=options.filter(o=>filter.status==="all"||o.option.status===filter.status);
  const matching=[],uncertain=[];
  for(const entry of candidates) {
    const {total,option}=entry;
    // A paid option cannot match an exact zero-only range even when its
    // lower bound is unpublished.
    if(option.status==="paid"&&filter.maxPence===0)continue;
    if(filter.maxPence!==null&&total.min!==null&&total.min>filter.maxPence)continue;
    if(filter.minPence!==null&&total.max!==null&&total.max<filter.minPence)continue;
    if(total.unknownFee)uncertain.push(entry);
    else matching.push(entry);
  }
  if(matching.length)return {matches:true,certainty:matching.some(o=>o.total.exact)?"exact":"possible",status,options:matching.map(o=>o.option)};
  if(uncertain.length&&filter.includeUnknown)return {matches:true,certainty:"unknown",status,options:uncertain.map(o=>o.option)};
  return noMatch(status);
}
