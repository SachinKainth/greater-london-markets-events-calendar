# London-wide event discovery competitor benchmark

**Research date:** 30 November 2026  
**Issue:** [#56 — Benchmark London-wide event discovery sites and define feature parity roadmap](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/56)  
**Status:** Initial live-site benchmark; further interaction, mobile and accessibility testing remains outstanding.

> This is a point-in-time product benchmark, not a complete audit of competitor data quality or technical implementation. Features are labelled as directly observed, explicitly claimed by the operator, or not verified. A feature not found during this review is not proof that it does not exist.

## 1. Executive summary

The five sites occupy different positions:

- **What's Going On** is the closest broad functional benchmark for map-led discovery and advanced geographic filters. Its public pages describe event, artist, venue, area and postcode search; borough and ward filtering; date and price filters; bookmarks and saved searches. Its dedicated markets page exposes market subcategories and borough counts.
- **The LDN Directory** is the closest neighbourhood-first comparator. Its public interface is organised around the 33 boroughs, with inner/outer browsing, date shortcuts, a category filter, saved/bookmarked events and a submission form that describes automatic checks plus manual review for new areas or exceptions.
- **London Travel Geek** is strongest on practical date-led listing navigation and ticket-state information: quick date ranges, custom dates, categories, location and price selectors, added-this-week and not-on-sale-yet filters, and sold-out states. Its stated coverage is concentrated on Zones 1 and 2 plus major arenas further out.
- **On In London** combines a broad event aggregator with borough and venue directories, editorial picks, guides, a natural-language search prompt and a published sourcing/editorial policy. Its policy is unusually explicit about source links, automation, removal of withdrawn listings, corrections and non-indexing sparse listings.
- **Time Out** is principally an editorial discovery product: daily recommendations, weekly/monthly round-ups and specialist guides. It is not a like-for-like structured inventory benchmark.

**Product conclusion:** We should not try to match general-purpose listing volume. We should match the useful visitor workflows that apply to markets, fairs, makers, open studios and local public events, then differentiate through better specialist coverage, recurrence accuracy, source transparency, date verification and genuinely useful outer-borough/neighbourhood discovery.

## 2. Method and evidence rules

The review used publicly accessible pages and their visible rendered content on 30 November 2026. The evidence links below are direct competitor pages. No accounts were created, no forms submitted, and no private or authenticated functions were tested. Where a feature is described on an About or policy page but could not be exercised, it is marked **claimed/documented**, not independently verified end-to-end.

Status meanings:

- **Observed:** a visible control, page, field or example was present in the public page inspected.
- **Documented:** the operator explicitly describes the feature or process, but the full workflow was not exercised.
- **Not verified:** no reliable evidence was found in the pages inspected, or the relevant interactive surface could not be inspected.
- **Not applicable / different model:** the competitor uses a materially different editorial or product model.

The counts shown by competitors are volatile snapshots. They are not directly comparable: category definitions, time horizons, duplicate policies and inclusion criteria differ. They must not be treated as quality scores or evidence of comprehensive coverage.

## 3. Competitor comparison

### 3.1 What's Going On

**Product model:** broad, free London event aggregator with map-first positioning.

**Observed/documented capabilities**
- Public browse page exposes search for events, artists, venues, areas and postcodes, plus Today, This weekend and Free shortcuts.
- Browse navigation includes month links, category/subcategory taxonomies, venue-type groupings and seasonal quick links.
- About page documents a map, category/subcategory, date-range, price, borough, ward and venue-type filters.
- About page documents bookmarks and saved searches; privacy/terms pages describe signed-in saved events, venues, artists and search preferences.
- Markets page visibly offers date filters (all dates, today, tomorrow, this weekend, this week, next week), market subcategories and borough filters, with event cards showing date/time, venue/borough, category and price/free status.
- Direct source/ticket links are documented. Venue owners and organisers are directed to contact the operator for corrections/removal; a venue-claim workflow is mentioned in the FAQ.

**Claims not independently verified**
- Coverage of all 33 London boroughs and more than 20 independent sources.
- Daily scraper runs, accuracy of venue coordinates, automatic duplicate detection and consolidation of multiple showtimes.
- Real-time discovery and the completeness of borough/ward filtering.
- Saved-search and bookmark persistence across sessions was not exercised.

**Useful lessons**
- Geographic filters should be first-class, not an afterthought.
- Market subcategories (craft, Christmas, flea, vintage, farmers, car boot) are useful and more actionable than one generic “market” label.
- Event cards should expose date/time, location, borough, category and price before a visitor opens the source.
- The market page demonstrates the value of a category-specific landing page.

**Caveat:** The map route returned an access-denied response to this inspection, so map usability, clustering, map/list synchronisation and marker accuracy remain unverified. The operator's descriptions are not substitutes for an interaction test.

Sources:
- https://whatsgoingon.london/about
- https://whatsgoingon.london/browse
- https://whatsgoingon.london/browse/events/markets
- https://whatsgoingon.london/privacy
- https://whatsgoingon.london/terms

### 3.2 The LDN Directory

**Product model:** borough-led weekly index with a neighbourhood/community emphasis.

**Observed/documented capabilities**
- Public page states 33 boroughs and exposes an Inner/Outer London split, borough map, borough selection, and All/Today/Week/Month/Free shortcuts.
- A category selector and event count are visible.
- The page describes bookmarks and reminders and exposes Saved/Reading List interface labels. Persistence and reminder delivery were not tested.
- A submission form requests event name, category, description, area, venue, recurrence pattern, day/occurrence, start/end dates, start/end times, price, event URL, optional image URL and submitter email.
- Submission copy says entries passing automatic checks can appear within minutes; otherwise they are reviewed. New areas are checked by hand.
- Example listings include recurring markets with opening hours and concise descriptions.

**Not verified**
- Whether the map supports multi-select boroughs, list/map synchronisation, marker clustering or accurate point-level location.
- Whether reminders are email, browser or in-app notifications, and their scheduling controls.
- Custom date ranges, postcode search/radius, calendar export and public share links.
- The exact moderation criteria, rejection handling and organiser identity verification.

**Useful lessons**
- Borough selection and inner/outer grouping make London geography approachable.
- A structured recurrence submission model is valuable for recurring markets.
- Submission can be made approachable without treating every user-submitted detail as automatically trusted.
- Market listings benefit from hours and useful editorial descriptions.

Sources:
- https://theldndirectory.com/
- https://theldndirectory.com/about

### 3.3 London Travel Geek — What's On

**Product model:** large event listings feed integrated into a practical London guide.

**Observed/documented capabilities**
- The listing page provides Today, Tomorrow, This weekend, Next 7 days, Next 30 days and Any date shortcuts, plus From/To date inputs.
- Category controls include gigs, comedy, theatre, classical, club nights, dance, opera, exhibitions, talks, family, sport, film events, festivals and other.
- More filters expose Where, Price and Sort selectors.
- Additional toggles include Not on sale yet, Added this week and Hide sold out.
- Listing entries show times, event titles, venues, nearby transport/zone descriptions, category, ticket/source links, prices and ticket-state labels such as Sold out or Few left.
- The operator states the feed is refreshed twice weekly from venue box offices, Ticketmaster and DICE; it accepts free event submissions for consideration.
- The page explicitly describes its coverage as Zones 1 and 2 plus stadiums and arenas further out.

**Not verified**
- Postcode-radius search, borough multi-select, ward/neighbourhood filters, map view and calendar export.
- Whether the displayed event count is deduplicated or how repeated sessions are consolidated.
- Accessibility and family suitability as structured filters.

**Useful lessons**
- Quick date ranges plus custom date inputs are an excellent baseline.
- Distinguish newly added, not-yet-on-sale and sold-out listings where the data is reliable.
- Show the original source clearly and preserve the venue's own booking link.
- Be explicit about geographic coverage; do not imply full Greater London coverage when the product is focused on central zones and major venues.

Sources:
- https://www.londontravelgeek.co.uk/whats-on/
- https://www.londontravelgeek.co.uk/

### 3.4 On In London

**Product model:** London-wide event aggregator plus borough/venue discovery and human-written guides.

**Observed/documented capabilities**
- Homepage exposes natural-language search with an example prompt combining event type, neighbourhood, date and budget.
- Homepage provides editorial picks, this-week/this-month highlights, nearby event cards, Today/This Weekend/Free shortcuts and borough discovery links.
- Borough directory lists all 33 boroughs with event counts and today/this-week counts.
- Venue directory groups selected venues by borough and shows upcoming-event counts.
- Category directory provides category counts, including a Markets category.
- A public submission page collects title, link, date, time, venue/address, borough, category, price, description and submitter details. It says a person checks every submission and the form opens the user's email app rather than automatically publishing.
- Published editorial/sourcing policy says listings are collected from public venue, ticketing, council, library, museum/gallery and event-platform sources; each event page names and links its source; withdrawn events are removed; sparse listings are not embellished and are excluded from search indexing; corrections and removal requests are accepted.
- Policy distinguishes automated listing collection and summaries based on organiser descriptions from human-written, dated guides and borough writing.

**Claims/not verified**
- About page claims 30+ sources, daily collection, deduplication, list/map browsing and event-to-borough matching. The map route and the AI search workflow were not tested end-to-end.
- Homepage presents an AI search prompt, but the underlying matching quality and explanation of results were not evaluated.
- Saved searches, bookmarks, reminders, postcode-radius search and calendar export were not found in the reviewed public pages.

**Useful lessons**
- A transparent sourcing policy can itself be a differentiator.
- Make it clear which facts come from the organiser, which summaries are editorial/automated and when a listing was last checked.
- Borough landing pages are useful discovery and SEO surfaces, but their event counts should be interpreted in context.
- A human-reviewed submission route is a sensible complement to automated source collection.

Sources:
- https://www.oninlondon.com/
- https://www.oninlondon.com/about
- https://www.oninlondon.com/boroughs
- https://www.oninlondon.com/venues
- https://www.oninlondon.com/events
- https://www.oninlondon.com/submit
- https://www.oninlondon.com/editorial-policy

### 3.5 Time Out London

**Product model:** editorial city guide and curated recommendations, not a complete structured public-event catalogue.

**Observed/documented capabilities**
- Homepage provides Things to do today/this week/this weekend and a broad editorial guide structure.
- A dedicated “things to do today” page is updated daily and includes an editor's pick plus selected event recommendations.
- The annual events calendar is a month-by-month guide to the editors' selection of the best events and cultural happenings over the year.
- Markets and fairs are included in editorial round-ups and seasonal guides, including individual event descriptions, opening dates and what visitors can expect.
- The wider site includes newsletters and editorial guides for different audiences and interests.

**Not verified / different model**
- No evidence in the inspected pages of a public, exhaustive borough-filtered event database, postcode radius or map/list inventory.
- Bookmarks, saved searches and calendar export were not evaluated.
- Editorial selection means inclusion is a recommendation, not evidence that all qualifying events are listed.

**Useful lessons**
- Editorially curated highlights can help visitors decide what is worth visiting, even when a complete calendar is available.
- Useful market descriptions explain what is sold, opening dates and why a visitor might go.
- A small “recommended this week” layer could complement—not replace—the structured calendar.

Sources:
- https://www.timeout.com/london
- https://www.timeout.com/london/things-to-do/things-to-do-in-london-today
- https://www.timeout.com/london/things-to-do/london-events-calendar
- https://www.timeout.com/london/shopping/christmas-markets-and-fairs-in-london

## 4. Feature matrix

Legend: **O** = observed on public page; **D** = documented/claimed by operator; **N** = not verified in this review; **E** = editorial/different model.

| Capability | What's Going On | LDN Directory | London Travel Geek | On In London | Time Out |
|---|---|---|---|---|---|
| Broad event aggregation | D | O/D curated index | O/D | D | E |
| Market/fair category | O | O | N (general categories) | O | O/E |
| Market subcategories | O | N | N | N | E |
| 33-borough positioning | D | O | N (Zones 1/2 + major arenas) | O | E |
| Borough browse/filter | D | O | N (location selector) | O (borough directory) | N |
| Ward filter | D | N | N | N | N |
| Search by event/venue | O | N | O | O (natural-language prompt) | O (site search) |
| Postcode search | O | N | N | N | N |
| Radius/distance search | D/N | N | N | N | N |
| Quick date filters | O | O | O | O | O/E |
| Custom date range | D | N | O | N | E |
| Free/price filtering | O | O (Free shortcut; price submission) | O | O (Free shortcut) | E |
| Map view | D (map route not inspected) | O (map navigation) | N | D (map link) | N |
| Map/list synchronisation | N | N | N | N | N |
| Venue directory | O | N | O (venue pages/guides) | O | E |
| Event source attribution | D (original ticket links) | O (event URL submitted) | O (source links on listings) | O/D (explicit policy) | E |
| Saved events/bookmarks | D | O/D | N | N | N |
| Saved searches | D | N | N | N | N |
| Reminders/notifications | D | D | N | N | Newsletter (not event reminder) |
| Calendar export/subscription | N | N | N | N | N |
| Public event submission | D (contact/claim) | O | D (free consideration) | O (manual review) | N |
| Correction/removal route | D | N | D (contact) | O/D | N |
| Recurring schedules | N | O (submission fields and examples) | N | N | E |
| Daily/twice-weekly refresh claim | D (daily) | N (weekly positioning) | D (twice weekly) | D (daily) | O (daily editorial page) |
| Explicit sourcing policy | D | N | D (source methodology) | O | E |
| Duplicate-handling claim | D | N | N | D | E |
| Accessibility structured filters | N | N | N | N | N |
| Family-friendly structured filters | D (family category) | N | O (family category) | D/O (family category) | E |
| Search-engine/borough content | D | O | O | O | O |

This matrix describes public evidence, not a black-box test of every interaction. “Not verified” should not be read as “the competitor definitely lacks the feature”.

## 5. What matters most for our calendar

### 5.1 Baseline visitor parity

These capabilities are relevant to our narrower scope and should be treated as baseline expectations:

1. **Date navigation:** today, tomorrow, this weekend, next 7 days, next 30 days, month/year navigation and a custom date range.
2. **Useful event filters:** event type/subcategory, free/paid, borough, and multi-borough selection.
3. **Geographic search:** postcode/area search and a clearly defined radius in miles; show the searched postcode/centre and distance semantics.
4. **Map and list together:** map markers and list results must represent the same filtered set; selecting either should identify the same event/venue. Cluster markers where necessary.
5. **Useful event cards/details:** event name, date, start/end time where known, venue, full location, borough, price/free status, recurrence, concise description and a direct organiser/source link.
6. **Clear recurrence:** distinguish a permanent market's normal schedule from individually confirmed dates, seasonal breaks and one-off exceptions.
7. **Source transparency:** identify the primary organiser/source and indicate when the date or schedule was last verified.
8. **Correction route:** make it easy to report a changed date, cancellation, closure, wrong location or duplicate.
9. **Shareability:** share a stable event link and preserve the user's chosen date/filter context where practical.
10. **Responsive and accessible use:** mobile-first controls, keyboard operation, visible focus, readable contrast, semantic labels and non-map alternatives.

### 5.2 Specialist differentiators

These are where a focused markets/events calendar can provide more value than a generic city-wide aggregator:

- Deep coverage of independent markets, craft fairs, antiques fairs, flea markets, car boots, farmers' markets, vintage markets, maker markets, open studios and neighbourhood festivals.
- Coverage of outer boroughs and smaller town centres, not just central London, major venues or high-volume ticketing platforms.
- Market-specific subcategories and useful attributes: indoor/outdoor, regularity, opening hours, stall/product focus, entry cost and seasonal operation—only when source-backed.
- Recurrence-aware data with explicit exceptions and date-level verification, avoiding the common mistake of assuming a weekly event runs on every holiday or throughout the year.
- Evidence-first event records: source URL, source type, last checked date, confidence/status, and a reason when details remain provisional.
- Borough/neighbourhood coverage reporting that exposes thinly researched areas and helps direct future source discovery.
- A clean distinction between a permanent market location, an event edition/date and a one-off fair. This avoids duplicate or misleading entries.
- A useful “newly confirmed / changed” view for people planning future weekends and annual visits.

### 5.3 Features not to chase yet

- Generic ticketing-scale aggregation of gigs, theatre, nightlife and conferences.
- AI recommendations or conversational search before the underlying event data, location matching and source provenance are dependable.
- Accounts, social feeds, complex notifications or saved-search infrastructure before the core search and map experience is strong.
- Listing-count targets or claims of completeness without repeatable coverage audits.
- User-submitted listings that bypass validation or source review.

## 6. Prioritised gap analysis and issue mapping

The existing issue backlog already covers most of the important work. Avoid duplicating it.

| Priority | Capability / gap | Existing issue | Recommendation |
|---|---|---|---|
| P0 | Multi-borough filters, event/category filters, custom date and postcode radius in miles | [#31](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/31) | Keep as the primary search/filter workstream. Define radius-centre, geocoding failure and distance semantics before implementation. |
| P0 | Event/venue map, clustered markers and synchronised list results | [#45](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/45) | Build on the same filter model as #31; avoid a separate map-only filtering implementation. |
| P0 | Data quality, source provenance, recurrence and date validation | [#43](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/43) | Extend acceptance criteria to require source URL, verification date/status, explicit recurrence exceptions and duplicate detection. |
| P1 | Suggestions, correction reports and organiser-submitted events | [#50](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/50) | Use a review queue/process; submissions must not silently become confirmed calendar data. |
| P1 | Event sharing and calendar subscription/export | [#44](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/44) | Prioritise stable event links and a calendar feed/export after canonical event identity is settled. |
| P1 | Borough landing pages and indexable event detail pages | [#46](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/46) | Add useful, non-thin borough/neighbourhood content with accurate current listings; avoid empty pages and generated filler. |
| P1 | Deep 2027 event/source coverage across all boroughs | [#42](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/42) | Continue source discovery and sample audits; do not confuse discovery completeness with interface feature parity. |
| P2 | Saved filters/bookmarks/reminders | New issue only if desired after P0/P1 | First decide whether local browser persistence is sufficient; avoid introducing accounts without a clear user benefit. |
| P2 | Curated highlights/editorial recommendations | New issue only if desired after core discovery | Consider a small “worth a visit” layer, with editorial rationale and source links; not a replacement for complete listings. |
| P2 | Advanced accessibility/family/amenity metadata | #43 / possibly a new issue | Add only where sources support the fields; use unknown rather than guessing. |

## 7. Suggested implementation sequence

1. **Data contract first (#43):** settle canonical event/market identity, venue/location fields, recurrence semantics, source provenance, verification timestamp and confidence/status. This prevents the search and map work from being built on ambiguous data.
2. **Search model (#31):** implement one composable filter model for date range, category/subcategory, borough set, free/price and postcode-radius search. Test combinations and reset/share behaviour.
3. **Map/list experience (#45):** consume the same filtered result set; verify coordinate quality, clustering, marker/list selection, empty states and mobile fallback.
4. **Visitor trust and corrections (#50):** add a safe suggestion/correction workflow with moderation and clear status. Do not treat an unreviewed submission as confirmed.
5. **Share/export (#44):** stable event URLs, shareable filter state and calendar subscription/export after recurring-event semantics are reliable.
6. **SEO/discovery (#46):** build indexable borough and event pages with meaningful content, canonical URLs and no thin/empty pages.
7. **Optional enhancements:** saved searches/bookmarks/reminders and editorial highlights, only after measuring demand and defining a privacy-light implementation.

Each implementation stage should have automated tests for date boundaries, daylight-saving transitions, recurring schedules/exceptions, postcode geocoding failures, radius inclusivity, multiple borough selection, duplicate events, map/list consistency, keyboard use and mobile layout.

## 8. Follow-up research still required

This initial review is strong enough to set product direction, but it is not yet a full usability or technical audit. The following remain open:

- Exercise the map and filters interactively on What's Going On, LDN Directory and On In London; record whether map and list state stay synchronised.
- Test the exact semantics of borough selection, multi-select, postcode lookup and radius controls rather than relying on descriptions.
- Inspect individual event detail pages on each aggregator for source attribution, dates/times, recurrence, cancellation and accessibility information.
- Test bookmark/reminder flows and whether they require accounts, email permission or browser notifications.
- Review each competitor on a narrow mobile viewport and perform a basic keyboard/screen-reader accessibility pass.
- Sample the same set of representative markets/fairs across outer and inner boroughs to compare actual coverage and stale/duplicate records. Use the same date window and categories, and log false positives as well as omissions.
- Revisit the Time Out editorial model for the value of curated weekly highlights, not feature parity.
- Keep specialist source networks (borough councils, BIDs, market operators, studio networks and local cultural organisations) in the coverage research; they are sources, not direct full-scope product competitors.

## 9. Sources and review date

All pages below were inspected or referenced on **30 November 2026**. Competitor interfaces and listing counts can change; repeat checks before implementation decisions that depend on their current behaviour.

- What's Going On: https://whatsgoingon.london/about ; https://whatsgoingon.london/browse ; https://whatsgoingon.london/browse/events/markets ; https://whatsgoingon.london/privacy ; https://whatsgoingon.london/terms
- The LDN Directory: https://theldndirectory.com/ ; https://theldndirectory.com/about
- London Travel Geek: https://www.londontravelgeek.co.uk/whats-on/ ; https://www.londontravelgeek.co.uk/
- On In London: https://www.oninlondon.com/ ; https://www.oninlondon.com/about ; https://www.oninlondon.com/boroughs ; https://www.oninlondon.com/venues ; https://www.oninlondon.com/events ; https://www.oninlondon.com/submit ; https://www.oninlondon.com/editorial-policy
- Time Out: https://www.timeout.com/london ; https://www.timeout.com/london/things-to-do/things-to-do-in-london-today ; https://www.timeout.com/london/things-to-do/london-events-calendar ; https://www.timeout.com/london/shopping/christmas-markets-and-fairs-in-london
