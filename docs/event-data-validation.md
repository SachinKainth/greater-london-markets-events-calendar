# Event data validation contract — phase 1 (#43)

Run `npm run validate:data` from the repository root. CI executes the same command before coverage tests. The validator discovers four-digit annual directories; both 2026 and 2027 are included regardless of ACTIVE_YEAR. It does not change source data or browser imports.

| Record | Hard checks |
| --- | --- |
| Shared catalogue | Nonblank name and CSS class; optional default location; one of six supported categories; optional area, HTTP(S) link, boolean link suffix flag and display time; monthly overrides |
| Annual data | Four-digit year, established/provisional status, required explicit/monthly/weekly arrays; optional normal rules |
| Explicit edition | Existing catalogue ID, real Gregorian date in declared year, override maps and fields; resolved venue required |
| Legacy recurrence | Existing ID, valid Sunday ordinal, in-year exclusions and month/day override keys |
| Normal schedule | Existing ID, no duplicate normal/legacy identity, in-year ordered bounds, weekday map, valid ordinal(s)/fortnightly anchor, clock hours, date-specific hours and exclusion structure |
| Review-only index | IDs reference normal schedules |

A travelling series may omit a fixed catalogue location, but every rendered occurrence must have a nonblank resolved venue (including normal and legacy schedules). The engine applies annual/date/month overrides. Missing hours and links, explicit null overrides, qualified times, variable hours and unknown visitor arrangements are legitimate. A clock range closing at 24:00 or midnight is valid. Unstructured descriptive time text is accepted: do not pretend a session has exact hours if a programme does not supply them. URL checking is syntactic, not evidence of live reachability.

Diagnostics include year (or shared), identity, field path and reason. Hard errors exit nonzero. Repeated explicit identity/date and duplicate exclusion values are warnings requiring human review; no automatic deduplication. Explicit editions overlapping a normal schedule are deliberately allowed because explicit dates take precedence.

Phase 2 adds resolver-based review warnings for redundant date/month exclusions and ineffective date overrides, plus same-day, same-venue alias candidates with matching names or strong visitor-link evidence. Pair warnings aggregate all shared dates; non-overlapping exact sessions are excluded, generic homepage alone is insufficient, and no data is edited. Normal explicit precedence is preserved. Venue matching is conservative (normalised text, not geographic identity); candidates require review and absence of a warning is not proof of uniqueness. Phase 3: admission and source metadata contracts, evidence integration and any separately reviewed migrations. Existing evidence verification remains independent and unresolved claims are not converted into valid evidence by this structural check.
