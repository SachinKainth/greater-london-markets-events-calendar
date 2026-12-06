// Build-time validation only. Do not import this module from the browser.
const categories = new Set(["markets", "makers-artisan", "art-markets", "fairs", "exhibitions", "pop-ups"]);
const record = value => value !== null && typeof value === "object" && !Array.isArray(value);
const nonblank = value => typeof value === "string" && value.trim().length > 0;
const integer = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
const monthKey = key => /^(?:[1-9]|1[0-2])$/.test(key);

export function validDate(value, year) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y,m,d] = value.split("-").map(Number);
  if (!integer(y,1900,9999) || (year !== undefined && y !== year) || !integer(m,1,12)) return false;
  const leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
  return integer(d,1,[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][m-1]);
}
function clock(value, end = false) {
  return typeof value === "string" && (/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value) || (end && value === "24:00"));
}
function url(value) {
  if (!nonblank(value) || !/^https?:\/\//i.test(value) || /\s/.test(value)) return false;
  try { const parsed = new URL(value); return Boolean(parsed.hostname) && !parsed.username && !parsed.password; }
  catch { return false; }
}
export function validateEventData(catalog, calendars) {
  const errors = [], warnings = [];
  const report = (severity, year, eventId, field, message) =>
    (severity === "error" ? errors : warnings).push({year,eventId,field,message});
  const error = (y,id,f,m) => report("error",y,id,f,m);
  const warn = (y,id,f,m) => report("warning",y,id,f,m);
  function fields(value,y,id,path,required=false) {
    if (!record(value)) { error(y,id,path,"Expected an object"); return; }
    for (const key of ["name","location","class"]) {
      if (((required && key!=="location") || Object.hasOwn(value,key)) && !nonblank(value[key])) error(y,id,path+"."+key,"Expected a nonempty string");
    }
    if ((required || Object.hasOwn(value,"category")) && !categories.has(value.category)) error(y,id,path+".category","Unsupported category");
    if (Object.hasOwn(value,"area") && !nonblank(value.area)) error(y,id,path+".area","Expected a nonempty area");
    // An absent link/time or an explicit null override is allowed; do not invent values.
    if (Object.hasOwn(value,"link") && value.link !== null && !url(value.link)) error(y,id,path+".link","Expected an absolute HTTP(S) URL without credentials or whitespace");
    if (Object.hasOwn(value,"appendDateToLink") && typeof value.appendDateToLink !== "boolean") error(y,id,path+".appendDateToLink","Expected a boolean");
    if (Object.hasOwn(value,"time") && value.time !== null) {
      if (!nonblank(value.time)) error(y,id,path+".time","Expected nonempty display text");
      else {
        const tokens = [...value.time.matchAll(/\b\d{1,2}:\d{2}\b/g)].map(m=>m[0]);
        if (tokens.some(t=>!clock(t,true))) error(y,id,path+".time","Invalid clock time");
        const range = /^(\d{2}:\d{2})\s*[–—-]\s*(\d{2}:\d{2}|midnight)\b/.exec(value.time);
        if (range && (!clock(range[1]) || (range[2]!=="midnight" && (!clock(range[2],true) || range[1]>=range[2])))) error(y,id,path+".time","Invalid or reversed display time range");
      }
    }
  }
  function overrides(value,y,id,path,validKey) {
    if (value === undefined) return;
    if (!record(value)) {error(y,id,path,"Expected an override map"); return;}
    for (const [key,entry] of Object.entries(value)) {
      if (!validKey(key)) error(y,id,path+"."+key,"Invalid override key");
      fields(entry,y,id,path+"."+key);
    }
  }
  function exclusions(rule,y,id,path) {
    if (Object.hasOwn(rule,"skipMonths") || Object.hasOwn(rule,"skipDates")) error(y,id,path+".exclude","Use exclude.months/dates");
    if (rule.exclude === undefined) return;
    if (!record(rule.exclude)) {error(y,id,path+".exclude","Expected an object"); return;}
    for (const [key,values] of Object.entries(rule.exclude)) {
      const f=path+".exclude."+key;
      if (!["dates","months"].includes(key)) {error(y,id,f,"Unknown exclusion field"); continue;}
      if (!Array.isArray(values)) {error(y,id,f,"Expected an array"); continue;}
      if (values.some(v=>key==="dates"?!validDate(v,y):!integer(v,1,12))) error(y,id,f,"Invalid exclusion value for calendar year");
      if (new Set(values).size !== values.length) warn(y,id,f,"Repeated exclusion value");
    }
  }
  function hours(value,y,id,path) {
    if (value===null) return;
    if (!record(value)) {error(y,id,path,"Expected hours object or null"); return;}
    if (value.variable===true && Object.keys(value).length===1) return;
    if (Object.hasOwn(value,"variable") || !clock(value.opens) || !clock(value.closes,true) || value.opens>=value.closes ||
      (value.approximate!==undefined && typeof value.approximate!=="boolean")) error(y,id,path,"Invalid normal hours");
  }
  if (!record(catalog)) {error(null,null,"catalog","Expected catalogue object"); return {errors,warnings};}
  for (const [id,entry] of Object.entries(catalog)) {
    fields(entry,null,id,"catalog",true);
    if (record(entry)) overrides(entry.overridesByMonth,null,id,"catalog.overridesByMonth",monthKey);
  }
  if (!Array.isArray(calendars)) {error(null,null,"calendars","Expected annual calendar array"); return {errors,warnings};}
  const years = new Set();
  for (const data of calendars) {
    if (!record(data) || !integer(data.year,1900,9999)) {error(null,null,"year","Expected four-digit calendar year"); continue;}
    const y=data.year;
    if (years.has(y)) error(y,null,"year","Repeated annual dataset");
    years.add(y);
    if (!["established","provisional"].includes(data.status)) error(y,null,"status","Unsupported annual status");
    const seenExplicit=new Set(), legacy=new Set(), normal=new Set();
    for (const group of ["individualEvents","monthlyEvents","weeklyEvents","normalSchedules"]) {
      const rules=data[group];
      if (group==="normalSchedules" && rules===undefined) continue;
      if (!Array.isArray(rules)) {error(y,null,group,"Expected an array"); continue;}
      rules.forEach((rule,index)=>{
        const path=group+"["+index+"]";
        if (!record(rule)) {error(y,null,path,"Expected a schedule object"); return;}
        const id=rule.eventId;
        if (!nonblank(id) || !Object.hasOwn(catalog,id)) error(y,id??null,path+".eventId","Unknown catalogue reference");
        if (rule.overrides!==undefined) fields(rule.overrides,y,id,path+".overrides");
        overrides(rule.overridesByMonth,y,id,path+".overridesByMonth",monthKey);
        overrides(rule.overridesByDate,y,id,path+".overridesByDate",key=>validDate(key,y));
        exclusions(rule,y,id,path);
        if (group==="individualEvents") {
          if (!validDate(rule.date,y)) error(y,id,path+".date","Invalid date or wrong calendar year");
          const key=rule.date+"|"+id;
          if (seenExplicit.has(key)) warn(y,id,path+".date","Repeated event identity and date; review distinct sessions");
          seenExplicit.add(key);
        } else if (group==="monthlyEvents" || group==="weeklyEvents") {
          if (group==="monthlyEvents" && !integer(rule.sunday,1,5)) error(y,id,path+".sunday","Expected Sunday ordinal 1–5");
          legacy.add(id);
        } else {
          if (normal.has(id) || legacy.has(id)) error(y,id,path+".eventId","Normal schedule duplicates a normal or legacy identity");
          normal.add(id);
          for (const key of ["from","until"]) if (rule[key]!==undefined && !validDate(rule[key],y)) error(y,id,path+"."+key,"Invalid bound or wrong calendar year");
          if (rule.from && rule.until && rule.from>rule.until) error(y,id,path,"Reversed date bounds");
          if (rule.ordinal!==undefined && !integer(rule.ordinal,1,5)) error(y,id,path+".ordinal","Expected ordinal 1–5");
          if (rule.ordinals!==undefined && (!Array.isArray(rule.ordinals) || !rule.ordinals.length || rule.ordinals.some(n=>!integer(n,1,5)) || new Set(rule.ordinals).size!==rule.ordinals.length || rule.ordinal!==undefined)) error(y,id,path+".ordinals","Expected unique ordinals 1–5 without ordinal");
          if (!record(rule.days) || !Object.keys(rule.days).length) error(y,id,path+".days","Expected a nonempty weekday map");
          else for (const [key,value] of Object.entries(rule.days)) {
            if (!/^[0-6]$/.test(key)) error(y,id,path+".days."+key,"Invalid weekday");
            hours(value,y,id,path+".days."+key);
          }
          if (rule.fortnightlyAnchor!==undefined) {
            if (!validDate(rule.fortnightlyAnchor,y) || rule.ordinal!==undefined || rule.ordinals!==undefined || !record(rule.days) || Object.keys(rule.days).length!==1 || !Object.hasOwn(rule.days,new Date(rule.fortnightlyAnchor+"T00:00:00Z").getUTCDay())) error(y,id,path+".fortnightlyAnchor","Expected in-year anchor matching the single weekday without ordinals");
          }
          if (rule.hoursByDate!==undefined) {
            if (!record(rule.hoursByDate)) error(y,id,path+".hoursByDate","Expected a date map");
            else for (const [key,value] of Object.entries(rule.hoursByDate)) {
              if (!validDate(key,y)) error(y,id,path+".hoursByDate."+key,"Invalid date or wrong calendar year");
              hours(value,y,id,path+".hoursByDate."+key);
            }
          }
        }
      });
    }
    if (data.holidayReviewEventIds!==undefined) {
      if (!Array.isArray(data.holidayReviewEventIds)) error(y,null,"holidayReviewEventIds","Expected an array");
      else for (const id of data.holidayReviewEventIds) if (!normal.has(id)) error(y,id,"holidayReviewEventIds","Unknown normal schedule reference");
    }
  }
  return {errors,warnings};
}
