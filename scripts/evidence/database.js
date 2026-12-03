import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const base = "docs/research/evidence/2027";
const readJson = (root, path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const readFolder = (root, folder) => readdirSync(join(root, folder))
  .filter(name => name.endsWith(".json")).sort().map(name => readJson(root, join(folder, name)));

export function readEvidenceDatabase(root) {
  const inventory = readJson(root, join(base, "inventory.json"));
  const archiveIndex = readJson(root, join(base, "archive-index.json"));
  const batches = readFolder(root, join(base, "legacy-batches"));
  const curated = readFolder(root, join(base, "curated"));
  const heldCandidates = readFolder(root, join(base, "held-candidates")).flatMap(batch => batch.records);
  const historicalReviews = readFolder(root, join(base, "historical-review")).flatMap(batch => batch.records);
  const markdown = [
    readJson(root, join(base, "markdown-verification-index.json")),
    readJson(root, join(base, "markdown-research-index.json"))
  ];
  return { inventory, archiveIndex, batches, curated, markdown, heldCandidates, historicalReviews,
    manifests: batches.flatMap(batch => batch.manifests) };
}

export function evidenceSources(db) {
  const byId = new Map();
  for (const source of [...db.manifests.flatMap(m => m.sources), ...db.curated.flatMap(m => m.sources)]) {
    if (!byId.has(source.id)) byId.set(source.id, {id:source.id,url:source.url,classifications:[]});
    const item = byId.get(source.id);
    if (item.url !== source.url) throw new Error("Source ID collision: " + source.id);
    if (source.type || source.publisher || source.authority) {
      const classification={publisher:source.publisher??null,type:source.type??null,authority:source.authority??null};
      if (!item.classifications.some(x=>JSON.stringify(x)===JSON.stringify(classification))) item.classifications.push(classification);
    }
  }
  return [...byId.values()].sort((a,b)=>a.id.localeCompare(b.id));
}

export function evidenceCoverage(db) {
  const observations=db.manifests.flatMap(m=>m.observations);
  const claims=db.manifests.flatMap(m=>m.claims);
  const decisions=db.manifests.flatMap(m=>m.decisions);
  const curatedClaims=db.curated.flatMap(m=>m.claims);
  const curatedDecisions=db.curated.flatMap(m=>m.decisions);
  const report=(kind,item)=>{
    const key=kind==="candidate"?item.key:item.id;
    const matches=record=>kind==="candidate"?record.subject.candidateKeys.includes(key):record.subject.productionIds.includes(key);
    const curatedMatch=record=>kind==="candidate"?record.candidateKey===key:record.productionId===key;
    const relatedClaims=claims.filter(matches), relatedCurated=curatedClaims.filter(curatedMatch);
    return {kind,key,archivePaths:item.evidencePaths,recordedDisposition:item.recordedDisposition??null,
      historicalObservations:observations.filter(matches).length,
      historicalStructuredClaims:relatedClaims.filter(c=>!c.field.startsWith("unclassified")).length,
      historicalUnclassifiedClaims:relatedClaims.filter(c=>c.field.startsWith("unclassified")).length,
      historicalDecisions:decisions.filter(matches).length,
      curatedClaims:relatedCurated.length,
      curatedDecisions:curatedDecisions.filter(curatedMatch).length,
      curatedFields:[...new Set(relatedCurated.map(c=>c.field))].sort(),
      reviewRequired:true,
      reviewTrigger:item.review?.trigger??null
    };
  };
  return [...db.inventory.candidates.map(c=>report("candidate",c)),...db.inventory.production.map(p=>report("production",p))];
}

export function eventHistory(db,key) {
  const candidate=db.inventory.candidates.find(c=>c.key===key)??null;
  const production=db.inventory.production.find(p=>p.id===key)??null;
  if (!candidate && !production) return null;
  const keys=new Set(candidate?[candidate.key]:production.candidateKeys);
  const ids=new Set(candidate?candidate.productionIds:[production.id]);
  const match=s=>s.candidateKeys.some(k=>keys.has(k))||s.productionIds.some(k=>ids.has(k));
  const curatedMatch=c=>keys.has(c.candidateKey)||ids.has(c.productionId);
  const matches=db.manifests.flatMap(m=>{
    const records=m.records.filter(r=>match(r.subject));
    const recordIds=new Set(records.map(r=>r.id));
    return records.map(record=>({archive:m.archive,record,
      observation:m.observations.find(o=>o.id===record.id)??null,
      claims:m.claims.filter(c=>c.recordId===record.id),
      decisions:m.decisions.filter(d=>recordIds.has(d.recordId)&&d.recordId===record.id)}));
  });
  const archivePaths=[...new Set([...(candidate?.evidencePaths??[]),...(production?.evidencePaths??[])])];
  // Archive-only leads must not be interpreted as attribution to an observation.
  return {key,candidate,production,archivePaths,
    heldCandidate:db.heldCandidates.find(r=>r.candidateKey===key)??null,
    archives:db.archiveIndex.archives.filter(a=>archivePaths.includes(a.path)),
    records:matches,
    curatedClaims:db.curated.flatMap(m=>m.claims.filter(curatedMatch)),
    curatedDecisions:db.curated.flatMap(m=>m.decisions.filter(curatedMatch)),
    reviewRequired:true};
}

// Each dated occurrence is audited independently. An archival URL alone
// cannot satisfy a field; unknown and held decisions remain distinct.
export function occurrenceEvidenceCoverage(db) {
  const decisions=db.curated.flatMap(m=>m.decisions);
  const fields=["dates","hours","venue","borough","publicEligibility","admission"];
  return db.inventory.production.flatMap(p=>p.explicitOccurrences.map(e=>{
    const scoped=decisions.filter(d=>d.productionId===p.id&&d.scope.year===2027&&
      (d.scope.date===e.date||(Array.isArray(d.scope.dates)&&d.scope.dates.includes(e.date))));
    const statuses=Object.fromEntries(fields.map(field=>{
      const matches=scoped.filter(d=>d.field===field);
      const states=[...new Set(matches.map(d=>d.status))];
      return [field,states.length===0?"missing":states.length===1?states[0]:"mixed-review"];
    }));
    return {productionId:p.id,date:e.date,...statuses,
      missingFields:fields.filter(f=>statuses[f]==="missing"),
      decisionIds:scoped.map(d=>d.id),reviewRequired:true};
  }));
}

export function normalRuleEvidenceCoverage(db) {
  const decisions=db.curated.flatMap(m=>m.decisions);
  const fields=["recurrence","hours","venue","borough","publicEligibility","admission","exceptions"];
  return db.inventory.production.filter(p=>p.normalRule).map(p=>{
    const scoped=decisions.filter(d=>d.productionId===p.id&&d.scope.year===2027&&
      (d.scope.kind==="normal-series"||d.scope.kind==="exception"));
    const statuses=Object.fromEntries(fields.map(field=>{
      const matches=scoped.filter(d=>d.field===field);
      const states=[...new Set(matches.map(d=>d.status))];
      return [field,states.length===0?"missing":states.length===1?states[0]:"mixed-review"];
    }));
    return {productionId:p.id,...statuses,missingFields:fields.filter(f=>statuses[f]==="missing"),
      decisionIds:scoped.map(d=>d.id),reviewRequired:true};
  });
}

export function databaseSummary(db) {
  const totals=db.manifests.reduce((a,m)=>{for(const [k,v] of Object.entries(m.counts))a[k]=(a[k]??0)+v;return a;},{});
  const coverage=evidenceCoverage(db);
  return {inventory:db.inventory.counts,archiveFiles:db.archiveIndex.archives.length,
    migratedVerificationManifests:db.manifests.length,distinctSourceUrls:evidenceSources(db).length,
    historical:totals,curatedClaims:db.curated.reduce((n,m)=>n+m.claims.length,0),
    curatedDecisions:db.curated.reduce((n,m)=>n+m.decisions.length,0),
    curatedCandidateKeys:coverage.filter(c=>c.kind==="candidate"&&c.curatedClaims>0).length,
    curatedProductionIds:coverage.filter(c=>c.kind==="production"&&c.curatedClaims>0).length,
    explicitOccurrencesWithDateDecision:occurrenceEvidenceCoverage(db).filter(c=>c.dates==="selected").length,
    normalRulesWithRecurrenceDecision:normalRuleEvidenceCoverage(db).filter(c=>c.recurrence==="selected").length,
    productionWithArchiveLink:db.inventory.production.filter(p=>p.evidencePaths.length>0).length,
    candidatesWithArchiveLink:db.inventory.candidates.filter(c=>c.evidencePaths.length>0).length,
    heldCandidateDecisions:db.heldCandidates.length,
    heldCandidateClaims:db.heldCandidates.reduce((n,r)=>n+r.claims.length,0),
    reviewRequired:true};
}

export function toCsv(rows) {
  if (!rows.length) return "";
  const keys=[...new Set(rows.flatMap(r=>Object.keys(r)))];
  const value=v=>v===null||v===undefined?"":typeof v==="object"?JSON.stringify(v):String(v);
  // Guard spreadsheet consumers against formula injection from source text.
  const cell=v=>{let s=value(v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
  return [keys.map(cell).join(","),...rows.map(r=>keys.map(k=>cell(r[k])).join(","))].join("\n")+"\n";
}

export function exportEvidence(db,kind) {
  if(kind==="held-candidates") return db.heldCandidates;
  if(kind==="coverage") return evidenceCoverage(db);
  if(kind==="occurrences") return occurrenceEvidenceCoverage(db);
  if(kind==="rules") return normalRuleEvidenceCoverage(db);
  if(kind==="sources") return evidenceSources(db);
  if(kind==="observations") return db.manifests.flatMap(m=>m.observations.map(o=>({archive:m.archive.path,...o})));
  if(kind==="claims") return [...db.manifests.flatMap(m=>m.claims.map(c=>({archive:m.archive.path,...c}))),...db.curated.flatMap(m=>m.claims)];
  if(kind==="decisions") return [...db.manifests.flatMap(m=>m.decisions.map(d=>({archive:m.archive.path,...d}))),...db.curated.flatMap(m=>m.decisions)];
  throw new Error("Unknown export kind: "+kind);
}
