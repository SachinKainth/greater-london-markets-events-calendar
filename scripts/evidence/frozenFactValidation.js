// Conservative snapshot comparison; never changes publication data or historical evidence.
const isDay = x => Number.isInteger(x) && x >= 0 && x <= 6;
const iso = x => typeof x === "string" && /^2027-\d{2}-\d{2}$/.test(x) &&
  !Number.isNaN(Date.parse(x)) && new Date(x).toISOString().slice(0,10) === x;
const equalSet = (a,b) => a.length === b.length && a.every(x=>b.includes(x));
const unique = xs => [...new Set(xs)];
const pair = x => {
  if (x && typeof x === "object" && !Array.isArray(x) &&
    typeof x.opens === "string" && typeof x.closes === "string") {
    return pair(x.opens+"–"+x.closes);
  }
  if (typeof x !== "string") return null;
  const m = x.match(/^(\d{2}:\d{2})\s*[–-]\s*(\d{2}:\d{2})$/);
  if (!m) return null;
  const valid = t => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t);
  if (!valid(m[1]) || !(valid(m[2]) || m[2] === "24:00")) return null;
  return {opens:m[1],closes:m[2]};
};
const equalHours = (a,b) => a.opens === b.opens && a.closes === b.closes;
const metadata = new Set(["archive-note","source-access","source-context","source-updated","source-publication",
  "source-redirect","source-date","source-quality","announcement-date","editorial-scope","review-trigger","page-heading"]);
