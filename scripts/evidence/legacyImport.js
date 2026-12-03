// Pure, deterministic legacy-manifest importer. Does not fetch or certify sources.
export function migrateLegacyManifest(archive, document, inventory) {
  const sources = new Map(), records = [], observations = [], claims = [], decisions = [];
  const candidateKeys = new Set(inventory.candidates.map(c => c.key));
  const productionIds = new Set(inventory.production.map(p => p.id));
  const crosswalk = new Map(inventory.candidates.map(c => [c.key, c.productionIds]));
  const escapePointer = key => String(key).replace(/~/g, "~0").replace(/\//g, "~1");
  const file = archive.path.split("/").pop();
  const idAt = (kind, pointer) => `${kind}:${file}#${pointer}`;
  const urlRegex = /^https?:\/\/[^\s]+$/i;
  const isUrl = value => typeof value === "string" && urlRegex.test(value);
  const sourceId = url => `source:${url}`;
  const addSource = url => {
    if (!sources.has(url)) sources.set(url, {id:sourceId(url), url});
    return sourceId(url);
  };
  const links = raw => {
    const found = [];
    function scan(value, path, enabled) {
      if (typeof value === "string") {
        if (enabled && isUrl(value)) found.push({id:addSource(value),pointer:path});
        return;
      }
      if (!value || typeof value !== "object") return;
      if (Array.isArray(value)) {
        value.forEach((v,i)=>scan(v,`${path}/${i}`,enabled));
        return;
      }
      for(const [k,v] of Object.entries(value)) {
        const use = enabled || /^(urls?|sourceUrls?|sources?|sourceLink|links?|geo|boroughSource|venueSource|ticketUrl|officialUrl|organiserUrl|retrievedUrl|consultedUrl|alternateUrl|previousUrl|redirectUrl)$/i.test(k);
        scan(v,`${path}/${escapePointer(k)}`,use);
      }
    }
    scan(raw,"",false);
    return found;
  };
  const subject = raw => {
    const labels = [...new Set([raw.key,raw.eventKey,raw.candidate,raw.productionId,raw.eventId,raw.id,...(Array.isArray(raw.keys)?raw.keys:[]),...(Array.isArray(raw.productionIds)?raw.productionIds:[])].filter(v=>typeof v==="string"))];
    const candidates = labels.filter(v=>candidateKeys.has(v));
    const production = [...new Set([...labels.filter(v=>productionIds.has(v)),...candidates.flatMap(k=>crosswalk.get(k))])];
    return {candidateKeys:candidates,productionIds:production,recordedLabels:labels};
  };
  const consultation = (raw, parent) => {
    const fields = ["consultedAt","consultedOn","consultedDate","checkedOn","checkedDate","checkedAt"];
    for(const [basis,obj] of [["record",raw],["enclosing-manifest",parent]]) {
      for(const field of fields) if(typeof obj?.[field]==="string"){
        const value=obj[field];
        const rawPrecision=obj.timePrecision??obj.consultationPrecision??obj.consultedTimePrecision??null;
        const precision=/^\d{4}-\d{2}-\d{2}$/.test(value)?"day":/^\d{4}-\d{2}-\d{2}T/.test(value)?"timestamp":"unparsed";
        return {value,precision,basis,recordedPrecision:rawPrecision,timezone:obj.timezone??null};
      }
    }
    return {value:null,precision:"unknown",basis:"not-recorded",recordedPrecision:null,timezone:null};
  };
  const scope = raw => {
    const value=raw.date??raw.dates??raw.existingDates??raw.confirmedDates??null;
    return {kind:raw.rule||raw.days||raw.normalHours?"normal-series":value!==null?"dated":"unspecified",recordedDates:value,year:2027};
  };
  const fields = {
    date:"dates",dates:"dates",confirmedDates:"dates",existingDates:"dates",sessions:"sessions",
    hours:"hours",time:"hours",normalHours:"hours",opens:"openingTime",closes:"closingTime",
    venue:"venue",location:"venue",address:"address",borough:"borough",postcode:"postcode",
    admission:"admission",admissionEvidence:"admission",admissionPriceStatus:"admissionStatus",
    price:"admission",prices:"admission",eligibility:"publicEligibility",publicEligibility:"publicEligibility",
    days:"recurrence",schedule:"recurrence",rule:"recurrence",exclude:"exceptions",excludedDates:"exceptions",
    exceptions:"exceptions",holidayHandling:"exceptions",from:"rangeStart",until:"rangeEnd",
    cancellation:"cancellation",cancelled:"cancellation",existence:"existence",rawJan:"hours",rawMarch:"dates",
    janGiant:"hours",janHackney:"sessions",name:"name"
  };
  const normalized = (field,value) => {
    if (field==="dates" && typeof value==="string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return [value];
    if (field==="dates" && Array.isArray(value) && value.every(v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v))) return value;
    if (["venue","borough","address","postcode","name","openingTime","closingTime"].includes(field) && typeof value==="string") return value;
    if(field==="existence" && typeof value==="boolean") return value;
    return null;
  };
  function addClaim(record, field, rawValue, pointer, mode) {
    if(rawValue===undefined) return;
    claims.push({
      id:idAt("claim",pointer),
      recordId:record.id,
      observationId:record.kind==="observation"?record.id:null,
      subject:record.subject,
      scope:record.scope,
      field,
      rawValue,
      normalizedValue:normalized(field,rawValue),
      relation:"not-assessed",
      evidenceMode:mode,
      reviewRequired:true,
      origin:{pointer}
    });
  }
  function structured(record,value,pointer,mode) {
    if(!value||typeof value!=="object"||Array.isArray(value)) {
      addClaim(record,"unclassifiedNarrative",value,pointer,mode);
      return;
    }
    for(const [key,val] of Object.entries(value)){
      const p=`${pointer}/${escapePointer(key)}`;
      if(fields[key]) addClaim(record,fields[key],val,p,mode);
      else if(val&&typeof val==="object"&&!Array.isArray(val)) structured(record,val,p,mode);
      else addClaim(record,"unclassifiedField",val,p,mode);
    }
  }
  const decisionNames=/^(decisions?|recheckDecisions|held|proposed|additionalReview|reconciliation|dispositions?)$/i;
  const observationNames=/^(observations?|sourceObservations|sourceChecks|checks|retrievals|sourceAttempts)$/i;
  function collect(raw,pointer,container,parent) {
    const kind=observationNames.test(container)?"observation":decisionNames.test(container)?"decision":/^(records|verifiedRecords)$/i.test(container)?"legacy-summary":/lead/i.test(container)?"lead":"archival-record";
    const sourceLinks=links(raw);
    const record={
      id:idAt(kind==="observation"?"observation":"record",pointer),
      kind,origin:{pointer},subject:subject(raw),scope:scope(raw),sourceLinks,
      consultation:consultation(raw,parent),
      raw
    };
    records.push(record);
    if(kind==="observation"){
      const url=[raw.url,raw.retrievedUrl,raw.consultedUrl,raw.source].find(isUrl)??null;
      const source=url?addSource(url):null;
      observations.push({
        id:record.id,sourceId:source,subject:record.subject,scope:record.scope,
        recordedPublisher:raw.publisher??raw.organisation??null,
        recordedSourceType:raw.sourceType??raw.type??null,
        consultation:record.consultation,
        recordedOutcome:raw.retrievalOutcome??raw.outcome??raw.retrieval??parent?.retrieval??null,
        locator:raw.locator??raw.section??null,
        publicationDate:raw.pagePublishedOrUpdatedOn??raw.publicationOrUpdateDate??raw.pagePublishedOn??raw.pageUpdatedOn??null,
        origin:{pointer},verificationState:"historical-reported-unreviewed"
      });
      for(const key of ["claims","fields"]) if(raw[key]!==undefined) structured(record,raw[key],`${pointer}/${key}`,"reported-observation");
      for(const key of ["facts","factualExtract","observation","extract","note","notes"]) if(raw[key]!==undefined) addClaim(record,"unclassifiedNarrative",raw[key],`${pointer}/${key}`,"reported-observation");
      for(const [key,val] of Object.entries(raw)) if(fields[key]) addClaim(record,fields[key],val,`${pointer}/${escapePointer(key)}`,"reported-observation");
    }else if(kind==="decision"){
      const refs=[...["refs","sourceIds","supports","sourceIndices","sources"].flatMap(k=>Array.isArray(raw[k])?raw[k].map(v=>({field:k,value:v})):[])];
      decisions.push({id:idAt("decision",pointer),recordId:record.id,subject:record.subject,scope:record.scope,recordedStatus:raw.status??raw.disposition??null,recordedRationale:raw.decision??raw.reason??raw.notes??raw.selected??null,recordedReferences:refs,resolvedObservationIds:[],unresolvedReferences:[],origin:{pointer},verificationState:"historical-reported-unreviewed"});
    }else if(kind==="legacy-summary"||kind==="lead"){
      for(const [key,val] of Object.entries(raw)) if(fields[key]) addClaim(record,fields[key],val,`${pointer}/${escapePointer(key)}`,"record-level-attribution");
    }
  }
  function walk(value,pointer,parent,container="") {
    if(Array.isArray(value)){
      value.forEach((entry,i)=>{
        const p=`${pointer}/${i}`;
        if(entry&&typeof entry==="object"&&!Array.isArray(entry)) collect(entry,p,container,parent);
      });
    }else if(value&&typeof value==="object"){
      const enclosing={...parent,...Object.fromEntries(Object.entries(value).filter(([,v])=>v===null||typeof v!=="object"))};
      for(const [key,child] of Object.entries(value)) {
        if(child&&typeof child==="object") walk(child,`${pointer}/${escapePointer(key)}`,enclosing,key);
      }
    }
  }
  walk(document,"",{});
  for(const d of decisions){
    for(const ref of d.recordedReferences) {
      // Only exact, unique local observation IDs are resolved automatically.
      // Numeric indices and ambiguous URL refs keep their raw original semantics.
      const hits=["refs","sourceIds","supports","sources"].includes(ref.field)&&typeof ref.value==="string"&&!isUrl(ref.value)?records.filter(o=>o.kind==="observation"&&o.raw.id===ref.value):[];
      if(hits.length===1) d.resolvedObservationIds.push(hits[0].id);
      else d.unresolvedReferences.push(ref);
    }
    d.resolvedObservationIds=[...new Set(d.resolvedObservationIds)];
  }
  return {
    schemaVersion:1,archive:{path:archive.path,blobSha:archive.blobSha},
    migrationState:"historical-import-review-required",
    sources:[...sources.values()].sort((a,b)=>a.id.localeCompare(b.id)),
    records,observations,claims,decisions,
    counts:{records:records.length,sources:sources.size,observations:observations.length,claims:claims.length,decisions:decisions.length,unclassifiedClaims:claims.filter(c=>c.field.startsWith("unclassified")).length,unresolvedDecisionReferences:decisions.reduce((n,d)=>n+d.unresolvedReferences.length,0)}
  };
}
