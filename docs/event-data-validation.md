# Event data validation contract (#43)

Run `npm run validate:data` from the repository root. CI executes the same command before coverage tests. The validator discovers four-digit annual directories; all annual directories are included regardless of the runtime publication list. It does not change source data or browser imports.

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

Phase 2 adds resolver-based review warnings for redundant date/month exclusions and ineffective date overrides, plus same-day, same-venue alias candidates with matching names or strong visitor-link evidence. Pair warnings aggregate all shared dates; non-overlapping exact sessions are excluded, generic homepage alone is insufficient, and no data is edited. Normal explicit precedence is preserved. Venue matching is conservative (normalised text, not geographic identity); candidates require review and absence of a warning is not proof of uniqueness. Phase 3 adds optional admission metadata and stricter current published-evidence metadata checks. Existing evidence verification remains independent and unresolved claims are not converted into valid evidence by this structural check.

## Optional admission contract for #31

An absent or null admission value means no known price. Null clears an inherited default; an override replaces the whole admission object, not individual nested fields. No migration of price claims is implied.

- `status`: free, paid, unknown or tbc; describes general-public entry, not restricted tickets. Free means at least one verified genuinely free general admission option; otherwise paid requires a verified paid general admission option. Restricted-only or unknown offers do not imply a general-public price.
- `currency`: GBP, required with priced options. All monetary fields are safe integer pence.
- `options`: ticket objects with label, audience (general, child, concession, member, restricted), purpose (admission, optional-extra, voluntary-donation), optional session, status (free/paid), price, and mandatoryFeePence (integer or null for unknown; required for admission only).
- Price is fixed with amountPence, range with minPence and maxPence, from with minPence, or up-to with maxPence. Bounds inclusive; missing bounds are not zero. Separate zero-cost and paid offers rather than label a zero-inclusive price range paid unless a positive mandatory charge applies. Explicit paid up-to is not an exact known amount.
- A free entry option requires exactly £0 and confirmed zero mandatory charges. Paid entry may have zero base price with positive mandatory charges. Unknown mandatory charges are not zero. Optional extras and voluntary donations never determine general admission status. Non-general tickets do not qualify as general-public matches.
- `evidence`: URL, real reviewedOn ISO date, verification (verified/unverified), optional exact sourceId. Every priced option must have verified evidence, either on the option or inherited from its admission record. Optional bookingUrl and notes. Verification labels are editorial attestations; syntax validation cannot establish truth or reachability.
- Validate catalogue, annual, monthly and dated override values independently. The existing event resolver supplies the appropriate whole-object override. Filter matching and collection of actual prices belong to #31 and evidence research; do not infer them.

## Published evidence

The current published-claim audit continues to enforce exact claim keys, scope, retrieved observations for supported claims, source IDs and references. It now also checks syntactically usable absolute URLs, real consultation/publication/update dates, required observation metadata, and review-history references and dates. An unknown publication date may remain null. Historic archive imports are not retroactively required to have complete modern source metadata. Evidence truth and unresolved holiday claims remain outside structural validation.
