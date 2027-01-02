# Calendar UX baseline — 2 January 2027 (#731)

**Status:** evidence-based audit, not a redesign or release proposal. Baseline `480d265829329983e5a98e55db77cd61efd85a56`; both canonical production hosts served this full build SHA. London civil date 2 January 2027. The audit was performed by automated browser interaction plus an expert heuristic review, not by recruited users or a human accessibility specialist.

## Executive findings

The calendar is technically functional and has valuable evidence safeguards. The principal problem is orientation and information hierarchy: visitors looking for something to do today/weekend encounter a large title, year/month links, two legends, search and an evidence paragraph before the events. At mobile size, no calendar event appears in the first viewport. Dense annual cards create excessive vertical navigation. The design should emphasise **what is on, when, where, and how to narrow it** without weakening the distinction between confirmed/dated and usual patterns, removing privacy/licence disclosures or changing the annual data model.

Owner feedback from #653: year navigation should show numeric `2026`, `2027`, etc., without visible `(archive)`, `(current)` or `(future)` suffixes. Actual current London year and selected year are different concepts; make both independently clear through hierarchy/non-colour-only indicators and accessible semantics. Preserve native links, explicit-year URLs, keyboard/new-tab/Back behaviour, and a meaningful historical/future availability note. Do not prescribe the final styling until #732 compares alternatives.

## Scope and reproducibility

