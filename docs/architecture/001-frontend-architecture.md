# ADR 001 — Retain modular vanilla JavaScript (#58)

**Status:** Proposed for review; no framework migration authorised.  
**Date:** 7 December 2026  
**Scope:** Frontend architecture only. Preserve the static calendar, annual data, evidence gates, canonical paths and production year.

## Context and options

The existing bootstrap (39 lines), renderer (148 lines) and navigation module (25 lines) already sit apart from the shared event engine, date utilities and annual datasets. The real 2027 calendar has 626 explicitly dated occurrences and 24,377 normal-pattern occurrences across 328 identities. Normal markets are expanded lazily; they must never be represented as individually confirmed openings. Search, combined filters, calendar/list/map synchronisation and event details will add state complexity.

1. **Modular vanilla JS:** retain browser ES modules and move filter/selection logic into a pure domain layer with explicit state ownership. No new runtime framework; developers must deliberately maintain DOM lifecycles, focus, subscriptions and component boundaries.
2. **React + Vite:** declarative rendering, component composition and state lifecycle are useful for complex interactive views. Adds React/DOM runtime, build/dependency maintenance and a parity migration. Vite is a separate choice; it can also bundle vanilla JS if justified. React does not inherently solve large-data filtering, accessibility or SEO.
3. **SSR/full-stack frameworks:** not warranted by current static requirements. Build-time prerendering is a separate SEO option, not a reason to introduce a server.

## Measured evidence