const restrictedScope = /preview|private|trade|dealer|seller|exhibitor|member|early|priority|ticket|session terms|envelope|umbrella|parent|historic|prior|2026|season|reopen|series start|series end|closure|holiday|launch|programme|festival|trial|secondary|indexed|corroborat|not repeated|source date text/i;
function normalDays(record, fact) {
  const m = fact.scope.match(/^weekdays ([0-6](?:,[0-6])*)(?:; weather dependent)?$/);
  if (m) return m[1].split(",").map(Number);
  if (fact.scope === "normal schedule" || fact.scope === "recorded recurring hours") {
    const raw = record.rawValue;
    if (isDay(raw?.day)) return [raw.day];
    if (Array.isArray(raw?.days) && raw.days.every(isDay)) return raw.days;
  }
  return null;
}
export function compareAtomicFact(record,fact,subject,production) {
  const result = (status,reason,comparison=null)=>({status,reason,comparison});
  if (fact.disposition === "conflict") return result("source-conflict","Archived conflict retained; no winner selected.");
  if (fact.disposition === "unresolved") return result("source-unresolved","Archived missing or uncertain evidence retained.");
  if (fact.disposition === "not-visitor-fact") return result("non-visitor","Archived material not usable as visitor evidence.");
  if (metadata.has(fact.field)) return result("metadata","Source or editorial metadata, not a published event field.");
  const ids = unique(subject?.productionIds??[]);
  if (!ids.length) return result("unlinked","Original claim has no production identity; requires explicit crosswalk.");
  if (ids.length !== 1) return result("ambiguous-link","Original claim refers to multiple production identities; individual fact needs attribution.");
  if (!production || production.id !== ids[0] || record.productionId !== ids[0]) return result("manual-review","Production link absent or inconsistent.");
  if (fact.comparison) {
    const actual = fact.comparison.path.reduce((v,k)=>v?.[k],production);
    return result(JSON.stringify(actual)===JSON.stringify(fact.comparison.expectedFrozenValue)?"prior-comparison":"difference",
      "Rechecked stored comparison target, without expanding its semantic scope.",
      {path:fact.comparison.path,observed:fact.value,frozen:actual??null});
  }
  if (fact.field === "dates") {
    if (restrictedScope.test(fact.scope)) return result("manual-review","Date scope requires session or edition interpretation.");
    const dates = Array.isArray(fact.value)?fact.value:[fact.value];
    if (!dates.length || !dates.every(iso)) return result("manual-review","Only literal ISO 2027 dates are compared automatically.");
    const frozen = production.explicitOccurrences.map(e=>e.date);
    if (!frozen.length) return result("manual-review","No explicit occurrences; recurrence or deliberate hold must be examined separately.");
    const missing = unique(dates.filter(d=>!frozen.includes(d)));
    return result(missing.length?"not-in-snapshot":"agreement",
      missing.length?"Some archived dates are not explicit frozen occurrences; check recurrence, access and deliberate holds.":"All specified dates occur in the frozen explicit list; not a completeness or eligibility claim.",
      {path:["explicitOccurrences"],observed:dates,missing,frozen:unique(frozen)});
  }
  if (fact.field === "recurrence") {
    if (!production.normalRule) return result("manual-review","No frozen recurring rule.");
    const value = fact.value;
    const days = Array.isArray(value)&&value.length&&value.every(isDay)&&fact.scope==="weekday numbers; Sunday=0"?unique(value):
      value&&isDay(value.day)&&Array.isArray(value.ordinals)&&fact.scope==="weekday number Sunday=0; monthly ordinal"?[value.day]:null;
    if (!days) return result("manual-review","Recurrence text or qualifiers require interpretation.");
    const rule = production.normalRule, frozenDays = Object.keys(rule.days??{}).map(Number);
    const missing = days.filter(d=>!frozenDays.includes(d));
    const ordinals = !Array.isArray(value)?value.ordinals:null;
    const frozenOrdinals = rule.ordinals??(rule.ordinal?[rule.ordinal]:[]);
    const mismatch = missing.length>0 || (ordinals&&!equalSet(unique(ordinals),unique(frozenOrdinals)));
    return result(mismatch?"difference":"agreement",
      mismatch?"Archived weekday group or monthly ordinal differs from frozen rule.":"Specified weekday group (and ordinal when provided) matches; other days and exceptions not assessed.",
      {path:["normalRule"],observed:{days,ordinals},frozen:{days:frozenDays,ordinals:frozenOrdinals},missing});
  }
  if (fact.field === "hours") {
    const hours = pair(fact.value);
    if (!hours) return result("manual-review","Hours are incomplete, textual or qualified; require scope interpretation.");
    const days = normalDays(record,fact);
    if (days?.length && production.normalRule) {
      const frozen = days.map(day=>({day,value:production.normalRule.days?.[day]??null}));
      if (frozen.some(x=>!pair(x.value))) return result("not-in-snapshot","One or more weekday hours are absent; no hours invented.",{path:["normalRule","days"],observed:{days,...hours},frozen});
      const matches = frozen.every(x=>equalHours(hours,pair(x.value)));
      return result(matches?"agreement":"difference",matches?"Exact recurring time values agree for the specified weekdays; approximation and exceptions remain separate.":"Archived recurring hours differ from frozen hours on at least one scoped weekday.",{path:["normalRule","days"],observed:{days,...hours},frozen});
    }
    const date = fact.scope.match(/^(2027-\d{2}-\d{2}); recorded session terms$/)?.[1];
    if (!date || !iso(date)) return result("manual-review","Hours lack an unambiguous supported date or weekday scope.");
    const occurrences = production.explicitOccurrences.filter(e=>e.date===date);
    if (occurrences.length!==1) return result("not-in-snapshot","No unique explicit dated occurrence; access/recurrence needs review.",{path:["explicitOccurrences"],observed:{date,...hours},frozen:occurrences});
    const time = occurrences[0].overrides?.time??null, actual = pair(time);
    if (!actual) return result("not-in-snapshot","No simple occurrence-specific time override; catalogue defaults are outside this comparison.",{path:["explicitOccurrences"],observed:{date,...hours},frozen:time});
    const matches=equalHours(hours,actual);
    return result(matches?"agreement":"difference",matches?"Explicit dated time override agrees; eligibility not assessed.":"Explicit dated time override differs from archived time.",{path:["explicitOccurrences"],observed:{date,...hours},frozen:time});
  }
  return result("manual-review","Field not represented by this conservative schedule comparator.");
}
export function frozenFactValidation(db,reviews) {
  const claims = new Map(db.manifests.flatMap(m=>m.claims.map(c=>[c.id,c])));
  const production = new Map(db.inventory.production.map(p=>[p.id,p]));
  return reviews.flatMap(record=>{
    const subject=claims.get(record.legacyClaimId)?.subject;
    return record.facts.map(fact=>({factId:fact.id,legacyClaimId:record.legacyClaimId,
      sourceId:record.sourceId,consultation:record.consultation,archive:record.archive,
      productionIds:subject?.productionIds??[],candidateKeys:subject?.candidateKeys??[],
      field:fact.field,scope:fact.scope,value:fact.value,disposition:fact.disposition,
      ...compareAtomicFact(record,fact,subject,production.get(record.productionId))}));
  });
}
export function frozenFactSummary(rows) {
  const byStatus={},byField={};
  for(const row of rows){
    byStatus[row.status]=(byStatus[row.status]??0)+1;
    byField[row.field]??={};
    byField[row.field][row.status]=(byField[row.field][row.status]??0)+1;
  }
  return {totalFacts:rows.length,byStatus,byField,freshVerificationPerformed:false,
    fullClaimLevelCompletion:false,productionChanged:false};
}
