# ADR proposal and migration plan — canonical JSON data (#410)

Baseline: `f709f0fec2b5fd2b0af417cf08b359a2a0dad51d` (merged #409; 2026 active). This first PR adds a temporary migration parity gate and inventory, not JSON data or application changes.

## Decision proposal

Use version-controlled strict JSON for published facts, not executable JS. Keep a shared catalogue keyed by stable event ID, a per-year schedule with individual editions, normal and legacy rules, and a separate generated holiday-review array where applicable. Keep `data/event-catalog.json`, `data/2026/calendar.json`, `data/2027/calendar.json`, `data/2027/holiday-review.json` as proposed paths. Do not copy all normal occurrences into JSON or introduce a production database. JSON supports nested values with no new parser dependency; CSV does not; YAML requires a parser and introduces extra syntax/coercion choices; SQLite is better considered as derived offline tooling, not a browser dependency. Keep schema/version evolution documented and structural validation portable. Strict duplicate-key detection is required (JSON.parse alone is insufficient). Use deterministic formatting, UTF-8, newline at EOF, no comments or executable expressions. Keep editorial notes in docs or supported metadata. Generated JS, if necessary, must be derived and never edited as a second source.

## Initial inventory (verified at baseline)

| Area | Consumer / source | Migration implication |
|---|---|---|
| Canonical catalogue | js/data/eventCatalog.js (~83 KB) | Shared defaults, month overrides, IDs; convert by evaluated values, not regex |
| Annual 2026 | js/data/2026/calendar.js (~2 KB) | Contains a spread/map for Christmas dates; materialize those explicit rows without changing values/order |
| Annual 2027 | js/data/2027/calendar.js (~139 KB) | Explicit rows, normal schedule rules, annual overrides, exclusions; preserve array ordering |
| Holiday review | js/data/2027/holidayReview.js | Generated IDs, imported by annual module; migrate generator and verify same output |
| Browser | js/data/index.js, js/core/eventEngine.js, js/app.js, occurrenceIndex.js, calendarSearch.js | Current async annual loader and synchronous catalogue resolver; preserve shape and API, consider loading catalogue once before rendering; no accidental Node FS import in browser |
| CLI validation | scripts/validate-event-data.js | Discovers year folders under js/data; update discovery and reader, preserve errors/warnings |
| Published evidence | scripts/evidence/publishedClaimAudit.js, publishedClaimReport.js, holidayReviewData.js | Direct annual import and generated JS output; preserve claim keys/values/dates/status, retirements and history |
| Tests | tests/ (104 suites baseline) | Direct annual/catalogue imports, dynamic loader and historical evidence invariants; inventory exact references before removal |
| Browser workflow | scripts/calendar-search-browser.mjs and .github/workflows/calendar-search-browser.yml | Static server MIME and route support, Node import path, both annual years, subpath tests |
| Deployment | .github/workflows/ci.yml, wrangler.jsonc, config/calendar.config.js | Both static hosts; preserve ACTIVE_YEAR, relative URLs and build metadata; coordinate asset allowlist with #36 |
| Docs and automation | README, docs, #38/#39 annual workflows | Update contributor instructions and annual creation/cutover contract; #287 owns evidence directory restructuring |

The workflow captures a complete tracked-path list and grep hits at the immutable baseline. This is an initial inventory, not a claim that every reference has been individually reviewed. Audit the grep results, indirect imports and historical hash dependencies before deleting files.

## Loader decision to validate

Prefer browser-native JSON fetching with relative import.meta.url resolution and clear HTTP/parse/year errors, using a Node file reader adapter for validation/CLI; alternatively JSON module imports if supported across targeted browsers, Node and Jest/Babel. Evaluate synchronous shared catalogue dependency before choosing. A generated static ES module adapter is acceptable only if generation is deterministic, CI checks it against JSON, and both hosts serve the same derived build; no two editable copies. Avoid switching bundlers, introducing a backend, or restructuring the evidence database in this issue. Confirm no unintended public research assets; existing root deployment exposure belongs to #36.

## Exact parity gate

The pinned baseline is checked out into a temporary worktree. The same snapshot script runs against the baseline and candidate under Europe/London timezone. It recursively canonicalizes JSON object keys but preserves arrays, rejects unsupported/non-finite values, compares raw catalogue and composed annual records, all 365 dates of each year, identified resolver outputs, occurrence IDs/search text and review-only records, validation errors/warnings, full published audit claims/verification/retirements, original observation batches and holiday impact. SHA-256 per day and full snapshot plus byte comparison of canonical details detect changes that totals alone miss. CI uploads manifest and complete snapshots temporarily. Known baseline: 141 resolved 2026 records, 626 explicit and 24,377 normal patterns for 2027, 328 annual identities, 2,211 published claims (1,755 supported, 331 editorial, 125 outstanding), 765 observations and 15 retired exclusions; no data validation errors, five warnings. Actual hashes and exact review counts are to be obtained from the first passing run.

Gate is **temporary during format-only migration**: remove fixed historical parity enforcement after successful cutover, retain general regression/schema checks and durable baseline manifest; otherwise legitimate future research would fail. Frozen archived evidence is not rewritten. If baseline changes before migration begins, explicitly review and re-pin rather than quietly regenerating evidence.

## Delivery sequence

1. Baseline/inventory and design proposal (this PR).
2. Inspect complete reference inventory, resolve loader and schema decisions, add deterministic conversion and duplicate-key validation.
3. Switch one canonical source at a time (or a tightly scoped atomic switch if needed), update all consumers including generator and tests, remove obsolete hand-maintained modules only after exact parity.
4. Browser and static-host preview verification, payload comparison, deploy and rollback instructions; update annual workflows and contributor docs. Preserve 2026 selection and pause #48. Resume #31 metadata research only after migration is safe.

No event facts, research data, UI or ACTIVE_YEAR changed in this slice.

## Verified baseline and inventory review (7 December 2026)

[Parity run 47892016026](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47892016026), artefact 16091649981, independently downloaded and inspected. Both complete canonical snapshots and both manifests are byte-identical. Full SHA-256 `a130693c3f97d3d06a3778cdf7655ffa3ef2995e677d4f2ce85688d91fd1fca0`. Shared catalogue 335 records, hash `acc177a49e4cc9a0786e8968b24080c86748d7c44a6c5cf7dd8924636fb1707c`; 2026 raw hash `9898b85ab34bfd990a9b8f8f49f9931f1165a28dc072198dd430d5b4fe8ba855`, 22 explicit, 50 legacy weekly, 69 legacy monthly, 14 identities, no review-only records. 2027 raw hash `01dfd177d92b026fed63b5a7fba6e8b81b9193eb4b98a9d5e131d3d90047d6c2`, 626 explicit, 24377 normal, 328 identities, 223 review-only entries. Claim audit hash `828a097ae2fe996cd4c6c7310c5fb858450311400bf0b6a312ef745a9b2a3271`; 0 errors, 5 warnings. The ordinary lint workflow flagged an unused destructured variable in snapshot log formatting; corrected without changing snapshot semantics.

Inventory artefact has 326 hits in 68 tracked files, excluding evidence archive contents, including numerous static test imports of annual modules and catalogue. Direct path-sensitive consumer: tests/scheduleExceptionReviews2027.test.js checks generated holiday-review JS text byte-for-byte, so update generator and test together rather than dropping the assertion. CLI discovery uses js/data/ year directories, README instructs creation of JS annual module, package.json has obsolete main entry. Historical research reports refer to JS paths as historical context and should not be rewritten. Frozen evidence remains untouched. Thin import adapters at existing module paths can preserve synchronous catalogue access and existing tests during staged migration; these would contain no record literals. Before committing to import attributes, test static JSON imports in the actual Node 20 CI, Jest/Babel and Chromium served with application/json under repository subpath. If unsupported, evaluate deterministic generated adapters or a deliberate async initialization boundary; do not make silent fallback copies. JSON schema and duplicate-key validation follow in next PR. Full inventory excludes archive contents intentionally; validate archive provenance dependencies via existing frozen/effective fact tests.

## Shared catalogue migration

Native import attributes passed Node 20/24, Jest/Babel and four local Chromium cases in #412. Adopt thin JS import adapters, not generated duplicate data. The catalogue's 335 entries have been converted to strict UTF-8 JSON preserving key order, strings and nested month overrides. Conversion uses lexical handling of quoted strings, comments, identifier/numeric object keys and trailing commas; exact comparison against evaluated frozen baseline is mandatory, rather than trusting conversion alone. The shared adapter exports the same named object, now directly imported from JSON. CLI validation reads the original JSON text with duplicate-key detection and compares it to the runtime import before domain validation. The draft portable catalogue schema documents the structural contract; it is not yet independently enforced by a schema-validator engine (existing semantic validator remains authoritative). Further schemas and schema-check integration will follow annual migration. Original comments preserved below for editorial context; no claims added.

```text
// Shared descriptions and defaults for markets. Annual schedules reference
// these IDs rather than copying unchanged details.
//
// Names, locations, times and links are defaults, not immutable facts. A year
// whose information differs should specify only those changed fields in that
// year's schedule using an "overrides" object. The event engine also supports
// overriding appendDateToLink when that year's URL format differs.
    // The organiser's calendar and dated Chiswick Calendar listings agree on
    // 09:30–15:30 in winter; the FAQ/home page have conflicting 09:00 starts.
```

## 2026 annual migration

The 2026 established calendar now lives in data/2026/calendar.json. The existing Christmas spread/map expression has been materialized as its eight explicit date rows, not as additional recurrence expansions. All 22 explicit rows, six monthly rules and one weekly rule are retained; the original comments' 1-based months and ISO dates remain the contract. The original annual module is a thin native JSON export adapter, and CLI validation strictly parses and compares the migrated year during the staged transition. A draft annual structural schema accompanies it; semantic validation and the frozen exact parity gate remain mandatory. No change to active year or event facts. Once 2027 is migrated, replace temporary year-specific validation with generalized data directory discovery and schema enforcement.

## 2027 annual migration

Canonical schedule in data/2027/calendar.json contains 626 explicit rows in the same stable date-sorted order as the original runtime, 161 compact normal schedule rules, empty legacy arrays, and provisional status. Generated review-only IDs are separated into data/2027/holiday-review.json (116 IDs), with the original named import adapters composing exactly the existing runtime object. The generator now writes strict JSON; existing exact-byte review test points to the new source, and validation discovers canonical years under data/, parses all raw files strictly and compares composed records with the adapter. Normal schedules remain normal patterns, not confirmed individual openings. No evidence source/claim or ACTIVE_YEAR changes. Exact baseline parity remains mandatory. Draft schema for review IDs added; independent portable schema validation and loader cleanup are next.

## Permanent structural validation and consumer documentation

Independent Draft 2020-12 validation uses Ajv 8.17.1 in an isolated CI tooling directory, with no runtime dependency or edits to the project lockfile. Transitive versions of this isolated tooling are not separately locked (same trade-off as browser tooling); follow #36 for consolidation. Canonical catalogue and annual schemas reject undeclared top-level fields, validate override maps, weekday hours, separate review IDs and basic types. Existing semantic validation remains authoritative for real dates, price/evidence, cross-record references and precedence. Seven invalid-data controls demonstrate failure. Browser workflow now includes data-only changes. README and loader instructions specify canonical JSON and thin per-year compatibility adapters: this deliberate approach preserves direct test/tool imports and avoids a central registry or optional-file fetch probing. Historical audit text is left intact. No canonical records changed. Hosted browser/deployment verification, annual issue updates and retiring fixed historical gate remain pending.

## Final verification: load failures and deployment

#416 merged at 87d394d4b904752b432d20b5d0f6534e969aadb2 after independent Draft 2020-12 validation (four positive and seven negative controls), 108 suites/1039 tests, zero errors/five existing warnings, exact baseline equality and four browser configurations. Main build, schema, GitHub Pages deployment and Cloudflare build all succeeded. The new small start module catches failure of static imports (including the catalogue) before app initialization; the existing app catches annual loading failures and displays the same visible message rather than a blank calendar. Test missing shared/2027 data and malformed 2026/holiday-review JSON in isolated real Chromium contexts. Retain regular browser checks for normal success. No event data or active-year change. Public host checks will be recorded separately; green deployment status alone does not prove successful HTTP loading. Existing root-wide static deployment, cache/version policy and Cloudflare build metadata remain #36 responsibilities; no secret or private research data is added.

### Hosted verification and rollback

Temporary PR workflow verifies actual HTTPS responses, JSON MIME and exact SHA-256 bytes against canonical files, cache headers, desktop Chromium-rendered 2026 count/title/month anchors, 2027 module loading with expected explicit/rule/review counts, page errors, Pages build SHA and Cloudflare metadata availability. It also records uncompressed/gzip payload sizes for pre-migration JS and post-migration JSON, not field performance. The default Cloudflare hostname is a candidate inferred from the project name and existing account subdomain, not independently confirmed; repository variable CALENDAR_CLOUDFLARE_URL may override it. Preview URL is opt-in via CALENDAR_MIGRATION_PREVIEW_URL; no invented availability. If hosted verification cannot reach either site, record actual failures and retain the issue open. The web environment itself could not retrieve either URL. The PR tests already-deployed main rather than claiming candidate production deployment. Local fault-injection tests separately verify candidate startup errors.

Rollback: do not restore individual stale data files or mix versions. Before rollback, preserve current main and audit artefacts; revert the migration PRs in reverse order on a reviewed branch (or redeploy the entire immutable pre-migration commit f709f0fec2b5fd2b0af417cf08b359a2a0dad51d on both hosts if emergency recovery is required). Run ordinary validation and full 730-day parity against the baseline, verify 2026 remains selected, then verify host assets and build SHA. For a later data-enrichment release use its own last-known-good commit, not this historic baseline, to avoid losing reviewed edits. No force push or unreviewed production year change. Permanent deployment allowlist and coherent cache/version strategy remain #36 work.

### Production evidence (8 December 2026)

Hosted run [48134505471](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48134505471) confirmed both production hostnames (GitHub Pages repository subpath and https://greater-london-markets-events-calendar.sachinkainth.workers.dev/). Each served all four canonical files with status 200, JSON MIME and exact bytes; 2026 rendered 141 occurrences and 12 month anchors; 2027 module loaded 626 explicit rows, 161 rules, 116 review IDs. No page errors. Pages SHA 87d394d4b904752b432d20b5d0f6534e969aadb2 and deployment timestamp verified. Cloudflare serves development metadata; existing engineering issue #36 owns build metadata/cache/allowlist. Cache-Control Pages max-age=600, Cloudflare public,max-age=0,must-revalidate. Preview not supplied to workflow; Cloudflare preview build succeeded, live preview requests not independently verified. Browser run [48134505716](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48134505716) passed 2026 desktop/mobile (145/105 ms ready) and 2027 desktop/mobile (439/509 ms ready), zero accessibility violations, page errors, failed resources or overflow; four independent missing/malformed JSON fault cases showed visible load errors. These are local Chromium timings, not hosted latency measurements. Fixed a missing explicit Buffer import flagged by standard lint; no behavior change. Rerun required.
