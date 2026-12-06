# Published 2027 claim verification

This is a separate, stricter audit than the historical migration gate. The inventory is generated from the real 2027 calendar and shared catalogue through the actual event resolver. It includes explicit date sets, ordinary schedule patterns, boundaries, exclusions, exception hours, effective names, venues, hours and exact visitor links after date/month overrides. Categories are editorial classifications, not externally asserted facts. Prices and boroughs are not rendered in the current UI; their historical evidence remains in the database. Missing hours are not an assertion and are not invented. The normal-schedule UI qualifies generated dates as usual patterns, not confirmed individual openings.

A reviewed historical decision, successful CI, or a URL in a record does not establish actual source support. All live claims start unreviewed in this audit unless a specific inspection is recorded. Each supporting check records the exact live value, source observation IDs, scope and reason; a normal pattern check never certifies each generated occurrence. Explicit scopes must match the exact dates. Disputed or unestablished values remain outstanding; no publication changes are made by this report. A source check cannot certify changed values automatically. Use short faithful extracts, actual consultation date and scope; do not invent evidence.

Commands:
- `node scripts/evidence/publishedClaimReport.js` — live verification summary
- `node scripts/evidence/publishedClaimReport.js --json` — all exact claims and dispositions
- `node scripts/evidence/publishedClaimReport.js --outstanding-csv` — actionable worklist
- `node scripts/evidence/publishedClaimReport.js --require-verified` — exits nonzero until all actual published claims are supported or justified editorial classifications

Initial batch: directly inspected Seven Sisters, Acton and Maltby operator pages on 5 December 2026. Acton hours and exact seasonal bounds remain disputed/unestablished. Holiday exclusions and precise exceptions require separate supporting evidence. No production change.

## Re-review of outstanding claims

Keep one current check per exact published claim key. When reassessing a check without changing its live value or scope, append the old disposition to `reviewHistory` (review date, status, rationale and observation IDs), append newly consulted observations with their own dates, and update the current check with `reviewedOn`, rationale, observation IDs and `nextReviewTrigger` where appropriate. Never remove contradictory or earlier observations. The audit counts the current check only; history remains available in the JSON and Git. A supported disposition may reflect a reasoned selection among conflicting source statements when specific operational evidence is demonstrably stronger; document the contradiction and the remaining review trigger, rather than imply that the source itself has been corrected. If the conflict is material and cannot yet be adjudicated, keep `disputed`. If a live value changes, reconcile the exact claim key and preserve the prior value separately rather than treating this procedure as support for the new value. Follow-up triggers are candidates for the #49 monitoring workflow; recording one here does not imply that a monitoring job exists.