[Experiment PR #400](https://github.com/SachinKainth/greater-london-markets-events-calendar/pull/400) is deliberately not mergeable as production work. [First run](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47717648778) passed, followed by [three-trial comparison](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47817640110) at head `3ad82972`. [Full second-run artifact](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47817640110/artifacts/16059106147) contains reports, screenshots and dependency lockfile; it expires. The [durable log-derived measurements](react-evaluation-2026-12-07.json) preserve trial rows and build sizes.

Both enhanced prototypes use the same domain resolver, data, filter logic, CSS and feature scope. Synthetic admission/geographic fixtures are explicitly test-only. Browser contexts are fresh; execution order rotates, with three trials for each mode and viewport, fixed date 15 June 2027. Initial load is navigation to readiness; filter timings include Playwright interaction and URL update, not isolated pure-computation time or device paint metrics. All 18 comparisons passed no JS errors, no horizontal overflow, month/Today navigation; enhanced variants also passed keyboard search and keyboard opening, combined filter parity and URL reload. Both returned 626 explicit / 24,377 normal unfiltered, and 346 explicit / 12,786 normal for the synthetic combined filters.

| Metric | Existing baseline | Enhanced vanilla | React |
| --- | ---: | ---: | ---: |
| Desktop initial median (range), ms | 324 (323–348) | 324 (312–332) | 349 (345–401) |
| Mobile initial median (range), ms | 317 (314–322) | 316 (313–331) | 332 (311–334) |
| Desktop search median (range), ms | N/A | 42 (19–78) | 37 (22–67) |
| Mobile search median (range), ms | N/A | 41.5 (20–62) | 35.5 (23–65) |
| Initial DOM elements | 5,265 | 3,420 | 3,420 |
| Gzipped experimental JS + CSS, rounded kB | Not measured comparably | 33.55 | 101.50 |
| axe distinct violations | 3 | 1 | 1 |

Gzip totals sum Vite's rounded individual asset sizes for each entry, including the shared chunk and stylesheet; not on-wire network or total page sizes. React is approximately 3× the gzip payload, with a modest search advantage but no consistent overall loading advantage. The first run similarly showed comparable interaction timings. Baseline had color-contrast (2 nodes), landmark-one-main (1) and region (1,005); both prototypes retained region (7). No claim of WCAG compliance: automated checks and viewport emulation do not replace manual assistive technology or physical-device testing. Baseline has no filters and different markup; node-count differences are not attributable to a framework alone.

Limitations: local Chromium timings are not field performance, network/throttled tests, full accessibility, actual postcode geocoding, verified admission data, map sync or production visual parity. Neither prototype implements actual postcode lookup, full min/max admission semantics or a map; the shared synthetic state only exercises interaction. Local repository-subpath asset loading passed, Cloudflare branch build passed, but hosted experimental pages were not independently inspected. Direct cold fragment navigation, browser history behaviour, focus retention during rerender, map and list integration, full build metadata/SEO parity and deployed smoke tests remain implementation requirements. No migration of hosting or event data occurred.

## Recommendation

**No-go for React migration now; retain modular vanilla JavaScript.** Measured performance is adequate in both variants, with lower vanilla payload and no migration cost. Maintainability is a design obligation, not a measured framework win. Do not infer React is always slower or prohibit revisiting it. React would become more attractive if complex independent views demonstrate substantial lifecycle/state duplication or recurrent focus/synchronisation bugs despite the following architecture, or if representative future benchmarks show clear benefits after accounting for size and migration costs.

## Target component and state architecture

- Preserve `js/core/eventEngine.js`, date utilities, annual data loader and CI-only validation as pure domain inputs; add stable identity/occurrence keys before introducing shared view selection. Never use a display name as an identity. Precompute a year occurrence index once per selected year with normal/explicit/review-only distinctions intact; keep unresolved exceptions outside search result counts.
- One controller/store owns selected year, normalized query, categories, boroughs, radius/postcode state, price range/status, date range, active view and selection. Pure reducer/actions, immutable state, deterministic selectors, one derived filtered set. OR within selected boroughs/categories, AND across groups. Keep view-local expanded groups and focus separate. Async postcode responses must be guarded against stale requests; unknown coordinates or prices never become invented zero values. Do not persist sensitive postcode input by default. Share URL encoding only for non-sensitive state; document back/forward and fragment policies.
- DOM adapters: filter panel, results summary, calendar/month/day/event card, list, map adapter, details, navigation. Each has explicit mount/update/dispose lifecycle, semantic HTML and native keyboard controls. Calendar/list/map read the same derived result set and stable selection; no second independent filter engine. Render with textContent/DOM attributes rather than concatenated untrusted HTML. Keep lazy normal groups, month anchors and Today targets; preserve focus/open state across filter updates and use appropriate empty-state messaging.
- No global state library or new runtime dependency without a measured need. TypeScript, Vite bundling and prerendering are separate decisions. Preserve repository subpaths, canonical URLs, active-year cutover, build metadata and deploy from main only. #36 owns deliberate static dist output, supply chain, preview/post-deploy smoke checks and rollback; #46 owns SEO/canonical strategy. Current root asset deployment publishes more than site files, so do not merge experiment files into production. Build-time generation of static crawlable content may be considered under #46, with confirmed occurrences distinguished from normal patterns.

## Incremental delivery and test strategy

1. #31 first foundational slice: stable occurrence IDs, pure index, query/category filters, normalized URL state and unit tests; separate from visual feature changes. Keep actual borough/postcode/price data/evidence contracts independent of the UI. Use #43 admission contract and verify missing prices, concessions, fees and range eligibility.
2. #30 navigation improvements, #35 details and #31 advanced filter controls as independently reviewable PRs. Keep native controls accessible, retain Today/anchors, test mobile, direct links, keyboard/focus, empty and clear-all states. #45 map adapter consumes same selectors and stable IDs; verify combined list/calendar/map results. No duplicated query logic.
3. #36 establish reproducible browser benchmark and axe smoke gate, address baseline landmark and contrast defects, static asset allowlist, same tested artifact for both hosts and post-deploy verification. #46 evaluate indexing/metadata/prerender without assuming React or a server. Manual screen reader and real phone testing before major releases.

Retain all 953 existing deterministic tests and data quality/evidence gates. Add unit tests for reducers, selector and URL codec (invalid inputs, unknown values, eligibility, ranges, geographic intersection, normal/explicit/review distinction, date boundaries and stale async responses); integration tests for DOM component lifecycle, focus and shared selection; browser tests for real-year counts, keyboard, touch viewport, navigation, URL deep links, network/asset errors and no overflow; test both 2026 and 2027 independently of ACTIVE_YEAR. CI and both hosts must pass exact-head checks before merging, verify deployment/build SHA and year; rollback by reverting the isolated PR or redeploying the previous known-good static artifact, then confirm production year and event counts. Never roll back by changing unrelated calendar data.

Proposed starting performance budgets for later implementation (not existing gates): maintain median filter interaction below 100 ms in the same repeatable dense-year Chromium harness, investigate regression above 20% vs feature-equivalent baseline, keep initial compressed JS/CSS below 60 kB for the core non-map view unless justified, load optional map assets on demand, no serious axe violations or new accessibility regressions. Establish a separate throttled/real-device baseline before making network or field commitments.

## Review and next steps

Merge this ADR only after review; close experimental draft #400 without merging, retain its branch/run links for reproducibility. Do not change production code or ACTIVE_YEAR in this decision PR. Once agreed, proceed with #31 foundational state/index slice before larger filter, navigation and map integrations. Issue #48 remains a separate paused evidence task. Revisit framework choice at the first demonstrable architecture bottleneck, not on framework popularity alone.
