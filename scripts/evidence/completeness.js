// Auditable completeness is distinct from fresh verification or calendar correctness.
import { occurrenceEvidenceCoverage, normalRuleEvidenceCoverage, evidenceSources } from "./database.js";
const dateFields=["dates","hours","venue","borough","publicEligibility","admission"];
const ruleFields=["recurrence","hours","venue","borough","publicEligibility","admission","exceptions"];
const heldFields=["dates","hours","venue","borough","publicEligibility","admission"];
const statuses=["selected","unknown","held","mixed-review","missing"];
const unique=values=>[...new Set(values)].sort();
const keyOf=v=>JSON.stringify(v);
const fieldsFor=kind=>kind==="occurrence"?dateFields:ruleFields;

export function identityCoverage(db){
  const events=db.curated.flatMap(b=>b.events);
  const production=new Set(events.map(e=>e.productionId));
  const candidates=new Set([...events.map(e=>e.candidateKey).filter(Boolean),...db.heldCandidates.map(e=>e.candidateKey)]);
  return [
    ...db.inventory.production.map(p=>({kind:"production",key:p.id,accounted:production.has(p.id)})),
    ...db.inventory.candidates.map(c=>({kind:"candidate",key:c.key,accounted:candidates.has(c.key),disposition:c.recordedDisposition}))
  ];
}
export function fieldCoverage(db){
  const decisions=new Map(db.curated.flatMap(b=>b.decisions).map(d=>[d.id,d]));
  const rows=[];
  const append=(kind,r)=>{
    for(const field of fieldsFor(kind)){
      const matches=r.decisionIds.map(id=>decisions.get(id)).filter(d=>d?.field===field);
      const values=unique(matches.filter(d=>d.status==="selected").map(d=>keyOf(d.selectedValue)));
      const reviewReasons=[];
      if(r[field]!=="selected")reviewReasons.push(r[field]);
      // Same field may legitimately contain several qualified representations (e.g. admission tiers).
      // Report rather than automatically choose or mark them false.
      if(values.length>1)reviewReasons.push("multiple-selected-representations");
      rows.push({kind,productionId:r.productionId,date:r.date??null,field,status:r[field],
        decisionIds:matches.map(d=>d.id),selectedValues:values.map(x=>JSON.parse(x)),
        reviewReasons,nextReview:unique(matches.map(d=>d.nextReview).filter(Boolean))});
    }
  };
  occurrenceEvidenceCoverage(db).forEach(r=>append("occurrence",r));
  normalRuleEvidenceCoverage(db).forEach(r=>append("normal-rule",r));
  return rows;
}
export function heldFieldCoverage(db){
  return db.heldCandidates.flatMap(r=>heldFields.map(field=>{
    const names=field==="dates"?["dates","programmeDates","fairDates","firstDate","returnWindow","seasonBounds","recurrence"]: [field];
    const claims=r.claims.filter(c=>names.includes(c.field));
    return {candidateKey:r.candidateKey,field,claimIds:claims.map(c=>c.id),
      status:claims.length?"historical-claims-recorded":"missing",
      publicationStatus:r.decision.status,review:r.decision.review};
  }));
}

// These sourceIndices were inspected against the original manifest's observation
// array. No other numeric references are automatically interpreted.
const indexedManifest="docs/research/verification/2027-collect-future-icons-integration-2026-12-03.json";
const approvedIndices=new Map([["/decisions/0",[0,1,2]],["/decisions/1",[3,4,5,6]],["/decisions/2",[7,8]]]);
const sourceOnlyManifest="docs/research/verification/2027-specialist-fairs-verified-2026-12-01.json";
export function legacyReferenceReview(db){
  const all=db.manifests.flatMap(m=>m.observations.map(o=>({archive:m.archive.path,...o})));
  return db.manifests.flatMap(m=>m.decisions.flatMap(d=>d.unresolvedReferences.map(ref=>{
    const result={archive:m.archive.path,decisionId:d.id,decisionPointer:d.origin.pointer,subject:d.subject,
      originalReference:ref,status:"unresolved",observationId:null,sourceId:null,
      relatedLaterObservationIds:[],reason:"No reviewed mapping; preserve original token."};
    if(m.archive.path===indexedManifest&&ref.field==="sourceIndices"&&approvedIndices.get(d.origin.pointer)?.includes(ref.value)){
      const hits=m.observations.filter(o=>o.origin.pointer==="/observations/"+ref.value);
      if(hits.length===1)return {...result,status:"mapped-original-observation",observationId:hits[0].id,sourceId:hits[0].sourceId,
        reason:"Reviewed exact zero-based index into the archived manifest observations array."};
    }
    if(m.archive.path===sourceOnlyManifest&&["/held/0","/held/1"].includes(d.origin.pointer)&&ref.field==="sources"&&typeof ref.value==="string"&&/^https?:\/\//.test(ref.value)){
      const id="source:"+ref.value;
      if(m.sources.some(s=>s.id===id))return {...result,status:"source-only-original-observation-missing",sourceId:id,
        relatedLaterObservationIds:all.filter(o=>o.sourceId===id&&o.archive!==m.archive.path&&o.consultation.value==="2026-12-03").map(o=>o.id),
        reason:"Original hold recorded URL and rationale, not a local observation record. Later observations are separate; never backdate them."};
    }
    return result;
  })));
}

