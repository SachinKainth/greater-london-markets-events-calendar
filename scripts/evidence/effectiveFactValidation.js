// Additive comparison view; never rewrite original archive subjects or facts.
import { compareAtomicFact, frozenFactValidation, frozenFactSummary } from "./frozenFactValidation.js";
import { factAttribution } from "./factAttribution.js";

export function effectiveFactValidation(db, reviews, overlays) {
  const original = frozenFactValidation(db, reviews);
  const attribution = factAttribution(db, reviews, overlays);
  const facts = new Map(reviews.flatMap(record => record.facts.map(fact => [fact.id, {record, fact}])));
  const links = new Map(attribution.map(row => [row.factId, row]));
  const production = new Map(db.inventory.production.map(p => [p.id, p]));
  return original.map(row => {
    const link = links.get(row.factId);
    const {record, fact} = facts.get(row.factId);
    const out = {...row, originalStatus:row.status, originalReason:row.reason,
      attributionStatus:link.status, attributionBasis:link.basis,
      effectiveProductionId:link.productionId, effectiveCandidateKey:link.candidateKey,
      pointer:link.pointer,contextKind:link.contextKind??null,contextProductionIds:link.contextProductionIds??[]};
    // Conflict, source uncertainty and non-visitor classifications always take precedence.
    if (!["unlinked", "ambiguous-link"].includes(row.status)) return out;
    if (link.status === "context-only") return {...out, status:"context-only",
      reason:"Reviewed operator, policy, source or out-of-scope event context; no individual production comparison."};
    if (link.status === "shared-context") return {...out, status:"shared-context",
      reason:"Reviewed shared programme, policy or edition context; no individual production comparison."};
    if (link.status === "held-candidate") return {...out, status:"held-candidate",
      reason:"Historical fact belongs to an explicitly held candidate; no production comparison."};
    if (link.status !== "production-attributed" || link.basis !== "explicit-fact-crosswalk") return out;
    const target = production.get(link.productionId);
    if (!target) throw new Error("Missing attributed production: "+link.productionId);
    // An old stored comparison is not portable to a different identity.
    if (fact.comparison && record.productionId !== target.id) return {...out, status:"manual-review",
      reason:"Stored comparison was not made against this attributed identity."};
    const effective = compareAtomicFact({...record, productionId:target.id}, fact,
      {productionIds:[target.id], candidateKeys:link.candidateKey?[link.candidateKey]:[]}, target);
    return {...out, ...effective};
  });
}

export function effectiveFactSummary(rows) {
  const transitions = {};
  for (const row of rows) {
    const key = row.originalStatus+" -> "+row.status;
    transitions[key] = (transitions[key]??0)+1;
  }
  return {...frozenFactSummary(rows), transitions,
    remainingAttributionQueue:rows.filter(r=>["unlinked","ambiguous-link"].includes(r.status)).length};
}