- Production: [GitHub Pages](https://sachinkainth.github.io/greater-london-markets-events-calendar/) and [Cloudflare](https://greater-london-markets-events-calendar.sachinkainth.workers.dev/), HTTP 200 and same expected build. Headless Chromium 152.0.7977.0 (Playwright), locale en-GB, Europe/London timezone, CSS-pixel viewports 1440×900 desktop, 768×1024 tablet, 390×844 mobile and 320×800 reflow. 390 and 320 are simulations, not physical devices. Runs used a network proxy and were not throttled. Date choices use the real 2027 data rather than a fixture.
- Fresh production pages, full real-data tasks on desktop and mobile, collapsed/expanded filters, archive browsing, dense Jan/Feb and sparse Dec / 2026 archive; 320px reflow measured in both filter states. Fixed public example postcode SW1A 1AA (no personal address), invalid synthetic postcode, no-result query, and a **separate synthetic failure** by aborting the annual JSON request. No production modification. `metrics.json` contains browser observations, counts and limitations; images are original viewport captures, annotated below with coordinates and call-outs in text. No private location, returned coordinates or secrets retained.
- Source review of `index.html`, `css/styles.css`, `css/filter-controls.css`, `js/app.js`, `js/core/{navigation,yearSelection,calendar,calendarSearch,filterControls,filterState,dateShortcuts,geographyFilter,admissionFilter,loadError}.js`; inspected #1111 and #758 decision. Reviewed existing #24, #30, #31, #34, #652, #653, #732 and #733. Reuse those scopes; do not spawn competing UI projects.
- The previously proven 2027 Cloudflare preview from #1131 (`2e45c7a9e54f6c8b69853dfcc9858c8ee4b99d99`, run [53308564742](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/53308564742)) returned HTTP 500 Worker threw exception when revisited today, so it is **not** counted as a fresh visual/viewport pass. Existing strict production run [53308766801](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/53308766801) and current actual two-host checks complement, not replace, fresh preview evidence. The audit PR can be used to inspect its normal documentation-only preview before merge; no dedicated environment or persistent workflow is required.

## Viewport evidence

| CSS viewport | Calendar columns | First month start (page y) | Full annual page height | Expanded-filter calendar start | Width overflow | Ready elapsed* |
|---|---:|---:|---:|---:|---|---:|
| 1440×900 | 3 | 536 px | 32,479 px | 1,272 px | none | 3.92 s |
| 768×1024 | 2 | 652 px | 55,173 px | 1,973 px | none | 4.01 s |
| 390×844 | 1 | 1,028 px | 100,466 px | 3,035 px | none | 4.85 s |
| 320×800 | 1 | 1,115 px | 114,706 px | 3,284 px | none | 3.98 s |
| Cloudflare 390×844 | 1 | 1,028 px | 100,466 px | not measured | none | 4.16 s |

*One navigation per reported row, from request start until all 12 month cards were present; not Lighthouse/Web Vitals, production user timing or a performance SLA. Browser-run data: 6,902 DOM nodes at initial render; 31 resource timing entries, ~1.00 MB decoded resource bytes, 144 KB transfer recorded by Pages resource entries (excluding the document; proxy/caches affect transfer and timing). Repeat controlled lab and field tests before claiming speed improvements. Lazy usual-market details are valuable; do not render all 24,376 normal occurrences initially.

- 2027 unfiltered: **24,999 occurrences** (623 explicit/legacy, 24,376 normal patterns), 24,987 verified boroughs, 20,945 verified general-admission occurrences, 7,793 verified venue coordinates. These counts are UI observations, not new event verification. Jan 31 days / 96 materialised event cards / 2,030 normal occurrences, Feb 28 / 102 / 1,899, Dec 31 / 16 / 1,922. Desktop card heights Jan 13,334 px; Feb 13,165; Mar 7,776. Unequal cards in the same CSS grid row cause large gaps. 2026 archive: 141 occurrences, no usual-pattern occurrences; much shorter month cards (e.g. Jan 557 px).
- The hosted postcode verifier's earlier 6,408 figure is *after a five-mile radius is applied*, not the unfiltered 24,999 count. This audit independently reproduced both.

## Annotated viewport captures

All captures use the baseline above, taken on the stated date. Figures are unaltered in content; the captions are the annotations (approximate CSS-pixel positions, origin at top left at the indicated scroll position).

**A — desktop default (1440×900).** Year links at y=87–116 and month/Today row at y=128; two legends at y≈175–235; search block from y=254; calendar starts y=536. The calendar uses three narrow cards with independent content height. Event metadata is one long underlined line (name bold within it) and repeated admission source rows. [Full capture](desktop-top.jpg).

![Desktop top](desktop-top.jpg)

**B — tablet default (768×1024).** Two columns with compact event line lengths; header wraps and calendar starts y=652. [Full capture](tablet-top.jpg).

![Tablet top](tablet-top.jpg)

**C — mobile default (390×844).** Three-line title; year links y≈152; 12 month labels wrap over two rows; Today separate line; both legends occupy much of y≈307–532; search begins y≈552; evidence coverage continues below the fold. First month starts y=1,028, completely below this first viewport. [Full capture](mobile-top.jpg).

![Mobile top](mobile-top.jpg)

**D — advanced mobile (390×844).** Date filter sits under the introductory controls; the entire expanded form is 2,222 px tall and calendar begins y=3,035. The rest of the filter groups are below the first viewport; long explanations remain important but could be progressively disclosed. [Full capture](mobile-advanced.jpg).

![Mobile advanced controls](mobile-advanced.jpg)

**E — archive selected, desktop (1440×900).** Native links show selected 2026 underlined and current 2027 in the same weight/colour as archive; historical note visible. The example is after clearing a previously applied search (advanced panel remains open). Current is distinguishable only through visible suffix. [Full capture](desktop-archive.jpg).

![Archive selection](desktop-archive.jpg)

**F — filtered search result, desktop (1440×900).** Search for Myddleton Road Market, click Jump to first matching event; results after the advanced panel. Five matches are visible in Jan–May; June and later empty cards remain, and the long form partly remains at the top after the jump. [Full capture](desktop-search-result.jpg).

![Filtered result](desktop-search-result.jpg)

**G — mobile load-failure state (390×844).** Synthetic annual-data failure: blank main title and empty nav, two legends still present, explicit recoverable error with reload instruction. Not a real service failure. [Full capture](mobile-load-error.jpg).

![Synthetic load failure](mobile-load-error.jpg)

**H — 320px reflow.** Default view retains all content within horizontal width; lengthy initial chrome remains. [Full capture](reflow-top.jpg).

![320px reflow](reflow-top.jpg)

## Representative tasks and actual outcomes

| Visitor task | Observed outcome | UX concern |
|---|---|---|
| Today | Native link reached `#today` (2027-01-02); red outline and date target, top aligned. | Today not prominent, no persistent return control, just scroll not a Today-only view. |
| This weekend | More filters → This weekend; 2–3 Jan, 170 occurrences (18 dated/152 usual). | Hidden behind advanced disclosure; 12 cards still displayed with only one non-empty month. |
| Specific date range | 5–7 Mar: 256 (22 dated/234 usual). URLs reflect absolute dates. | Generic date controls plus separate month jump; stale `#month1` remains in URL after switching to March dates. |
| Search by name | `Myddleton Road Market`: 5 occurrences; jump focused 2 Jan result, then existing organiser link opened its own site in a new tab (mobile), calendar retained. | First match is a separate action; empty months render and filter controls can remain above a jump. Initial `Chiswick Flower Market` returned no matches on both devices, so a failed attempt to click the intentionally hidden jump was corrected to a verified present listing. Catalogue-name inspection found no Chiswick-named entries in this retrieved dataset; no completeness claim or source re-verification made. |
| Borough and price | Ealing (E09000009): 251 matches; Free + borough: 251, 2 active groups, shareable URL. | Count of groups, not applied values; browse long scrollable checkbox list; both controls hidden until expanded. |
| Postcode radius | Invalid string produced example/error with aria-invalid. Fixed public sample SW1A 1AA, 5 mi: Radius applied, 6,408 occurrences, no postcode in URL, empty local/session storage keys. Reset restores 24,999. | Long privacy/licence text before input; applied values and distance semantics could be more concise while preserving full disclosures. |
| Regular vs dated | Expanded two regular patterns: explicit usual-pattern caveat and materialised cards. Exception review is labelled not event listings. | Preserve safeguards, but stronger scan-level distinction and concise plain language help. |
| Empty state | Nonexistent query: clear no-matches message, jump hidden, 12 month cards still rendered (desktop page 1,730px high with advanced panel open). | Empty headings add noise; recovery instruction exists but is remote from clear control after scrolling. |
| Reset | Clear all resets query/radius/results, preserves expected calendar; archive filter panel remains open after clearing, and status is accurate. | Make active criteria and reset visible closer to results. |
| Year + Back | `market` query retained on 2026, historical note and 2027 Today target correct; Back restored 2027 and query. Keyboard Tab began on two year links, 2px focus outline on first. | Current vs selected visual distinction; archive warning and link semantics valuable. |
| Simulated load failure | Aborted annual data JSON; clear failure message shown. | Blank H1/title and empty navigation before annual data resolves; provide stable shell and recovery action if warranted. |

## Prioritised findings / follow-through

Severity: High = blocks or substantially frustrates common task, Medium = recurring friction or clarity, Low = limited polish; these are heuristic priorities, not user-study completion rates. WCAG observations are scoped separately below.

| ID | Severity | Evidence / issue | Recommendation / scope owner |
|---|---|---|---|
| UX-01 | High | A/B/C/D: first mobile event below fold; title/legends/coverage consume initial viewport, 2,222px advanced stack. | Design a compact, responsive task-first header, prominent search/time shortcuts and progressive disclosure. #732/#733, coordinate #30/#34. Keep evidence explanation accessible near relevant controls. |
| UX-02 | High | C/D/F: common Today/weekend/date/search journeys separated, long scrolling and empty month shells; one populated month after weekend filter but 12 cards. | Compare filtered chronological results in-place versus selective visible months, persistent compact navigation/return-to-results. Preserve explicit month anchors and Today target even when empty. #30/#732, leverage completed #31 rather than duplicate filter work. |
| UX-03 | High | 39 category/borough checkbox targets flagged by axe, 13×13px and 18px safe spacing; manually measured adjacent mobile checkbox labels 21px tall with no gap. | Larger labelled rows/spacing; retest label hit area, keyboard and touch, WCAG 2.5.8. #34/#732. |
| UX-04 | Medium (owner priority) | A/C/E: 16px bold blue year links identical hierarchy; selected underline only, text suffix identifies actual year. | Numeric visible labels; current prominent through weight/size/indicator; independently selected underline/shape and aria-current=page, accessible current-year name/context; preserve archive/future availability note. #30/#732/#733. No need for JS tab widget or year flag. |
| UX-05 | Medium | A/B/F: 13.6px event details, 10.2px category/weekday; all name/location/time underlined; generic labels (FoodSt, mismatched category vs series key). | Clear visual typography, name as link, separate place/time/admission, explain category vs colour key; test palette/contrast not just aesthetics. #34/#732. |
| UX-06 | Medium | F: status uses raw occurrences, group count not applied values, huge number of usual patterns; caveats repeat. | Provide compact active filter summary/chips with removal, plain-language counts and clear dated vs usual cues. Preserve price/coordinate verification distinction, no invented openings. #732/#733. |
| UX-07 | Medium | Date anchors scroll, no persistent return/orientation, filtered URL can retain nonmatching fragment; Today red outline not explicitly labelled in date row. | Evaluate month/date controls and keyboard focus navigation, retain native anchors and shareable filters. #30. |
| UX-08 | Medium | G: on synthetic data load error title blank; empty state has headings but no actions beside message. | Stable shell, loading/error/empty contexts with direct recovery. No fallback that invents events. #732/#733. |
| UX-09 | Medium | 6,902 initial DOM nodes and very tall annual page at mobile. Proxy timings 3.9–4.9s for initial 12 cards. | Track real data performance and layout stability; retain lazy normal events, compare bounded rendering by date/filter, avoid framework migration solely for styling. #732/#733, #58 previous architecture decision. |
| UX-10 | Low | Actual organiser opens new tab and price links have repeated generic labels; user may not expect context switch. | Explicit accessible organiser/price source labels and intentional link behaviour; preserve safe external links. #732/#733. |

No duplicate implementation tickets: these are findings under the existing UX umbrella. Design and roadmap stages should assign bounded changes to #30/#34 or approved child issues; #31 and #652/#758 are completed, not rewritten. If catalogue discovery is separately prioritised, investigate Chiswick coverage through the existing evidence-discovery backlog rather than treating a no-match UX test as factual proof of missing events.

## Accessibility, performance, and test coverage limits

- axe-core 4.11.1 with WCAG 2/2.1/2.2 A/AA tags on actual desktop and mobile initial/expanded views. Initial desktop/mobile: zero automated violations, 25 passes, one incomplete aria check. Expanded desktop/mobile: target-size rule flagged 39 nodes, 28 passes, incomplete aria check; desktop additionally incomplete colour-contrast cases. Focused manual inspection identified the incomplete aria warning as `.legend`, a generic div bearing `aria-label` with no valid landmark/group role; use visible heading and suitable semantic container. Adjacent mobile category label rows measure 21px high (303.6px wide), 13×13px actual checkbox. Black text against the sampled opaque legend/event/category backgrounds measures 6.28:1–21:1; this excludes transparent/inherited states, outlines, focus and disabled controls, and is not full contrast certification. Automated flags are evidence to investigate, **not blanket WCAG conformance/nonconformance**. See [W3C 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum), 24×24 CSS px or applicable exceptions; evaluate whole label and surrounding spacing, actual touch. [Contrast 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) 4.5:1 normal text / 3:1 large; test all actual states and colours. [Reflow 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow) 320px CSS width: no horizontal overflow in tested collapsed and expanded states. Not a substitute for browser zoom, actual screen reader testing or physical touch, reduced-motion/forced-colour testing, focus across every control, complete colour audit and user research. Native links, named year nav/fieldset groups, live status and visible focus are strengths. Preserve and retest.
- The existing CSS includes no intentional motion/animation pattern in reviewed styles; reduced-motion behaviour not exhaustively tested. Measure layout shifts / LCP / INP and cold/warm runs on representative hardware/network in design validation; current single-run proxy times are not Web Vitals. No claim of performance regression versus earlier releases.

## Comparator patterns (read-only research, 2 Jan 2027)

- [Visit London weekend guide](https://www.visitlondon.com/things-to-do/whats-on/things-to-do-this-weekend) presents the explicit weekend range and a curated grouping. Useful lesson: put the temporal intent at the top. Do not copy its editorial focus/visuals: this site is an evidence-led calendar.
- [Londonist weekend guide](https://londonist.com/london/weekend/things-to-do-in-london-this-weekend-2-3-january-2027) groups by all weekend and individual days, with concise event summaries. Lesson: dates and actionable details before chrome; preserve the distinction between observed and usual market patterns rather than pretending all listings are confirmed.
- [What's Going On London browse](https://whatsgoingon.london/browse) exposes category, venue type, borough and date browsing. Lesson: make common dimensions discoverable without forcing all controls permanently into view. Not a requirement for a map, new service, identical design or a feature-completeness comparison.

These are source-text observations, not independently measured comparator UX metrics or screenshots. See #732 for design comparisons; use task-based success measures and owner review in #733 before implementation.
