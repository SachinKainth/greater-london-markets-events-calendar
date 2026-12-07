# ADR: Retain modular vanilla JavaScript (#58)

Status: proposed for review, 7 December 2026. Decision: no React migration for the next visitor-experience milestone. This ADR does not authorize implementation or change the deployed site.

## Context and options

The calendar has grown to 328 identities and 25,003 resolved 2027 occurrences (626 explicit, 24,377 normal patterns, not confirmed individual openings). The existing bootstrap is 39 lines, renderer 148, navigation 25; annual data, date functions and resolver are already separate. The challenge is shared state for search, filters, date navigation, list/calendar/map and accessibility, rather than a demonstrated rendering bottleneck.

1. Retain vanilla ES modules, introduce pure state and occurrence selectors, and improve view adapters incrementally. No production framework dependency or hosting migration. Requires discipline around DOM ownership, lifecycle and accessibility.
2. React 19 + Vite: declarative components, composable lifecycle and state, mature ecosystem, potentially easier maintenance for complex interactive views. Adds runtime, build/dependency updates and migration/parity costs. No demonstrated material benefit yet.
3. Static pre-rendering: complementary to either option for #46, not a reason to require a framework or server. No Next.js, backend or TypeScript migration in this decision.

## Evidence

Experimental draft [#400](https://github.com/SachinKainth/greater-london-markets-events-calendar/pull/400), DO NOT MERGE. First run [47717648778](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47717648778), second run [47817640110](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47817640110), exact head 3ad82972aa264960dc40b700b44431718ec75963; [raw report, dependencies and screenshots](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47817640110/artifacts/16059106147) (temporary artifact). Second run: 18 fresh Chromium contexts, three trials each for baseline/vanilla/React at 1440×1000 and 390×844, rotated ordering; pinned direct dependencies React 19.3.1, Vite 8.4.1, Playwright 1.65.2, axe-core/playwright 4.14.1. Same real resolver/data, equivalent experimental UI and synthetic price/geography fixtures. Baseline has no filters and uses a local response-only year switch; not a feature-equivalent implementation.

| Metric (second run) | Baseline | Vanilla prototype | React prototype |
|---|---:|---:|---:|
| Desktop initial load, median (range), ms | 324 (323–348) | 324 (312–332) | 349 (345–401) |
| Mobile initial load, median (range), ms | 317 (314–322) | 316 (313–331) | 332 (311–334) |
| Desktop search interaction range, ms | n/a | 19–78 | 22–67 |
| Mobile search interaction range, ms | n/a | 20–62 | 23–65 |
| Initial DOM elements | 5,265 | 3,420 | 3,420 |
| Gzip JS + CSS, kB (rounded Vite output) | not comparable | 33.55 | 101.50 |
| axe violations (rules) | 3 | 1 | 1 |

Gzip totals include common assets once: 31.82 kB shared JS + 0.45 CSS + 1.28 vanilla / 69.23 React. HTML excluded. React adds about 68 kB compressed; first-run result approximately 33.7 vs 100.9 kB. Browser timing is local CI wall-clock, not LCP/INP, network or real-device evidence. Ranges include different queries and repeated trials, not percentiles. No statistical superiority claimed. Baseline axe findings: color contrast (2 nodes), missing main landmark (1), region (1005); both prototypes region (7 nodes). No horizontal overflow or page JS errors in tested viewports. Automated axe is not full accessibility certification.

All trials preserve the exact full-year occurrence counts, month/Today anchors (fixed 15 June 2027), keyboard search and opening regular groups, reload persistence, and parity for query and combined filters (346 explicit / 12,786 normal for the synthetic test). Normal patterns remain labelled, exceptions are not event listings. No actual postcode lookup, borough correctness, price evidence, map rendering or real combined filter eligibility proven; those are #31/#45 work. Local static repository-subpath loading was exercised, and Cloudflare branch build succeeded, not proof of served Vite dist or hosted browser behaviour. Existing Pages deployment and Cloudflare are unchanged by this ADR. SEO: baseline and prototypes rely on JS for content; neither framework automatically improves indexability. Experiment uses noindex; #46 must decide canonical host, crawlable useful pages and evidence-safe structured data.

## Recommended architecture

Keep calendar data and recurrence engine independent of UI. Build one immutable occurrence index per active year, with stable production identity + date + edition/session key (not display name, not unstable array index). Do not merge explicit and normal status or lose exclusion-review context. Keep current domain tests and validation gate.

- State: a single pure reducer/store for query, date range, categories, borough IDs, postcode resolution/radius, price criteria and view. Validate actions, define AND between groups and OR within multi-select, derive results from a single selector. Treat unknown/approximate metadata explicitly. Never infer free, distance or confirmed opening.
- Selectors: resolve data once, normalise searchable fields, index by date and identity; derive filtered IDs/counts once per state update. Price and distance logic pure and separately tested; URL parser/serializer versioned and validated. Preserve existing month anchors and Today; query parameters exclude personal postcode unless explicitly justified, use privacy-conscious transient state. Browser back/forward and clear/reset tested.
- View adapters: accessible controls, result status, calendar/month/day/event cards, optional list and map, all subscribe to one result model. Keep normal groups lazy; preserve keyboard focus and expansion state; use DOM APIs/textContent rather than inserting untrusted strings as HTML. No duplicated filter logic across views. Use native semantics, landmarks, labels, focus and no-results states. Component-style ES modules with clear mount/update/dispose lifecycle; no global library.
- Tests: unit (reducers, selectors, URL and domain edge cases), existing deterministic Jest schedule/data tests, DOM integration for adapters/keyboard and focus, browser parity at desktop/mobile with realistic volumes, actual hosted smoke checks for both targets. Include negative evidence/unknown data tests. Fix baseline contrast and landmarks as part of UX work, and require no new serious/critical axe violations. Manual mobile and screen reader checks remain necessary.
- Proposed budgets for comparable local CI fixture (not production SLOs): initial ready median <= 500 ms, filter interaction p95 <= 100 ms over repeated queries, no horizontal overflow/JS errors, no eager expansion of 24k normal rows, <= 50 kB gzip for equivalent 2027 prototype JS/CSS before maps. Measure real-device/network performance under #46; revisit budgets for richer functionality. Record baselines and changes, not fragile assertions on individual CI milliseconds.

## Incremental delivery and deployment

No runtime framework or Vite build required for this decision. First establish stable occurrence model/state and pure tests; then implement search/category/date filters in #31; separately add evidence-backed borough/coordinates and price filters, and shared list/map adapter (#45). Coordinate #30/#35 navigation/event details. Avoid a combined parity rewrite and feature PR. Keep #42 research independent. #36 should separately isolate production static output (current root upload and Wrangler root can expose development files), preserve relative repository subpaths, build metadata, existing canonical URLs and preview workflow, test deployed year/assets on both hosts. #46 owns SEO/pre-rendering. Every change gated by existing CI and preview parity; rollback by reverting feature PR, redeploying known-good main, verifying build SHA and active year. No event data or year switch in this ADR.

Revisit React only if measured state synchronisation defects, view lifecycle/maintenance complexity or repeated performance failures persist despite modular architecture, or new features demonstrate a concrete benefit in a comparable prototype. Require a reviewed decision, incremental parity plan, static deployment/rollback and no feature/data drift. Do not equate growth in dataset size with a need for React.
