// Deterministic field attribution helper for reviewed archival mappings.
export function buildMarketBatch({inv,name,items}){
 const sources=new Map(),venues=[],events=[],claims=[],decisions=[],organisations=[],accessAttempts=[];
 function obsRef(o){const id="source:"+o.raw.url;if(!sources.has(id))sources.set(id,{id,url:o.raw.url,publisher:o.raw.publisher??null,type:o.raw.type??o.raw.sourceType??null,authority:null});return {path:o.path,pointer:o.pointer,sourceIds:[id],attribution:"historical-record"}}
 for(const item of items){
  const {p,obs,editorial,reason,location,borough,admission,publicAccess,conflicts=[],dateClaims=[]}=item;
  const key=p.candidateKeys[0]??null,slug=item.slug??p.id,sc={year:2027,kind:"normal-series"},rule=p.normalRule;
  if(!rule||!obs.length)throw Error(p.id);
  const vid="venue:"+p.id;
  venues.push({id:vid,name:null,address:location??null,borough:borough??null});
  events.push({candidateKey:key,productionId:p.id,venueId:vid,organiserId:null});
  const references=obs.map(obsRef),byIndex=i=>references[i];
  const raw=obs.map(x=>x.raw.facts??x.raw.factualExtract??x.raw.observation);
  const add=(suffix,field,value,norm,relation,refs,scope=sc)=>{const id=`claim:${slug}:${suffix}:v2`;claims.push({id,candidateKey:key,productionId:p.id,scope,field,rawValue:value,normalizedValue:norm,relation,evidenceRefs:refs,verificationState:"curated-historical-not-fresh",migratedOn:"2026-12-03"});return id};
  const dec=(suffix,field,value,status,ids,rationale,trigger=null,scope=sc)=>decisions.push({id:`decision:${slug}:${suffix}:v2`,candidateKey:key,productionId:p.id,scope,field,selectedValue:value,status,claimIds:ids,rationale,nextReview:trigger,migratedOn:"2026-12-03",decisionDate:null,verificationState:"historical-reconciliation-not-fresh"});
  const positive=item.supportIndices??[0],support=positive.map(byIndex),supRaw=positive.map(i=>raw[i]);
  const supportWithEditorial=[...support,...(editorial?[editorial]:[])];
  const rec=add("recurrence","recurrence",supRaw,rule.days,"supports",supportWithEditorial);
  dec("recurrence","recurrence",rule.days,"selected",[rec],"Reconstructed historical normal pattern, not individual confirmed editions. "+reason);
  const conflictIds=conflicts.map(c=>add(c.slug,c.field,raw[c.index],c.normalized??null,c.relation??"contradicts",[byIndex(c.index)]));
  const known=Object.fromEntries(Object.entries(rule.days).filter(([,h])=>h!==null)),unknown=Object.keys(rule.days).filter(k=>rule.days[k]===null);
  if(Object.keys(known).length){let h=add("hours","hours",supRaw,known,"supports",supportWithEditorial);dec("hours","hours",known,"selected",[h,...conflictIds.filter(id=>claims.find(c=>c.id===id).field==="hours")],"Historical selected timetable; qualifications and approximation retained. "+reason)}
  if(unknown.length){const scope={...sc,weekdays:unknown.map(Number)},h=add("unknown-hours","hours",supRaw,null,"does-not-establish",supportWithEditorial,scope);dec("unknown-hours","hours",null,"unknown",[h],"No settled hours on these weekdays.","Check current visitor timetable.",scope);}
  const ord=rule.ordinal??rule.ordinals;if(ord!==undefined){const c=add("ordinal","recurrenceOrdinal",supRaw,ord,"supports",supportWithEditorial);dec("ordinal","recurrenceOrdinal",ord,"selected",[c],"Retain normal monthly ordinal, not confirmed individual dates.")}
  const lim={...(rule.exclude?{exclude:rule.exclude}:{}),...(rule.from?{from:rule.from}:{}),...(rule.until?{until:rule.until}:{}),...(rule.hoursByDate?{hoursByDate:rule.hoursByDate}:{})};
  const c=add("limits","exceptions",reason,lim,"qualifies",[...references,...(editorial?[editorial]:[])]);dec("limits","exceptions",lim,"held",[c],"Publication limits and recorded exceptions are distinct from confirmed closures; see rationale. "+reason,"Review unresolved holiday or seasonal limits.");
  const locRefs=(item.locationIndices??positive).map(byIndex);
  let loc=add("venue","venue",location??supRaw,location??null,location?"supports":"does-not-establish",locRefs);
  dec("venue","venue",location??null,location?"selected":"unknown",[loc,...conflictIds.filter(id=>claims.find(c=>c.id===id).field==="venue")],location?"Historical recorded location; not a new geocode.":"Exact venue attribution not established in this batch.",location?null:"Review archived venue evidence.");
  let b=add("borough","borough",borough??null,borough??null,borough?"supports":"does-not-establish",support);
  dec("borough","borough",borough??null,borough?"selected":"unknown",[b],"Only explicit borough from source summary selected; no inference from postcode.",borough?null:"Review independent borough attribution.");
  const adRefs=(item.admissionIndices??positive).map(byIndex);
  const ad=add("admission","admission",item.admissionRaw??(admission?supRaw:"Visitor tariff not established in selected archive"),admission??null,admission?"supports":"does-not-establish",adRefs);
  dec("admission","admission",admission??null,admission?"selected":"unknown",[ad],admission?"Preserve visitor price scope and restrictions.":"No inference from stall fees, parking or silence.",admission?null:"Check visitor tariff if applicable.");
  let pub=add("public","publicEligibility",publicAccess??null,publicAccess??null,publicAccess?"supports":"does-not-establish",support);
  dec("public","publicEligibility",publicAccess??null,publicAccess?"selected":"unknown",[pub],"Public access as recorded, not inferred from a name alone.",publicAccess?null:"Check visitor eligibility.");
  for(let i=0;i<obs.length;i++){if(positive.includes(i)||conflicts.some(c=>c.index===i))continue;let failed=/failed|timeout|inaccessible|challenge|502|403/i.test(obs[i].raw.outcome??obs[i].raw.retrievalOutcome??obs[i].raw.retrieval??"");add("additional-"+i,"sourceQualification",raw[i],null,failed?"does-not-establish":"qualifies",[byIndex(i)]);}
  for(const z of dateClaims){const scope={year:2027,kind:"date-set",dates:z.dates};if(!z.dates.every(d=>p.explicitOccurrences.some(e=>e.date===d)))throw Error("date "+p.id);const refs=z.indices.map(byIndex);for(const field of ["dates","hours","admission"]){if(!Object.hasOwn(z,field))continue;const val=z[field];const c=add("explicit-"+field,field,z.raw??raw[z.indices[0]],val,val===null?"does-not-establish":"supports",refs,scope);dec("explicit-"+field,field,val,val===null?"unknown":"selected",[c],"Explicit edition evidence separate from normal recurrence.",val===null?"Check edition-specific details.":null,scope);}}
 }
 return {schemaVersion:1,snapshotCommit:inv.snapshotCommit,migratedOn:"2026-12-03",purpose:"Historical field attribution, not fresh verification. Source conflicts and unsupported fields remain explicit.",batch:name,sources:[...sources.values()],organisations,venues,events,claims,decisions,accessAttempts};
}
