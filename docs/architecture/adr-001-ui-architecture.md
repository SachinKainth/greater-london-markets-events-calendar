# ADR-001: Retain modular vanilla JavaScript for the calendar

- Date: 2026-12-07
- Status: Proposed for review in a documentation-only PR (#58)
- Decision: No React migration at present. Preserve the static site and extract a framework-independent UI-state and occurrence-query layer before major visitor-facing features.
- Scope: #58 assessment; implementation is separately scoped in #31, #30, #35, #45 and #36. This ADR does not change application code, event data, ACTIVE_YEAR, dependencies, or deployment.

## Context and options

The site began as a small calendar. Greater London coverage brings 328 identities, 626 explicitly dated occurrences and 24,377 ordinary schedule occurrences in the 2027 audit (25,003 total; ordinary schedules are not individually confirmed dates). The current application already separates annual data, recurrence/date logic and DOM rendering; the bootstrap was 39 lines, calendar renderer 148 and navigation 25 at the experiment baseline. Collapsed ordinary-market lists defer rendering their child nodes. Combined search, categories, boroughs, admission, distance, future map/list views and deep links will increase state complexity, not necessarily require a framework.

| Option | Benefits | Costs / risks |
| --- | --- | --- |
| Retain and modularise vanilla JS (recommended) | Small payload, no new runtime/build dependencies, minimal migration and deployment risk; existing DOM and schedule tests retained | Explicit state lifecycle and keyed DOM updates must be designed; more manual component composition and focus preservation |
| React + Vite | Declarative components, composable state and derived rendering, ecosystem for complex views | About 67 kB additional compressed assets in the experiment; dependency/build/security maintenance, migration and regression work; no clear measured latency advantage large enough to justify it |
| SSR or a server framework | Can deliver pre-rendered/indexable routes | Not required for current static hosting; adds build/hosting or backend complexity. Evaluate static generation first in #46 |

Vite was used to bundle both enhanced prototypes for a fair comparison, not adopted for production. A future deliberate static build (#36) does not depend on React. TypeScript, map libraries and global state libraries are separate decisions, not prerequisites.

## Evidence

Experiment [draft PR #400](https://github.com/SachinKainth/greater-london-markets-events-calendar/pull/400), deliberately not for merging. Existing 2027 resolver and calendar data are reused in both prototypes. The baseline uses the existing renderer with the HTTP response for the year configuration locally substituted to 2027; repository configuration is unchanged. Price, borough and distance values are synthetic fixtures, clearly labelled, not actual research or final admission/radius semantics. Both enhanced implementations share the same model, query/filter logic, controls, URL representation, CSS and lazy ordinary-list behaviour. They are representative calendar views rather than pixel-identical replacements for production.

- First run: [47717648778](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47717648778), head `88159fdf`, artifact [16015938922](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47717648778/artifacts/16015938922).
- Repeated run: [47817640110](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47817640110), head `3ad82972aa264960dc40b700b44431718ec75963`, artifact [16059106147](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/47817640110/artifacts/16059106147). Comparison job 146623756443 succeeded; report JSON and resolved dependency manifest independently downloaded and inspected. All 18 trials completed. Artifacts have limited retention; the compact measurements below preserve the decision evidence.
- Node v24.22.3, React/react-dom 19.3.1, Vite 8.4.1, Playwright 1.65.2, axe-core/playwright 4.14.1 (resolved direct versions). Chromium headless, local HTTP, 1440 × 1000 and 390 × 844 viewports. Three fresh contexts per mode/viewport, rotated order; browser date fixed to 15 June 2027 for Today tests.
- Initial load is navigation start to readiness, not a Core Web Vitals metric. Filter latency measures input through URL/result update for four queries (art, market, chiswick, clear), not a direct paint or INP measurement. Medians use three loads or 12 query measurements per mode/viewport. CI timing is noisy; no throttled network, real mobile hardware, cross-browser, or hosted end-to-end benchmark was performed.

### Repeated measurements (milliseconds)

| Viewport / mode | Load trials | Load median | Filter median | Filter min–max |
| --- | --- | ---: | ---: | --- |
| Desktop baseline | 348, 323, 324 | 324 | n/a | n/a |
| Desktop vanilla | 332, 312, 324 | 324 | 42 | 19–78 |
| Desktop React | 401, 349, 345 | 349 | 37 | 22–67 |
| Mobile baseline | 322, 314, 317 | 317 | n/a | n/a |
| Mobile vanilla | 316, 313, 331 | 316 | 41.5 | 20–62 |
| Mobile React | 334, 311, 332 | 332 | 35.5 | 23–65 |

Filter timings per trial in query order (art, market, chiswick, clear):

| Viewport / mode | Trial 1 | Trial 2 | Trial 3 |
| --- | --- | --- | --- |
| Desktop vanilla | 36, 53, 29, 78 | 34, 50, 21, 66 | 34, 48, 19, 60 |
| Desktop React | 30, 44, 22, 67 | 30, 45, 24, 65 | 30, 48, 25, 67 |
| Mobile vanilla | 35, 48, 20, 62 | 33, 50, 20, 62 | 32, 48, 20, 59 |
| Mobile React | 26, 43, 23, 65 | 28, 45, 23, 63 | 24, 43, 23, 64 |

First run load desktop/mobile: baseline 292/258, vanilla 296/241, React 240/262. It did not establish a stable speed advantage for either enhanced view.

### Asset sizes from the repeated artifact

| Asset | Raw bytes | Gzip bytes |
| --- | ---: | ---: |
| Shared JS (includes annual data/model) | 171,863 | 31,969 |
| Shared CSS | 832 | 452 |
| Vanilla entry JS | 2,704 | 1,288 |
| React entry JS | 220,657 | 68,507 |
| Total vanilla JS/CSS | 175,399 | 33,709 |
| Total React JS/CSS | 393,352 | 100,928 |

These are built file sizes, not transferred bytes or complete page weight. HTML, headers and any future geo/price assets are excluded. Both views already share the same data cost; React adds 67,219 gzip bytes (2.99× total). Vanilla is 66.6% smaller than React on this measure.

### Functional and accessibility results

- All enhanced trials matched 626 explicit / 24,377 regular occurrences and identical synthetic filter results (combined: 346 explicit / 12,786 regular), URL reload persistence, clear state, keyboard search and keyboard opening of regular groups. All modes passed month/Today anchor tests and no horizontal overflow or JavaScript page errors.
- Initial DOM nodes: baseline 5,265, enhanced modes 3,420 each. The prototypes are not equivalent in every visual detail to baseline; DOM reduction cannot be attributed to a framework.
- axe baseline: three rule violations (color-contrast, serious, 2 nodes; landmark-one-main, moderate, 1 node; region, moderate, 1,005 nodes). Both enhanced prototypes: one rule violation (region, moderate, 7 nodes). Neither is fully accessible; route production findings to #36 and verify with keyboard/manual screen-reader testing. These are counts of violated rules and affected nodes, not WCAG conformance scores.
- The experiment used built relative assets under a simulated repository subpath; Cloudflare preview build succeeded. Neither experimental build was validated end-to-end at a public hosted URL. Production hosting is unchanged; do not infer hosted parity from local HTTP or a successful build.
- The prototype HTML is client-rendered and marked noindex. Neither comparison proves search indexing or SEO parity. For #46 evaluate static, crawlable borough/event landing pages and canonical URLs, titles, metadata and structured data with the same pure occurrence model. Avoid SSR infrastructure unless evidence shows a static solution cannot meet requirements.

## Decision and proposed architecture

Retain native ES modules and modular vanilla rendering. React is a reasonable future option, but the measured small filter improvement (5–6 ms median) does not justify added payload and migration risk today. It does not solve data verification, geocoding, admission eligibility, or SEO by itself.

1. Keep annual data, recurrence engine, date utilities, evidence audit and validation independent of UI. Add a pure occurrence-index adapter with stable source event identity plus date/session identity; preserve explicitly dated, ordinary-pattern and excluded/review-only distinctions, override precedence and deterministic date ordering. No inference that a normal schedule is a confirmed opening.
2. Own canonical serialisable filter state in one small store/reducer: query, categories, borough selections, optional admission filters, radius and postcode resolution status, date range, view mode. Validate typed URL inputs, omit defaults, preserve existing hashes, decide history push/replace for deliberate actions vs typing, handle back/forward. Keep transient focus and expanded groups local. Avoid storing visitor postcodes beyond what is necessary; decide whether URL sharing of postcode is appropriate before implementation.
3. Derive a single filtered occurrence result from pure selectors. OR within multi-select borough/category; AND across groups. Use #43 admission contract (unknown distinct from zero, general eligibility, fees, bounds, range possible matches). Radius uses verified coordinates and documented distance, not text or invented locations; absence of reliable geography is explicit. No synthetic prototype values in production.
4. Compose small DOM views: shell/navigation, filter controls, result status, month/day/event list, exception review and detail view; future map and list share the same query result, selection and stable IDs. Use native accessible controls, textContent for untrusted strings, event delegation or scoped listeners with cleanup, and keyed/preserved nodes where focus matters. Keep lazy ordinary groups; do not render all 25k rows eagerly.
5. Introduce features through focused PRs rather than a parity rewrite: pure occurrence adapter and contract tests; shared filter state/selectors and URL parser; text/category controls; verified borough and price data integration; radius and map separately. Preserve Today/month anchors, relative links, visible build metadata and existing semantics. Test first with 2026 and dense 2027 fixtures, then verify both hosting targets before shipping each visitor-facing step.

### Test and release gates

- Keep existing deterministic Jest event/data tests, validation and evidence gates. Add unit tests for reducers, normalisation, query semantics, URL round trip/invalid inputs, unknown/zero/admission options, geography and boundary distances. Include combined filters and explicit-vs-normal precedence.
- Component/DOM tests cover result announcements, labels, focus, empty state, clear, expanded groups and safe text rendering. Browser checks cover Chromium desktop/mobile plus Firefox/WebKit when practical; back/forward, direct month/Today and shared URL, keyboard and screen-reader/contrast review. Add axe checks and fix existing production violations separately.
- Proposed budgets (review before enforcing): incremental JS/CSS gzip budget 50 kB for search/filters excluding separately measured verified geography/map assets; measure against the 33.7 kB prototype. With the dense fixture, median input-to-result under 100 ms and p95 under 200 ms on a documented CI profile; initial readiness no more than 20% regression against same-run baseline unless reviewed. Use repeated runs and record environment; add throttled network and real-device measurements before treating budgets as user-facing performance guarantees. No new serious/critical axe violations or horizontal overflow. Measure transfer size and Web Vitals separately.
- GitHub Pages repository subpath and Cloudflare static assets must keep working. #36 owns deliberate common static build output, preview and smoke tests, supported build metadata, cache rules and dependency maintenance. Test both hosts' relative assets, canonical/anchor URLs and expected year in preview, then main deployment. No hosting or ACTIVE_YEAR changes in this ADR. Roll back each isolated feature via revert and redeploy known-green main; verify both hosted build IDs and smoke tests. Keep #400 experiment out of main and out of any production build.

### Revisit conditions

Reassess React (and alternatives) if real features demonstrate duplicated imperative rendering/state across multiple views, sustained focus or synchronisation defects, significant maintenance cost despite the modular design, or repeated representative benchmarks show material gains in responsiveness or delivery effort that outweigh payload, dependency and migration costs. Record concrete examples and compare equivalent prototypes. Do not treat number of events alone as a reason to migrate.

## Limitations and follow-up

Actual borough, postcode and admission research and full feature semantics remain #31/#42/#48; map integration #45; static SEO #46; production deployment/accessibility improvements #36. This is a recommended no-go on React, not a claim that the prototype is production-ready. No production changes are approved by accepting the ADR itself. Close experiment PR #400 without merging after decision review; retain its branch and links for reproducibility.