export function unclassifiedReview(db){
  const reviews=new Map((db.historicalReviews??[]).map(r=>[r.legacyClaimId,r]));
  // The archival record may already be referenced by a curated field. That does
  // not establish that every sentence or field in the original was reviewed.
  const refs=new Map();
  for(const b of db.curated)for(const c of b.claims)for(const r of c.evidenceRefs){
    if(r.pointer===undefined)continue;
    const k=r.path+"#"+r.pointer;
    if(!refs.has(k))refs.set(k,[]);
    refs.get(k).push(c.id);
  }
  for(const h of db.heldCandidates)for(const o of h.observations){
    const k=o.path+"#"+o.pointer;
    if(!refs.has(k))refs.set(k,[]);
    refs.get(k).push(...h.claims.filter(c=>c.observationIds.includes(o.id)).map(c=>c.id));
  }
  return db.manifests.flatMap(m=>m.claims.filter(c=>c.field.startsWith("unclassified")).map(c=>{
    const record=m.records.find(r=>r.id===c.recordId);
    const links=unique([...(refs.get(m.archive.path+"#"+record?.origin.pointer)??[]),...(refs.get(m.archive.path+"#"+c.origin.pointer)??[])]);
    return {archive:m.archive.path,claimId:c.id,recordId:c.recordId,subject:c.subject,pointer:c.origin.pointer,
      rawValue:c.rawValue,curatedRecordLinks:links,review:reviews.get(c.id)??null,status:reviews.has(c.id)?"historical-review-recorded":"needs-narrative-review",
      compositeTopicReview:reviews.get(c.id)?.statements.some(s=>s.relatedFields?.length>0)??false,
      atomicReconciliationStatus:"not-assessed-by-narrative-review"};
  }));
}
export function sourceReview(db){
  const registry=new Map(evidenceSources(db).map(s=>[s.id,{...s,observationIds:[],heldObservationIds:[],recordedTypes:[],recordedPublishers:[]}]));
  const ensure=(id,url)=>{
    if(!registry.has(id))registry.set(id,{id,url,classifications:[],observationIds:[],heldObservationIds:[],recordedTypes:[],recordedPublishers:[]});
    return registry.get(id);
  };
  for(const m of db.manifests)for(const o of m.observations){
    if(!o.sourceId)continue;
    const r=ensure(o.sourceId,o.sourceId.slice(7));r.observationIds.push(o.id);
    if(o.recordedSourceType)r.recordedTypes.push(o.recordedSourceType);
    if(o.recordedPublisher)r.recordedPublishers.push(o.recordedPublisher);
  }
  for(const h of db.heldCandidates)for(const o of h.observations){
    if(!o.sourceId)continue;
    ensure(o.sourceId,o.sourceId.slice(7)).heldObservationIds.push(o.id);
  }
  return [...registry.values()].sort((a,b)=>a.id.localeCompare(b.id)).map(r=>({...r,
    recordedTypes:unique(r.recordedTypes),recordedPublishers:unique(r.recordedPublishers),
    reviewReasons:[
      ...(!r.classifications.some(c=>c.type)&&!r.recordedTypes.length?["source-type-not-recorded"]:[]),
      ...(!r.classifications.some(c=>c.publisher)&&!r.recordedPublishers.length?["publisher-not-recorded"]:[]),
      ...(!r.classifications.some(c=>c.authority)?["authority-not-classified"]:[]),
      ...(!r.observationIds.length&&!r.heldObservationIds.length?["no-structured-observation"]:[])
    ]}));
}
export function observationReview(db){
  return db.manifests.flatMap(m=>m.observations.map(o=>({archive:m.archive.path,id:o.id,sourceId:o.sourceId,consultation:o.consultation,recordedOutcome:o.recordedOutcome,
    reviewReasons:[...(!o.sourceId?["source-url-missing"]:[]),...(!o.consultation.value?["consultation-date-missing"]:[]),...(!o.recordedOutcome?["retrieval-outcome-missing"]:[])]})));
}
export function completenessAudit(db){
  const identities=identityCoverage(db),fields=fieldCoverage(db),held=heldFieldCoverage(db),refs=legacyReferenceReview(db),unclassified=unclassifiedReview(db),sources=sourceReview(db),observations=observationReview(db);
  const counts=rows=>Object.fromEntries(statuses.map(s=>[s,rows.filter(r=>r.status===s).length]));
  const grouped=Object.fromEntries(["occurrence","normal-rule"].map(kind=>[kind,Object.fromEntries(fieldsFor(kind).map(field=>[field,counts(fields.filter(r=>r.kind===kind&&r.field===field))]))]));
  const dates=fields.filter(r=>r.kind==="occurrence"&&r.field==="dates"),rules=fields.filter(r=>r.kind==="normal-rule"&&r.field==="recurrence");
  return {year:2027,identities:Object.fromEntries(["production","candidate"].map(k=>[k,{total:identities.filter(r=>r.kind===k).length,accounted:identities.filter(r=>r.kind===k&&r.accounted).length}])),
    dateDispositions:counts(dates),recurrenceDispositions:counts(rules),fieldSlots:fields.length,fieldStatuses:counts(fields),fieldsByScope:grouped,
    heldFields:{total:held.length,withHistoricalClaims:held.filter(r=>r.status==="historical-claims-recorded").length,missing:held.filter(r=>r.status==="missing").length},
    multipleSelectedRepresentations:fields.filter(r=>r.reviewReasons.includes("multiple-selected-representations")).length,
    legacyReferences:{total:refs.length,mapped:refs.filter(r=>r.status==="mapped-original-observation").length,sourceOnly:refs.filter(r=>r.status==="source-only-original-observation-missing").length,unresolved:refs.filter(r=>r.status==="unresolved").length},
    unclassified:{total:unclassified.length,withCuratedRecordLinks:unclassified.filter(r=>r.curatedRecordLinks.length).length,reviewed:unclassified.filter(r=>r.status==="historical-review-recorded").length,needsNarrativeReview:unclassified.filter(r=>r.status==="needs-narrative-review").length,compositeTopicRecords:unclassified.filter(r=>r.compositeTopicReview).length,atomicReconciliationNotAssessed:unclassified.filter(r=>r.atomicReconciliationStatus==="not-assessed-by-narrative-review").length},
    sourceRecords:{total:sources.length,withReviewReasons:sources.filter(r=>r.reviewReasons.length).length},
    historicalObservations:{total:observations.length,withMissingMetadata:observations.filter(r=>r.reviewReasons.length).length},
    freshVerificationPerformed:false,fullClaimLevelCompletion:false,
    note:"Identity and date disposition counts include historical decisions, not certification. Unknown/held/mixed/missing and source gaps require review."};
}
export function exportAudit(db,kind){
  if(kind==="identity-gaps")return identityCoverage(db).filter(r=>!r.accounted);
  if(kind==="field-coverage")return fieldCoverage(db);
  if(kind==="field-gaps")return fieldCoverage(db).filter(r=>r.reviewReasons.length);
  if(kind==="held-fields")return heldFieldCoverage(db);
  if(kind==="legacy-refs")return legacyReferenceReview(db);
  if(kind==="unclassified")return unclassifiedReview(db);
  if(kind==="unreviewed-narratives")return unclassifiedReview(db).filter(r=>r.status==="needs-narrative-review");
  if(kind==="composite-narratives")return unclassifiedReview(db).filter(r=>r.compositeTopicReview);
  if(kind==="source-gaps")return sourceReview(db).filter(r=>r.reviewReasons.length);
  if(kind==="observation-gaps")return observationReview(db).filter(r=>r.reviewReasons.length);
  throw new Error("Unknown audit export: "+kind);
}
