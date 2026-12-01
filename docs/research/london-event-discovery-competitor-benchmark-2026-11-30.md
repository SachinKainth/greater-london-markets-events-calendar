# London-wide event discovery competitor benchmark

**Research date:** 30 November 2026  
**Issue:** [#56 — Benchmark London-wide event discovery sites and define feature parity roadmap](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/56)  
**Status:** Research snapshot finalised 1 December 2026 for PR #57; see [final conclusions and handoff](#final-conclusions-and-handoff--1-december-2026), [2027 parity audit](2027-competitor-event-parity-audit.md#260-final-research-handoff--1-december-2026) and [reconciled staging register](2027-event-staging-register.json). Interactive, mobile and accessibility testing remains follow-up work.

> This is a point-in-time product benchmark, not a complete audit of competitor data quality or technical implementation. Features are labelled as directly observed, explicitly claimed by the operator, or not verified. A feature not found during this review is not proof that it does not exist.

## 1. Executive summary

The five generalist sites within the wider 13-site benchmark occupy different positions:

- **What's Going On** is the closest broad functional benchmark for map-led discovery and advanced geographic filters. Its public pages describe event, artist, venue, area and postcode search; borough and ward filtering; date and price filters; bookmarks and saved searches. Its dedicated markets page exposes market subcategories and borough counts.
- **The LDN Directory** is the closest neighbourhood-first comparator. Its public interface is organised around the 33 boroughs, with inner/outer browsing, date shortcuts, a category filter, saved/bookmarked events and a submission form that describes automatic checks plus manual review for new areas or exceptions.
- **London Travel Geek** is strongest on practical date-led listing navigation and ticket-state information: quick date ranges, custom dates, categories, location and price selectors, added-this-week and not-on-sale-yet filters, and sold-out states. Its stated coverage is concentrated on Zones 1 and 2 plus major arenas further out.
- **On In London** combines a broad event aggregator with borough and venue directories, editorial picks, guides, a natural-language search prompt and a published sourcing/editorial policy. Its policy is unusually explicit about source links, automation, removal of withdrawn listings, corrections and non-indexing sparse listings.
- **Time Out** is principally an editorial discovery product: daily recommendations, weekly/monthly round-ups and specialist guides. It is not a like-for-like structured inventory benchmark.

**Product conclusion:** We should not try to match general-purpose listing volume. We must benchmark against both general London discovery products and specialist market directories. The specialist sites expose important expectations around postcode-radius search, organiser-verified dates, last-checked timestamps, indoor/outdoor classification, map and route planning, calendar subscriptions and (in Stallday's case) trader rosters. We should match the useful visitor workflows that apply to our scope, then differentiate through deeper Greater London coverage, recurrence accuracy, source transparency, date verification and genuinely useful outer-borough/neighbourhood discovery.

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
- Markets page visibly offers date filters (all dates, today, tomorrow, this weekend, this week, next week), market subcategories and borough filters, with event cards showing date/time, venue/borough, category and price/free status. The inspected page displayed 193 market-category events: 81 craft markets, 73 Christmas markets, 20 sample-sale/shopping events, 11 flea markets, 5 vintage markets, 2 car boot sales and 1 farmers' market. Borough counts were shown across inner and outer London.
- Direct source/ticket links are documented. Venue owners and organisers are directed to contact the operator for corrections/removal; a venue-claim workflow is mentioned in the FAQ.

**Claims not independently verified**
- Coverage of all 33 London boroughs and more than 20 independent sources.
- Daily scraper runs, accuracy of venue coordinates, automatic duplicate detection and consolidation of multiple showtimes.
- Real-time discovery and the completeness of borough/ward filtering.
- The About page describes aggregation from “over twenty independent sources”, while its FAQ refers to “hundreds of sources”; the public source-count wording is therefore not consistent and should be treated as a marketing claim, not a measured coverage metric.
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
- The cached search snapshot dated Sunday 22 November 2026 reported 61 live events and 47 free events this month; a direct page fetch during this review showed 74 live events and 33 boroughs. Treat the discrepancy as evidence that counts/snapshots are volatile or cached, not as a reliable quality metric.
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
- The inspected page snapshot reported 10,319 events, with the first 150 displayed; this count is not comparable to specialist market inventories.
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
- Category directory provides category counts, including a Markets category. The dedicated Markets page showed 19 upcoming market events at the inspection point, including nine Saturday 5 December listings (Twickenham, West Hampstead, Wimbledon, Ealing, Balham, Parliament Hill, Notting Hill, Pimlico Road and South Kensington farmers' markets).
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
- The annual events calendar is a month-by-month guide to the editors' selection of the best events and cultural happenings over the year. The inspected 2026 calendar page was dated 10 March 2026 and explicitly describes the page as an editorial selection.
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

### 3.6 Antiques Fair Map

**Product model:** specialist directory for antiques and collectors' fairs, flea markets and selected other market types across Great Britain.

**Observed/documented capabilities**
- London page supports postcode or town search, a distance selector in miles and a distance field (default shown as 20 miles).
- Filters include day (Today, Saturday, Sunday, any day and individual weekdays), time/open-at, inclusion of sales with unpublished times, indoor/outdoor and sale type.
- A “Plan my day” workflow exposes chosen stops, leave time, dwell time, return-home option and route planning, including a “pick best route” action.
- Map page describes 40 sales in 35 towns across 13 regions, with indoor/outdoor distinction; selecting a pin opens the sale's page.
- Each sale page can show full address, regular days/hours, season, dated upcoming occurrences, buyer/seller information, organiser link and a last-checked date.
- Crook Log Antique & Collectors Fair is listed at Crook Log Leisure Centre, Bexleyheath, with indoor status, 10:00–16:00 Sunday hours and 2027 dates (10 Jan, 7 Mar, 9 May, 3 Oct). Its page says the details were last checked against the organiser on 2 November 2026 and provides a report-change form.
- The About page says entries are sourced from organiser, venue or council pages; fields not confirmed are left blank; unpublished dates are not guessed; listing sites are discovery leads only; organisers can add/update listings free.
- A free Thursday email offers nearby fairs and markets by postcode, including changed dates and cancellations.

**Not verified / caveats**
- The directory describes itself as beta and warns users to confirm before travelling.
- Its London guide lists 10 sales at the time inspected; it is a specialist, relatively narrow inventory rather than a broad Greater London market calendar.
- The listing page labels the Crook Log dates “Not yet confirmed” in one field while also showing dates sourced from the organiser and a last-checked date. The precise semantics of that status need clarification; do not copy the label without defining our own date-status model.
- Map route-planning interactions and email delivery were not exercised.

**Useful lessons**
- This is the strongest direct benchmark for antiques/fair search: postcode + mile radius, day/time, indoor/outdoor and sale-type filters.
- A last-checked timestamp, organiser source and “unknown rather than guessed” policy are valuable trust features.
- Buyer and seller details, indoor status and seasonal schedules are genuinely useful for fair visitors.
- Multi-stop route planning could be a later enhancement, not a first release requirement.

Sources:
- https://antiquesfairmap.co.uk/area/london/
- https://antiquesfairmap.co.uk/sale/crook-log-antique-and-collectors-fair/
- https://antiquesfairmap.co.uk/fairs-markets-map/
- https://antiquesfairmap.co.uk/markets/
- https://antiquesfairmap.co.uk/about/

### 3.7 Roam LDN

**Product model:** broader London events calendar with a dedicated markets/flea-markets collection and map-led location discovery.

**Observed/documented capabilities**
- Dedicated “Markets and Flea Markets in London” page displays a rolling date window, event count, free filter, area selector, near-me control and a link to show all results on a map. The near-me control says the location remains in the browser and is not sent or stored.
- Market cards include title, date/time, venue/area, free label, short description and source/event link.
- Its market page states 186 markets for 20 November–19 December 2026 at the inspected snapshot, with 144 free entries, busiest day and most-listed areas. These are volatile site-defined counts, not independently audited totals.
- The wider calendar shows event cards with map link, “Add to calendar” action and original event listing link.
- FAQ says Add to calendar supports Google Calendar, Outlook and Apple Calendar; a calendar subscription at the top adds the whole list as a self-updating feed.
- FAQ says dated entries are checked against organiser/venue pages, expired cards disappear after the event, and annual events without announced dates are labelled “dates to be confirmed” until organisers publish dates.
- The market page says its source data comes from organiser and venue pages, not other aggregators or resale sites, and the list updates with each daily site rebuild. The main calendar says its 364 official sources are read twice a week; distinguish source-reading cadence from the daily page rebuild.
- Event submissions are accepted and checked within a day; a feedback form is available for mistakes and omissions.

**Not verified**
- Exact map/list synchronisation, clustering, postcode-radius semantics and mobile interaction.
- The site uses neighbourhood/area groupings rather than a borough filter. A small page sample showed some potentially incongruous area labels (for example, Surrey Street Market in Croydon labelled “Brixton”, and Ealing Farmers' Market in W13 labelled “Richmond and Kew”). Treat these as candidates for a wider location-taxonomy audit, not a definitive finding about the site's intended area model.
- The full event-detail correction workflow and calendar feed behaviour were not exercised.
- Borough and area taxonomies are not equivalent to the 33 local authorities; the page uses neighbourhood/area groupings.

**Useful lessons**
- A market-specific collection with a rolling date horizon, free filter, area filter and map view is a strong baseline.
- Calendar export/subscription is a meaningful visitor feature, not just a general event-platform extra.
- Explicit date-to-source checking, automatic expiry and “dates to be confirmed” handling are important for annual and recurring markets.
- Market descriptions should tell visitors what is sold and what makes the event worth visiting.

Sources:
- https://roamldn.com/events/markets/
- https://roamldn.com/events/
- https://roamldn.com/events/ (FAQ, calendar and source methodology)

### 3.8 Stallday

**Product model:** market and trader discovery platform, with a particularly strong street-food/trader-roster focus.

**Observed/documented capabilities**
- Public browse page supports searches for dishes, stalls, markets and areas, with Today, This weekend, Any day and Near me shortcuts. The map/directory page also exposes Daily, Weekend, Weekday, Near me, Open now, Has traders and Has a website filters.
- Market pages are organised by day and show each market's trading hours and trader counts. The site says it records the market/trader/date/pitch/hours relationship rather than only a static market location.
- The vintage/antiques/flea guide lists 84 markets at the inspected snapshot and shows date-specific markets, hours and trader counts where available.
- The craft-and-makers guide lists 22 markets, with 8 in the next seven days and 110 traders listed in its 29 November 2026 snapshot.
- Public market directory lists 441 London markets at the inspected snapshot; market pages link to day-specific rosters.
- Trader pages/directory and market operator pages are visible. Traders can claim a stall and set their week; operators can provide a roster that populates the market-day page.
- Public dataset-status page publishes counts and freshness/completeness indicators, plus a source taxonomy distinguishing user corrections, manual research, vendor submissions, official datasets, operator feeds, operator websites, social profiles and third-party discovery sources.
- The same data page provides correction/removal routes and says business owners can claim or remove listings.
- A developer page documents an API and MCP server for market/trader trading-session data, including source, vendor, market and pitch fields.
- Browsing is described as free and does not require an account; accounts enable following traders.

**Important data-quality caveat**
- At the inspected dataset-status snapshot (generated 29 November 2026), Stallday displayed 441 published markets, median completeness 58, 0 full records and 0 markets checked in the preceding 21 days. The page does not fully explain the completeness scale in the visible summary. These are the site's own published metrics, not an independent audit; they demonstrate the value of exposing quality measures while also showing why headline listing counts should not be treated as proof of freshness or completeness.
- Some day-level market pages show a market without any traders listed yet. The platform is therefore also explicit about partial roster coverage.

**Not verified**
- The authenticated trader/operator portals, follow notifications, API and MCP endpoints were not exercised.
- The exact provenance of every market record and trader roster was not independently audited.
- Its focus is street food and trader rosters, with a narrower vintage/flea collection; it is not a like-for-like calendar for all fairs, open studios and public events.

**Useful lessons**
- Market-day pages and trader rosters are a distinctive experience beyond a static market schedule.
- Search by what is sold, not only by market name or location, can be valuable if the dataset supports it.
- Public data-quality metrics and explicit provenance categories are a strong trust practice.
- Trader/organiser portals and roster feeds could be a later partnership opportunity, but they are beyond the initial visitor MVP.

Sources:
- https://stallday.co.uk/
- https://stallday.co.uk/browse
- https://stallday.co.uk/vintage-markets
- https://stallday.co.uk/data
- https://stallday.co.uk/vendors
- https://stallday.co.uk/for-operators
- https://stallday.co.uk/for-developers

### 3.9 London Farmers' Markets

**Product model:** operator-owned discovery for the farmers' markets run by the organisation, rather than a directory of all London markets.

**Observed/documented capabilities**
- The markets page lists 18 named markets with regular days, opening hours and addresses, and offers “Find your nearest market” postcode/location input with grid and map views.
- Individual market pages provide the weekly schedule, address, established date, practical visitor information and a description of what is distinctive about that market.
- Ealing Farmers' Market page gives detailed seasonal produce examples, card-payment information, parking, dog policy, child-friendly nearby space and a producer directory.
- Producer listings can be filtered by produce category (fruit, vegetables, dairy, meat, fish, eggs, baked goods, etc.).
- The organisation says all markets it runs are listed and describes its markets as FARMA-certified; its FAQs explain its producer/food standards and inspection practices.

**Not verified**
- A configurable distance radius, date-specific event calendar, saved searches, reminders or calendar export.
- Its coverage is limited to the operator's own markets (18 listed at the inspected snapshot), not the whole London market ecosystem.

**Useful lessons**
- Market-specific practical information and seasonal produce detail can be more useful than generic prose.
- A producer directory and produce-category filter are a distinctive value-add for farmers' markets.
- Postcode-based nearest-market discovery and grid/map choice are worth matching where we have sufficiently accurate coordinates.

Sources:
- https://www.lfm.org.uk/markets-home/
- https://www.lfm.org.uk/markets/show_nearest/
- https://www.lfm.org.uk/markets/ealing/
- https://www.lfm.org.uk/faq/

### 3.10 Visit London — editorial market guide

**Product model:** official visitor-guide editorial selection, not a searchable inventory.

**Observed/documented capabilities**
- A dated 16 July 2026 guide selects ten markets and explains the editorial criteria: history, trader variety, visitor experience and location.
- Individual sections provide addresses, nearest Tube, opening hours, suggested visit duration, “best for” labels, practical advice and links to market pages.
- The guide spans food, crafts, antiques, vintage and specialist market experiences, with useful pairings to nearby attractions and neighbourhood visits.

**Not verified / different model**
- No borough-filtered inventory, postcode-radius search, recurring-date calendar, map/list filters, bookmarks or calendar subscription in the inspected guide.
- It is explicitly curated; the selection should not be mistaken for a complete list of London markets.

**Useful lessons**
- “Best for”, nearest transport, realistic visit duration and nearby attractions are useful visitor metadata for editorial guides or optional highlights.
- The editorial layer can explain why to visit a market, while the structured calendar remains the source of truth for dates and schedules.

Source:
- https://www.visitlondon.com/things-to-do/shopping/market/londons-top-markets

### 3.11 AskGreaterLondon

**Product model:** a community data hub and live Greater London event feed, broader than a specialist markets calendar. It also combines weather, beaches, tide times, fuel, jobs and other local data.

**Observed/documented capabilities**
- Events page has keyword search, a town selector and categories including Markets & Fairs, alongside Today and Weekend shortcuts.
- Event detail pages expose a date/time, venue, borough, full postcode/address, price/free status, organiser and a map link.
- Homepage describes postcode-based personalisation, sorting events by distance and a weekend preview; it also exposes a public, unauthenticated API.
- The site says it updates through the day, invites users to report errors and identifies a number of upstream data providers, including Eventbrite, parkrun, GOV.UK and local venues.
- The Saturday 5 December 2026 page surfaced hundreds of market entries across inner and outer boroughs, including Ealing Farmers' Market, Bromley Charter Market, Southall Market, Ilford Market, Romford Market, Hounslow High Street Market, Queens Square Market and others.

**Not verified / cautions**
- No explicit independent verification or source-check timestamp was found on the sampled event detail pages.
- “Town” search is not the same as a tested multi-borough filter or a postcode-radius control; the homepage describes distance sorting but exact radius semantics were not established.
- A displayed event count is volatile and must not be treated as a coverage or accuracy metric.
- Some recurring market entries are presented as date-specific events. Audit whether the date, hours and address are derived from the operator's current schedule.

**Useful lessons**
- A broad, public event feed can combine market discovery with community data and an open API without requiring visitor accounts.
- Event detail pages with a named organiser, postcode and direct map link are useful baseline expectations.
- We should not copy its broad data-hub scope; the relevant lesson is convenient local search and machine-readable access to our specialist dataset.

Sources:
- https://www.askgreaterlondon.co.uk/
- https://www.askgreaterlondon.co.uk/events
- https://www.askgreaterlondon.co.uk/events/713838
- https://www.askgreaterlondon.co.uk/events/717360
- https://www.askgreaterlondon.co.uk/events/717503

### 3.12 OnToday — Greater London

**Product model:** a UK-wide event and attraction directory with a Greater London regional site.

**Observed/documented capabilities**
- Greater London page offers category filters, date shortcuts, district browsing, map access and cards/list presentation.
- Visitors can save favourites; the site exposes booking states such as “No Booking Needed”, “Booking Required”, “Booking Optional” and “Booking? Check”.
- Event submission is free and requires a postcode, enabling location placement. The FAQ says no account is needed to submit.
- Listing cards distinguish “Found by OnToday”, “Added by OnToday” and “Added by the community”.
- Completed events drop out of active listings; their detail pages remain for around 30 days marked as finished, then are removed.
- Corrections, cancellations, postponements and sold-out changes can be requested by email.

**Important transparency caveat**
- OnToday's FAQ explicitly says listings are **not independently verified**. Submitted listings are reviewed before publication, but auto-discovered listings may be miscategorised or outdated. This is a useful example of candid provenance and limitations, not a quality standard we should copy.

**Not verified**
- No saved searches, reminders or calendar subscription/export found in the inspected public pages.
- Map/list state synchronisation, postcode radius semantics and multi-borough selection were not tested.

**Useful lessons**
- Explicit per-listing provenance labels are valuable.
- Booking status and a correction route are practical visitor-facing features.
- A submission form that requires a full postcode improves geocoding discipline, although it does not itself prove the event information is accurate.

Sources:
- https://greater-london.ontoday.uk/
- https://greater-london.ontoday.uk/?category=Shopping+%26+Markets
- https://greater-london.ontoday.uk/help.php

### 3.13 In London Today

**Product model:** a curated London event map and seasonal discovery guide, with a dedicated Christmas-markets collection and individual event pages.

**Observed/documented capabilities**
- The Christmas markets pages present a large curated list of date-specific markets and fairs, with individual event pages, exact date/time, full venue address, price/free entry, short visitor description and a direct “More info” organiser link.
- A direct fetch of the seasonal page displayed Sunday 22 November 2026 as its current date, while search-indexed results surfaced 5 December events. The page-level snapshot therefore appeared at least eight days behind the 30 November review; verify freshness directly before relying on it.
- The collection includes events across outer and inner London, including Wembley Park, Orleans House Gallery (Twickenham), Eltham Palace, Chiswick House, Ladywell, Rainham Hall, Highgate, Lewisham and Carshalton.
- Individual pages include map/location links and structured tags; the collection provides a useful browseable discovery layer for seasonal markets.

**Not verified**
- A full event submission workflow, saved searches, reminders, calendar subscription/export, postcode-radius search, borough multi-select or source-verification timestamps were not established from the sampled pages.
- Treat its seasonal collection as a curated guide, not a complete market inventory.

**Useful lessons**
- A seasonal market collection can surface smaller local fairs and maker events that are easy to miss in general event feeds.
- Event details should expose the primary organiser link and a full address, not just a broad place name.
- Our search and map should make it possible to discover a local event by date and place, while our own source/verification fields provide stronger auditability.

Sources:
- https://www.inlondontoday.com/christmas
- https://www.inlondontoday.com/christmas/markets
- https://www.inlondontoday.com/christmas/markets?event=4463C6

### Snapshot and cache consistency observed during the 30 November review

Search-indexed snippets and direct page fetches did not always represent the same snapshot:
- Stallday's indexed London market page exposed Saturday 5 December listings, while a direct page fetch still labelled the page “Saturday 28 November 2026”.
- On In London's indexed Markets page showed 19 upcoming markets including Saturday 5 December; a direct page fetch showed 18 events dated Saturday 23 May.
- In London Today's indexed Christmas collection surfaced 5 December events, while a direct page fetch showed Sunday 22 November as the page's current date.

These observations do not prove that the sites' live user interfaces are stale; crawler, cache and server-rendered snapshots may differ. They do mean that search snippets are discovery leads, not sufficient proof of current UI behaviour. For our own calendar, expose the data's last-verified time and avoid presenting a stale cached schedule as live confirmation.

## 4. Feature matrix

Legend: **O** = observed on public page; **D** = documented/claimed by operator; **N** = not verified in this review; **E** = editorial/different model.

| Capability | What's Going On | LDN Directory | London Travel Geek | On In London | Time Out | Antiques Fair Map | Roam LDN | Stallday | London Farmers' Markets | AskGreaterLondon | OnToday (Greater London) | In London Today |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Broad event aggregation | D | O/D curated index | O/D | D | E | N (specialist directory) | O/D | O/D | N (own markets only) | O/D | O/D | E |
| Market/fair-specific scope | O | O | N (general categories) | O | O/E | O | O | O | O (farmers' markets) | O | O | O (seasonal collections) |
| Market subcategories | O | N | N | N | E | O | O | O | O (produce categories) | N | N | O (seasonal tags) |
| 33-borough positioning | D | O | N (Zones 1/2 + major arenas) | O | E | N (London subset) | O | O | N (18 operator markets) | D (Greater London) | D (Greater London) | D (London-wide) |
| Borough/area browse | D | O | N (location selector) | O (borough directory) | N | N | O (area selector) | O (area browse) | O (market list) | O (town selector) | O (district browse) | N |
| Ward filter | D | N | N | N | N | N | N | N | N | N | N | N |
| Search by event/venue | O | N | O | O (natural-language prompt) | O (site search) | N | O | O (dishes/stalls/markets/areas) | N | O | O | O (event pages) |
| Postcode search | O | N | N | N | N | O | N | N | O | O | O | N |
| Radius/distance search | D (radius not confirmed) | N | N | N | N | O (miles) | N | N | N (nearest search only) | D (distance sorting; radius unverified) | O (postcode/county search; radius unverified) | N |
| Indoor/outdoor filter | N | N | N | N | E | O | N | N | N | N | N | N |
| Day/time filters | O | O (date shortcuts) | O | O (quick date) | E | O | O | O | O | O (Today/Weekend) | O (Today/Weekend) | O (date-specific collections) |
| Custom date range | D | N | O | N | E | O (date/day inputs) | O (rolling window) | N | N | N | N | N |
| Free/price filtering | O | O (Free shortcut; price submission) | O | O (Free shortcut) | E | O | O | O (where listed) | N | O | O (booking status; price not a core filter) | O (event details) |
| Map view | D (map route not inspected) | O (map navigation) | N | D (map link) | N | O | O | O | O | O (event map links) | O | O |
| Map/list synchronisation | N | N | N | N | N | N | N | N | N | N | N | N |
| Near-me / current-location discovery | D | N | N | O/D (Events Near You) | N | N (postcode search) | O (browser location) | O | O (postcode/location) | D (postcode personalisation) | O (location-aware browse) | N |
| Open-now filter | N | N | N | N | N | N | N | O | N | N | N | N |
| Trader/producer discovery | N | N | N | N | N | N | N | O | O (producer directory) | N | N | N |
| Has website filter | N | N | N | N | N | N | N | O | N | N | N | N |
| Route planning | N | N | N | N | N | O | N | N | N | N | N | N |
| Venue directory | O | N | O (venue pages/guides) | O | E | N | O | O | N | N | O (attraction/venue listings) | N |
| Event source attribution | D (original ticket links) | O (event URL submitted) | O (source links on listings) | O/D (explicit policy) | E | O | O/D | O/D | O (operator's own sites) | O (organiser + source providers) | O (provenance labels) | O (organiser link) |
| Last-checked/verification date | N | N | N | O/D (source policy) | E | O | D (source checked) | O/D | N | N | N | N |
| Saved events/bookmarks | D | O/D | N | N | N | O (save control) | N | O (follow traders; not market bookmarks) | N | N | O (favourites) | N |
| Saved searches | D | N | N | N | N | N | N | N | N | N | N | N |
| Reminders/notifications | D | D | N | N | Newsletter (not event reminder) | O (weekly email) | N | D (follow feature; delivery not tested) | O (newsletter) | N | N | N |
| Calendar export/subscription | N | N | N | N | N | N | O | N | N | N | N | N |
| Public event submission | D (contact/claim) | O | D (free consideration) | O (manual review) | N | O | O | D (trader/operator portals) | N (own markets only) | D (contact/suggestions) | O | N |
| Correction/removal route | D | N | D (contact) | O/D | N | O | O (feedback) | O | O/D (operator contact) | O (contact) | O (email) | N |
| Recurring schedules | N | O (submission fields and examples) | O (recurring listing examples) | O (event listings) | E | O | O | O | O | O | O | O (some recurring event fields) |
| Explicit unconfirmed-date state | N | N | N | N | E | O | O | D | N | N | O (Booking? Check, not date confidence) | N |
| Market-day trader/producer roster | N | N | N | N | N | N | N | O | O (producer directory) | N | N | N |
| Public data-quality metrics | N | N | N | N | N | N | N | O | N | N | N | N |
| Daily/twice-weekly refresh claim | D (daily) | N (weekly positioning) | D (twice weekly) | D (daily) | O (daily editorial page) | N | D (daily rebuild) | D (live dataset page) | N | D (updated through the day) | D (live/current listings) | N |
| Explicit sourcing policy | D | N | D (source methodology) | O | E | O | O | O | O (operator certification/standards) | D | O/D | N |
| Duplicate-handling claim | D | N | N | D | E | N | N | N | N | N | N | N |
| Accessibility structured filters | N | N | N | N | N | N | N | N | N | N | N | N |
| Family-friendly structured filters | D (family category) | N | O (family category) | D/O (family category) | E | N | D/O | N | N (visitor guidance only) | O (category) | O (category) | N |
| Search-engine/borough content | D | O | O | O | O | O | O | O | O | O | O | O (seasonal guide) |

This matrix describes public evidence, not a black-box test of every interaction. “Not verified” should not be read as “the competitor definitely lacks the feature”.

### 4.1 Early sample check: outer-borough market coverage

This is a small, deliberately cautious spot-check using named markets in Bexley, Bromley and Ealing. It is not a statistical coverage audit. Search-engine results and cached page snapshots can be incomplete; “not found” below means not surfaced in the inspected page/search, not proven absent from the competitor's underlying data.

| Market / area | Evidence surfaced | What it tells us |
|---|---|---|
| **Crook Log Antique & Collectors Fair, Bexleyheath** | Antiques Fair Map has a dedicated listing with full venue/address, indoor status, Sunday hours, four 2027 dates and a 2 November 2026 source-check timestamp. A targeted search of Roam LDN and Stallday did not surface this specific fair. What's Going On's Bexley weekend page (16–18 October 2026) showed a Crook Log ward filter but zero market-category events for that weekend; the fair was not scheduled that weekend. | Specialist fair directories can find and model events that broad market aggregators may not surface in a short search. Do not interpret the non-matching weekend as a missed event. This is a useful future sample to re-test around the published January/March/May/October 2027 dates. |
| **Hall Place markets, Bexley** | Roam LDN's market list included Hall Place Christmas Market Weekend and Farmers Market entries with dated sessions and descriptions. Stallday has separate Hall Place Bexley Farmers Market and Hall Place Bexley Saturday Farmers Market pages, including next trading dates and trader lists (17 and 7 traders respectively in the inspected snapshot). | The two sites model different things: Roam describes visitor-facing market events; Stallday separates recurring market-day sessions and trader rosters. Our canonical model should distinguish a venue, a recurring market and a specific date/session. |
| **Acton Market, Ealing** | Roam LDN lists Acton Market with address, regular Wednesday–Saturday hours and a direct organiser link. Stallday includes Acton Market in its London market directory. What's Going On has an event listing located at Acton Market, but the result inspected was a one-off event at the venue rather than a dedicated market record. | A venue being present as an event location is not equivalent to the market itself being discoverable as a recurring market. Search and event modelling must support both. |
| **Bromley Charter Market, Bromley** | Roam LDN includes Bromley Charter Market in its London market listing. Stallday has a dedicated market page with location, opening days/hours and the operator identified as London Borough of Bromley. Its date-specific pages for 27–28 November 2026 explicitly say no traders are listed. | The useful distinction is between a market being open and its trader roster being known. Unknown roster data should not hide a market or be represented as a confirmed empty market. |
| **Duck Pond Christmas Market, Chiswick House (Hounslow)** | Roam LDN displays a 1 November–24 December season span. Stallday lists 5–6 and 19–20 December but its page was last checked 9 October. The organiser's own calendar lists 1 November, 5–6 December, 19–20 December and 21–24 December; Chiswick House's host page also lists the weekday run. | A season span is not a daily schedule. Stallday's date list was stale/incomplete by the 30 November review. Store the actual date sessions and last-checked time, not just a broad date range. |
| **Walthamstow Flea Market, Waltham Forest** | Antiques Fair Map's page still showed 8 November 2026 as the next date when inspected on 30 November, alongside “no upcoming dates published yet” and a 2 November check date. Stallday said no next dates had been announced (page checked 9 October). Time Out's dedicated page dates from 10 May 2022 and links to a 2021 event URL. | This is a useful freshness test: even specialist and editorial pages can go stale. Do not carry a past occurrence forward as the next event; surface “no date announced” where appropriate and flag stale source checks. |
 
**Sample-audit implication:** The specialist sites are not interchangeable. Antiques Fair Map is strongest on occasional antiques fairs and verification detail; Roam LDN offers broad market-event coverage and calendar workflows; Stallday adds market-day and trader-level information. The product opportunity is to combine reliable market/fair discovery and event-date evidence across all boroughs without implying that every market has a current trader roster.

Sources:
- Crook Log: https://antiquesfairmap.co.uk/sale/crook-log-antique-and-collectors-fair/
- What's Going On Bexley snapshot: https://whatsgoingon.london/browse/events/this-weekend/bexley
- Roam LDN markets: https://roamldn.com/events/markets/
- Roam LDN Acton Market example: https://roamldn.com/events/
- Stallday Acton/Bromley/Hall Place records: https://stallday.co.uk/explore ; https://stallday.co.uk/markets/bromley-charter-market ; https://stallday.co.uk/markets/hall-place-bexley-farmers-market ; https://stallday.co.uk/markets/hall-place-bexley-saturday-farmers-market

### 4.2 Date-fidelity case study: Duck Pond Christmas Market, Chiswick House

This case was checked against the market organiser and the host venue, as well as the aggregators:

- The organiser's own event calendar lists 1 November, 5–6 December, 19–20 December and 21–24 December 2026 as separate dated events.
- Chiswick House & Gardens' event page lists the same date groups.
- Roam LDN's event summary uses the overall 1 November–24 December span, which is useful as a seasonal umbrella but insufficient to communicate the individual market days without opening the organiser's page.
- Stallday's market page (marked checked 9 October) lists 5–6 and 19–20 December but omits the 21–24 December weekday run confirmed by both organiser and host pages.
- There is also a time discrepancy: the organiser's individual calendar entries show 10:00–15:00, while the host venue's event page shows 10:00–16:00; local Chiswick reporting says weekend hours are 10:00–16:00 and weekday hours 10:00–15:00.

This is not merely a competitor feature issue. It demonstrates that our canonical event model should support:
1. A recurring/seasonal market identity.
2. A set of discrete dated sessions, not a single continuous date interval.
3. Per-session opening hours and exceptions.
4. Multiple source references with precedence and a recorded verification time.
5. A visible “hours differ between sources” or “confirm with organiser” state where unresolved.

Sources:
- Organiser calendar: https://duckpondmarket.com/events?category=Chiswick
- Organiser Chiswick page: https://duckpondmarket.com/chiswick
- Host venue: https://chiswickhouseandgardens.org.uk/event/duck-pond-festive-market/
- Local date/hour cross-check: https://www.chiswicktoday.co.uk/chiswick-christmas-markets/
- Roam LDN listing: https://roamldn.com/events/this-weekend/
- Stallday listing: https://stallday.co.uk/markets/duck-pond-market-chiswick-house-gardens

### 4.3 Freshness case study: Walthamstow Flea Market

- Antiques Fair Map's Walthamstow Flea Market page showed 8 November 2026 as the next date on the 30 November review, while also stating that no future dates had been published; the source-check date displayed was 2 November.
- Stallday's page stated that the next dates had not been announced and displayed a 9 October check date.
- Time Out's dedicated page was dated 10 May 2022 and linked to an event URL from 2021.

The appropriate product response is not to guess the next date. A stale past date should not remain labelled “next”; an explicit no-date-announced state is preferable, alongside the source's last-check timestamp.

Sources:
- https://antiquesfairmap.co.uk/sale/walthamstow-flea-market/
- https://stallday.co.uk/markets/walthamstow-flea-market
- https://www.timeout.com/london/things-to-do/walthamstow-flea-market

### 4.4 Same-date cross-site audit: Saturday 5 December 2026

This pass uses one date and a mix of recurring markets, seasonal markets and maker fairs. The organiser/venue is the reference point where an authoritative schedule was found. “Not surfaced” is not treated as proof that a competitor has no record.

| Example | Primary/organiser evidence | Directory observations | Audit result |
|---|---|---|---|
| **Borough Market, Southwark** | Borough Market's own festive timetable says Saturday 09:00–17:00, with seven-day December trading starting 30 November. | Stallday lists 09:00–17:00 and 110 traders; Roam's December listing gives Saturday 09:00–17:00; London Travel Geek also reports Saturday 09:00–17:00. AskGreaterLondon's Saturday 5 December detail page says 10:00–17:00. | AskGreaterLondon's start time is one hour late against the operator's published Saturday hours. This is a concrete schedule-accuracy discrepancy, not a stylistic difference. |
| **Ealing Farmers' Market, Ealing** | London Farmers' Markets operates the weekly West Ealing market. | Stallday lists 09:00–13:00 and 29 traders; AskGreaterLondon has the correct Ealing borough and W13 9HH postcode; Roam lists the market but assigns its area label “Richmond and Kew”. | A location taxonomy can be wrong even when the event itself is present. Use the verified postcode/coordinates and borough boundary, not a manually guessed area label. |
| **Duck Pond Market, Chiswick House, Hounslow** | The organiser's event page confirms Saturday 5 December, 10:00–15:00, at Chiswick House & Gardens. | Stallday has a date-specific page but says no traders are listed and shows a 9 October check date. Its main Saturday page lists the market without a trader roster. | “Market is scheduled” and “trader roster is published” are separate facts. A missing roster must not be interpreted as a cancelled market. |
| **Crafty Fox Christmas Market, RSA House, Westminster** | Crafty Fox's own market-dates page confirms Saturday 5 December, 11:00–17:00, at RSA House. | London Travel Geek's 2026 Christmas-market guide includes the date, venue and hours. Stallday's broad Saturday page includes the market but says no traders are listed yet. | Editorial guides can add maker-market context; specialist directories may expose the date but not the maker roster. |
| **Cockpit Winter Open Studios, Deptford, Lewisham** | Cockpit confirms 5–6 December, 12:00–18:00, with more than 70 makers at Deptford; tickets start at £6. | Stallday's broad Saturday page includes Cockpit Open Studios Deptford, 12:00–18:00, with no trader roster. | Open studios are relevant to our scope but are not necessarily modelled as conventional markets. We need a category distinct from market/fair and a clear ticket/admission field. |
| **Christmas Fair at Eltham Palace, Greenwich** | English Heritage confirms 5–6 December, 10:00–16:00; the fair is included with palace admission and members enter free. | AskGreaterLondon and Roam were not surfaced in the targeted exact-name checks; that is an inconclusive search result, not evidence of omission. | Primary organiser pages often contain useful price/admission conditions and accessibility/visitor information that generic calendar summaries may omit. |
| **Go East Vintage Flea Weekender, Wapping, Tower Hamlets** | Antiques Atlas records 5–6 December, 10:00–17:00, at Wapping Power Station, with admission prices and 70+ traders. | Stallday lists the event at 10:00–17:00 but no traders; AskGreaterLondon surfaces a 5 December event but its result labels the place only as “London”. | Exact venue/postcode and admission details matter, especially for ticketed specialist fairs. |
| **Ladywell Christmas Market, Lewisham** | St Mary the Virgin's organiser page confirms 5 December, 11:00–15:00, free entry, 34 maker stalls and a live-music programme. | In London Today includes Ladywell in its Christmas market collection; On In London's seasonal events page includes it as an upcoming event. The targeted What's Going On search did not surface the exact name. | A good example of a small, organiser-published neighbourhood market with unusually rich participant and programme detail. The search miss is not evidence of omission; it should be re-tested directly on each site. |
| **Wembley Park Festive Market, Brent** | Wembley Park's own event page is linked from In London Today and describes the Saturday/Sunday market. | In London Today gives 5 December, 10:00–19:00, full address and free entry. Other directories were not exhaustively checked for this row. | The map/event page pattern handles a destination market with a recurring weekend schedule and an organiser source. |
| **Christmas Shopping Weekend, Orleans House Gallery, Richmond upon Thames** | The gallery's own page is linked from In London Today and confirms the 5–6 December weekend programme. | In London Today lists 5 December, 10:00–17:00, free entry and more than 60 pitches across the site. | Useful outer-borough example where a gallery's maker event includes both indoor and outdoor components; model as one event with venue context rather than generic weekly market. |
 
**Sources**
- Borough Market official festive hours: https://boroughmarket.org.uk/events/bank-holiday-opening-times/ ; https://boroughmarket.org.uk/visit-us/
- Stallday Borough Market: https://stallday.co.uk/markets/borough-market/on/2026-12-05
- Roam LDN December listings: https://roamldn.com/events/december/
- AskGreaterLondon Borough Market: https://www.askgreaterlondon.co.uk/events/717360
- Ealing Farmers' Market: https://stallday.co.uk/markets/ealing-farmers-market/on/2026-12-05 ; https://www.askgreaterlondon.co.uk/events/713838 ; https://roamldn.com/events/december/
- Duck Pond organiser: https://duckpondmarket.com/events/2026/12/05-duck-pond-market-chiswick
- Stallday Duck Pond: https://stallday.co.uk/markets/duck-pond-market-chiswick-house-gardens/on/2026-12-05
- Crafty Fox organiser: https://www.craftyfoxmarket.co.uk/market-dates/
- London Travel Geek: https://www.londontravelgeek.co.uk/articles/christmas-markets-london/
- Cockpit: https://cockpitstudios.org/whats-on/winter-2026-deptford/
- English Heritage: https://www.english-heritage.org.uk/visit/whats-on/eltham-palace-christmas-fair-sat-5-to-sun-6-dec//
- Go East Vintage: https://www.antiques-atlas.com/dbevents/december2026fairs.php
- AskGreaterLondon Go East result: https://www.askgreaterlondon.co.uk/events/this-weekend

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
9. **Calendar integration:** add an individual date to Google/Outlook/Apple Calendar and offer a self-updating subscription feed once recurrence data is trustworthy.
10. **Shareability:** share a stable event link and preserve the user's chosen date/filter context where practical.
11. **Useful physical attributes:** indoor/outdoor, opening hours, entry price and buyer/seller information where relevant and source-backed.
12. **Responsive and accessible use:** mobile-first controls, keyboard operation, visible focus, readable contrast, semantic labels and non-map alternatives.

### 5.2 Specialist differentiators

These are where a focused markets/events calendar can provide more value than a generic city-wide aggregator, an operator's own market directory or a narrower market directory:

- Deep coverage of independent markets, craft fairs, antiques fairs, flea markets, car boots, farmers' markets, vintage markets, maker markets, open studios and neighbourhood festivals.
- Coverage of outer boroughs and smaller town centres, not just central London, major venues or high-volume ticketing platforms.
- Market-specific subcategories and useful attributes: indoor/outdoor, regularity, opening hours, stall/product focus, entry cost and seasonal operation—only when source-backed.
- Recurrence-aware data with explicit exceptions and date-level verification, avoiding the common mistake of assuming a weekly event runs on every holiday or throughout the year.
- Evidence-first event records: source URL, source type, last checked date, confidence/status, and a reason when details remain provisional.
- Borough/neighbourhood coverage reporting that exposes thinly researched areas and helps direct future source discovery.
- A clean distinction between a permanent market location, an event edition/date and a one-off fair. This avoids duplicate or misleading entries.
- Where organisers permit it, a date-specific market-day page with trader/participant information and stall/pitch details.
- For farmers' markets, producer/stallholder directories and produce-type filters can add real utility, but should only be populated where the operator provides reliable data.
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
- Expand the Bexley/Bromley/Ealing, Chiswick/Walthamstow and 5 December sample checks into a repeatable same-date audit across more inner and outer boroughs and event subcategories. Use published event dates, the same date window and market subcategories; log source quality, wrong borough/venue assignment, stale/duplicate records, false positives and omissions. Do not treat a search-engine miss as definitive proof of absence.
- Revisit the Time Out and In London Today editorial/seasonal models for the value of curated market highlights, not exhaustive inventory parity.
- Keep specialist source networks (borough councils, BIDs, market operators, studio networks and local cultural organisations) in the coverage research; they are sources, not direct full-scope product competitors. Secondary editorial/discovery references surfaced during the same-date audit include IanVisits' date calendar, minne.london's weekend guide, Londonaire's independent-market guides and EventsList's broad event index; use these as additional source-discovery checks rather than expanding the core feature matrix indefinitely.
- Continue checking adjacent Greater London aggregators discovered during the sample audit, including AskGreaterLondon, OnToday and In London Today, but keep broader all-events/all-attractions scope separate from our specialist feature-parity requirements.

## 9. Sources and review date

All pages below were inspected or referenced on **30 November 2026**. Competitor interfaces and listing counts can change; repeat checks before implementation decisions that depend on their current behaviour.

- What's Going On: https://whatsgoingon.london/about ; https://whatsgoingon.london/browse ; https://whatsgoingon.london/browse/events/markets ; https://whatsgoingon.london/privacy ; https://whatsgoingon.london/terms
- The LDN Directory: https://theldndirectory.com/ ; https://theldndirectory.com/about
- London Travel Geek: https://www.londontravelgeek.co.uk/whats-on/ ; https://www.londontravelgeek.co.uk/
- On In London: https://www.oninlondon.com/ ; https://www.oninlondon.com/about ; https://www.oninlondon.com/boroughs ; https://www.oninlondon.com/venues ; https://www.oninlondon.com/events ; https://www.oninlondon.com/events/markets ; https://www.oninlondon.com/events/seasonal ; https://www.oninlondon.com/submit ; https://www.oninlondon.com/editorial-policy
- Time Out: https://www.timeout.com/london ; https://www.timeout.com/london/things-to-do/things-to-do-in-london-today ; https://www.timeout.com/london/things-to-do/london-events-calendar ; https://www.timeout.com/london/shopping/christmas-markets-and-fairs-in-london
- AskGreaterLondon: https://www.askgreaterlondon.co.uk/ ; https://www.askgreaterlondon.co.uk/events ; https://www.askgreaterlondon.co.uk/events/713838 ; https://www.askgreaterlondon.co.uk/events/717360 ; https://www.askgreaterlondon.co.uk/events/717503
- In London Today: https://www.inlondontoday.com/christmas ; https://www.inlondontoday.com/christmas/markets ; https://www.inlondontoday.com/christmas/markets?event=4463C6
- Secondary discovery/editorial references: https://www.ianvisits.co.uk/calendar/ ; https://minne.london/events/this-weekend ; https://londonaire.co.uk/best-independent-christmas-markets-london/ ; https://eventslist.co.uk/london
- OnToday: https://greater-london.ontoday.uk/ ; https://greater-london.ontoday.uk/?category=Shopping+%26+Markets ; https://greater-london.ontoday.uk/help.php
- London Farmers' Markets: https://www.lfm.org.uk/markets-home/ ; https://www.lfm.org.uk/markets/show_nearest/ ; https://www.lfm.org.uk/markets/ealing/ ; https://www.lfm.org.uk/faq/
- Visit London: https://www.visitlondon.com/things-to-do/shopping/market/londons-top-markets
- Antiques Fair Map: https://antiquesfairmap.co.uk/area/london/ ; https://antiquesfairmap.co.uk/sale/crook-log-antique-and-collectors-fair/ ; https://antiquesfairmap.co.uk/fairs-markets-map/ ; https://antiquesfairmap.co.uk/markets/ ; https://antiquesfairmap.co.uk/about/
- Roam LDN: https://roamldn.com/events/markets/ ; https://roamldn.com/events/ ; https://roamldn.com/events/december/
- Stallday: https://stallday.co.uk/ ; https://stallday.co.uk/browse ; https://stallday.co.uk/vintage-markets ; https://stallday.co.uk/data ; https://stallday.co.uk/vendors ; https://stallday.co.uk/for-operators ; https://stallday.co.uk/for-developers ; https://stallday.co.uk/london-markets ; https://stallday.co.uk/farmers-markets ; https://stallday.co.uk/markets/borough-market/on/2026-12-05 ; https://stallday.co.uk/markets/ealing-farmers-market/on/2026-12-05 ; https://stallday.co.uk/markets/duck-pond-market-chiswick-house-gardens/on/2026-12-05

## 10. Expanded outer-borough same-date audit — 30 November 2026

### Scope and method

This pass extends the Saturday 5 December 2026 sample beyond the earlier Bexley/Bromley/Ealing and central-London examples. It concentrates on Havering, Redbridge, Sutton, outer Bromley, Barking and Dagenham, Hillingdon and Enfield. The same date is retained to make aggregator coverage comparable. Events on 4 or 6 December are recorded separately as adjacent-date discoveries, not counted as 5 December matches.

A result is treated as **organiser/venue-confirmed** only where an organiser, venue, National Trust, council or event-owner page supplies the event details. A listing on an aggregator or local community directory is evidence that the event was surfaced there, not independent confirmation. A search miss is not evidence that a platform lacks coverage.

### Saturday 5 December findings

| Borough | Event / market | Confirmed details and source quality | Discovery-platform observations |
|---|---|---|---|
| Havering | Rainham Hall Christmas Art and Craft Fair | National Trust event page confirms Sat 5 Dec, 11:00–16:00, free, no booking required; local artists and makers; Hayloft is lift-accessible and children are welcome. Runs on 5 and 6 Dec. [National Trust event page](https://www.nationaltrust.org.uk/visit/london/rainham-hall/events/0aeeb89a-2076-4b5b-89d9-e5f5357a7365). | Surfaced by What's Going On and In London Today. This is a strong independently verifiable outer-borough seasonal fair, not merely a recurring street market. |
| Redbridge | Festive Gifting Market, Goodmayes Methodist Church and Community Centre | Event organiser's Eventbrite listing confirms Sat 5 Dec, 13:00–18:00, free visitor entry, Percy Road, Goodmayes, IG3 8UA; independent businesses and makers across gifts, fashion, jewellery, food, home and lifestyle. [Event listing](https://www.eventbrite.co.uk/e/festive-gifting-market-pop-up-market-fair-tickets-1998534502496) and [organiser's vendor/event page](https://bookings.popupfinder.co.uk/events/popupfindercouk/2496681). | Surfaced in the booking platform and Eventbrite. It was not present in the sampled market listings returned by the generalist aggregators in this pass; that is a bounded sample observation, not proof of omission from their full databases. |
| Sutton | Carshalton Frost Fair | Organiser EcoLocal confirms Sat 5 Dec, 13:00–18:00, across Honeywood Walk, Festival Walk, The Ecology Centre, Memorial Gardens and outside Honeywood Museum. Local makers, musicians, community groups, food, performances and children's activities; published trader examples are named. [EcoLocal event page](https://www.ecolocal.org.uk/our-activities/carshalton-frost-fair/). | Surfaced by In London Today and Sutton Council's events calendar. The multi-location footprint makes precise venue/address modelling important: it should not be reduced to a single Honeywood Museum pin without representing the wider fair area. |
| Bromley | The Mansion Market: Made For Christmas, Beckenham Place Mansion | Venue's own event page confirms Sat 5 Dec, 10:30–16:00, free, Beckenham Place Mansion, Beckenham, BR3 1SY. Curated local and independent businesses; traders were still to be announced when checked. [Venue event page](https://www.beckenhamplace.org/whatson/the-mansion-market-made-for-christmas/). | Also surfaced by We Are Lewisham. This is a useful independent venue-led market in outer Bromley; trader roster was not yet published, so do not infer stall count or trader mix. |
| Ealing | Horsenden Farm Christmas Craft Market | Friends of Horsenden event calendar confirms Sat 5 Dec, 11:00–16:00, local craftspeople and producers, festive food/drink and Capital Concert Brass Band sets at 12:30 and 14:00. [Friends of Horsenden events](https://horsenden.org/events/). | What's Going On lists the event at Horsenden Farm. The organiser's calendar provides the richer programme and should be preferred for details. |
| Barking and Dagenham | Valence House Christmas Market | What's Going On lists a free Christmas Market at Valence House Museum for Sat 5 Dec at 10:00. No primary organiser/venue event page was located in this pass; treat date, time and free status as **aggregator-only / not independently verified**. | Surfaced by What's Going On. Keep in the research lead list, not the confirmed-event dataset, until the venue or organiser confirms it. |

### Adjacent-date discoveries (not part of the 5 December count)

- **Hillingdon — Ruislip Christmas Night Market:** Duck Pond Market's organiser page confirms Friday 4 December 2026, 16:00–21:00, at The Great Barn, Manor Farm, Pinn Way, Ruislip, HA4 7QL. The organiser describes small-business shopping, street food, live music, drinks and workshops, and gives practical transport/parking information. [Duck Pond Market event page](https://duckpondmarket.com/events/2026/12/04-ruislip-foodies-artisan-christmas-night-market).
- **Barking and Dagenham — Eastbury Festive Fayre:** Eastbury Manor House confirms Sunday 6 December 2026, 11:00–16:00, free, no booking required, with local crafters, bakers and makers. [Venue event page](https://eastburymanorhouse.org.uk/events/festive-fayre). This is a strong adjacent-date lead and should be included in a weekend itinerary, but not counted as a Saturday event.
- **Hillingdon — St Paul's Church Christmas Bazaar, Ruislip Manor:** Ruislip Residents' Association lists Saturday 5 December, 12:00–15:00, free entry, at St Paul's Church, Thurlstone Road, HA4 0BP, with gifts, cakes, raffle, tombola and Santa. This is a local-association listing rather than a primary church page; retain as **community-source evidence pending venue confirmation**. [Ruislip Residents' Association Christmas guide](https://www.ruislipresidents.org.uk/christmas-2026-events/).

### Recurring market coverage versus one-off fairs

AskGreaterLondon's Saturday 5 December feed provides broad recurring-market coverage across outer boroughs, including Barking Market, Uxbridge Market, Ilford Market, Orpington Market, Bromley Charter Market, Enfield Charter Market, Edmonton Green Market, Romford Market and Dagenham Heathway Market. These are useful discovery leads, but the feed's generic 09:00 start times should not be treated as authoritative hours without checking each market operator or council page. [AskGreaterLondon weekend feed](https://www.askgreaterlondon.co.uk/events/this-weekend).

This distinction matters for our calendar model:
- **Recurring market session:** a scheduled instance of an established market, with a stable venue and regular operating pattern.
- **One-off seasonal fair:** a dated event with its own organiser, hours and often a temporary multi-stall footprint.
- **Venue-led maker market:** a curated event at a cultural/community venue, sometimes with a trader roster announced later.
- **Community bazaar/fair:** often advertised through local associations, schools, churches or volunteer groups; source quality and event confirmation need explicit tracking.

### Coverage and data-quality conclusions

1. **Outer-borough seasonal fairs are discoverable, but not uniformly surfaced.** Rainham Hall and Carshalton Frost Fair appear in In London Today; Rainham Hall, Valence House and Horsenden Farm appear in What's Going On. Goodmayes and Beckenham have organiser/venue evidence but were not present in the sampled generalist market result pages checked for this pass.
2. **Primary-source detail is materially richer than aggregator cards.** Rainham Hall exposes booking, cost, accessibility and suitability; EcoLocal publishes the Carshalton fair footprint and named trader examples; Horsenden gives programme timings; the Beckenham venue makes clear that its trader roster is not yet available.
3. **Multi-venue geography must be modelled honestly.** Carshalton Frost Fair spans several linked public spaces. A single arbitrary point can mislead map users; use a representative central point plus a clear multi-location note, or multiple linked venue points if the event model supports them.
4. **Do not infer non-coverage from a single result page.** Search and category pages may be cached, paginated, personalised or filtered. The Goodmayes and Beckenham observations are leads for a more controlled search-by-name check, not definitive platform omissions.
5. **Recurring-market feeds need per-market hours validation.** AskGreaterLondon is valuable for finding the standard weekly markets across the outer boroughs, but its broad feed's default-looking times should be treated as discovery metadata until checked against council/operator sources.
6. **The next research gap is systematic borough coverage, not another generalist feature comparison.** Continue with a borough-by-borough source register for Redbridge, Havering, Barking and Dagenham, Enfield, Hillingdon, Sutton, Kingston and outer Bromley, capturing councils, BIDs, community venues, churches/schools, studio networks, farmers' market operators and antiques-fair organisers.

## 11. Borough source-register pass: Kingston, Enfield, Hillingdon, Redbridge and Havering — 30 November 2026

### Verified recurring markets and operators

| Borough | Market / source | Verified operating pattern | Research implications |
|---|---|---|---|
| Kingston upon Thames | Ancient Market — Kingston Council | Council describes one permanent market, with 20+ permanent stalls, trading seven days a week, 10:00–17:00. Operator: Between The Bridges. [Council market page](https://www.kingston.gov.uk/business-and-licensing/licensing/street-trading-licences/markets-kingston). | Treat this as a permanent daily market, not a Saturday-only event. Council's 24 Nov 2026 update says replacement temporary stalls had been installed after the 6 Oct fire and affected traders were expected to return from that weekend. The fire/recovery status is a material freshness exception and should be monitored rather than relying on a static market record. [Council recovery update](https://www.kingston.gov.uk/your-council/statements/statement-fire-kingston-market-0). |
| Enfield | Enfield Charter Market — market operator / Enfield Council | Market operator confirms Thursday, Friday and Saturday, 09:00–16:00, Church Street / Market Place, EN2 6LN; charter dates to 1303; year-round food court and an event/entertainment programme. [Operator website](https://enfieldmarket.co.uk/). The Trust in Enfield describes Thursday–Saturday weekly trading and additional Charter Fayre, beach and Christmas events. [Market Place venue page](https://thetrustenfield.org.uk/market-place/). | Strong direct operator source. Separate ordinary weekly sessions from additional event overlays; avoid representing a seasonal market as a separate venue if it occupies the same market place. |
| Havering | Romford Market — operator / council | Market operator confirms Wednesday, Friday and Saturday, 09:00–16:30 (17:00 Saturday), with additional pre-Christmas trading. More than 150 regular stalls are advertised. [Romford Market](https://www.romford-market.co.uk/). Havering Council also confirms the regular Wednesday/Friday/Saturday pattern. [Council town-centre page](https://www.havering.gov.uk/romford). | Operator is the better source for hours and stall count; council provides corroboration and historical context. The Christmas extension must be represented as a date-specific schedule override, not an assumed permanent Sunday market. |
| Redbridge | Wanstead and South Woodford farmers/community markets — Ace Events / council | Ace Events confirms Wanstead High Street, E11 2AE, first Sunday monthly, 10:00–16:00; South Woodford, George Lane, E18 1AY, third Sunday monthly, 10:00–16:00. [Operator market list](https://www.aceeventsltd.co.uk/our-markets). Redbridge Council confirms the monthly pattern and that Ace Events operates them on its behalf. [Council street-trading page](https://www.redbridge.gov.uk/business/licences-and-permits/street-trading-licences/). | This is a strong council-to-operator source chain. The council notes seasonal exceptions at Wanstead, including an additional December date; recurrence needs explicit exception dates. |
| Redbridge | Ilford High Road Market — Ilford BID / council | Redbridge Council describes a trial market on the High Road pedestrian area, 09:00–18:00 every day except Wednesday, operated with Ilford BID. It also points to additional short-term craft and food events. [Council street-trading page](https://www.redbridge.gov.uk/business/licences-and-permits/street-trading-licences/). | This is a trial rather than an established permanent market. Store its status and review date; do not encode “daily” as an immutable recurring rule. |
| Hillingdon | Northwood Craft Market — organiser / council publication | Hillingdon Council's Nov–Dec 2026 publication lists Saturday 5 Dec, 10:00–15:00, free market admission, at Northwood Methodist Church Hall, HA6 3AA; Santa's grotto £5. [Council publication](https://pre.hillingdon.gov.uk/downloads/file/3302/hillingdon-people-nov-dec-2026). An autumn organiser poster lists the market dates 5 Sep, 3 Oct, 7 Nov and 5 Dec, 10:00–14:00, free entry, handmade products, children's craft tables and a café. [Organiser poster](https://www.thebestof.co.uk/assets/downloads/pdfs/6a/ea/6aea028afb70e716d3127a25/2026%20PDF%20autumn%20poster.pdf). | **Source conflict:** council publication gives 10:00–15:00, organiser poster gives 10:00–14:00. Prefer the organiser for the market's own hours but seek a direct confirmation; retain the conflict in the audit rather than silently choosing. The £5 grotto is a separate paid add-on, not market admission. |

### Seasonal and special-event records

- **Kingston Frost Fair — 5 December 2026:** Kingston Council confirms 14:30–20:00, free, Fairfield Recreation Ground. Its programme includes a lantern procession, storytelling, Punch and Judy, carolling and local artist/food stalls. This is a council-confirmed one-off event and should not be conflated with the Ancient Market or the separate town-centre Christmas Market. [Council event page](https://www.kingston.gov.uk/events/frost-fair).
- **Kingston Christmas Market — 12 November 2026 to 3 January 2027:** Kingston's destination/BID channels confirm the seasonal market at Ancient Market Place, with a separate extended market at All Saints Church through 24 December. Published stall hours are Sunday–Wednesday 10:00–18:00 and Thursday–Saturday 10:00–20:00; closed Christmas Day. [Kingston Christmas guide](https://kingstonuponthames.info/discover/things-to-do/your-guide-to-christmas-in-kingston) and [Kingston First announcement](https://www.kingstonfirst.co.uk/christmas-in-kingston-2026-everyones-coming-to-ours/). A planning record describes 20 temporary wooden stalls, food/gifts/craft, bar and stage. [Planning record](https://www.planningapp.org/committee-appraisals/ifoorkckhd9mnre6oiq). Distinguish the BID's seasonal market from the permanent daily Ancient Market even though they occupy the same general market-place setting.
- **Enfield Christmas programme:** Enfield Council's 23 November announcement confirms Forty Hall Christmas Fayre with 55 stalls of gifts, handmade crafts and seasonal food. The council announcement establishes the event and stall count; check the Forty Hall event page for the exact session date/hours before importing an event record. [Council announcement](https://www.enfield.gov.uk/news-and-events/2026/11/celebrate-christmas-in-style-with-a-fun-filled-festive-programme-in-enfield). Enfield Dispatch reports the fayre ran 28–29 November, so it is not a 5 December event. [Local report](https://enfielddispatch.co.uk/christmas-events-planned-across-the-borough-as-festive-season-gets-underway/).
- **Northwood Craft Market — 5 December:** Stallday has a date-specific page, but lists zero traders and says the roster was checked 9 October. This is not evidence that the market has no traders; it is evidence that the platform's trader roster was empty at its last check. [Stallday date page](https://stallday.co.uk/markets/northwood-craft-market/on/2026-12-05).

### Same-date platform audit additions

For Saturday 5 December:
- AskGreaterLondon lists Kingston Ancient Market (10:00–17:00) and Enfield Charter Market (09:00–16:00), with postcodes and market descriptions. These details align with the respective primary operator/council sources. [Kingston listing](https://www.askgreaterlondon.co.uk/events/716129); [Enfield listing](https://www.askgreaterlondon.co.uk/events/714002).
- Kingston Council's Frost Fair page is the strongest primary source for the one-off event; its timed programme and separate Fairfield Recreation Ground address are richer than a generic “market” feed entry.
- Northwood illustrates a recurring-date listing with incomplete trader intelligence. Our data should distinguish “no traders confirmed/published” from “no traders”.
- The Kingston Ancient Market fire demonstrates why live operational exceptions matter: a recurring schedule can remain nominally unchanged while the actual stall inventory and trader participation are disrupted.

### Data-model and research consequences

1. **Market status must be temporal.** Permanent, trial, seasonal, temporarily disrupted and closed are distinct states. Kingston's post-fire recovery and Ilford's trial status are concrete examples.
2. **Recurrence needs exception support.** Wanstead's additional December date and Romford's Christmas extra trading days cannot be represented accurately by a simple fixed weekday rule alone.
3. **Conflicting hours must remain visible to reviewers.** Northwood's 14:00 versus 15:00 closing time is a direct source conflict. Preserve source, observation date and confidence until resolved.
4. **Separate co-located entities.** Kingston Ancient Market, Kingston Christmas Market and Kingston Frost Fair are different entities/event types, even when two use Market Place and one is in the same town.
5. **Rosters require freshness metadata.** A zero-trader roster checked weeks before the event is “not published/checked stale”, not a negative fact about the market.
6. **Source register priority:** add the council/operator chains for Kingston, Enfield, Romford, Ilford, Wanstead and South Woodford; add Northwood Craft Market as a small independent organiser lead. Next borough gaps remain Barking and Dagenham, Sutton, outer Bromley and the wider Hillingdon/Uxbridge/Ruislip market network.

## 12. Further borough source checks: Bromley, Sutton and Hillingdon — 30 November 2026

### Primary-source market records

| Borough | Market / operator | Confirmed schedule and details | Notes |
|---|---|---|---|
| Bromley | Bromley Charter Market — Bromley Council | Thursday, Friday and Saturday, 09:00–17:00, throughout the year; northern pedestrianised High Street between Market Square and the Churchill Theatre. Council lists additional festive trading every day 10–24 December 2026, 09:00–17:00. [Market page](https://www.bromley.gov.uk/markets/bromley-charter-market); [extended Christmas trading event](https://www.bromley.gov.uk/events/event/860/bromley-charter-market-extended-christmas-trading). | Council has detailed trader rules, stall arrangements, fees and a test-trading scheme. The seasonal extra days are a schedule override, not a new independent market. [Trader information](https://www.bromley.gov.uk/markets/bromley-charter-market/2); [test-trading scheme](https://www.bromley.gov.uk/markets/test-trading-market-stall-scheme). |
| Sutton | Sutton Market — Sutton Council | Council FAQ says the market runs every day throughout the year, including bank holidays. Trading setup/exit windows differ by weekday/weekend and December. [Council market FAQ](https://www.sutton.gov.uk/documents/d/guest/sutton-market-faq-2-). | This is a significant recurring-market lead that should be represented as a daily market, not a weekly event. The FAQ is trader-facing and gives setup/exit windows, not a clear public visitor opening schedule; do not reuse those as visitor hours. |
| Hillingdon | Duck Pond Markets at Manor Farm, Ruislip — Hillingdon Council / operator | Council venue page confirms Duck Pond Markets take place on the first and third Sunday of each month, 10:00–15:00, at Manor Farm. [Council venue page](https://pre.hillingdon.gov.uk/manor-farm). | This council page provides a stable recurring rule. Keep separate dated organiser listings for seasonal editions and special evening markets, such as the Ruislip Christmas Night Market. |
| Hillingdon | Uxbridge Pavilions Market Square — Hillingdon Council | Council commercial-property page confirms market stalls in the Market Square within The Pavilions every Thursday to Saturday. [Council page](https://pre.hillingdon.gov.uk/land-property/commercial-properties-spaces-rent). | Public visitor hours, operator identity and exact stall count were not confirmed by this source. Record as a strong market lead but seek a public-facing operator source before publishing opening hours. |

### Bromley trader-development and event-schedule observations

Bromley Council's Charter Market is more than a static weekly market: it currently runs a test-trading programme with two-to-four-week placements for entrepreneurs and small businesses, and an additional Christmas trading period from 10 to 24 December 2026. The council's event listing confirms the extended period as daily 09:00–17:00 and free to visit. This suggests our source register should capture market operator initiatives and temporary schedule changes, not just market name/location/weekday recurrence.

### Outstanding evidence gaps

- **Sutton public opening hours:** the council FAQ describes trader access/setup and exit, not visitor-facing hours. Do not infer visitor opening times from trader logistics.
- **Uxbridge Market Square:** the council confirms Thursday–Saturday stalls but the retrieved source does not identify public opening hours, stall numbers or the current operator.
- **Barking and Dagenham:** this pass did not obtain a sufficiently detailed primary operator/council source for Barking Market or Dagenham Heathway Market. Retain both as source-register research tasks rather than importing generic aggregator hours.
- **Outer Bromley:** Bromley Charter Market is well documented, but this does not establish coverage of Orpington, Beckenham, Biggin Hill, Chislehurst or smaller community markets. Continue the area-level sweep.

### Calendar design implications

1. Daily markets (Sutton, Kingston Ancient Market) need a different recurrence representation from weekly market sessions.
2. Seasonal schedule extensions (Bromley Charter Market, Romford Market) need bounded date overrides with source citations.
3. Council pages may describe trader operating windows rather than visitor opening hours; retain the distinction explicitly.
4. Council venue pages can establish a recurring schedule even where the organiser's own pages are sparse, but should be linked to the operator and date-specific event pages when available.



## 13. Further borough sweep: Barking and Dagenham, outer Bromley and Hillingdon — 30 November 2026

### Barking and Dagenham: established markets and evidence quality

| Market / lead | Evidence and schedule | Confidence / treatment |
|---|---|---|
| Barking Town Centre / East Street Market | The NMTF market record identifies Barking Outdoor Market as a council-operated outdoor general-retail market, with trading days Monday, Tuesday, Thursday, Friday and Saturday. It gives approximately 60 stalls on each trading day and identifies the London Borough of Barking and Dagenham as operator. [NMTF market record](https://www.nmtf.co.uk/market-near-me/barking-outdoor-market). | Useful operator/market evidence, but its trading-day record conflicts with a separate current directory entry that says Monday–Saturday, 09:00–17:00 and approximately 80 stalls. That directory page is hosted on a Redbridge Council domain despite containing Barking Market contact details for LBBD, so it should not be treated as clean primary evidence without checking the council's own current market page. [Directory entry](https://www.redbridge.gov.uk/discover/directory/barking-market/). |
| Barking Market — historic council evidence | An LBBD budget document describes the market as operated by the council in partnership with Charfleets Ltd, open Tuesday, Thursday, Friday and Saturday, with extra days at Christmas. [LBBD budget document](https://www.lbbd.gov.uk/sites/default/files/2022-09/Budget-book-13-14.pdf). | Supports the four-day pattern historically, but the document is old and cannot establish the current arrangement. Keep the schedule flagged for direct confirmation with the market manager. |
| Dagenham Heathway Market | AskGreaterLondon lists a Saturday market on Heathway, RM9 5XP, 09:00–17:00, with fruit and vegetables, household goods, clothing and flowers. [Saturday listing](https://www.askgreaterlondon.co.uk/events/712745). | Aggregator-only in this pass. No council/operator primary source confirming current days, hours or continuity was found. Treat as a research lead, not a verified recurring schedule. |
| Valence House Christmas Market | A local event directory lists a Christmas market at Valence House on Saturday 5 December 2026, 10:00–16:00, and attributes the details to the council. [Event listing](https://kidsplorers.com/events/valence-house-christmas-market). | Secondary listing only; the underlying council event page was not independently retrieved in this pass. Do not upgrade to primary-confirmed without that page. |

**Important correction to the source register:** Barking Market is not a cleanly settled Monday–Saturday market record. The NMTF record and historic LBBD material both say Tuesday, Thursday, Friday and Saturday, while a directory entry says Monday–Saturday. The market should be represented with a schedule-verification flag until the current council/operator confirms the exact trading days and public hours. Do not resolve this by selecting the most convenient source.

### Outer Bromley: confirmed recurring markets

| Market / operator | Confirmed schedule and details | Notes |
|---|---|---|
| Orpington Market — The Walnuts Shopping Centre | Tuesday, Friday and Saturday, 09:00–16:00, at Market Square within The Walnuts Shopping Centre. The operator welcomes independent traders and lists food, household, fashion, gardening and other goods. [Operator market page](https://www.thewalnutsshoppingcentre.com/Directions.aspx?ContentName=orpington_market). | Strong operator evidence. Distinguish this from Bromley Charter Market; it is a separate market in a different town centre. |
| Penge Maple Road Market — volunteer-led independent market | Normally the last Saturday of each month. The organiser describes 30+ stalls and a mix of food, produce, art, illustration, crafts, homeware and children's activities. The organiser says the market uses different summer and winter locations; its current page identifies St John's School playing fields as the summer location. [Market page](https://www.mapleroadmarket.co.uk/); [about the market](https://www.mapleroadmarket.co.uk/about-us). | Recurrence is confirmed by the organiser, but venue must be date-specific. Do not permanently geocode the summer site as the year-round venue. The latest published date on the page at research time was 28 November 2026; confirm future dates before creating 2027 instances. |
| Chislehurst Farmers' Market — My Farmers Market | Third Sunday of each month, 10:00–14:00, at Hornbrook House Car Park, High Street, Chislehurst, BR7 5AB. Bromley Council's car-park directory independently confirms the recurring market and hours. [Council venue record](https://www.bromley.gov.uk/directory-record/499/hornbrook-house-chislehurst-car-park); [organiser page](https://www.myfarmersmarket.co.uk/chislehurst/). | Particularly good example of independent organiser plus council venue corroboration. The organiser's page also publishes date-specific stallholder rosters; roster freshness should be recorded separately from the recurring market schedule. |
| Keston Village Hall Antiques, Vintage & Collectables Fair | A fair listing gives 2027 dates including 3 January, 21 February, 29 March and 31 May, with stated public hours 09:30–14:30 and up to 30 dealers. [Fair listing](https://linweb-mplace.pmx.ph9.com/keston-village-hall-antiques-vintage-collectables-fair/fair_1421). | Keston is within the London Borough of Bromley, although some listings describe the venue as Kent. This is a specialist-fair directory rather than the organiser's own site; verify individual dates before calendar publication. |
| Needful Things Antique Events — Oakley House | Organiser page describes fairs at Oakley House, Bromley, with up to 75 dealers and early entry. The page's displayed 2026 dates were 4 October and 22 November, 10:00–16:00 (early entry 09:30). [Organiser page](https://www.needful-things.co.uk/). | Organiser source, but the displayed dates are past as at 30 November 2026 and no future 2027 dates were shown. Keep as an organiser lead, not an active future event until dates are announced. |

The Bromley Council magazine also names Orpington, Penge Maple Road and Chislehurst as recurring market fixtures, but its retrieved issue is from December 2025; use it as corroboration/discovery, not as the current schedule authority. [Council magazine](https://www.bromley.gov.uk/downloads/file/3857/our-bromley-magazine-december-2025-week-one).

### Hillingdon: seasonal Ruislip programme and Northwood discrepancy

| Market / organiser | Confirmed schedule and details | Notes |
|---|---|---|
| Duck Pond Market, Manor Farm / The Great Barn, Ruislip | Organiser's standing page describes first and third Sundays, 10:00–15:00, at The Great Barn, Manor Farm, HA4 7QL. [Ruislip market page](https://duckpondmarket.com/ruislip). | Standing recurrence is useful, but it does not describe every seasonal exception or special event. |
| Ruislip Christmas Night Market | Friday 4 December 2026, 16:00–21:00, The Great Barn, Manor Farm. Organiser describes small-business shopping, street food, bars, live music and workshops. [Organiser event page](https://duckpondmarket.com/events/2026/12/04-ruislip-foodies-artisan-christmas-night-market). | Separate evening event instance, not an ordinary daytime market occurrence. |
| Ruislip Artisan Craft & Food Market | Saturday 5 December 2026, 10:00–15:00, same venue; organiser describes local artists, crafters, food producers and ethical businesses. [Organiser event page](https://duckpondmarket.com/events/2026/12/05-ruislip-artisan-market). | Date-specific Christmas-period event; Saturday date is not explained by the ordinary Sunday recurrence. |
| Further Ruislip Christmas dates | Organiser's event calendar lists a second night market Friday 18 December, 16:00–21:00, and a Christmas Artisan Craft & Food Market Saturday 19 December, 10:00–15:00. [Organiser event calendar](https://duckpondmarket.com/events); [19 December event page](https://duckpondmarket.com/events/2026/12/19-ruislip-christmas-artisan-foodies-market). | These must be modelled as explicit dated additions. A recurrence engine limited to first/third Sundays would miss them. |
| Northwood Craft Market | Hillingdon Council's November/December 2026 publication lists Saturday 5 December, 10:00–15:00, at Methodist Church Hall, HA6 3AA, with free market admission. [Council publication](https://pre.hillingdon.gov.uk/downloads/file/3302/hillingdon-people-nov-dec-2026). | A residents' association page and organiser poster instead state 10:00–14:00. [Northwood Residents' Association](https://www.northwoodresidents.co.uk/local-groups/culture/). This is a genuine one-hour discrepancy; preserve both source claims and request organiser clarification rather than choosing one. |
| Uxbridge town-centre market lead | Hillingdon Council's LinkedIn post sought traders for a new Uxbridge town-centre market on 5 and 19 September (10:00–16:00), including makers, vintage/recycled traders, community groups and street food. [Council post](https://www.linkedin.com/posts/london-borough-of-hillingdon_calling-all-traders-makers-and-food-vendors-activity-7491415091662483456-VNq0). | This establishes a September 2026 trial/event initiative, not a continuing weekly market. The previously identified Pavilions Market Square Thu–Sat stall activity is a separate lead; do not conflate the two. |

### Research and data-model implications

1. **Market schedule conflicts need first-class review status.** Barking Market's trading days and Northwood Craft Market's closing time are both disputed by sources. Store source-specific assertions and a reviewer flag rather than flattening them into one apparently certain schedule.
2. **Venue can vary by season.** Maple Road Market explicitly changes summer/winter location; recurring event identity and dated venue instance should be separate.
3. **Market recurrence and special editions are distinct.** Ruislip's Christmas night markets and Saturday Christmas markets are explicit additions to the normal first/third-Sunday market pattern.
4. **A trial market is not automatically a permanent fixture.** Uxbridge's September trader call should remain a historical trial/one-off lead unless a continuing schedule is announced.
5. **Bromley coverage is broader than Bromley town centre.** Orpington, Penge, Chislehurst and Keston each have separate market/fair records; a borough-wide coverage checklist should name these settlements rather than assuming the Charter Market represents the borough.
6. **Small specialist fairs need a separate discovery stream.** Antiques, vintage and collectors fairs may be listed by specialist directories rather than council event calendars. Preserve organiser identity, date currency and confidence so stale listings do not become false future events.
7. **Barking and Dagenham remains incomplete.** The Heathway and Valence House leads need primary council/venue confirmation; absence of a retrieved primary page is not evidence that the events or market do not exist.



## 14. Small independent and specialist market coverage; Barking schedule follow-up — 30 November 2026

### Barking Market: current evidence still conflicts

The current public evidence now provides a clearer source comparison, but does not yet settle the operating days:

- The Barking Market directory entry hosted by Redbridge Council says the market is on East Street, IG11 8EU, has approximately 80 stalls and a food-court area, and opens Monday–Saturday, 09:00–17:00. It publishes the contact email barkingmarket@lbbd.gov.uk, which identifies LBBD as the relevant council contact despite the directory's Redbridge web host. [Directory entry](https://www.redbridge.gov.uk/discover/directory/barking-market/).
- The National Market Traders Federation (NMTF) record identifies LBBD as operator and names the council market manager, but lists Monday, Tuesday, Thursday, Friday and Saturday (not Wednesday). It estimates around 60 stalls on each trading day and provides different weekday/Saturday pitch rates. [NMTF Barking Outdoor Market record](https://www.nmtf.co.uk/market-near-me/barking-outdoor-market).
- Both records are current enough to be useful discovery evidence, but neither is a direct dated confirmation from the council market manager. The NMTF record is more operationally detailed; the council-linked directory is more explicit about public opening hours and current approximate stall count.

**Dataset decision:** retain Monday–Saturday, 09:00–17:00 only as a provisional public-facing schedule claim, with a source-conflict/review flag. Store the NMTF Monday/Tuesday/Thursday/Friday/Saturday assertion separately. The immediate resolution task is a direct confirmation from the LBBD market manager; do not silently merge the records or treat Wednesday as verified.

Dagenham Heathway remains a weaker record: AskGreaterLondon lists a Saturday market, 09:00–17:00, at Heathway, RM9 5XP, but this pass did not find a current council or operator page confirming the market's continuing schedule. [AskGreaterLondon listing](https://www.askgreaterlondon.co.uk/events/712745). It remains an aggregator-only lead, not a confirmed recurring event.

### Islington: borough council confirms several distinct market formats

Islington Council's customer-facing market guide is unusually useful because it distinguishes council-managed and independently operated markets and provides public opening hours for several smaller formats. [Islington Council market guide](https://www.islington.gov.uk/business/markets/market-information-for-customers).

| Market | Schedule and details | Treatment |
|---|---|---|
| Archway Market | Every Saturday, 10:00–17:00, Navigator Square; over 20 independent local businesses, including vintage fashion, collectables, curiosities and a second-hand bookstall. | Council-confirmed recurring independent-business market. |
| Tufnell Park Market | Every Saturday, 10:00–14:30, Yerbury Primary School; around 20 independent small businesses focused on small-batch food, drinks and fresh produce. | Council-confirmed recurring school-site market. |
| Stroud Green Market | Sundays, 10:00–14:30, Stroud Green Primary School; founded in 2017, with local businesses and English farmers. | Council-confirmed recurring market; organiser page should be used for date-specific trader detail. |
| Whitecross Street Market | Monday–Thursday 11:00–14:00; Friday 09:00–18:00. | Council-confirmed weekday street-food/general market; note the materially different Friday hours. |
| Camden Passage | Main market days Wednesday and Saturday, approximately 08:00–17:00; additional stalls may operate Thursday, Friday and Sunday subject to short-notice change. | Council-confirmed core days, but variable extra days should not be encoded as guaranteed recurrence. |
| Nag's Head Indoor Market | Seven days a week, at 22 Seven Sisters Road, N7 6AG. The council guide describes second-hand and antique items, clothes, crafts, jewellery and international food. | Indoor daily market; current visitor hours need separate confirmation rather than assuming the general council market page gives them. |

The council guide also references a Sunday car-boot format at the Nag's Head/Seven Sisters Road location, with visitor entry free and published Sunday hours 10:00–14:30. This should be represented as a distinct event/market session rather than merged into the indoor market's daily operation.

### Wanstead: separate market identities and confirmed maker-market date

Wanstead illustrates why discovery needs to distinguish the general High Street market from independently curated craft events:

- The Local Makers Market organiser confirms its next market as Saturday 5 December 2026 at Christchurch Hall, Wanstead, and has published a 2027 market programme/application page. Its currently listed Wanstead date for 2027 is Saturday 27 November at Christchurch Hall. [Organiser home page](https://localmakers.uk/); [2027 applications and date list](https://localmakers.uk/apply-market).
- The organiser lists further London 2027 dates at Abney Public Hall, Stoke Newington (6–7 February and 20–21 November) and Corner Corner, Canada Water (3 April, 1 May, 5 June, 3 July, 7 August and 4 September). These are published event dates, not merely inferred monthly recurrence. [2027 date list](https://localmakers.uk/apply-market).
- Made in Wanstead's local guide distinguishes the Ace Events High Street market (first Sunday monthly, with a separate third-Saturday December market) from the Local Makers Market at Christchurch Hall and from pub-hosted seasonal markets. It also notes that the regular 2027 first-Sunday dates are inferred from recurrence and are not all individually confirmed by Ace Events. [Local market guide](https://madeinwanstead.com/posts/wanstead-market).

**Dataset decision:** maintain separate organiser/event identities for Ace Events' High Street market, Local Makers Market at Christchurch Hall, and one-off pub Christmas markets. Only publish the 27 November 2027 Local Makers date as an announced event; mark the first-Sunday 2027 Ace dates as expected recurrence pending organiser confirmation.

### Bermondsey: specialist antiques market

Southwark Council's event page describes Bermondsey Antique Market as a free-to-attend, publicly contributed event (not a council-run event), held every Friday. It lists antiques, vintage, collectables, jewellery and art, with published sessions 07:00–14:00. The page currently exposes future dated entries for 25 June, 2 July and 9 July 2027, as well as December 2026 dates. [Southwark Council event page](https://www.southwark.gov.uk/southwark-presents/bermondsey-antique-market).

**Dataset decision:** this is a strong council-hosted discovery record for a privately organised specialist market. Keep the organiser/operator classification distinct from council ownership. Use the weekly Friday recurrence only while the event page continues to confirm it, and preserve explicit dated entries where available.

### Research implications

1. **Council-hosted directories are not necessarily council-operated events.** Southwark explicitly labels Bermondsey Antique Market as publicly contributed; distinguish platform publisher, event organiser and venue/operator.
2. **Market pages can contain several separate formats at one address.** Islington's indoor market and Sunday car boot should not be collapsed into one generic record.
3. **School sites and church halls are significant market venues.** Archway, Tufnell Park, Stroud Green and Christchurch Hall demonstrate that borough research must include community and education venues, not just high streets and civic squares.
4. **Announced dated events and recurrence-derived expected dates need different confidence states.** The Local Makers 27 November 2027 date is explicitly listed; Ace Events' other 2027 first-Sunday dates are inferred from a rule and require confirmation.
5. **A source's host domain does not necessarily identify the market operator.** The Barking directory is hosted on a Redbridge domain but provides LBBD contact details; retain source publisher and market operator as separate fields.
6. **Barking and Dagenham is not closed out.** Direct manager confirmation is still needed for Barking's Wednesday trading status, and Dagenham Heathway needs primary confirmation of existence, recurrence and public hours.



## 15. Borough coverage sweep: Lewisham, Waltham Forest, Merton and Richmond — 30 November 2026

### Lewisham: a dense, multi-operator borough market network

Lewisham Council's market directory, published 4 November 2026, is a high-value primary source. It documents three principal council-managed street markets, a covered market run by a separate operator, and several independently run farmers' markets. [Lewisham Council — Discover markets](https://lewisham.gov.uk/inmyarea/markets/catford-markets).

| Market | Published schedule | Operator / data treatment |
|---|---|---|
| Catford Broadway Market | Monday–Saturday, 09:00–17:00 | Council-managed street market. The council describes food, clothing, plants, household goods and other everyday stalls. |
| Deptford High Street / Douglas Way Market | Wednesday, Friday and Saturday, 09:00–17:30 | Council-managed market. Preserve the High Street and Douglas Way sub-areas as one market with multiple spatial zones or linked market areas; the council notes bric-a-brac and second-hand goods in Douglas Way. |
| Lewisham Market | Monday–Saturday, 09:00–18:00; Sunday 10:00–16:00 | Council-managed market in front of Lewisham Shopping Centre. The council lists around 64 stalls on Monday–Saturday and a separate Sunday general-market offer. |
| Catford Centre covered market | Tuesday–Sunday | Not managed by Lewisham Council; separate operator and indoor venue. Visitor hours not supplied in the council directory. |
| Brockley Market | Saturday, 10:00–14:00, Lewisham College car park | Independent farmers' market, run by Brockley Market. |
| Telegraph Hill Market | Saturday, 10:00–15:00, Telegraph Hill (Lower) Park | Farmers' market; the council directory gives the venue and hours. |
| Beckenham Place Park Food & Farmers Market | Sunday, 10:00–15:00 | Independent farmers' market in the park; separate from the Beckenham Place Mansion seasonal market. |
| Blackheath Station Car Park market | Sunday, 10:00–14:00 | London Farmers' Markets operator; distinguish from one-off Blackheath events and fairs. |
| Horniman Market | Sunday, 10:00–15:00, Horniman Museum | Farmers'/food market; venue is the museum, but market operator should be stored separately. |

The council's January 2026 response to a member question says it directly manages eight market locations across the borough, including Queens Thorpe Square Sydenham, Blackheath, Grove Park Cemetery, a Catford Bridge coffee trailer and Venner Road/Venner Square, in addition to the main street markets. This shows that the public-facing directory is not necessarily an exhaustive register of every council trading location. [Council meeting response](https://lewisham.moderngov.co.uk/documents/g8820/Public%2520reports%2520pack%252028th-Jan-2026%252019.30%2520Council.pdf). The additional locations should be researched individually before being represented as public markets with visitor schedules.

### Waltham Forest: distinct traditional, farmers', park and indoor formats

Waltham Forest Council's local-market directory identifies Walthamstow Market, Lloyd Park Market, Walthamstow Farmers' Market, Wood Street Indoor Market and Walthamstow Sunday Social Market, plus other flea and pop-up vintage events. [Council local markets index](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets).

| Market | Published schedule and details | Confidence / caveat |
|---|---|---|
| Walthamstow Market | Tuesday–Friday 08:00–17:00; Saturday 08:00–17:30; closed Monday and Sunday. High Street, E17 7JX. | Council market page; long-established open-air street market. |
| Walthamstow Farmers' Market | Sunday 10:00–14:00, Town Square, top of Walthamstow High Street, E17 7JN; 20+ stalls. | Council page last updated 23 July 2026; London Farmers' Markets is the linked operator. |
| Lloyd Park Market | Saturday 10:00–16:00; Sunday 10:00–16:00, hot-food stalls only. Saturday has around 30 food stalls. | Council page; preserve the Sunday hot-food-only qualification rather than treating both days as equivalent. |
| Wood Street Indoor Market | Tuesday–Saturday 10:00–17:30, 98–100 Wood Street, E17 3HX. | Council page; indoor market operating since 1955, with vintage, antiques, food and independent businesses. |
| Walthamstow Sunday Social Market | Listed in the council's borough market index as a Sunday High Street market with fresh food, community entertainment and local brands. | Council index confirms existence and broad format, but a stable exact public schedule and operator were not established in this pass. |
| Lloyd Park and Wood Street weekly event records | Council events pages separately publish dated instances such as Lloyd Park Saturday Market and Wood Street weekly Indoor Market. | Dated event records can corroborate a specific occurrence; avoid creating a second market entity for each occurrence. |

Primary pages: [Walthamstow Market](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-market); [Farmers' Market](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-farmers-market); [Lloyd Park Market](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/lloyd-park-market); [Wood Street Indoor Market](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/wood-street-indoor-market).

### Merton: council-run markets plus independent mills and farmers' markets

Merton Council confirms two council-run street markets: Mitcham Market and Abbotsbury Road Market in Morden. The council lists 28 pitches at Mitcham, trading Monday–Saturday, and six pitches at Abbotsbury Road, trading Wednesday, Friday and Saturday. [Merton Council market trading page](https://www.merton.gov.uk/business-and-consumers/street-trading/markets).

The council's 2023–2028 street-trading policy specifies public market trading hours of 08:30–17:30 Monday–Saturday for its authority-run Mitcham and Morden markets. This is stronger evidence for the general hours than the market overview page, but individual pitch attendance may vary by trader licence. [Merton Street Trading Policy](https://www.merton.gov.uk/system/files/LB%20Merton%20Street%20Trading%20Policy%202023.pdf).

Other market leads on the council page are explicitly privately run and outside the council's street-trading licensing regime:

- **Merton Abbey Mills** — separate independent market/retail destination; operator should be researched directly.
- **The Piazza, Wimbledon** — independent market location; the council page does not give a recurring public schedule.
- **Wimbledon Park Farmers Market** — independent farmers' market; date-specific and operator schedule confirmation needed.

Merton Council also listed a new **Morden Market** community event at Abbotsbury Road on Saturday 19 September 2026, 10:30–16:30, free to visit, with handmade goods, jewellery, arts, crafts and food. The event page names Merton Council as organiser. [Council event page](https://www.merton.gov.uk/communities-and-neighbourhoods/events/events-calendar/morden-market). This is not enough to establish a permanent weekly market; retain it as a dated event/trial unless a continuing programme is announced.

### Richmond upon Thames: recurring independent markets and pop-ups, not a council permanent market estate

Richmond Council's street-trading page explicitly states that there are no permanent market sites in the borough. Its street-trading policy nevertheless describes active market and pop-up activity, including monthly Kew and Ham markets and temporary licences for local events. This distinction matters: a borough can have a substantial market calendar without operating permanent council markets. [Council street-trading page](https://www.richmond.gov.uk/services/business/services_for_business/business_and_street_trading_licences/street_trading); [Street Trading Policy 2023–2028](https://richmond.gov.uk/media/eghphgvn/street_trading_policy_2023_to_2028.pdf).

| Market / event | Schedule / evidence | Treatment |
|---|---|---|
| Twickenham Farmers' Market | Every Saturday 09:00–13:00, Holly Road Car Park, TW1 4HF. London Farmers' Markets publishes the recurrence and a current producer list; Richmond's premises/licensing register independently lists Saturday 09:00–13:00. | Strong recurring organiser evidence with council-register corroboration. |
| Kew Village Market | VisitRichmond lists a 6 December 2026 market, 10:00–14:00, outside Kew Gardens Station, Station Parade, TW9 3PZ, with around 48 stalls. | Local destination listing provides a dated instance and contact details; check the organiser for future recurrence and date exceptions. |
| Richmond Duck Pond Market | VisitRichmond lists weekend market activity at Heron Square through 20 December 2026. | Seasonal/current programme; confirm exact weekend days and hours against Duck Pond organiser's dated listings before creating instances. |
| East Sheen community garden market | Richmond Council's community-news page advertised Saturday 6 June 2026, 10:00–13:00, free entry, at The Hare & Hounds, 214–216 Upper Richmond Road West, SW14 8AH. | One-off community pop-up, not a recurring market. Retain as evidence that pub gardens and local traders' groups are useful discovery sources. |
| Twickmas Christmas Market | VisitRichmond lists Saturday 12 December 2026, 12:00–17:00, at The Cabbage Patch, 67 London Road, TW1 3SZ. | One-off seasonal market listing; verify against the event organiser before publication. |

Sources: [London Farmers' Markets — Twickenham](https://www.lfm.org.uk/markets/twickenham/); [Richmond Council premises register](https://www.richmond.gov.uk/media/licensing/full_licensing_register.pdf); [VisitRichmond market listings](https://www.visitrichmond.co.uk/food-and-drink/markets-in-richmond-upon-thames); [East Sheen community market announcement](https://www.richmond.gov.uk/news/news_april_2026/east_sheen_community_market).

### Borough coverage and data-model implications

1. **Lewisham requires a borough-wide market inventory, not just the three principal street markets.** Council-managed isolated pitches and independently operated farmers' markets are numerous. A market index page can be a discovery gateway but not necessarily a complete inventory.
2. **Market operators must be modelled separately from publishers and venues.** Lewisham Council lists Brockley Market but explicitly says it is independently run; Waltham Forest links to London Farmers' Markets; Merton identifies several privately run locations; Richmond has no permanent council market sites but many temporary market licences.
3. **A market can have different offers on different days.** Lloyd Park Sunday is hot-food stalls only, unlike its Saturday produce market. Lewisham Sunday Market differs from its weekday stalls. Store day-specific market profiles or schedule notes.
4. **Market entity vs. dated pop-up:** Morden Market's September 2026 launch listing and East Sheen's one-off garden market should not be converted into permanent recurring markets without evidence of continuation.
5. **Council market location counts are not the same as visitor-facing market counts.** A council may manage coffee trailers, isolated pitches and licensed sites as well as public markets. Distinguish operational trading locations from destination markets.
6. **Richmond demonstrates the need for temporary-event licensing discovery.** Monthly Kew/Ham markets and pop-up markets may be discoverable through licensing policy, organiser listings and local destination sites rather than a council permanent-markets directory.



## 16. North-west and north London borough sweep: Harrow, Barnet, Brent and Haringey (30 November 2026)

This pass adds four boroughs to the research inventory. It deliberately separates current operator evidence, dated seasonal listings, historical strategy documents and unresolved leads. A listed market is not automatically evidence of a complete borough inventory.

### Harrow

| Market / lead | Schedule / evidence | Assessment and data treatment |
|---|---|---|
| Greenhill Place Market | Tudor Markets lists Thursday, Friday and Saturday, 09:00–17:00, at Greenhill Place, HA1 2EB. Its page also describes five enclosed kiosks operating seven days. A project architect's case study, quoting Harrow Council, independently describes a market three days a week and food kiosks. | Strong operator evidence for the three market days. The operator page also contains a second hours statement of 08:30–17:30, conflicting with its 09:00–17:00 market-information field. Preserve the discrepancy; do not choose a single canonical time without confirmation. Model the permanent kiosks separately from market-day stalls. |
| Headstone Manor / Duck Pond Market | Duck Pond's Harrow page lists an artisan food and craft market at the Great Barn, Headstone Manor, HA2 6PX, on 25 October and 13 December 2026; the 13 December session is listed 10:00–15:00. | Dated organiser evidence. These are separate event instances, not evidence of a weekly or monthly recurrence. |
| Harrow Gateway Saturday Market | Harrow Gateway says it normally holds a market on the first Saturday of each month, 09:00–12:30, with books, plants, cakes, cards and crafts. The page directs visitors to its event calendar for actual dates. | Venue/charity page is direct evidence of a stated recurrence, but the next actual date should be checked before publishing an instance. |
| Market Place Harrow | Stallday currently lists a second Harrow market at 80–84 St Ann's Road and shows traders on 26 November 2026. | Useful discovery lead only: obtain operator or council confirmation of the market's legal identity, schedule and current status before treating it as a verified recurring market. |

Sources: [Tudor Markets — Greenhill Place](https://tudormarkets.com/markets/harrow/); [CarverHaggard — Greenhill Place project](https://carverhaggard.com/greenhill-place/); [Duck Pond Market — Harrow](https://duckpondmarket.squarespace.com/harrow); [Harrow Gateway — Saturday Market](https://harrowgateway.co.uk/saturday-market); [Stallday — Harrow listings](https://stallday.co.uk/street-food/harrow).

### Barnet

| Market / lead | Schedule / evidence | Assessment and data treatment |
|---|---|---|
| Barnet Market at The Spires | The Spires' own market page says Wednesday and Saturday, 08:00–15:00, with a changing food-led trader line-up. Love Barnet independently describes the traditional Barnet Market on the same days and hours, by the bandstand area on Stapylton Road, EN5 4LN. | Strong operator/venue evidence for a recurring market. The two pages appear to describe the same market; verify the precise footprint and whether the market is wholly within The Spires or extends to the bandstand before fixing its map geometry. |
| Barnet Christmas Fayre | Love Barnet lists a Barnet Christmas Fayre for 6 December 2026, 12:00–17:00. | Dated local BID/town-centre listing. Obtain event organiser or venue confirmation and trader/entry details before publication. |
| All Saints Church Hall Christmas Fair | What's Going On lists a Christmas Fair on Saturday 5 December at All Saints Church Hall, Barnet. | Aggregator-only lead in this pass; not yet independently confirmed. |
| Farmers' market coverage | A March 2026 North London farmers' market guide says it could not find a currently running farmers' market in Barnet and notes that the East Finchley market had closed. | This is not proof that no farmers' market exists anywhere in the borough. Record as a research gap and continue checking local venues, school markets and smaller independent operators. |

Sources: [The Spires — Barnet Market](https://thespiresbarnet.com/barnet-market/); [Love Barnet — town events](https://lovebarnet.co.uk/whats-on/town-events/); [What's Going On — Barnet market listings](https://whatsgoingon.london/browse/events/markets/barnet); [My North London — North London Farmers Market Guide](https://www.mynorthlondon.com/p/the-north-london-farmers-market-guide).

### Brent

| Market / lead | Schedule / evidence | Assessment and data treatment |
|---|---|---|
| Queen's Park Farmers' Market | London Farmers' Markets lists the market every Sunday, 10:00–14:00, at Salusbury Primary School, Salusbury Road, NW6 6RG. | Strong recurring organiser evidence. Include the exact school/venue location and weekly recurrence. |
| Wembley Park Market | Wembley Park's official page describes a year-round, free artisan and food market and publishes 2026 dates. Its 2026 schedule includes selected Sundays in June and July, selected weekends in August and September, and directs visitors to the separate festive programme. | Strong venue/operator evidence, but dates and hours vary by event period. Do not model as an every-week market merely because the page uses year-round language. Store each published dated session and its hours. |
| Wembley Park Festive Market | The official 2026 event page lists selected weekends from 21 November to 13 December, then daily 19–23 December, 10:00–19:00, Market Square, free entry. It advertises more than 40 traders. | Strong dated seasonal evidence. This is a distinct seasonal programme at the same site as the general Wembley Park Market; avoid merging the two schedules. |
| Wembley Park Antiques & Vintage Market | Official event page confirms Sunday 29 November 2026, public entry 10:00–15:00, with a further announced date on 4 April 2027. | Specialist indoor/undercover market; separate entity and event series from the food/artisan market. Confirm the April date again nearer publication. |
| Council street-trading framework | Brent Council requires consent and a licence for street trading; temporary licences can be issued for a single day. | Useful for discovering and validating temporary street-trading events, but the licensing page is not a public market directory and does not establish a recurring market schedule. |

Sources: [London Farmers' Markets — market list](https://www.lfm.org.uk/markets-home/); [Wembley Park Market](https://wembleypark.com/wembley-park-market/); [Wembley Park Festive Market 2026](https://wembleypark.com/whats-on/wembley-park-festive-market-2026/); [Wembley Park Antiques & Vintage Market](https://wembleypark.com/whats-on/wembley-park-antiques-vintage-market/); [Brent Council — street trading](https://brent.gov.uk/business/licences-and-permits/street-trading-licences/street-trading).

### Haringey

| Market / lead | Schedule / evidence | Assessment and data treatment |
|---|---|---|
| Seven Sisters Market | Haringey Council's 2025/26 scrutiny update says a new market with 38 indoor and outdoor stalls for food and retail opened in October 2025 through a community-led partnership involving the Council, Places for London and the Community Benefit Society. December 2025 scrutiny minutes later refer to its reopening and clarify that Places for London owns the site; the Council does not own or manage the market. | Important permanent/ongoing market entity. The ownership/operator distinction is essential. The sources retrieved in this pass do not establish current public opening days and hours; do not infer them. |
| Tottenham Green Market | Haringey's markets strategy and 2026 procurement notice identify Tottenham Green as one of the borough's operator-managed market locations. The March 2026 procurement sought operators for Tottenham Green, Myddleton Road and Muswell Hill for an estimated September 2026–August 2028 contract period. | Strong evidence of a continuing council market programme and operator transition, but the procurement notice is not proof of the final award or current schedule. Confirm the awarded operator and public session dates. |
| Myddleton Road Market | Named in the council's operator procurement notice alongside Tottenham Green and Muswell Hill. | Current programme/contract lead; recurrence and hours require operator-level confirmation. |
| Muswell Hill Market / Muswell Hill Creatives Market | The council procurement notice identifies Muswell Hill as a market location. The 2025 strategy report describes a quarterly Muswell Hill Creatives Market operated by local artisans. | Distinguish the broader market location from the specific quarterly creatives-market format; check whether the new operator has continued or changed the schedule. |
| Wood Green Craft and Street Food Market | Wood Green BID's events page describes its event programme, and Haringey's Shaping Wood Green update says the BID launched the Craft and Street Food Market at Lymington Avenue after a successful December 2024 pilot. | Evidence of a market launch and BID involvement, but current recurrence/dates are not established by the retrieved pages. Treat as a live lead pending current organiser schedule. |
| Seasonal and specialist markets | The council strategy records seasonal markets including Collage Arts Market, North London Makers Market, Tottenham Green Winter Festival and Blue House Yard; it also records car-boot fairs at Tottenham Sports Centre and White Hart Lane Ground. | Strategy inventory is valuable for discovery, not current-date verification. Keep seasonal editions and car-boot events as distinct types. |

Sources: [Haringey scrutiny update — market at Seven Sisters](https://www.minutes.haringey.gov.uk/documents/g11277/Public%20reports%20pack%2011th-Mar-2026%2019.00%20Overview%20and%20Scrutiny%20Committee.pdf); [Haringey scrutiny minutes, December 2025](https://www.minutes.haringey.gov.uk/ieListDocuments.aspx?CId=754&MId=11290); [Haringey Markets Strategy and Action Plan 2024–2026](https://www.minutes.haringey.gov.uk/documents/s151240/Haringey%20Markets%20Strategy%20and%20Action%20Plan%202024%202026%20OS%20circ%20copy.pdf); [Haringey market operator procurement notice, 25 March 2026](https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=MAR602108&catID=); [Wood Green BID events](https://woodgreenbid.com/events-in-wood-green/); [Shaping Wood Green updates](https://engage.zencity.io/london-borough-of-haringey/en-GB/projects/library-site/updates/shaping-wood-green-updates-mah).

### Findings and implementation implications

1. **The market catalogue must separate a venue's multiple market programmes.** Wembley Park has general artisan/food market sessions, a festive market and an antiques/vintage event. These share a place but not necessarily an operator schedule, audience, category or recurrence.
2. **A venue's market may have a changing footprint.** Barnet Market is described both at The Spires and by the bandstand on Stapylton Road. Confirm its actual boundary before pinning it as a single point or polygon.
3. **A market can be open on market days while permanent kiosks trade every day.** Greenhill Place requires separate schedule records for the three-day market and seven-day kiosks.
4. **Operator transition is a first-class freshness event.** Haringey's 2026 procurement for Tottenham Green, Myddleton Road and Muswell Hill means old operator details and schedules must not be carried forward without checking the award and new operator.
5. **A council licensing framework is not a market inventory.** Brent's street-trading rules can help identify legal requirements and temporary events, but the absence of named markets on that page cannot be interpreted as an absence of markets.
6. **Research gaps remain material.** Barnet's independent/farmers' market coverage, Harrow's Market Place schedule, Haringey's current public schedules and operator awards, and Brent's smaller community, church, school and seasonal fairs need further investigation.



## 16a. Borough research pass: Hounslow, Hammersmith & Fulham, Kensington & Chelsea, Westminster and Camden

Research checked 30 November 2026. This pass prioritises council/operator evidence and records licensing documents separately from proof that a market is currently operating. A licence application or pending application is a discovery lead, not confirmation of a live recurring event.

### Hounslow

| Market / lead | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Chiswick monthly market network | Local Chiswick directory identifies Chiswick Cheese Market (third Sunday), Chiswick Flower Market (first Sunday), Chiswick High Road Antique & Vintage Market (second Sunday), Duck Pond Market at Chiswick House Gardens (first Sunday), Food St. Market (fourth Sunday), The Food Market at Dukes Meadows Pavilion (Sunday 10:00–14:00), plus The Lazy Flea and Chiswick Car Boot Sale. | Useful discovery index, but not all entries are primary organiser sources. Verify each event's own schedule and current dates before publishing calendar instances. |
| Duck Pond at Chiswick House & Gardens | Organiser page states first Sunday monthly, 10:00–16:00, free entry, at the front of the house/driveway. | Organiser-confirmed recurrence; check date-specific exceptions and venue layout. |
| Brentford Market, Market Place TW8 8EN | Hounslow Licensing Panel granted Brentford Voice CIC a temporary licence for 20 stalls, 10:00–17:00 on the first Sunday per fortnight. The council's pending applications page also lists a later Brentford Market application. | Historical formal permission is strong evidence of a licensed market format, but the 2023 temporary licence is not proof of current operation or current recurrence. Obtain current operator confirmation. |
| Chiswick Antiques & Vintage Market; Chiswick Cheese Market; Chiswick Flower Market; Food St Market | Hounslow's pending street-trading applications register includes applications under these names. | Applications alone do not establish approval, operation, dates or recurrence. Retain as leads only until current operator/venue schedules are verified. |

Sources: [Discover Chiswick markets directory](https://www.discoverchiswick.co.uk/markets/); [Duck Pond Chiswick organiser page](https://duckpondmarket.squarespace.com/chiswick); [Hounslow Licensing Panel decision: Brentford Market](https://democraticservices.hounslow.gov.uk/mgAi.aspx?ID=130793); [Hounslow pending street-trading applications](https://www.hounslow.gov.uk/street-market-trading-licensing/pending-street-trading-applications).

### Hammersmith & Fulham

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| North End Road Market, Fulham SW6 | Council-operated mixed market, Monday–Saturday, 08:00–18:00. | Strong council evidence; distinguish public market trading hours from trader setup/loading windows. |
| Lyric Square Food Market, Hammersmith W6 | Council-operated food market, Wednesday–Friday, 08:00–17:00. | Strong council evidence. |
| Wood Lane Food Market, W12 | Council-operated food market, Monday–Friday, 08:00–15:00. | Strong council evidence. |
| Fulham Farmers' Market, New Kings Road School, SW6 4LY | Organiser confirms every Saturday, 09:30–15:00. | Primary organiser schedule; school-site market should be a separate entity from North End Road. |
| Parsons Green Farmers' Market | London Farmers' Markets directory lists it as a Sunday market, but the retrieved official LFM market index does not currently include it. | Treat as a stale/uncertain lead pending direct operator confirmation; do not create a live recurring instance from the secondary directory alone. |

Sources: [H&F 2025 council committee report: regular council-operated markets](https://democracy.lbhf.gov.uk/documents/g7928/Public%20reports%20pack%2021st-Jul-2025%2019.00%20The%20Economy%20Arts%20Sports%20and%20Public%20Realm%20Policy%20and%20Acc.pdf?T=10); [H&F market-site trading conditions](https://democracy.lbhf.gov.uk/documents/g7932/Public%20reports%20pack%2003rd-Jun-2025%2019.00%20Licensing%20Committee.pdf?T=10); [Fulham Farmers' Market organiser](https://www.fulhamfarmersmarket.com/); [London Farmers' Markets current market index](https://www.lfm.org.uk/markets-home/).

### Kensington & Chelsea

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Portobello Road Market | RBKC's 2022–27 markets plan records 240 pitches, Monday–Saturday with occasional Sundays; Saturday is busiest. A current council consultation states the market currently opens on 11 Sundays a year: eight between June and August and three in December. | High-value primary evidence. Sunday activity is date-limited; do not infer a weekly Sunday recurrence. |
| Golborne Road Market | RBKC plan records around 50 pitches, Monday–Saturday, with Saturday busiest. Council's current Sunday consultation says Golborne Road does not open on Sundays. | Keep distinct from Portobello Road, even where their market geography is contiguous. |
| Chelsea Riverside / World's End Community Market | Council describes a weekly market outside Chelsea Theatre, every Friday from 12:00, with rotating stalls and a staple fruit-and-vegetable offer. | Council-confirmed weekly community market; source uses both Chelsea Riverside and World's End Community naming, so retain alias/name provenance. |
| Farmers' markets and independent sites | RBKC lists Notting Hill Gate, Bute Street (South Kensington), Portobello Fashion Market, Acklam Village, Partridges Food Market and High Street Kensington Farmers' Market as other independent markets. Its plan also identifies London Farmers' Markets at High Street Kensington (Sunday), Bute Street (Saturday), Imperial College (Tuesday), Notting Hill (Saturday), and Partridges at Duke of York Square (Saturday). | Council confirms the ecosystem and licensing distinction, but schedules should be rechecked on each operator's current page. |
| Tavistock Square special-event markets | RBKC plan records ad hoc youth, charity and artisan-maker events. | Event-space lead, not a recurring market. |

Sources: [RBKC markets and street trading](https://www.rbkc.gov.uk/business-and-enterprise/business-advice/markets-and-street-trading); [RBKC Markets Plan 2022–2027](https://www.rbkc.gov.uk/sites/default/files/media/documents/Markets%20Plan%202022-27.pdf#page=34); [RBKC Portobello/Golborne Sunday trading consultation](https://consult.rbkc.gov.uk/communities/sunday-trading-26/consult_view/); [RBKC Portobello road-access and market-day arrangements](https://www.rbkc.gov.uk/planning-and-building-control/amazing-spaces/strengthening-portobello-road).

### Westminster

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Church Street NW8 | Council lists Monday–Saturday, 08:00–18:00; largest Westminster market, with fresh food, flowers, household goods, clothing and an antiques quarter. | Current council page updated 26 October 2026. |
| Berwick Street W1 | Council lists Monday–Saturday, 08:00–18:00; temporary stall repositioning from 23 November 2026 due to nearby scaffolding, market remains open. | Current operational change should be represented as a temporary location/layout note, not a closure. |
| Rupert Street W1 | Council lists Monday–Saturday, 15:00–22:00, with themed days: general market Mon/Tue, artisan food/drink/gifts Wed, street food Thu, vintage fashion Fri, arts/crafts/jewellery Sat. | Themed programme is explicitly subject to trader interest and change; store day-level categories as provisional. |
| Tachbrook Street SW1 | Council lists Monday–Saturday, 08:00–18:00, traditional food and general goods. | Council source last updated October 2025; recheck before date-level use. |
| Maida Hill W9 | Council lists Friday and Saturday, 08:00–18:00; redevelopment works have recently been completed, with a flexible public space for markets/events. | Current council page; distinguish market restart/renewal from a new recurring event. |
| Marylebone Farmers' Market | London Farmers' Markets confirms Sunday, 10:00–14:00, on St Vincent Street, Aybrook Street and the top of Moxon Street. | Primary organiser source. |
| Pimlico Road Farmers' Market | London Farmers' Markets confirms Saturday, 09:00–14:00, Orange Square. | Primary organiser source; council's older page rounds the close to 13:00, so prefer current operator schedule and retain discrepancy in provenance. |
| Westminster Bridge Lunch Farmers' Market | London Farmers' Markets confirms Thursday, 10:00–15:00, St Thomas' Hospital Gardens. | Primary organiser source. |
| Cardinal Place Food Market | Westminster market strategy records a Thursday market operated by Shepherds Markets. | Strategy is older; current schedule and operator confirmation still needed. |

Sources: [Westminster market directory](https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster); [Church Street market](https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster/church-street-nw8); [Berwick Street market](https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster/berwick-street-w1); [Rupert Street market](https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster/rupert-street-w1); [Tachbrook Street market](https://www.westminster.gov.uk/markets-and-street-trading/markets-westminster/tachbrook-street-market-sw1); [Maida Hill market](https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster/maida-hill-w9); [Marylebone Farmers' Market](https://www.lfm.org.uk/markets/marylebone/); [Pimlico Road Farmers' Market](https://www.lfm.org.uk/markets/pimlico-road/); [Westminster Bridge Lunch Farmers' Market](https://www.lfm.org.uk/markets/westminster/); [Westminster market strategy](https://www.westminster.gov.uk/media/document/market-strategy#page=5).

### Camden

Camden Council states that the borough has at least 19 regular markets, eight of them public street markets managed by the council; the others are privately managed, including markets on private land and in school car parks.

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Chalton Street NW1 | Normally Wednesday–Friday; Monday–Friday trial began 19 October 2026. Traders may operate 07:00–19:00; market mostly active 10:00–16:00. | Important trial-status and date-bounded schedule. |
| Leather Lane EC1N | Monday–Friday; trader licence window 07:00–19:00, mostly active 10:00–16:00. | Council-confirmed. |
| Plender Street NW1 | Monday–Saturday; trader licence window 07:00–19:00, mostly active 10:00–16:00. | Council-confirmed. |
| Swiss Cottage Eton Avenue NW3 | Tuesday–Saturday; mostly active 10:00–17:00. Wednesday farmers' market 10:00–15:00. | Council confirms street market and separate LFM farmers' market session. |
| Queen's Crescent NW5 | Thursday and Saturday; mostly active 10:00–16:30, later in summer. | Council-confirmed. |
| Camden Market / Hawley Wharf | Camden Market lists Monday–Sunday 10:00–19:00; Hawley Wharf food halls 11:30–23:00 daily, with separate retail hours. | Operator distinguishes the wider market from Hawley Wharf's food hall and retail zones; individual trader hours vary. |
| Private market discovery set | Council lists Bloomsbury Farmers' Market, Buck Street, Camden Lock and Stables Market, Canopy Market, King's Cross Real Food Market, Parliament Hill Farmers' Market, Primrose Hill Food Market and West Hampstead Farmers' Market. | Strong discovery index, but verify individual operators, schedules and precise locations before creating instances. |

Sources: [Camden Council markets directory](https://www.camden.gov.uk/markets-in-camden); [Camden Market opening times and map](https://camdenmarket.com/visit-us); [London Farmers' Markets current market index](https://www.lfm.org.uk/markets-home/).

### Findings and implementation implications

1. **A council's market inventory can be materially larger than its own managed estate.** Camden explicitly separates eight council-managed public markets from privately managed markets; RBKC and Westminster similarly distinguish council oversight/licensing from private operation.
2. **Licence records are not event records.** Hounslow's pending applications expose market names and proposed locations, but the application itself must not create a published recurring event.
3. **Schedule windows have different meanings.** Camden's 07:00–19:00 trader licence windows coexist with narrower periods when markets are mostly active. Store visitor-facing active hours separately from legal trading windows where the evidence supports both.
4. **Temporary layout changes matter.** Berwick Street's November 2026 stall repositioning is an operational note; it should not be misrepresented as a cancellation or closure.
5. **Sunday trading can be highly date-specific.** Portobello Road's 11 Sundays per year require explicit dated exceptions, not a weekly recurrence. Golborne Road has a different Sunday status.
6. **Names and locations need entity-level modelling.** Chelsea Riverside/World's End naming, the multiple Chiswick markets, Camden Market/Hawley Wharf and Westminster's several food/farmers' markets demonstrate why one venue must support several independently scheduled market entities.
7. **Coverage status should be evidence-based.** Hounslow's Chiswick discovery list is useful but partly secondary; current recurrence for Brentford and several Chiswick events remains to be confirmed. Do not mark Hounslow complete yet.


## 17. Borough research pass: Greenwich, Bexley, Croydon and Sutton; Bromley follow-up

Research checked 30 November 2026. This pass prioritises council and organiser schedules. Where a council directory gives a market name but not current operating hours, that is recorded as a coverage gap rather than inferred.

### Greenwich

Royal Greenwich's directory is unusually useful because it explicitly includes both council-run and privately run markets. It identifies nine distinct records, several with detailed schedules.

| Market / activity | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Beresford Square Market, Woolwich SE18 6AY | Council-run open-air general market, Monday–Sunday 08:00–16:00. | Primary council source. |
| Greenwich Market, SE10 9HZ | Greenwich Hospital-operated covered market, seven days, 10:00–17:30; closed Christmas Day and first six Mondays of the year. | Primary council directory; distinguish from adjacent Greenwich Vintage Market and Cutty Sark street-food market. |
| Cutty Sark Street Food Market, Cutty Sark Gardens | Greenwich Hospital-operated seasonal outdoor market: Friday 10:00–17:30, Saturday/Sunday 10:00–18:30, 14 March–29 November 2026. | Council directory gives explicit season dates; do not extrapolate beyond 29 November without a new 2027 announcement. |
| Eltham Producers' Market, Passey Place SE9 5DA | CC Events-operated, second and fourth Saturday monthly except December, 10:00–15:00. First market of each month also features community stalls and free arts/crafts according to the council directory. | Primary council source; operator should confirm exact 2027 date exceptions. |
| Kidbrooke Village Street Food Pop-ups, Pegler Square SE3 9FW | Two street-food traders daily, 12:00–19:30, CC Events. | Council directory describes daily traders, not a conventional periodic market; model as a daily pop-up food offer. |
| Kidbrooke Village Sunday Market, Elford Close SE3 9FA | Fourth Sunday monthly except December, 10:00–15:00; food, gifts, small businesses, community stalls and free entertainment. | Primary council source. Separate entity from daily food pop-ups. |
| Royal Arsenal Producers Market, Artillery Square SE18 | CC Events-operated, second and fourth Saturday monthly except December, 10:00–15:00, 40+ stalls. | Council and operator evidence; the operator's published 2026 date list should be used for explicit instances, not an unqualified weekly recurrence. |
| Severndroog Castle Producers Market, Shooters Hill SE18 3RT | CC Events-operated, first Sunday monthly except April, 10:00–15:00. | Council and operator evidence; organiser's 2026 date list includes a December date. |
| Dial Arch Street Food Pop-ups, Royal Arsenal | Council directory lists two CC Events street-food traders daily. | Daily pop-up format; exact public hours and whether all seven days remain active should be rechecked. |
| Greenwich Vintage Market, 2 Greenwich Church Street SE10 9BQ | Visit Greenwich lists a specialist antiques/collectables market with around 40 stalls. | Strong local destination-directory lead, but current opening days/hours need direct operator verification. |

Sources: [Royal Greenwich market directory](https://www.royalgreenwich.gov.uk/directory/37/markets); [Beresford Square Market](https://www.royalgreenwich.gov.uk/directory_record/2678/beresford_square_market); [Greenwich Market](https://www.royalgreenwich.gov.uk/directory_record/2681/greenwich_market); [Cutty Sark Street Food Market](https://www.royalgreenwich.gov.uk/directory_record/8305049/cutty_sark_street_food_market); [Eltham Producers' Market](https://www.royalgreenwich.gov.uk/directory_record/2682/eltham_producers_market); [Kidbrooke pop-ups](https://www.royalgreenwich.gov.uk/directory_record/8305051/kidbrooke_village_street_food_pop_ups); [Kidbrooke Sunday Market](https://www.royalgreenwich.gov.uk/directory_record/352644/kidbrooke_village_sunday_market); [Royal Arsenal Producers Market](https://www.royalgreenwich.gov.uk/directory_record/168707/royal_arsenal_riverside_farmers_market); [Severndroog Castle Producers Market](https://www.royalgreenwich.gov.uk/directory_record/8305052/severndroog_castle_producers_market); [The Producers Markets — organiser schedules](https://www.theproducersmarkets.co.uk/events); [Visit Greenwich markets](https://www.visitgreenwich.org.uk/shopping/markets).

### Bexley

| Market / activity | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Hall Place Farmers Market, Bourne Road DA5 1PQ | My Farmers Market confirms first Sunday monthly, 10:00–14:00; running since 2012. | Primary organiser schedule. The 6 December 2026 edition moves to East Lawn; preserve this as a one-date venue exception. |
| Hall Place Saturday Farmers Market | Third Saturday monthly, 10:00–14:00, on the hard-standing courtyard in front of the visitor centre/shops. Organiser says this has different stallholders from the Sunday market. | Primary organiser schedule. Must be a separate market entity, not a second recurrence for the Sunday market. |
| Lesnes Abbey Producers Market, Belvedere Road SE2 0AX | CC Events lists second Sunday monthly, 10:00–15:00, with 50+ local producers, makers and street-food vendors. | Primary organiser schedule; the published 2026 list ends in November. Obtain 2027 dates before creating future instances. |
| Danson House market, Danson Park DA6 8HL | My Farmers Market's organiser event page lists fourth-Sunday dates in 2026, 10:00–15:00, 25+ stalls. However, its current market overview no longer lists Danson among the markets currently operating. | Historical/current-status ambiguity. Retain as a lead with 2026 evidence; do not mark as an active 2027 recurrence until reconfirmed. |
| Hall Place Crafts for Christmas | Hall Place venue and My Farmers Market describe a separate annual two-day Christmas craft event, 14–15 November 2026, with some farmers-market traders joining the event. | Special event, not an ordinary monthly market session. Keep venue event and market participation relationship distinct. |

Sources: [My Farmers Market — current market overview and Hall Place schedules](https://www.myfarmersmarket.co.uk/); [The Producers Markets — Lesnes Abbey](https://www.theproducersmarkets.co.uk/events); [Hall Place](https://www.bexleyheritagetrust.org.uk/).

### Croydon

Croydon Council's market directory lists five named markets and gives a separate trader-information page. The following distinctions are material:

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Surrey Street Market, Croydon CR0 1RG | Council says daily; venue hours Monday–Saturday 06:00–18:00 and Sunday 10:30–17:00. Sunday has a distinct programme of weekly events and a refreshed offer following refurbishment. | Primary council evidence. Preserve Sunday as a different programme/category mix, not simply a copy of weekday stalls. |
| New Addington Market, 61 Central Parade CR0 0JD | Council trader page says Tuesdays and Fridays, 09:00–16:00. | Primary council trader guidance; the general market directory does not show hours. |
| Crystal Palace Food Market, Haynes Lane SE19 3AP | Every Saturday, 10:00–15:00; food, crafts and street food. | Primary council directory with hours and operator contact. |
| Clocktower Market, 18 Station Street, South Norwood SE25 5AJ | Council overview says first Saturday monthly, but the individual market page says second Saturday monthly; both give 10:00–16:00. | Explicit primary-source conflict. Do not generate recurring dated instances until the council/organiser resolves which Saturday is correct. |
| North End, Croydon town centre | Visiting markets up to four times a year, organised by Croydon BID. | Council confirms occasional events but does not publish a fixed recurrence. Each event needs its own dated organiser announcement. |
| Upper Norwood Library Hub pop-up markets | Croydon town-centre study records occasional markets at the library hub. | Secondary council research document; discovery lead only pending current venue/organiser dates. |

Sources: [Croydon Council — find a market](https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market); [Surrey Street Market](https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/surrey-street-market); [New Addington Market](https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/new-addington-market); [Crystal Palace Food Market](https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/crystal-palace-food-market); [Clocktower Market](https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/clocktower-market); [Croydon trader information](https://www.croydon.gov.uk/business-licences-and-tenders/markets/apply-market-stall-pitch); [Croydon Town Centre Study, November 2023](https://www.croydon.gov.uk/sites/default/files/2024-03/new-croydon-town-centre-and-retail-study-final-report-november-2023-part-1.pdf#page=55).

### Sutton

| Market / activity | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Sutton Market, Sutton town centre | Council FAQ says the market operates every day throughout the year, including bank holidays. Trader set-up and exit windows vary by weekday/weekend and December. | Primary council evidence confirms daily operation, but the FAQ is trader-facing and does not establish public visitor hours. Do not reuse trader access windows as visitor hours. |
| Wallington Farmers' Market, Old Town Hall and Library Gardens, Woodcote Road | EcoLocal confirms second Saturday monthly, 09:00–13:00, around 28 local producer stalls; established 1999. | Primary organiser evidence. |
| Carshalton Frost Fair | EcoLocal's 2026 event material confirms a multi-site seasonal community event; retain as a dated annual/seasonal event rather than a recurring market unless the next edition is announced. | Organiser material is strong for the specific announced edition; do not assume the same footprint or date in 2027. |
| Carshalton EcoFair | EcoLocal lists the August Bank Holiday Monday event at Carshalton Park, 10:30–20:00, with 120+ stalls, live music, food and community activities. | One-off annual event format; store as a fair/festival, not as a farmers' market. Confirm each year's date and programme. |

Sources: [Sutton Council — markets FAQ](https://www.sutton.gov.uk/); [EcoLocal Farmers' Markets](https://www.ecolocal.org.uk/ecolocal-markets/); [Carshalton EcoFair](https://www.ecofair.uk/).

### Bromley follow-up

Bromley Council confirms its Charter Market every Thursday, Friday and Saturday, 09:00–17:00, with additional daily festive trading from 10–24 December 2026, also 09:00–17:00. This is a dated seasonal extension to the normal three-day schedule, not a permanent change to the base recurrence. The report's existing coverage of Orpington, Penge Maple Road, Chislehurst and Keston remains separate from the council's Bromley Charter Market. Source: [Bromley Charter Market](https://www.bromley.gov.uk/markets/bromley-charter-market).

### Findings and implementation implications

1. **One operator can run several distinct markets in the same borough.** CC Events runs Eltham, Kidbrooke, Royal Arsenal and Severndroog formats; each has its own venue, recurrence, exception rules and market identity.
2. **Two markets at one venue can be genuinely different.** Hall Place's first-Sunday and third-Saturday markets have different stallholder groups; they must not be deduplicated just because the venue is shared.
3. **Council directories can reveal the private-market ecosystem.** Greenwich's directory includes nine council/private entries and detailed schedules, making it a strong model for a borough market index.
4. **Source conflicts should block automated recurrence generation.** Croydon's Clocktower Market has a first-vs-second-Saturday disagreement between two council pages. Keep the record provisional until resolved.
5. **A council's daily-market statement does not always provide visitor hours.** Sutton's daily operation is verified, but trader setup/exit windows are not visitor opening hours.
6. **Annual fairs and monthly markets need different event types.** Carshalton EcoFair, Hall Place Crafts for Christmas and Surrey Street's themed Sunday programme should not be collapsed into a generic weekly market.
7. **Bexley still has a 2027 schedule gap.** The organiser's 2026 calendar confirms several markets, but fresh 2027 dates are needed; Danson House also needs a current-status check.


## 18. Borough research pass: Havering, Redbridge, Barking & Dagenham, Newham and Tower Hamlets

Research checked 30 November 2026. This pass focuses on current council market pages, named operator schedules and the distinction between a standing market, a trial, a licensed site and a one-off fair.

### Havering

| Market / event | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Romford Market, Market Place RM1 3ER | Havering identifies the historic outdoor market as trading Wednesday, Friday and Saturday, with extra days in the run-up to Christmas. The council's trader pack confirms those three regular days. A council-hosted directory gives 08:30–16:30 and 270 stalls. | Strong council evidence for recurrence; opening hours and stall count are from a directory hosted by neighbouring Redbridge Council, so retain provenance and recheck against Havering's own visitor page before relying on exact visitor hours/count. |
| Rainham Hall Christmas Art and Craft Fair | National Trust confirms Saturday 5 and Sunday 6 December 2026, 11:00–16:00, free entry, no booking, local artists and craft makers in the Hayloft. | Primary venue/operator event listing; dated seasonal event, not recurring market. |
| La Salette Christmas Bazaar and Food Fair, Rainham RM13 8SR | Havering Council event listing confirms 28 November 2026, 12:00–15:00, free entry, community fundraiser with donated-goods stalls, draw and auction. | Primary council event listing; one-off community fair, not a standing market. |

Sources: [Havering — Romford town centre and market](https://www.havering.gov.uk/romford); [Romford Market trader application pack](https://www.havering.gov.uk/downloads/file/6251/romford-market-trader-application-pack); [Redbridge-hosted Romford Market directory entry](https://www.redbridge.gov.uk/discover/directory/romford-market); [Rainham Hall Christmas Art and Craft Fair](https://www.nationaltrust.org.uk/visit/london/rainham-hall/events/0aeeb89a-2076-4b5b-89d9-e5f5357a7365); [La Salette Christmas bazaar and food fair](https://www.havering.gov.uk/events/event/3559/la-salette-christmas-bazaar-and-food-fair).

### Redbridge

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Ilford High Road Market, IG1 | Redbridge Council says it is currently trialling a market in the pedestrianised High Road, 09:00–18:00 every day except Wednesday. The council names Ilford BID as contact/market coordinator. | Primary council source, explicitly a trial. Store status and review date; do not imply permanent-market status. |
| Wanstead Farmers' and Community Market, Wanstead High Street E11 2AE | Council confirms first Sunday monthly; Ace Events confirms 10:00–16:00. Council also identifies an additional third-Saturday December date and a September date adjustment linked to Wanstead Festival. | Council + operator corroboration. Seasonal date exceptions should be explicit, not folded into a generic monthly recurrence. |
| South Woodford Farmers' and Community Market, George Lane E18 1AY | Council confirms third Sunday monthly; Ace Events confirms 10:00–16:00. | Council + operator corroboration. |
| Short-term park markets/events | Redbridge Council says short-term event pitches in parks are managed by Vision RCL. | This is a route to discover temporary events, not evidence of any specific recurring park market. |

Sources: [Redbridge street trading licences and market information](https://www.redbridge.gov.uk/business/licences-and-permits/street-trading-licences/); [Ace Events — current markets and times](https://www.aceeventsltd.co.uk/our-markets).

### Barking & Dagenham

| Market / event | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Barking Market / Barking Town Centre Market, East Street IG11 8EU | A Redbridge Council-hosted directory entry describes the updated market as approximately 80 stalls, Monday–Saturday 09:00–17:00, with a food-court area. NMTF's market record says Monday, Tuesday, Thursday, Friday and Saturday, around 60 stalls per trading day. | Material source conflict. The directory is hosted by Redbridge but describes the LBBD market; NMTF names the LBBD operator and manager. Preserve both claims and seek direct confirmation from the LBBD market manager. Do not silently resolve the missing Wednesday. |
| Dagenham Heathway Market, RM9 5XP | AskGreaterLondon lists a Saturday 09:00–17:00 council-licensed market selling produce, household goods, clothing and flowers. | Aggregator-only in this pass; no current LBBD market page or operator schedule found. Keep as a lead, not verified recurring data. |
| Valence House Christmas Market | Previously surfaced only through an aggregator listing for 5 December 2026; no primary venue confirmation located in this pass. | Unverified; exclude from confirmed dataset pending venue confirmation. |
| Eastbury Festive Fayre | Previously surfaced as a venue-confirmed 6 December 2026 event, 11:00–16:00, free entry, local crafters/bakers/makers. | Dated seasonal fair; do not treat as a recurring market without a new edition announcement. |

Sources: [Barking Market directory entry](https://www.redbridge.gov.uk/discover/directory/barking-market/); [NMTF Barking Outdoor Market](https://www.nmtf.co.uk/market-near-me/barking-outdoor-market); [Dagenham Heathway Market listing](https://askgreaterlondon.co.uk/events/712745).

### Newham

Newham Council's current markets hub lists seven named market records. The council's older 2020 market risk assessment lists nine locations, including Woodgrange Road, Kelland Road and High Street North; those extra sites should be treated as historic inventory leads until current operation is confirmed.

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Pilgrim's Way Market, East Ham E6 | Council says this began as a temporary event and became a permanent fixture; 13 stalls, Monday–Sunday, 09:00–18:00. | Primary council source. Daily operation should still be monitored for temporary closures/seasonal hours. |
| Queen's Market, Green Street E13 9BA | Council confirms Tuesday, Thursday, Friday and Saturday, 09:00–18:00. | Primary council source; covered market. |
| Queen's Sunday Market | Separate casual-trader market at Queen's Market, Sundays 10:00–16:00. Trader mix can change week to week and differs from the weekday market. | Separate event/market programme and schedule; do not merge with Queen's weekday entity. |
| Queen's Square Market, Upton Park E13 9BA | Council lists Tuesday–Saturday 09:00–18:00 and Sunday 10:00–16:00. | Primary council source; distinct open-air market next to Queen's Market. |
| Stratford Indoor Market, Stratford Shopping Centre E15 1NG | Council says Monday–Saturday 09:00–18:00 and Sunday 10:00–16:00; 30 stalls, with trading history at the current market extending to 1974 and trader families since 1925. | Primary council source. Sunday session should be retained as a separate schedule rule if trader composition/programme differs. |
| Stratford Outdoor Market, The Broadway E15 1NG | Council says Tuesday–Saturday plus casual Sunday market, 09:00–18:00; permanent stalls alongside the road. Council is not accepting new applications for this market until further notice. | Primary council source. "No new applications" is not evidence the market is closed; preserve current status and casual-Sunday qualification. |
| The Grove Market, The Broadway E15 1NG | Council says Tuesday–Saturday, 09:00–18:00; street food, clothing, shoes, furniture and bedding. | Primary council source; separate from Stratford Outdoor and Stratford Indoor despite shared broad Stratford location. |
| Flea London Vintage & Makers Market, Hackney Bridge E15 2SJ | Organiser says every Saturday and Sunday, 11:00–17:00, with vintage, makers, homewares, clothing, jewellery, ceramics, vinyl, books, art, gifts and produce. | Primary organiser schedule. Verify borough boundary/geocoding and exact Hackney Bridge entrance before mapping; the postcode/place naming alone should not be used to assign a borough. |
| Woodgrange Road, Kelland Road and High Street North | Listed as market locations in Newham's older 2020 markets risk assessment, but absent from the current seven-market hub. | Historical leads only. Do not mark as active markets without a current council/operator schedule. |

Sources: [Newham markets hub](https://www.newham.gov.uk/newham-markets); [Pilgrim's Way Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/2); [Queen's Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/3); [Queen's Sunday Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/4); [Queen's Square Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/5); [Stratford Indoor Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/6); [Stratford Outdoor Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/7); [The Grove Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/8); [Newham Markets and Street Trading Risk Assessment v3](https://www.newham.gov.uk/downloads/file/1945/market-risk-assessment-v3); [Flea London](https://flealondon.com/).

### Tower Hamlets

Tower Hamlets Council identifies ten street-market designations: Brick Lane, Bethnal Green Road, Chrisp Street, Columbia Road, Petticoat Lane, Roman Road, Roman Road Square/Globe Town, Sclater Street, Watney Market and Whitechapel Market. The detailed visitor directory provides named schedules for most, while the designation and licensing documents provide the operational framework.

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Brick Lane Market, E1 | Sunday, 10:00–15:00 on council visitor page. | Primary council source. A November 2026 statutory notice proposes extending the designation's trading end from 15:00 to 16:00; it is a proposal, not proof that the visitor schedule has already changed. |
| Columbia Road Flower Market, E2 | Sunday, 08:00–14:00 on council visitor page. | Primary council source. November 2026 notice proposes designation to 16:00; keep proposed licensing hours separate from current visitor hours until implementation is confirmed. |
| Petticoat Lane / Middlesex Street | Council identifies weekday street-food activity Monday–Friday 08:00–16:00 around Wentworth Street, Goulston Street and Bell Lane; Sunday market is a separate specialist session. | The market footprint includes multiple streets. A November 2026 notice proposes later Sunday designation to 16:00; do not assume all sub-sites share identical schedules. |
| Whitechapel Market, Whitechapel Road E1 | Monday–Saturday, 08:00–18:00. | Primary council source. |
| Chrisp Street Market, E14 | Monday–Saturday, 08:00–18:00. | Primary council source. |
| Roman Road Market, E3 | Tuesday, Thursday and Saturday, 08:00–18:00; third-Saturday retro extension also described. | Primary council source; record the monthly retro extension as a distinct programme/feature rather than changing the base recurrence. |
| Roman Road Square / Globe Town, E2 0RN | Monday–Saturday, 08:00–18:00. | Primary council source; distinct from Roman Road Market. |
| Watney Market, Watney Street E1 | Monday–Saturday, 08:30–18:00. | Primary council source. |
| Bethnal Green Road Market, E2 | Monday–Saturday, 08:00–18:00. | Primary council source. |
| Sclater Street | Included in the council's ten-market designation list and within the Brick Lane market designation footprint in licensing conditions. | Do not automatically create a separate visitor event if it is operationally part of the Brick Lane Sunday market footprint; model as a geographic sub-area/alias unless the council confirms a distinct programme. |
| Old Spitalfields Market, 16 Horner Square E1 6EW | Operator confirms daily market: Monday–Wednesday and Friday 10:00–17:00, Saturday 10:00–18:00, Sunday 10:00–17:00; Thursday is reserved for its Antiques Market, 08:00–17:00 with 80+ stalls. | Primary operator evidence. Distinguish the daily market, Thursday antiques market, monthly/fortnightly specialist programmes and food hall/shop opening times. |
| Stepney City Farm Farmers' Market, Stepney Way E1 3DG | Farm and market operator confirm every Saturday, 10:00–15:00. | Primary venue and organiser corroboration; market is a separate entity within a working community farm. |
| Flea London, Truman Brewery | Brick Lane Flea Market is a distinct periodic event at the Truman Brewery, not the same as the council's Brick Lane street market or the daily Brick Lane Vintage Market. Current date-specific programme needs a fresh organiser announcement. | Discovery lead; avoid using a stale quarterly recurrence. |
| Brick Lane Vintage Market, 85 Brick Lane E1 6QL | Operator says open daily: Monday–Friday 11:00–18:30, Saturday 11:00–18:00, Sunday 10:00–18:00. | Primary operator schedule; separate indoor/private vintage market from the Sunday street market. |

Sources: [Tower Hamlets market directory](https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_in_tower_hamlets.aspx); [Tower Hamlets list of ten street markets](https://www.towerhamlets.gov.uk/FAQs/THBusinessOpen/Markets.aspx); [November 2026 proposed street-market designation changes](https://publicnoticeportal.uk/notice/statutory/6b06d291288b4fcdf57655d7); [Old Spitalfields daily market](https://www.oldspitalfieldsmarket.com/events/daily-market); [Old Spitalfields antiques market](https://www.oldspitalfieldsmarket.com/events/antiques-market); [Stepney City Farm market](https://stepneycityfarm.org/at-the-farm/events/); [Stepney Farmers' Market operator page](https://www.weareccfm.com/our-markets/stepney/); [Brick Lane Vintage Market](https://www.vintage-market.co.uk/).

### Findings and implementation implications

1. **Market designations are not the same as visitor-facing entities.** Tower Hamlets has ten street-market designations, but Sclater Street is included within the Brick Lane operational footprint in the licensing conditions. Model boundaries and aliases before counting separate market events.
2. **One market venue can host several distinct recurring programmes.** Old Spitalfields has its daily market, Thursday antiques market, Urban Makers Wednesdays and first/second-Friday vinyl sessions; these should not be flattened into one generic daily event.
3. **Newham's Sunday casual markets are not equivalent to weekday permanent stalls.** Queen's Sunday Market, Queen's Square Sunday and Stratford Outdoor's casual Sunday have distinct trader eligibility and potentially variable stall mixes.
4. **Legacy inventories must have temporal provenance.** Newham's 2020 risk assessment lists Woodgrange Road, Kelland Road and High Street North, while the current market hub lists seven named sites. Keep historic sites as research leads until current operation is confirmed.
5. **Trial and pending designation statuses need explicit state.** Ilford High Road is a Redbridge trial; Tower Hamlets' November 2026 hour changes are proposals; neither should be silently treated as a permanent implemented schedule.
6. **Barking Market's operating days remain unresolved.** A hosted directory says Monday–Saturday, while NMTF says Monday, Tuesday, Thursday, Friday and Saturday. Direct operator confirmation remains a priority.
7. **Havering's market inventory appears concentrated around Romford.** The pass verified Romford Market and several seasonal/community fairs, but did not find reliable evidence for additional permanent borough markets; absence of evidence is not proof none exist.
8. **Borough assignment requires coordinate-level verification.** Hackney Bridge's E15 postcode is not sufficient on its own to settle the borough boundary; geocode the venue entrance and check the administrative polygon before assigning Newham or Tower Hamlets.


## 19. Greater London borough coverage audit and residual gaps

### Coverage matrix (research status as at 30 November 2026)

This is a coverage-of-research matrix, not a claim that every market in each borough has been exhaustively discovered. “Initial source pass” means the report contains one or more named market/event sources for the borough. “Dedicated sweep” means the report includes a distinct borough section or a substantive borough-specific source-register pass. City of London is tracked separately from the 32 boroughs.

| Area | Current research status | Evidence / next action |
|---|---|---|
| Barking and Dagenham | Dedicated sweep; unresolved | Barking Market days conflict; Dagenham Heathway and Valence House need primary confirmation. |
| Barnet | Dedicated sweep; partial | The Spires and Chipping Barnet; continue independent and seasonal fairs. |
| Bexley | Dedicated sweep; partial | Hall Place, Lesnes Abbey, Crook Log antiques fair; clarify Danson House current status and 2027 dates. |
| Brent | Dedicated sweep; partial | Queen's Park, Wembley Park's separate programmes; continue neighbourhood coverage. |
| Bromley | Dedicated sweep; partial | Charter, Orpington, Penge, Chislehurst, Keston and Beckenham Place Mansion; continue smaller fairs. |
| Camden | Dedicated sweep; substantial | Council and private markets mapped; verify specialist programmes and seasonal dates. |
| Croydon | Dedicated sweep; unresolved | Clocktower recurrence conflicts; verify North End visiting markets and pop-ups. |
| Ealing | Dedicated sweep; substantial but partial | Acton, Ealing Broadway, Southall, Hanwell and Greenford markets/fairs; resolve venue and schedule conflicts and continue Northolt/Perivale discovery. |
| Enfield | Dedicated sweep; partial | Charter Market and council event leads; continue independent and outer-neighbourhood coverage. |
| Greenwich | Dedicated sweep; substantial | Council/private directory and multiple recurring programmes; verify vintage-market schedule. |
| Hackney | Dedicated sweep; partial | Council-operated and private-market inventory added; continue independent-market, operator-schedule and dated-event validation. |
| Hammersmith and Fulham | Dedicated sweep; partial | North End Road, Lyric Square, Wood Lane, Fulham Farmers' Market; verify other neighbourhood events and stale Parsons Green lead. |
| Haringey | Dedicated sweep; partial | Council strategy and Seven Sisters; current operator/schedules for Tottenham Green, Myddleton Road and Muswell Hill unresolved. |
| Harrow | Dedicated sweep; partial | Greenhill Place and Headstone Manor; verify Harrow Gateway and independent dates. |
| Havering | Dedicated sweep; partial | Romford Market and seasonal fairs; investigate whether additional permanent markets operate. |
| Hillingdon | Dedicated sweep; partial | Northwood, Ruislip Duck Pond, Uxbridge; resolve hours and trial-market status. |
| Hounslow | Dedicated sweep; substantial lead inventory | Chiswick market network and Brentford leads; validate each organiser's current schedule and 2027 dates. |
| Islington | Dedicated sweep; substantial | Council inventory includes multiple street, indoor and school markets; verify private market changes. |
| Kensington and Chelsea | Dedicated sweep; substantial | Portobello/Golborne and specialist markets; verify independent schedules and Sunday exceptions. |
| Kingston upon Thames | Dedicated sweep; partial | Ancient Market, Christmas Market and Frost Fair; track temporary post-fire stall recovery. |
| Lambeth | Dedicated sweep; partial | Council market inventory added; continue independent operators, venue hours and dated seasonal programmes. |
| Lewisham | Dedicated sweep; substantial | Council directory plus Brockley, Telegraph Hill, Horniman and other independent markets; verify 2027 dates. |
| Merton | Dedicated sweep; partial | Mitcham, Morden and independent venues; confirm operator recurrence and market identity. |
| Newham | Dedicated sweep; substantial | Seven current council programmes plus Flea London; historic sites require status checks. |
| Redbridge | Dedicated sweep; partial | Ilford trial, Wanstead and South Woodford; monitor trial review and December exceptions. |
| Richmond upon Thames | Dedicated sweep; partial | Twickenham, Kew and seasonal leads; verify operator schedules for Duck Pond and Twickmas. |
| Southwark | Dedicated sweep; substantial but partial | Council-run markets, Peckham trading locations, private food/antiques markets, vintage/makers markets and community fairs researched; resolve Blue Market/Bermondsey schedule conflicts and historic-site status. |
| Sutton | Dedicated sweep; partial | Sutton, Wallington and Carshalton fairs; confirm annual dates and additional community events. |
| Tower Hamlets | Dedicated sweep; substantial | Ten council designations plus independent indoor and farm markets; resolve proposed schedule changes. |
| Waltham Forest | Dedicated sweep; partial | Walthamstow, Lloyd Park and Wood Street; verify Sunday Social and independent pop-ups. |
| Wandsworth | Dedicated sweep; substantial but partial | Council street markets, Tooting covered markets, farmers', community, wholesale and seasonal fairs researched; Southfields and residual pop-ups remain. |
| Westminster | Dedicated sweep; substantial | Council street markets and farmers' markets; verify independent and seasonal programmes. |
| City of London (separate) | Initial evidence; incomplete | Smithfield and Billingsgate schedules/relocation status researched; Leadenhall, Carter Lane, Guildhall and full specialist inventory remain. |

### Coverage totals and interpretation

- Dedicated borough-specific sweep sections/source-register passes: 32 of 32 boroughs.
- All 32 boroughs now have a dedicated research section or source-register pass.
- This is a coverage milestone, not a completeness claim: all boroughs retain residual source, recurrence and date-validation gaps.
- City of London is tracked separately and has initial wholesale-market/status evidence but still needs a dedicated full inventory.
- These counts describe the report's research structure, not market completeness or event-data readiness. Even “substantial” boroughs retain unresolved sources, recurrence checks and annual-date work.

### Recommended next research order

1. **City of London** — complete the separate administrative-area inventory, especially Leadenhall, Carter Lane, Guildhall and seasonal programmes.
2. **Hackney, Lambeth, Wandsworth and Southwark follow-up** — deepen independent-market, dated-event and operator-schedule validation; dedicated sweeps are present but remain partial.

### Audit limitations

The report currently has no uniform per-borough denominator for “all markets” because councils publish inventories inconsistently and independent operators are fragmented. A borough can have a strong council directory and still have many independent fairs missing. The next iteration should add per-market records with source type, last checked date, evidence grade, schedule confidence, recurrence type, status, geocoding confidence and unresolved questions; then measure borough completeness against a repeatable source-discovery checklist rather than a raw count of named markets.


## 20. Follow-up gap research: Hackney, Lambeth, Wandsworth and City of London

### Hackney

Hackney Council explicitly distinguishes the markets it operates from privately operated markets. Its current operator/licensing pages list seven council-operated markets/sites: Ridley Road, Broadway Market, Chatsworth Road, Hoxton Street, Kingsland, Well Street and Clifton Street. A separate private-market register identifies Bohemia Place, Growing Communities at St Paul's Church, Westgate Street Market and Netil Market. This is a valuable model for keeping operator and market identity separate.

| Market | Current primary-source evidence | Confidence / next check |
|---|---|---|
| Ridley Road Market, Dalston E8 2NP | Council lists Monday–Saturday 09:30–16:00 and 150+ stalls. | Strong council evidence; bank holidays generally closed except Good Friday. |
| Broadway Market, E8 | Council lists Saturday 09:00–17:00 and Sunday 10:00–17:00. | Strong council evidence; Saturday and Sunday are distinct sessions within one named market. |
| Chatsworth Road Market, Lower Clapton E5 0LH | Council lists Sunday 10:00–17:00 and more than 50 active traders. | Strong council evidence. |
| Hoxton Street Market | Listed by Hackney as council-operated; a 2023–28 council strategy map gives Mon–Fri 10:30–16:00 (street food/fruit/veg only) and Sat 10:00–16:00. | Primary council inventory, but hours are from strategy document rather than current individual visitor page; recheck. |
| Kingsland Market | Listed by council as council-operated; 2023–28 strategy map gives Saturday 09:00–17:00. | Current operation is confirmed as a council market; schedule source is older strategy, so recheck. |
| Well Street Market | Listed by council as council-operated; strategy map describes events only. | Do not generate a weekly recurrence; record as event-led/site designation. |
| Clifton Street / Clifton Food Market | Listed by council as a market site; strategy map describes weekday street food Mon–Fri 11:00–15:00. | Current schedule needs individual council confirmation; keep schedule provisional. |
| Bohemia Place, E8 1DU | Council private-market register identifies the site. | Primary council confirmation of a privately operated market location; current public dates/hours need operator check. |
| Growing Communities farmers' market, St Paul's Church, Stoke Newington Road N16 7UY | Council private-market register identifies the market and operator contact. | Primary council confirmation of market identity; confirm exact weekly schedule with operator before date generation. |
| Westgate Street Market, London Fields Primary School, E8 3RU | Council private-market register identifies the market. | Primary council confirmation of venue/market identity; current recurrence needs operator confirmation. |
| Netil Market, 13–23 Westgate Street E8 3RL | Council private-market register identifies the site and operator link. | Primary council confirmation of privately operated market; confirm current opening days/hours directly. |

Sources: [Hackney council-operated markets and trading sites](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/market-trading-licence); [Ridley Road Market](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/ridley-road-market); [Broadway Market](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/broadway-market); [Chatsworth Road Market](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/chatsworth-road-market); [Hackney private markets register](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/privately-operated-markets); [Hackney Markets Strategy 2023–2028](https://consultation.hackney.gov.uk/parking-markets/markets-strategy/supporting_documents/Markets%20Strategy%2020232028.pdf).

### Lambeth

Lambeth Council's current markets pages identify Brixton Market and several independently operated or council-contracted markets. The council distinguishes its own licensed Brixton street pitches from markets run on its behalf by operators.

| Market | Current primary-source evidence | Confidence / next check |
|---|---|---|
| Brixton Market (Electric Avenue, Pope's Road, Brixton Station Road) | Council says 80+ licensed pitches across the three streets. | Primary council inventory; the page is trader/licensing-focused and does not provide a complete visitor-hours schedule. Keep each street as a mapped sub-area of the Brixton market rather than three assumed independent markets unless operator evidence supports separate event programmes. |
| Lower Marsh Market, Waterloo | Council lists it among markets run on its behalf. | Market identity confirmed; obtain current operator schedule and hours. |
| Herne Hill Market | Council lists Sunday market run on its behalf. | Primary council confirmation of Sunday recurrence; hours and exact venue footprint need operator check. |
| Venn Street Market, Clapham | Council lists Saturday market run on its behalf. | Primary council confirmation of Saturday recurrence; obtain exact hours and seasonal exceptions. |
| Streatham Market | Council lists a monthly market operating March–December. | Primary council confirmation of monthly seasonal pattern; exact monthly dates, hours and venue need operator check. |
| Abbeville Road Artisan Produce Market | Council names it as a borough market/event. | Identity lead only; verify current recurrence and operator. |
| Brixton Farmers' Market | Council names it in its markets-and-events listing. | Separate from Brixton's general street market; current schedule/venue requires operator confirmation. |
| Oval Market | Council names it in its markets-and-events listing. | Verify venue boundary, operator, and schedule before creating events. |
| West Norwood Feast | Council names it in its markets-and-events listing. | Community market/festival programme; do not assume monthly dates without organiser calendar. |
| Brixton and Waterloo night markets | Council names both in its market/event inventory. | Night-market programme leads; identify current operators and dated 2027 programme. |

Sources: [Lambeth markets and street trading](https://www.lambeth.gov.uk/business-rates-services-licensing/markets-street-trading); [Lambeth markets and events](https://www.lambeth.gov.uk/Business-rates-services-and-licensing/licensing-and-permits/Apply-change-or-pay-for-a-licence-9).

### Wandsworth

This is still an initial evidence pass rather than a full borough inventory. London Farmers' Markets confirms Balham Farmers' Market every Saturday, 09:00–13:00, at Henry Cavendish Primary School, Hydethorpe Road, SW12 0JA. This is a named weekly market with a current operator schedule. A complete Wandsworth sweep remains necessary for Tooting, Battersea, Wandsworth Town, Putney, Southfields and community/seasonal markets.

Source: [London Farmers' Markets — market directory](https://www.lfm.org.uk/markets-home/).

### City of London (separate administrative area)

The City Corporation's current wholesale-market pages are especially important because the Smithfield and Billingsgate relocation proposal remains a live status issue.

| Market | Current primary-source evidence | Confidence / caveats |
|---|---|---|
| Smithfield Market, East Market Building EC1A 9PQ | City Corporation lists Monday–Friday 02:00–08:00, closed weekends and bank holidays; most stalls operate 03:00–09:00 and the market officially closes at midday. | Primary operator evidence. Distinguish official site hours from the majority-trader operating window. |
| Billingsgate Market, Trafalgar Way, Poplar E14 5ST | City Corporation lists Tuesday–Saturday 04:00–08:30; closed Sunday/Monday and bank holidays, subject to specific post-bank-holiday exceptions. | Primary operator evidence. Note its physical location is in Poplar, Tower Hamlets, even though the market is operated by the City Corporation; borough assignment must follow venue coordinates, not operator identity. |
| Leadenhall Market | Not yet researched to schedule/market-programme depth in this pass. | Priority follow-up for historic retail market, seasonal events and visitor programme. |
| New Spitalfields Market | City Corporation identifies it as one of its wholesale markets, but the physical site is in Leyton, Waltham Forest. | Do not assign it to the City of London geographically. Record operator/ownership separately from venue borough. |
| Smithfield and Billingsgate relocation | City Corporation says Albert Island at the Royal Docks was announced as the preferred co-location site on 3 December 2025. Move is conditional on the parliamentary Bill and Newham planning permission; traders are expected to remain at existing sites until at least 2028. | Current official status page, updated 2 January 2026. This is a material long-lived status dependency; do not move the event records to Albert Island until approvals, construction and actual trading commencement are confirmed. |

Sources: [Smithfield visitor information](https://www.cityoflondon.gov.uk/supporting-businesses/wholesale-markets/smithfield-market/how-to-find-smithfield-market); [Billingsgate visitor information](https://www.cityoflondon.gov.uk/supporting-businesses/wholesale-markets/billingsgate-market/find-billingsgate-market); [City Corporation — future of Smithfield and Billingsgate](https://www.cityoflondon.gov.uk/supporting-businesses/wholesale-markets/the-future-of-smithfield-and-billingsgate-markets).

### Revised coverage audit

The borough-specific pass count remains 27 of 32. This follow-up now provides substantive dedicated research for Hackney and Lambeth, and an initial market record for Wandsworth. The City of London now has an initial wholesale-market/status record but remains a separate incomplete research area. Wandsworth and City of London are not yet at dedicated-sweep standard. Ealing and Southwark still need dedicated borough inventories. Therefore the remaining full-sweep gaps are Wandsworth, City of London, Ealing and Southwark; Hackney and Lambeth should move from “not covered” to “dedicated but partial” pending a full independent-market and date audit.

### Additional design implications

1. **Operator ownership and physical borough are separate dimensions.** Billingsgate is City Corporation-operated but physically in Tower Hamlets; New Spitalfields is a City wholesale market operation physically in Waltham Forest.
2. **Council market inventories can mix direct, contracted and private operators.** Lambeth explicitly lists markets run on its behalf; Hackney has separate council-operated and privately operated market registers.
3. **A site designation does not guarantee a recurring visitor event.** Hackney's Well Street is described as events-only; do not manufacture weekly sessions.
4. **Wholesale markets need a distinct category and operating-hours model.** Smithfield and Billingsgate trade in the early morning and have trader activity windows different from official site hours.
5. **Relocation is a state transition, not a simple venue edit.** Preserve the existing site and historical schedule until the new site is authorised and operational; link successor market entities rather than silently moving old instances.


## 21. Dedicated borough sweep: Wandsworth

Research checked 30 November 2026. The borough has a mix of council street markets, covered indoor arcades, weekly farmers' markets, a Sunday general market/boot sale, community craft markets, seasonal maker events and wholesale markets. The inventory below distinguishes recurring programmes from dated events and historic leads.

### Council-operated street markets

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Hildreth Street Market, Balham SW12 | NMTF identifies Wandsworth Council as operator and lists Monday–Saturday. Council's older specialist-shop directory describes a small daily market with additional stalls on Saturday. | Council/operator identity and trading days corroborated by trade association and council publication; current public visitor hours and exact pitch count not found. |
| Northcote Road Market, Battersea SW11 | NMTF lists Monday–Saturday and Wandsworth Council as operator. The council's older directory says mostly Friday and Saturday, while its town-centre page identifies the Northcote Road antiques market as a separate destination. | Market is current in council and NMTF sources, but frequency descriptions differ. Do not collapse the street market and indoor antiques shop into one event. |
| Battersea High Street Market, SW11 | NMTF lists Saturday and Wandsworth Council as operator. Council's specialist-shop directory also says Saturday, with a small number of remaining traders. | Strong evidence for Saturday trading; exact visitor hours not found. |
| Northcote Road Summer Festival / summer pedestrianisation | Council confirms the road was pedestrianised each Saturday and Sunday through 30 August 2026; the 11–12 July launch weekend included a Junction BID festival with 50+ market stalls. | This is a dated seasonal street programme, not proof of a weekly market or recurring festival date in 2027. Store pedestrianisation and festival as separate event types. |

Sources: [NMTF — Hildreth Street Market](https://www.nmtf.co.uk/market-near-me/hildreth-street-market); [NMTF — Northcote Road Market](https://www.nmtf.co.uk/market-near-me/northcote-road-market); [NMTF — Battersea High Street Market](https://www.nmtf.co.uk/market-near-me/battersea-high-street-market); [Wandsworth specialist independent shops directory](https://www.wandsworth.gov.uk/media/6945/specialist_independent_shops_directory.pdf); [Wandsworth — Clapham Junction and Battersea town centre](https://www.wandsworth.gov.uk/business-and-licensing/town-centres/clapham-junction-and-battersea/about-clapham-junction-and-battersea-town-centre); [Wandsworth Council — Northcote Road summer pedestrianisation, 14 July 2026](https://www.wandsworth.gov.uk/news/news-july-2026/battersea-s-northcote-road-comes-alive-as-summer-pedestrianisation-returns/).

### Farmers', food and community markets

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Balham Farmers' Market, Henry Cavendish Primary School, Hydethorpe Road SW12 0JA | London Farmers' Markets confirms every Saturday, 09:00–13:00, rain or shine. | Primary operator schedule; exact school grounds entrance should be preserved in geodata. |
| Wandsworth Park Farmers' Market, Putney Bridge Road SW18 1NT | UK Farmers Markets lists every Sunday, 10:00–14:00, run by London Farmers' Markets, established 2003; dated listings extend into January 2027. | Operator attribution and recurrence are listed by a market directory; seek a direct LFM market page if available before treating as highest-grade primary evidence. |
| Ram Quarter Farmers' Market, Wandsworth High Street SW18 1TH | Ram Quarter venue page says every Saturday, 09:30–14:30, with producers selling direct. | Venue/operator primary page. Distinguish from the separate Pigling Street Saturday food/barbecue offer, which runs 10:30–15:00. |
| Henry's Artisan & Craft Market, Henry Cavendish School, Balham SW12 | A dated market directory lists the second Saturday monthly, 09:00–15:00, and Sep–Dec 2026 dates. | Not a council or school source; retain as a recurring lead with medium confidence and seek organiser/school confirmation before 2027 generation. It is separate from Balham Farmers' Market despite sharing the venue. |
| The Rookery Market, Streatham Common SW16 | Streatham Common Co-operative confirms third Saturday monthly, 10:00–15:00, February–November; it also lists a separate Christmas Fair & Market on Sunday 6 December 2026. | Primary community-operator source. The Christmas edition is a separate dated programme, not an extra monthly recurrence. |
| Nine Elms Market and Boot Sale, New Covent Garden Market, SW8 5AL | Saunders Markets confirms every Sunday, 08:00–14:00, 400+ stalls, general market and boot sale, free entry and parking. | Primary organiser schedule. Market and boot-sale trader types can be represented as programmes within the same Sunday site, not necessarily duplicate market entities. |
| Putney Wharf Art, Design, Antiques and Vintage Market, Church Square, Putney SW15 1SN | Positively Putney lists a second-Sunday monthly market, 10:00–15:00, through December, organised by Southern Market Traders. Earlier Putney listings described a first-Sunday summer trial. | Current BID listing conflicts with earlier seasonal first-Sunday programme. Preserve dated editions and confirm each new season rather than infer a year-round monthly recurrence. |

Sources: [London Farmers' Markets — Balham](https://www.lfm.org.uk/markets/balham/); [Wandsworth Park Farmers' Market listing](https://farmers-market.org.uk/markets/wandsworth-park-farmers-market); [Ram Quarter Farmers' Market](https://ramquarter.com/whats-on/farmers-market/); [Ram Quarter Saturday Market / Pigling Street](https://ramquarter.com/whats-on/saturday-market/); [Henry's Artisan & Craft Market schedule](https://cornernotice.com/regulars/henrys-artisan-and-craft-market); [Streatham Common Co-operative — Rookery Market](https://www.sccoop.org.uk/events); [Saunders Markets — Nine Elms Market](https://www.saundersmarkets.co.uk/nine-elms-market); [Positively Putney — Putney Wharf Art, Design, Antiques and Vintage Market](https://positivelyputney.co.uk/events/putney-wharf-art-design-antiques-and-vintage-market/); [Positively Putney — earlier Putney monthly antiques market](https://positivelyputney.co.uk/putney-monthly-antiques-vintage-and-art-market/).

### Covered markets and specialist retail

| Market | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Tooting Market, 21–23 Tooting High Street SW17 0SN | Operator confirms open seven days: Mon–Thu 08:00–23:00; Fri/Sat 08:00–00:00; Sun 08:00–23:00. Some traders close Mondays; Totterdown Street entrance closes earlier than the High Street entrance. | Primary operator schedule. Market-wide opening does not mean every trader is open. |
| Broadway Market, Tooting High Street SW17 0RJ | Identified as a separate covered market, distinct from Tooting Market. A current independent guide says 100+ stalls but no market-wide hours are published; traders publish their own hours. | Market identity clear, but exact public hours and current stall count need operator confirmation. Do not copy Tooting Market's hours onto it. |
| Northcote Road Antiques Market, 155a Northcote Road SW11 6QB | Visit London lists Monday–Saturday 10:00–17:30 and Sunday 12:00–17:00. | Visitor destination listing; verify with operator before relying on hours. Separate from the outdoor Northcote Road street market. |
| Battersea Boot, 401 Battersea Park Road / Dagnall Street SW11 5AP | Current local directory lists Sunday 13:30–17:00 and describes a long-running antiques/car-boot sale dating from 1999. | Secondary listing only; seek direct organiser confirmation of 2027 schedule and entrance details. |
| New Covent Garden Market — Flower Market, Nine Elms SW8 5BH | Market authority confirms customer hours Monday–Friday 04:00–10:00 and Saturday 04:00–09:00; closed Sunday. | Primary market-authority source. This is a wholesale market open to customers, not a conventional public street market. Individual wholesaler hours vary. |
| New Covent Garden Market — Fruit and Vegetable Market | Market authority confirms customer hours midnight–06:00 Monday–Friday and midnight–05:00 Saturday; closed Sunday. | Separate wholesale market section with a different schedule from the Flower Market. The site also contains food businesses and a Food Exchange with separate hours. |

Sources: [Tooting Market — official contact and opening times](https://tootingmarket.com/contact-us/); [Broadway Market Tooting schedule research](https://cornernotice.com/guides/markets-sw-london); [Visit London — Northcote Road Antiques Market](https://www.visitlondon.com/things-to-do/place/91036-northcote-road-antiques-market); [Battersea Boot listing](https://thatsup.co.uk/london/market/battersea-boot); [New Covent Garden Market — visit and customer opening times](https://newcoventgardenmarket.com/visit-the-market/); [New Covent Garden Market — official home and opening hours](https://newcoventgardenmarket.com/).

### Seasonal antiques, vintage and maker fairs

- **The Decorative Antiques & Textiles Fair, Evolution London, Battersea Park:** organiser confirms the Winter 2027 fair for 19–24 January 2027, with around 130 dealers. Stallday also lists 11–16 May 2027 for the Spring edition. Treat each edition as a separately dated multi-day fair, not a weekly market. Sources: [Thomas Glover Events](https://www.thomas-glover.com/events); [Stallday event schedule](https://stallday.co.uk/markets/the-decorative-antiques-textiles-fair).
- **Salad Days Market, Battersea Power Station:** organiser confirms separate 2026 editions on 27–28 June, 19–20 September and 4–5 October, generally 11:00–18:00, free entry, with 30–35 makers/brands per day. These are event-specific dates, not a regular weekend recurrence. Sources: [June edition](https://saladdaysmarket.co.uk/salad-days-market-blog/battersea-power-station-june-27th-28th-2026); [September edition](https://saladdaysmarket.co.uk/salad-days-market-blog/battersea-power-station-market-september-19th-20th-2026); [October edition](https://saladdaysmarket.co.uk/salad-days-market-blog/battersea-power-station-october-market-salad-days).
- **Putney Church Square markets:** the BID runs a changing programme of art/design, antiques/vintage, street-food and seasonal events. The first-Sunday May–September trial and later second-Sunday programme are not consistent enough to create an evergreen recurrence. Sources: [Positively Putney markets and events](https://positivelyputney.co.uk/promoting-putney/markets-events/); [Putney Wharf market](https://positivelyputney.co.uk/events/putney-wharf-art-design-antiques-and-vintage-market/).

### Wandsworth findings and data implications

1. **Wandsworth's council inventory has a historic footprint beyond the obvious farmers' markets.** Hildreth Street, Northcote Road and Battersea High Street all remain identifiable council street markets, even where public visitor hours are missing.
2. **Two adjacent Tooting covered markets must remain separate.** Tooting Market publishes a market-wide schedule; Broadway Market does not. Do not transfer hours between them.
3. **The same school can host two distinct markets.** Balham Farmers' Market and Henry's Artisan & Craft Market use Henry Cavendish School but have different schedules and trader types.
4. **Ram Quarter has overlapping but distinct Saturday activity.** The Farmers' Market (09:30–14:30) and Pigling Street's barbecue offer (10:30–15:00) should not be confused.
5. **Wholesale customer hours are first-class schedule data.** New Covent Garden Flower and Fruit/Vegetable markets have different overnight opening windows; public/customer access is not equivalent to general leisure-market opening.
6. **Seasonal and one-off markets need explicit dated editions.** Rookery Christmas Fair, Salad Days, Putney Wharf and the Decorative Fair should be date-bounded records, not recurrence guesses.
7. **Borough-wide completeness still has gaps.** This pass has not fully audited Tooting's smaller pop-ups, Southfields, Wandsworth Common, Battersea Power Station seasonal events, school/church fairs or every local business-district event calendar. The borough should be marked “dedicated sweep — substantial, residual local discovery outstanding,” not “complete.”


## 22. Dedicated borough sweep: Ealing

Research checked 30 November 2026. This pass converts Ealing from cross-borough mentions to a dedicated inventory spanning Acton, Ealing Broadway/West Ealing, Southall, Hanwell, Greenford, Northolt and Perivale. Public information is fragmented across the council, Ealing Culture, market operators, BIDs, venues and community publishers.

### Standing and recurring markets

| Market / programme | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Acton Market, The Mount, King Street W3 9NW | Official operator says Wednesday–Saturday, 10:00–16:30; operated by Action West London as a social enterprise for 20+ years, with food, fresh produce, fashion and homeware traders. | Primary operator source. A later paragraph on the same page says Wednesday–Friday, so Saturday needs direct recheck. Winter closure usually late December to late January; weather closures possible. |
| Southall Market, Uxbridge Road opposite North Road | Ealing Council says Tuesday, Wednesday and Friday, with Saturday the busiest day; food, clothing and electronics. | Primary council visitor source. Older 2014–19 council strategy says Wednesday, Friday and Saturday, with trader hours Wed 07:00–14:00, Fri 07:00–13:00, Saturday all day; privately operated, 50 pitches and around 25 average traders. Conflicting days mean no automated recurrence until manager confirmation. Historical pitch count/hours are not current. |
| Ealing Farmers' Market, Leeland Road / The Avenue, West Ealing W13 | London Farmers' Markets says every Saturday 09:00–13:00, established September 2001, and headline says returned to Leeland Road. A 2026 anniversary report and directory identify The Avenue, W13 8PH. | Primary operator confirms weekly recurrence; exact current pitch location is inconsistent across sources. Verify coordinates/entrance and preserve previous location as an alias/history. |
| Ealing Record Fair, Christ the Saviour Parish Church Hall, New Broadway W5 2XA | Organiser describes an almost-monthly collectors' fair with extra December dates, free entry and ~25 tables. Published 2027 dates: 13 Feb, 13 Mar, 24 Apr, 15 May, 12 Jun, 24 Jul, 21 Aug, 18 Sep, 30 Oct, 20 Nov, 11 Dec and 18 Dec. | Direct organiser source. Main page says 10:00–17:00; About page says 09:00–17:00. Preserve date list but flag door time unresolved. Specialist record/vinyl fair, not a general antiques fair. |
| Unity & Diversity Pop-Ups, Hanwell Community Centre, Westcott Crescent W7 1PD | Ealing Culture lists 24 Oct, 21 Nov and 5 Dec 2026, 12:00–16:00, free; each has a different community theme and mix of stalls/services. | Council-backed culture calendar and organiser booking pages. Dated editions verified; do not infer monthly 2027 recurrence. |
| The Wandering Fox Market, South Ealing Cemetery, South Ealing Road W5 4RH | Ealing Culture lists artists, makers and vintage traders, including 31 Oct and 12 Dec 2026 from 11:00. | Dated council culture listings; organiser social account linked. No stable recurrence/end time verified. Market uses Magnolia Lawn, Main Drive and disused chapel. |
| Greenford Quay Street Food Saturdays / seasonal markets, Tillermans Court and Grenan Square UB6 0FP | Venue describes a monthly summer Street Food Saturdays series curated by Trash & Treasure. Venue archive lists a Festive Street Food & Artisan Market on 30 Nov, 12:00–17:00, and other Christmas food/gift editions. | Primary venue evidence. Summer page has no durable annual schedule; create dated instances only when announced. |
| Northfields Night Market, Northfields area | Ealing Culture craft archive lists a curated West London Creatives pop-up on 14 November 2026 from 14:30. | Council calendar discovery lead; venue address and future dates not confirmed in captured listing. Seek organiser confirmation. |
| Northolt monthly indoor table-top market, SKLPC Community Centre and Sports Ground, India Gardens UB5 6RE | Ealing planning committee report (2011) approved continued use for a monthly indoor second-hand table-top sale, maximum 12/year, public hours 08:00–13:00. | Historical planning permission only. No current 2026/27 operator schedule found; do not include as active without fresh confirmation. |
| Greenford Community Market, Greenford High Street / Ruislip Road | Ealing's 2018 Retail and Town Centres Study describes a monthly event on the last Saturday, 11:00–16:00, near Greggs and Iceland. | Historical council-commissioned study; current operation not verified. Dormant discovery lead, not live recurrence. |

Sources: [Acton Market](https://www.actonmarket.co.uk/); [Ealing Council — Southall](https://www.ealing.gov.uk/info/201143/tourism/95/southall); [Ealing Council Markets Strategy 2014–19](https://ealing.moderngov.co.uk/Data/Cabinet/201406171900/Agenda/Item%2021%20-%20Appendix%201.pdf#page=26); [London Farmers' Markets — Ealing](https://www.lfm.org.uk/markets/ealing/); [Ealing Farmers' Market 25th anniversary report](https://www.ealing.news/food-drink/ealing-farmers-market-celebrates-25th-anniversary/); [Ealing Record Fair](https://ealingrecordfair.com/); [Ealing Record Fair — about](https://ealingrecordfair.com/about); [Ealing Culture — Unity & Diversity](https://ealingculture.org/event/unity-diversity-spring-pop-ups/); [The Wandering Fox Market](https://ealingculture.org/whatson/the-wandering-fox-market-3/); [Greenford Quay — Street Food Saturdays](https://www.greenfordquay.com/community/street-food-saturdays-a-slice-of-fun); [Greenford Quay — Festive Market](https://www.greenfordquay.com/events/festive-street-food-artisan-market/); [Ealing Culture craft listings](https://ealingculture.org/whatson/category/craft/list/?tribe-bar-date=2026-11-14); [Northolt table-top planning report](https://www.ealing.moderngov.co.uk/Data/Planning%20Committee/20110615/Agenda/07%20-%20SKLPC%20Community%20Centre%20%26%20Sports%20Ground%20-%20Report.pdf#page=1); [Ealing Retail and Town Centres Study](https://www.ealing.gov.uk/download/downloads/id/17372/retail_needs_update_-_boroughwide_review_reduced_size_file.pdf#page=37).

### Dated markets, fairs and community events

| Event / programme | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Your Acton Maker's Market, Churchfield Road W3 6AY | Acton BID lists 2026 editions 18 Apr, 20 Jun, 19 Sep and 12 Dec, 10:00–16:30, free, 40+ independent traders. | Primary BID source. Dated editions, not an evergreen recurrence. |
| Pitzhanger Duck Pond Market, Pitzhanger Manor & Gallery, Ealing Green W5 5EQ | Venue confirms 26 Apr 2026, 10:00–16:00, free; makers, crafts, vintage and street food. | Primary venue source for one edition only; do not infer regular recurrence. |
| Ealing Broadway Christmas Food Market, Town Square, Ealing Broadway Centre W5 5JY | Opened 28 Nov 2026 and runs until Christmas Eve, with street-food stalls, covered seating, daily 16:00 artificial snow and community performances/cabin on selected dates. | Seasonal multi-day installation, reported by local news; obtain direct centre page for future editions. |
| Hanwell Methodist Church Winter Craft Market, Church Road W7 1DJ | Seventh edition on 21 Nov 2026, 10:00–15:00, free, 29 stallholders; crafts, jewellery, food and refreshments. | Local community report and event directory; direct church confirmation not located. Do not auto-create 2027 date. |
| St Thomas the Apostle Christmas Fair, Boston Road, Hanwell | Community report lists 28 Nov 2026, 13:00–16:00, £1 entry, under-11s free. | Dated church/community fair; no 2027 announcement. |
| Holy Cross Church Christmas Market, Ferrymead Gardens, Greenford UB6 | Ealing Council Greenford Town Team lists 22 Nov 2026, 11:00–15:00. | Council town-team listing; one dated community market. |
| W3 Winter Fair, North Acton Pavilion / North Acton Playing Fields | 5 Dec 2026, 13:00–16:00, free, with stalls, food, cakes and entertainment. | Local event roundup; seek primary venue/organiser confirmation before treating as verified event data. |
| North Acton Square food/craft markets and Summer Sessions, Victoria Road W3 | Ealing reporting and Mayor of London's Summer Streets programme confirm funded summer 2026 curated food/craft markets by Standard Markets plus DJ/live-music sessions, ending August 2026. | GLA programme plus local reporting; 2026 seasonal programme only, no 2027 continuation confirmed. |

Sources: [Your Acton BID — Maker's Market](https://www.youractonbid.co.uk/your-acton-makers-market/); [Pitzhanger — Duck Pond Market](https://www.pitzhanger.org.uk/whatson/duck-pond-market/); [Ealing Broadway Christmas food market](https://www.ealing.news/business/christmas-food-market-returns-to-ealing-broadway-shopping-centre/); [Hanwell community reports](https://hanwell.org.uk/news/?topic=education); [Hanwell Winter Craft Market listing](https://www.stallfinder.com/event/7th-winter-craft-market-hanwell-london-w7/262862/); [Greenford Town Team activities](https://dosomethinggood.ealing.gov.uk/your-voice-your-town/greenford-town-team-meetings-activities/); [Christmas in Ealing 2026 roundup](https://www.jauntout.com/christmas/ealing/); [Mayor of London — Summer Streets 2026](https://www.london.gov.uk/programmes-strategies/arts-and-culture/supporting-london-night/summer-streets-fund/summer-streets-fund-projects); [North Acton Square summer events](https://www.ealing.news/news/north-acton-square-to-host-summer-events/).

### Borough-specific findings and data implications

1. Acton has two distinct layers: a standing weekday market and a separately organised Maker's Market street event.
2. Ealing Farmers' Market requires venue-history handling: the organiser's page says Leeland Road, while 2026 coverage and a directory say The Avenue. Verify the current pitch coordinates and retain the former location as history/alias.
3. Southall Market has conflicting council schedules; direct manager confirmation is required before recurrence generation.
4. Ealing Record Fair has 12 published 2027 dates, but organiser pages disagree on opening time.
5. Hanwell's small community markets are exposed through local journalism and Ealing Culture rather than a single market directory.
6. Greenford Quay has recurring summer and seasonal activity, but no verified permanent weekly market. Old Greenford Community Market and Northolt table-top sale are historical leads only.
7. Northolt and Perivale remain thinly evidenced. No current standing market was confirmed in Perivale or Northolt; the 2011 table-top planning permission is not evidence of present operation.
8. Ealing Culture is a useful discovery index across the borough's towns, but individual listings still need organiser/date/venue verification.

### Ealing residual research gaps

- Reconcile Southall Market's current days with its market manager.
- Confirm Ealing Farmers' Market exact pitch location and Record Fair opening time.
- Verify whether Dickens Yard has an actual weekly artisan market; current evidence found was a visitor-guide claim, not a current organiser calendar.
- Confirm Northfields Night Market venue and future dates with West London Creatives.
- Recheck Greenford Quay 2027 summer and Christmas programmes when published.
- Ask the Northolt SKLPC venue whether the monthly table-top sale remains active.
- Revisit Perivale, Greenford and Northolt community venues, schools, churches and town teams as 2027 calendars emerge.


## 23. Dedicated borough sweep: Southwark

Research checked 30 November 2026. Southwark's council market pages provide a useful split between council-run markets and private/community-run markets. The current council-run index names Deal Porter Square, East Street, North Cross Road, Peckham trading and The Blue Market; the private/community index names Bermondsey Square Antiques Market, Borough Market and Maltby Street Market. The wider 2017 markets policy and older Food Act schedule expose additional licensed locations, but these older lists must not be mistaken for current public-facing weekly markets.

### Council-run markets and street-trading locations

| Market / location | Evidence and schedule | Confidence and caveats |
|---|---|---|
| East Street Market, Walworth SE17 1EL | Council confirms Tue–Fri 08:00–17:00, Saturday 08:00–18:30, Sunday 08:00–16:00; closed Monday. | Current council visitor schedule. Market includes fresh produce, clothing, household goods and other general-market stalls. |
| North Cross Road Market, East Dulwich SE22 9ET | Council confirms Saturday 08:00–17:00. | Current council visitor schedule; mixed food, coffee, handmade jewellery, vintage clothing and crafts. |
| The Blue Market, Market Place, Southwark Park Road SE16 3UQ | Council says Monday–Saturday 09:00–17:00, closed Sunday. Its own market website instead advertises Wednesday–Saturday 10:00–17:00. | Material council/operator discrepancy. Keep both claims with source dates; do not generate a single schedule until council market team confirms the public trading programme. |
| Deal Porter Square, 21 Surrey Quays Road SE16 7AR | Council says open every day 10:00–20:00, with street food, coffee, pastries, crepes and produce. | Council visitor page last updated 15 October 2024; current listing remains on the council market index. Recheck before 2027 recurrence. |
| Peckham Rye Lane satellite markets | Council identifies Choumert Road, Atwell Road, Parkstone Road, Moncrieff Place and Elm Grove/Blenheim Grove as separate market/trading locations, with distinct trader mixes. | Current council market page confirms the locations and commodity mix, but not public opening hours. Keep as separate market-location records with schedule unknown rather than assigning a blanket Rye Lane schedule. |
| Camberwell Market / Camberwell Green Farmers' Market, SE5 7AN | Council says every Saturday 10:00–15:00; organiser Urban Farmers' Market confirms the same weekly schedule and identifies farmers' produce, street food, crafts and vintage stalls. | Strong council and operator corroboration. Council's page describes it as street food/arts/crafts; operator's title uses farmers' market. Treat as one market with multiple categories, not duplicate entities. |
| Additional historic licensed sites: Choumert Road, Highshore Road, London Bridge Approach, Parkstone Road, Albion Street, Blackwood Street Flower Market, Westmoreland Road, Atwell Road, Peckham Square and Dawes Street | Older Food Act schedule and 2017 council markets policy list these as council-operated/licensed weekly market locations. | Historic inventory leads. Some overlap with current Peckham trading page; others do not appear in the current public market index. Do not mark as active recurring markets without current operator/market-team confirmation. |

Sources: [Southwark Council — council-run markets](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets); [East Street Market](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/east-street); [North Cross Road Market](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/north-cross-road); [The Blue Market — council](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets/blue-market); [The Blue Market — operator](https://thebluemarket.co.uk/); [Deal Porter Square](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/deal-porter-square); [Peckham trading](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/peckham-trading); [Camberwell Market — council](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets/camberwell); [Urban Farmers' Market — Camberwell](https://www.urban-farmers-market.co.uk/); [Southwark Markets Policy](https://www.southwark.gov.uk/sites/default/files/2025-03/Southwark%20markets%20policy%20June%202017.pdf#page=4); [Southwark historic Food Act Markets Schedule](https://moderngov.southwark.gov.uk/documents/s50495/Appendix%20A.pdf#page=1).

### Private and community-run markets

| Market / programme | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Borough Market, 8 Southwark Street SE1 1TL | Official operator's festive schedule for late 2026: Mon–Fri 10:00–17:00, Saturday 09:00–17:00, Sunday 10:00–16:00; closed Christmas Day, Boxing Day, 27 Dec and New Year's Day. Normal hours resume 2 Jan 2027. | Primary operator schedule; festive hours are date-bounded exceptions. Use normal-hours page for evergreen schedule and holiday page for overrides. |
| Maltby Street Market, 41 Maltby Street SE1 3PA | Southwark Council confirms Saturday 09:00–16:00 and Sunday 11:00–16:00; closed Monday–Friday. | Council visitor schedule. This is the food/produce market; keep separate from Go East vintage/makers market held alongside it. |
| Go East at Maltby Street, Ropewalk / Maltby Street SE1 3PA | Southwark Council event listing describes a free weekly vintage and makers market: Saturday 10:00–17:00 and Sunday 11:00–16:00. Its dated event records include weekends through December 2026 and multiple weekends Sep–Oct 2027. | Council-hosted contributed event with explicit recurrence and future dated instances. Separate from the food market despite shared location; organiser's event page says "every weekend". |
| Bermondsey Square Antiques Market, Long Lane / Bermondsey Square SE1 | Southwark Council confirms every Friday 06:00–14:00; its event listing includes 2027 dates from January onward and a July schedule, 07:00–14:00. | Council schedule page and council-hosted event listing broadly corroborate Friday recurrence, but address labels and start time differ (06:00 vs 07:00). Preserve this discrepancy; exact entrance/footprint also needs coordinate validation. |
| Peckham Salvage Yard / Big South London Flea, Unit 8, Copeland Park, 133 Copeland Road SE15 3SN | Copeland Park identifies Peckham Salvage Yard as a flea/vintage market with 60+ traders. Antiques Fair Map and Tarp list selected-weekend events, with next dates 16–17 January 2027, around 10:00/11:00–17:00. | Venue source confirms event identity; exact 2027 dates/times are secondary market-directory captures attributed to organiser. Keep selected-date editions, not weekly recurrence. |
| Pexmas Festive Market, Copeland Park / Unit 8, Peckham SE15 | Copeland Park's current events calendar lists its annual small-business festive market on 5–6 December 2026, 11:00–18:00. | Primary venue event listing; dated annual seasonal event. |
| DIY Christmas Art Market, Copeland Park Unit 8 | Venue lists 12 December 2026, 11:00–17:00. | Primary venue event listing; separate artist-led event from Pexmas and the ceramics market. |
| Christmas Independent Ceramics Market, Copeland Park Unit 8 | Venue lists 13 December 2026, 11:00–17:00. | Primary venue event listing; separate specialist market. |
| So Last Century Christmas Vintage Market, Dulwich Picture Gallery, College Road SE21 7AD | Organiser and gallery confirm 5–6 December 2026, 10:00–17:00, free ticketed entry; around 20–30 vintage traders across indoor and outdoor spaces. | Primary organiser and venue sources. A dated seasonal fair, not a weekly recurrence. |
| Norwegian Church Christmas Fair, 1 Albion Street, Rotherhithe SE16 7JB | 2026 directory listings show 20–22 November, with Friday 12:00–19:00, Saturday 11:00–18:00 and Sunday 11:00–17:00; Nordic food, gifts and crafts. | Secondary listing checked against church sources by publisher; exact 2026 hours should be reconfirmed from church archive before inclusion as verified. Annual seasonal fair likely, but no automatic 2027 instance. |
| Finnish Church Christmas Fair, 33 Albion Street, Rotherhithe SE16 7HZ | 2026 listings show 27–29 November and 4–6 December, with Nordic food, crafts and gifts. | Seasonal church fair. Captured schedule is from a specialist Christmas directory; obtain direct organiser confirmation for future dates/hours. |
| Dulwich Village Christmas Market, Crown & Greyhound | Local 2026 guide lists a free Christmas market on 3 December 2026, 18:00–21:00. | Dated local community listing; direct venue confirmation needed before treating as a confirmed market record. |
| Scandinavian fairs at Albion Square / Rotherhithe | Southwark Council's new-market-sites page says Albion Square hosts bi-annual Scandinavian fairs attracting thousands of visitors. | Council confirms the event tradition, but current 2026/27 dates and exact organiser programme need confirmation. Treat as an annual/biannual event lead, not a fixed recurrence. |

Sources: [Southwark private/community market directory](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets); [Borough Market — visit and opening times](https://boroughmarket.org.uk/visit-us/); [Borough Market — festive opening times 2026](https://boroughmarket.org.uk/events/bank-holiday-opening-times/); [Maltby Street Market](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets/maltby-street); [Go East at Maltby Street](https://www.southwark.gov.uk/southwark-presents/go-east-maltby-street-market); [Bermondsey Square Antiques Market](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets/bermondsey); [Bermondsey Antique Market event listing](https://www.southwark.gov.uk/southwark-presents/bermondsey-antique-market); [Copeland Park events](https://www.copelandpark.com/events/?_event_type=market); [Peckham Salvage Yard](https://www.copelandpark.com/events/19924/peckham-salvage-yard-13/); [Big South London Flea](https://antiquesfairmap.co.uk/sale/big-south-london-flea/); [So Last Century — Dulwich Christmas Vintage Market](https://www.solastcenturyfair.co.uk/next-events/dulwich-picture-gallery-2025-december-lspsp); [Dulwich Picture Gallery calendar](https://www.dulwichpicturegallery.org.uk/whats-on/calendar/); [Southwark new market sites — Albion Square](https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/new-sites-markets-southwark); [Norwegian Church Christmas Fair listing](https://londonforcheap.co.uk/london-christmas-markets/?market=norwegian-church-christmas-fair); [Finnish Church Christmas Fair listing](https://londonforcheap.co.uk/london-christmas-markets/?market=finnish-church-christmas-fair).

### Southwark findings and data implications

1. **The council's market index is a strong starting point but not the whole inventory.** Its council-run and private/community-run categories expose distinct operator models; the older policy and Food Act schedule reveal additional locations but must be temporally qualified.
2. **The Blue Market has an unresolved hours conflict.** Council lists Monday–Saturday 09:00–17:00; operator advertises Wednesday–Saturday 10:00–17:00. This should remain a source conflict until resolved.
3. **Maltby Street hosts two distinct market experiences.** The food/produce market and Go East vintage/makers market have different categories and schedules, despite sharing the same street/venue footprint.
4. **Bermondsey antiques market schedule has a start-time discrepancy.** Council market page says 06:00, while council-hosted event instances show 07:00. Do not suppress this difference.
5. **Peckham has a cluster of specialist one-off/selected-weekend events.** Copeland Park's own calendar surfaces Pexmas, DIY Christmas Art Market, ceramics, poster fairs and salvage/vintage events that would be missed by street-market-only research.
6. **Camberwell Market is one multi-category weekly market.** The council and operator describe the same Saturday programme using slightly different labels; avoid duplicate farmer/craft/street-food records.
7. **The borough's legacy schedule contains more named pitches than the current visitor index.** Keep historic locations such as Westmoreland Road, Blackwood Street, Highshore Road and London Bridge Approach as leads until the council confirms whether they still host public markets.
8. **Rotherhithe's Nordic church fairs and Albion Square programme are seasonal discovery leads.** Dates are not evergreen; require each year's direct organiser announcement.

### Southwark residual research gaps

- Ask Southwark Markets Team to reconcile The Blue Market hours and confirm which historic Food Act sites remain active.
- Confirm the current public trading schedules for Peckham satellite markets and whether Choumert Road/Highshore Road operate as distinct market sessions.
- Verify Deal Porter Square's current hours, given the council page's 2024 last-updated date.
- Confirm Go East's full 2027 calendar and reconcile its event-list date set with the generic every-weekend statement.
- Confirm Bermondsey antiques market start time and venue boundary with BAM 2021 Ltd.
- Seek direct church/organiser 2027 dates for the Norwegian and Finnish fairs and Albion Square Scandinavian programme.
- Continue discovering community/school/church fairs in Nunhead, Dulwich, Camberwell, Peckham, Rotherhithe and Surrey Docks as 2027 programmes are published.


## 24. Dedicated administrative-area sweep: City of London

Research checked 30 November 2026. This section treats the City of London as a separate administrative area, not a 33rd London borough. It distinguishes markets physically inside the Square Mile from wholesale markets operated by the City Corporation but physically located in other boroughs.

### Markets physically within the Square Mile

| Market / programme | Evidence and schedule | Confidence and caveats |
|---|---|---|
| Middlesex Street / Petticoat Lane Sunday Market, EC3A/E1 boundary | Aldgate Connect BID's current Petticoat Lane site says the full market operates Sunday 09:00–15:00 across Middlesex Street (City of London) and Wentworth Street (Tower Hamlets). The City Corporation's street-trading page says Middlesex Street is the only location within the Square Mile with permanent market stalls; it has a waiting list for pitches. | Strong operator/BID and licensing evidence. This is one cross-boundary market with two physical borough footprints; model the market once, with separately geocoded trading areas/segments and the relevant borough on each. Do not assign all of Petticoat Lane to the City. City policy historically specifies the Middlesex Street licensed area Sunday 09:00–14:00, while BID's visitor schedule gives 09:00–15:00 for the full cross-boundary market; retain this boundary/schedule distinction. |
| Leadenhall Market — SoLo Craft Fair | 2026 programme lists selected Saturdays from 11 April through 12 December, generally every other Saturday, 12:00–17:00. Published dates include 11 Apr, 9 May, 13 Jun, 11 Jul, 8 Aug, 12 Sep, 10 Oct, 14 Nov and 12 Dec. | Dated 2026 programme reported by Time Out and Visit London; use the individual dated editions, not a permanent weekly recurrence. Await 2027 organiser/venue schedule. |
| Leadenhall Market — Vintage Furniture & Flea Market | 2026 programme lists selected Sundays: 19 Apr, 31 May, 28 Jun, 26 Jul, 30 Aug, 27 Sep and 25 Oct, 12:00–17:00. City Family Information Service has a dated 29 Nov listing, also 12:00–17:00, describing it as the last Sunday of the month. | Strong City-hosted listing plus published 2026 programme. Note programme sources differ on whether 29 Nov is included in the 2026 main date list; retain the explicit dated City listing. No 2027 schedule verified. |
| Leadenhall Market — Christmas Lights Switch-On | City-hosted event listing confirms Thursday 19 November 2026, celebrations from 17:15 and lights switch-on at 18:00. | Primary City event listing. Annual seasonal event, but do not generate 2027 date until announced. |
| Leadenhall Market — Halloween programme | City Family Information Service lists October 2026 installations, tours and workshops, including SoLo Craft Fair workshops on 5, 19 and 23 October. | Primary City-hosted event page; multiple programme components should be separate dated events where the calendar includes workshops. |
| Guildhall Christmas Market / Guildhall Yard events | Stallday currently indexes a seasonal Guildhall Christmas Market at Guildhall Art Gallery, Guildhall Yard, with no next dates announced. City planning policy references a Guildhall Yard Lunch Market as an example of temporary street-food/pop-up activity, but the cited policy is not proof of a currently operating weekly lunch market. | Discovery lead only. No current official 2026/27 market date schedule verified. Keep as an unconfirmed seasonal listing; do not generate a weekly Guildhall Yard Lunch Market recurrence. |
| Carter Lane / Cloth Fair / Paternoster Square event-market leads | City Corporation's historic Bartholomew Fair programme used pop-up food/market-place activity at several City locations, including Carter Lane, Cloth Fair, Paternoster Square and Middlesex Street. Current street-trading policy says permanent street trading is generally prohibited outside Middlesex Street, though temporary licences may be granted for City events. | Historical/event-led evidence, not current recurring market evidence. Carter Lane should remain a possible licensed event location, not a market entity with assumed recurrence. |

Sources: [Aldgate Connect BID — Petticoat Lane FAQs](https://petticoatlane.london/frequently-asked-questions/); [City of London — street trading](https://www.cityoflondon.gov.uk/services/licensing/street-trading); [City Plan 2036 policy on temporary markets and Guildhall Yard Lunch Market](https://democracy.cityoflondon.gov.uk/documents/s127528/Clean%20Draft%20Plan%2031-12%20Cmtee%20version.pdf#page=82); [Leadenhall Market 2026 market programme — Time Out](https://www.timeout.com/london/news/leadenhall-market-has-announced-its-full-list-of-markets-and-dates-for-2026-031926); [Leadenhall Vintage Furniture & Flea Market — OneCity](https://onecitylondon.com/event/leadenhall-market-series-of-pop-up-weekend-markets/); [City Family Information Service — Leadenhall Vintage Furniture & Flea Market, 29 November](https://www.localoffer.cityoflondon.gov.uk/whats-on/the-vintage-furniture-flea-market-at-leadenhall-market-4); [City Family Information Service — Leadenhall Christmas Lights Switch-On](https://www.fis.cityoflondon.gov.uk/whats-on/christmas-lights-switch-on-2026-at-leadenhall-market); [City Family Information Service — Leadenhall Halloween 2026](https://www.localoffer.cityoflondon.gov.uk/whats-on/halloween-at-leadenhall-market-2026); [Stallday — London market directory](https://stallday.co.uk/markets); [City Corporation — historic Bartholomew Fair programme](https://news.cityoflondon.gov.uk/revealed-city-of-londons-biggest-ever-outdoor-fair-with-vertical-dancers-immersive-theatre-and-street-sideshows/).

### Wholesale markets operated by the City Corporation outside the Square Mile

| Market | Physical location and schedule | Status / data treatment |
|---|---|---|
| Smithfield Market, East Market Building EC1A 9PQ | Physically in the City of London. Official visitor hours Monday–Friday 02:00–08:00; closed weekends and bank holidays. The Corporation says most stalls operate 03:00–09:00 and the market officially closes at midday. | Current primary operator source. Maintain as a wholesale market and preserve official site hours separately from typical trader activity. |
| Billingsgate Market, Trafalgar Way, Poplar E14 5ST | Physically in Poplar, London Borough of Tower Hamlets. Official hours Tuesday–Saturday 04:00–08:30; closed Sunday/Monday and bank holidays, with specific Christmas 2026/New Year 2027 exceptions published. | City Corporation-operated, but not a City of London geographical venue. Keep it in Tower Hamlets' physical inventory and tag the City Corporation as operator. Holiday schedule must override normal weekly hours. |
| New Spitalfields Market, 1 Sherrin Road, Leyton E10 5SQ | Physically in Leyton, London Borough of Waltham Forest. Wholesale customer hours midnight–11:00 Monday–Saturday; closed Sundays and bank holidays except Good Friday. | City Corporation-operated but not a City of London geographical venue. Wholesale-only bulk-purchase environment; access rules include vehicle exit fees, no under-12s, and hi-vis requirements. Keep it geographically in Waltham Forest. |
| New Smithfield / New Billingsgate proposal, Albert Island, Royal Docks | Proposed co-location site in Newham. City Corporation announced Albert Island as preferred site on 3 December 2025. Relocation remains conditional on the City of London (Markets) Bill and Newham planning permission; the Corporation says traders remain at current sites until at least 2028. | Do not create operational market instances at Albert Island. Track as a proposed successor site/status record linked to Smithfield and Billingsgate, not as a current market. |

Sources: [Smithfield visitor information](https://www.cityoflondon.gov.uk/supporting-businesses/wholesale-markets/smithfield-market/how-to-find-smithfield-market); [Billingsgate visitor information and 2026/27 holiday hours](https://www.cityoflondon.gov.uk/supporting-businesses/wholesale-markets/billingsgate-market/find-billingsgate-market); [City Corporation — future of Smithfield and Billingsgate](https://www.cityoflondon.gov.uk/supporting-businesses/wholesale-markets/smithfield-market/the-future-of-smithfield-and-billingsgate-markets); [New Spitalfields visitor information](https://www.cityoflondon.gov.uk/supporting-businesses/wholesale-markets/new-spitalfields-market/visit-new-spitalfields-market); [New Spitalfields — market profile](https://www.cityoflondon.gov.uk/supporting-businesses/wholesale-markets/new-spitalfields-market/about-new-spitalfields-market); [Mayor of London — Albert Island Food Markets Budget decision, 18 March 2026](https://www.london.gov.uk/md3470-albert-island-food-markets-budget).

### City of London findings and data implications

1. **The Square Mile's permanent street-market inventory is unusually constrained.** The City Corporation says Middlesex Street is its only public-street market-stall location; other street trading needs temporary event licensing.
2. **Petticoat Lane is a cross-boundary market.** The City portion on Middlesex Street and Tower Hamlets portion on Wentworth Street must be represented as one market with separate location segments, borough attribution and potentially different licensed hours.
3. **Leadenhall is a significant weekend market programme, not just a covered retail arcade.** SoLo Craft Fair and the Vintage Furniture & Flea Market are separate programmes with distinct dated schedules. Keep their 2026 dates as historical/dated instances and wait for 2027 announcements.
4. **Guildhall and Carter Lane must not be overclaimed.** Historic planning and event references establish that temporary food markets and pop-ups have occurred, but do not establish a currently recurring market. The Guildhall Christmas Market has no next date announced in the current directory capture.
5. **The wholesale-market operator is not the venue borough.** Billingsgate belongs geographically to Tower Hamlets; New Spitalfields belongs geographically to Waltham Forest. The City Corporation operator relationship should be a separate field.
6. **Relocation must be represented as a conditional succession.** Albert Island is a preferred site, not an operating venue. Preserve the existing Smithfield/Billingsgate locations and schedules until legal, planning, build and actual trading transitions are confirmed.
7. **Smithfield area redevelopment may generate new event discovery opportunities.** Public-realm works around the London Museum are underway; these should be monitored as potential event-space changes, not assumed markets.

### City of London residual research gaps

- Obtain direct Leadenhall Market/SoLo Craft Fair 2027 programme and distinguish market dates from workshops and installations.
- Confirm whether the 29 November 2026 Leadenhall Vintage Furniture & Flea Market was an additional date or a continuation beyond the main 2026 programme list.
- Seek City Corporation confirmation on whether Guildhall Yard Lunch Market has any current operating dates and whether the Guildhall Christmas Market will return in 2027.
- Check temporary street-trading/event licences for Carter Lane, Cloth Fair and Paternoster Square only when dated City event programmes are published.
- Monitor the parliamentary progress of the City of London (Markets) Bill, Newham planning permission and Albert Island development milestones; update market status only when the transition is formally confirmed.
- Keep the City of London distinct from Tower Hamlets and Waltham Forest in all map, filter and borough counts, while retaining City Corporation operator relationships.


## 25. Second-pass specialist discovery audit: antiques, flea, vintage and car-boot events

**Research checked:** 30 November 2026. This pass prioritises specialist fairs and flea/car-boot events that are easy to miss in council street-market directories. Organiser-published schedules are preferred; venue listings and specialist directories are retained as corroboration or discovery leads. Selected-date events must not be converted into weekly recurrence.

### Stronger organiser / venue evidence

| Market / event | Location and published schedule | Evidence assessment and implementation note |
|---|---|---|
| Crook Log Antique & Collectors Fair | Crook Log Leisure Centre, Brampton Road, Bexleyheath DA7 4HH. Haddon Events publishes 10 Jan, 7 Mar, 9 May and 3 Oct 2027. The fair is indoors, with up to 140 stalls; public hours 10:00–16:00 and early trade from 09:00 are shown on fair listings. | **High confidence for identity and four 2027 dates:** organiser's 2026/27 date page names the 10 January event; Antiques Atlas lists the full four-date series and venue details. The user had previously identified this fair as a coverage gap. Do not infer monthly recurrence from four dates. |
| Chiswick Car Boot Sale | Chiswick School, Staveley Road, London W4 3UN. Organiser says first Sunday of each month except January; buyer opening 06:30–12:30. Published upcoming dates include 6 Dec 2026, 7 Feb, 7 Mar and 4 Apr 2027. | **High confidence:** direct organiser page. Store as a recurring series with explicit January exception, while retaining dated instances and a cancellation/weather check warning. |
| Hackney Flea Market | Stoke Newington Church Street, N16 0AS. Organiser lists selected weekends, including 9–10 Jan, 13–14 Feb, 13–14 Mar, 8–9 May, 12–13 Jun, 11–12 Sep, 16–17 Oct and 27–28 Nov 2027. Usual listed hours 10:00–17:00. | **High confidence for dates as displayed on organiser calendar, with a source anomaly:** the page's 7 March Giant London Flea record has a malformed end date (7 February). Do not import that malformed event instance; seek corrected organiser confirmation. Hackney Flea itself is selected-weekend, not weekly. |
| The Giant London Flea | Queen Elizabeth Olympic Park multi-storey car park, 3 Lesney Avenue, London E15 2GZ. Organiser calendar lists 3 Jan and 7 Feb 2027, 10:00–17:00; 7 March listing has a date-field error described above. | **High confidence for 3 Jan and 7 Feb:** organiser calendar plus the 3 January ticket page. Do not create 7 March until the organiser corrects the malformed end date. The organiser describes a large indoor flea market; the ticket page states 150+ traders. |
| Under The Flyover Flea | Sussex Place / beneath Hammersmith Flyover, W6 9PJ. Hackney Flea Market's calendar lists 1 May, 19 Jun and 18 Sep 2027, 10:00–17:00. | **Good organiser evidence:** the organiser's calendar and ticket page describe a specialist flea market beneath the Hammersmith Flyover with 100+ traders and natural shelter. Selected dates, not weekly recurrence. Verify precise pin/entrance because the listing uses a broad venue label. |
| Flea London at Hackney Bridge | Hackney Bridge, Queen Elizabeth Olympic Park. Venue page advertises the market every Saturday and Sunday from 1 Nov 2026 to 28 Mar 2027, with additional Christmas editions 5–6, 12–13 and 19–20 Dec. | **High confidence for the advertised run:** primary Queen Elizabeth Olympic Park venue listing. Model the dated operating period and weekend recurrence separately from the special Christmas market programme; do not extend recurrence beyond 28 March 2027 without a new announcement. |
| So Last Century — London vintage fairs | Organiser's 2027 calendar includes New Cross (Goldsmiths) 7 Mar; Beckenham Place Mansion 29 Mar, 3 May, 31 May, 18 Jul and 30 Aug; Dulwich Picture Gallery 20 Jun; and St Dunstan's College, Catford, 16–17 Oct. | **High confidence for dates as published by organiser.** The organiser says it runs 12–18 pop-ups a year across Beckenham, Catford, New Cross and Dulwich. These are separately dated fairs, not a weekly market. The organiser's trader page is the most detailed schedule source; individual event pages may supply times closer to each date. |
| Judy's vintage markets | Official London markets page lists East London at The Art Pavilion, Mile End Park on 17 Jan 2027 (11:00–15:30); Hampstead at St Jude's on the Hill on 23 Jan (10:30–15:30); Crouch End at Hornsey Town Hall on 31 Jan (10:30–15:30); and Blackheath Halls on 13 Feb (11:00–15:30). | **High confidence for the listed dated editions:** organiser page. The dates span Tower Hamlets, Barnet, Haringey and Greenwich; classify each edition by actual venue borough rather than treating Judy's as one fixed-location market. |
| Walthamstow Flea Market | Big Penny Social, 1 Priestley Way, Walthamstow E17 6AL. Hackney Flea Market lists a 3 Oct 2027 edition, 11:00–17:00; the organiser describes a selected-date event with 60+ vintage traders. | **Organiser evidence for 3 Oct 2027:** include as a dated event. The official calendar does not show a regular monthly recurrence; older 8 Nov 2026 listing is historical, not evidence of a fixed schedule. |

### Discovery leads and unresolved items

| Lead | Current evidence | Treatment |
|---|---|---|
| Trash & Treasure Street Food Night Market, The Brentham Club, W5 | Specialist directory identifies the venue and organiser Trash & Treasure Markets but says no next dates have been announced. | Retain as a monitored lead, not an active recurring event. Seek organiser or Brentham Club confirmation before adding dates. |
| Walthamstow Flea Market beyond 3 Oct 2027 | Directory and organiser records describe selected dates; no reliable weekly schedule. | Never infer monthly cadence from “every couple of months” editorial wording. Use only individually published dates. |
| Additional London vintage/antiques listings in broad directories | Stallday lists further leads including Adams Antiques Fair, Wembley Park, Raynes Park, Sutton, Sydenham, Balham, Battersea, Colliers Wood and Uxbridge. Some have no next dates, some are only directory entries, and some may overlap with existing market entities. | Use for discovery queues only. Validate each named event against its own organiser/venue before creating an operational calendar record. Resolve duplicates and exact borough/address first. |
| Wimbledon Homes & Antiques Fair / Merton Abbey Mills vintage editions | Specialist directory lists selected 2027 dates for Wimbledon Homes & Antiques Fair and earlier So Last Century editions at Merton Abbey Mills. | Keep separate: the antiques fair and the So Last Century vintage market are different event programmes. Current 2027 organiser-level evidence for all dates was not established in this pass; do not upgrade directory-only dates to confirmed. |

### Data and product implications

1. **A specialist market is often a series, not a permanent market.** Model organiser/series, venue and dated event instances separately. This supports markets that tour between boroughs and venues.
2. **Do not infer weekly recurrence from a directory's headline.** Chiswick is a genuine first-Sunday series with a January exception; Hackney Flea, Giant London Flea, Under The Flyover and So Last Century are selected-date programmes.
3. **Preserve organiser schedule defects.** The Hackney Flea Market calendar contains a malformed date range for the 7 March 2027 Giant London Flea entry. Flag for correction rather than silently repairing it.
4. **Venue borough must be derived from the physical venue.** Judy's and So Last Century run multi-venue programmes; the series organiser is not the borough owner.
5. **Car-boot cancellation risk is material.** Chiswick explicitly advises visitors to check current social updates; weather and operational cancellation should be represented as event status updates, not by deleting the recurring series.
6. **Specialist categories need more than a generic “market” label.** Distinguish antiques/collectors, vintage furniture, vintage fashion, flea, car boot, salvage/reclamation and maker/craft events.
7. **Outer-borough discovery must remain open.** Crook Log is a strong Bexley example; Walthamstow, Catford, Beckenham and Wembley are further proof that specialist events extend well beyond central London.

### Sources

- [Haddon Events — 2026/2027 dates](https://www.haddonevents.co.uk/20262027-dates.html)
- [Antiques Atlas — Crook Log venue and published 2027 dates](https://www.antiques-atlas.com/antique_fair/crook_log_leisure_centre_antiques_collectors_fair/af1582)
- [Chiswick Car Boot Sale — organiser schedule and visitor information](https://chiswickcarbootsale.com/)
- [Hackney Flea Market — organiser event calendar](https://hackneyfleamarket.com/)
- [The Giant London Flea — 3 January 2027 event details](https://www.eventbrite.co.uk/e/the-giant-london-flea--tickets-2002795436063)
- [Under The Flyover Flea — 1 May 2027 event details](https://www.eventbrite.co.uk/e/under-the-flyover-flea-tickets-2005386371621)
- [Queen Elizabeth Olympic Park — Flea London at Hackney Bridge](https://www.queenelizabetholympicpark.co.uk/whats-on/flea-london-hackney-bridge)
- [So Last Century — upcoming events](https://www.solastcenturyfair.co.uk/next-events/)
- [So Last Century — trader availability and 2027 dates](https://www.solastcenturyfair.co.uk/traders)
- [Judy's — London vintage markets](https://judysvintagefair.com/vintage-markets-london)
- [Stallday — London vintage, antiques and flea market discovery index](https://stallday.co.uk/vintage-markets)
- [Antiques Fair Map — London market and fair directory](https://antiquesfairmap.co.uk/area/london/)
- [Visit London — Walthamstow Flea Market profile](https://www.visitlondon.com/things-to-do/london-areas/walthamstow/things-to-do)

### Next second-pass priorities

- Verify the remaining Stallday leads against organiser and venue pages, especially Adams Antiques Fair, Wembley Park, Sutton, Sydenham, Balham, Battersea, Colliers Wood and Uxbridge.
- Search borough council and venue calendars for school/church/community-centre collectors' fairs and car-boot events, especially in outer boroughs with thin specialist coverage.
- Reconcile every 2027 date with organiser pages and record the exact checked date, not just a directory's “upcoming” label.
- Keep all findings in this research report until the benchmark and data model are reviewed; this pass does not change application code or live calendar data.


## 26. Second-pass verification: additional antiques fairs and car-boot series

**Research checked:** 30 November 2026. This pass follows up the unverified leads in section 25. The distinction between an organiser-published recurrence and a directory's inferred cadence remains important.

### Newly verified organiser schedules

| Market / event | Location and schedule | Evidence assessment and treatment |
|---|---|---|
| Adams Antiques Fair | Lindley Hall, Royal Horticultural Halls, Elverton Street, London SW1P 2PB. Organiser lists 11 dates in 2027: 24 Jan, 28 Feb, 21 Mar, 18 Apr, 16 May, 13 Jun, 4 Jul, 12 Sep, 3 Oct, 7 Nov and 12 Dec. Usual hours 10:00–16:30. | **High confidence:** direct organiser calendar. Although described as monthly, there is no August date; preserve the actual dated instances rather than generate a blind monthly recurrence. This is Westminster, not a Victoria-only generic listing. |
| Wembley Park Antiques & Vintage Market | Canada Lane, off First Way, Wembley HA9 0QA. Organiser/venue page confirms 29 Nov 2026 and the next edition on 4 Apr 2027. Public hours 10:00–15:00; trade entry from 08:00. Indoor/undercover, 250+ dealers described by the venue. | **High confidence:** Wembley Park venue page and dedicated organiser site agree on the 4 April 2027 date and distinguish this Sunday event from the discontinued last-Wednesday antiques market previously run by a different operator. Geographically assign to Brent (HA9), not Harrow; some third-party listings mislabel it. |
| Sydenham Car Boot Sale | Lower level, Girton Road Car Park, 5 Girton Road, London SE26 5DJ. Organiser says every Sunday; sellers usually set up from 09:00 and buyers from 10:00. | **High confidence for weekly Sunday recurrence and location:** direct organiser website. The source does not publish a closing time in the captured visitor information; leave end time unknown rather than copying an aggregator estimate. Confirm operating season and any weather/holiday exceptions. |
| Balham Carboot | Henry Cavendish Primary School, Hydethorpe Road, London SW12 0JA. Organiser says every other Sunday from February through December, 10:00–14:00, rain or shine. | **High confidence for stated recurrence, season and hours:** direct organiser page. The organiser's page labels the next run “February 2027” but does not expose a complete dated 2027 calendar in the captured content. Generate dates only once the organiser's actual sequence/first date is confirmed. Keep distinct from Balham Farmers' Market at the same school/road and from Henry's Artisan & Craft Market. |

### Leads explicitly not promoted to confirmed events

| Lead | Evidence found | Treatment |
|---|---|---|
| Battersea Boot | A car-boot directory gives 401 Battersea Park Road / Dagnall Street, SW11 5AP, but says the next date is being confirmed. | Existing venue/event lead only. Do not infer a Sunday recurrence or publish a date without organiser confirmation. |
| Sutton Car Boot Sale, St Helier Open Space | Specialist car-boot directory reports a seasonal break and no restart date, with buyer entry from 06:00 on Wednesdays when operating. | Seasonal dormant lead; no 2027 dates. Do not show as currently operating or generate Wednesday recurrence until organiser restarts the season. |
| Colliers Wood Vintage Market | Stallday listing says selected dates and no next dates announced. | Discovery lead only; no current recurrence or 2027 date verified. |
| Uxbridge markets | Broad directory has a generic Uxbridge Markets lead without next dates or an identifiable current organiser schedule. | Keep as a borough discovery task; do not create a market entity from the generic label. |

### Important entity and geography checks

1. **Wembley Park's Sunday antiques fair is not the old Wednesday market.** The venue explicitly says the previous last-Wednesday monthly antiques market was run by a different operator and no longer takes place. Old aggregator entries must be retired or marked historical rather than merged with the Sunday series.
2. **Wembley Park is in Brent.** The postcode HA9 and the physical address at Canada Lane/First Way place this event in Brent; a third-party listing categorises it as Harrow. Borough assignment must follow the venue boundary, not the event directory's area tag.
3. **Balham has multiple separate market activities at the same school.** Farmers' market, artisan/craft market and car boot sale need separate event identities, categories, schedules and organiser relationships. Shared venue does not make them duplicates.
4. **A weekly event may still lack an end time.** Sydenham organiser confirms Sunday and buyer start time but does not publish an end time in the inspected visitor information. Keep it unknown.
5. **A monthly label can hide skipped months.** Adams Antiques Fairs publishes 11 Sundays in 2027, with no August date. Use explicit dates or an exception-aware recurrence model.

### Sources

- [Adams Antiques Fairs — official 2026/2027 dates](https://www.adamsantiquesfairs.com/fair-dates)
- [Adams Antiques Fairs — venue and contact](https://www.adamsantiquesfairs.com/contact-us)
- [Wembley Park — Antiques & Vintage Market event page](https://wembleypark.com/whats-on/wembley-park-antiques-vintage-market/)
- [Wembley Park Antiques & Vintage Market — organiser site](https://wembleyantiquesmarket.com/)
- [Sydenham Car Boot Sale — organiser website](https://www.sydenhamcarboot.co.uk/)
- [Balham Carboot — organiser schedule](https://www.balhamcarboot.com/balhamcarboot)
- [Battersea Carboot Sale — current date status](https://carbootdirectory.co.uk/listings/battersea-carboot-sale/)
- [Sutton Car Boot Sale — seasonal status](https://carbootdirectory.co.uk/listings/sutton-car-boot-sale/)
- [Stallday — Colliers Wood Vintage Market](https://stallday.co.uk/markets/vintage-market)

### Next verification queue

- Obtain the actual dated 2027 sequence for Balham Carboot before expanding its fortnightly recurrence.
- Verify Sydenham's seasonal operating period, end time and cancellation policy with the organiser.
- Recheck Sutton after its seasonal break and seek an official 2027 restart announcement.
- Find a named Uxbridge organiser and venue-level market programme, rather than relying on the generic directory label.
- Continue checking independent car boots and antiques fairs in outer boroughs against council, school, leisure-centre and organiser calendars.


## 27. Outer-borough car-boot and charity-sale verification pass

**Research checked:** 30 November 2026. This pass uses current organiser pages where available and explicitly separates confirmed recurring rules from individual 2027 dates that have not yet been published.

### Strong organiser evidence

| Sale | Borough and venue | Published schedule / status | Confidence and handling |
|---|---|---|---|
| Kingsmead School Car Boot Sale | Kingsmead School, 196 Southbury Road, Enfield EN1 1YQ | School says every Saturday throughout the year except Christmas week. Sellers enter 05:30–08:30; buyer opening time is not published. No booking; free buyer entry. | **High confidence:** direct school page. Model weekly Saturday with Christmas-week exclusion and school-event cancellations; do not invent buyer opening time. |
| Bootyfull Car Boot | William Ellis School, Highgate Road, Gospel Oak NW5 1EJ (entrance opposite Croftdown Road), Camden | Every Sunday 11:00–14:00; £1 public entry, under-16s free. Last 2026 sale 13 Dec; first 2027 sale 7 Feb. Winter weather moves the event indoors. | **High confidence:** direct organiser page, including explicit 2027 restart date and seasonal closure. |
| Peckham Carboot | Harris Academy Peckham, 112 Peckham Road, SE15 5DZ, Southwark | Every other Sunday from mid-February to December, 10:00–14:00; organisers publish individual dates and open seller bookings 14 days before each event. | **High confidence for series, venue and hours:** direct organiser site. Current booking page exposes the next dated event, but its page contains a separate Copeland Park collaboration; do not mistake that special edition for the normal school venue. |
| The Friends of Queen Mary's Hospital Car Boot Sale | Queen Mary's Hospital car park, Roehampton Lane, SW15 5PN, Wandsworth | Organiser states second Sunday monthly, March–November, weather permitting; 2026 dated list is published, 09:00–13:00. No 2027 dates published in the checked page. | **High confidence for recurring rule and venue; 2027 instances not yet confirmed.** Charity sale; no booking required. Generate 2027 candidates only as expected recurrence until the organiser posts the new calendar. |
| Hayes Street Farm Boot Fairs | Hayes Lane, Bromley BR2 | Organiser says April–September, normally every two weeks, alternating with Tripes Farm. 2026 dates have finished; the site says next event April 2027 but explicitly says no 2027 dates have yet been approved by licensing. | **High confidence for venue and seasonal pattern; 2027 dates unconfirmed.** Keep dormant until licensed dates are posted. Do not auto-generate dates from the 2026 fortnightly sequence. |
| Tripes Farm Boot Sale | Tripes Farm, Chelsfield Lane, Orpington BR6 7RS, Bromley | Organiser says 14 licensed sales per year; sellers and buyers from 07:00, no official closing time (about six hours expected). Home page says sales return in 2027; no 2027 calendar dates were exposed in this pass. | **High confidence for venue, annual programme and general hours; 2027 dates unannounced.** It is a selected-date series, not a weekly/fortnightly event. |
| Needful Things Antique & Collectors Fair | Oakley House, Bromley Common (A21), BR2 8HA, Bromley | Organiser's own site confirms the fair and venue, but its visible calendar remains 2026. Antiques Atlas lists 10 Jan, 21 Feb, 4 Apr, 9 May, 30–31 May, 29–30 Aug, 17 Oct and 21 Nov 2027; 09:30 early entry, public 10:00–16:00. | **Mixed confidence:** event/venue confirmed by organiser; 2027 dates currently directory-published, not independently confirmed on the organiser's visible schedule. Store as provisional date leads, not confirmed calendar instances. Bank-holiday weekend includes a two-day edition. |
| 1st Upminster Scouts Indoor Boot Sale | Gwillcoo Hall, 25–27 Brookdale Avenue, Upminster RM14 2LT, Havering | Scout-group booking form explicitly offers seller bookings for 5 Dec 2026 and 6 Feb 2027. Independent council-linked listings describe first-Saturday monthly, buyers 10:00–13:00, with outdoor overflow in summer. | **Good but not complete primary confirmation:** direct Scout booking form verifies 6 Feb 2027; the recurrence/hours are supported by the council-linked directory and organiser details. Do not treat 2 Jan as confirmed because it is inferred from a monthly pattern. |
| Hounslow Heath Car Boot Sale | Hounslow Heath Garden Centre, Staines Road, TW4 5DS, Hounslow | Organiser-reported schedule: Thursday, Saturday, Sunday and bank-holiday Monday, 06:00–13:00, last entry noon; outdoor, weather cancellations. | **Strong secondary confirmation of organiser-published schedule:** the direct organiser domain is linked by independent guides, but its page could not be retrieved in this pass. Retain the schedule with a source-access note; check the organiser's own morning cancellation notice before travel. |

### Additional verified recurring series and useful leads

| Sale | Finding | Evidence assessment |
|---|---|---|
| Capital Car Boot | Pimlico Academy, SW1V 3AT, Westminster; every Sunday plus first two Saturdays of each month, with seasonal/holiday closures; indoor and outdoor pitches. | Secondhand London says its October 2026 details were checked against the organiser's own site. Valuable as a central-London comparator; organiser calendar should remain the authoritative date source. |
| Princess May Carboot | Princess May School, Stoke Newington N16 8DF, Hackney; Saturday and Sunday all year, indoor/outdoor. | Same London Car Boot operator as St Augustine's. Current schedule is reported in the October 2026 guide, but the organiser's own date page was not retrieved in this pass. |
| St Augustine's School Car Boot | St Augustine's School, Kilburn Park Road NW6 5SN, Westminster; every Saturday, all year, indoor/outdoor. | Same operator as Princess May; schedule is organiser-checked by Secondhand London. Do not combine the two venues into one event entity. |
| Bootyfull | Also appears in the October 2026 London car-boot guide; its direct organiser page now confirms 7 February 2027 restart. | Use the direct organiser page, not the secondary guide, for operational status. |
| Peckham Carboot special editions | Organiser's booking page advertises a separate indoor collaboration at Unit 08, Copeland Park. | Treat the Copeland Park edition as a separate dated event/venue from the normal Harris Academy series, even though the organiser is the same. |
| Purley Indoor Boot Sale | St Mark's Church Hall, Church Road, Purley CR8 3QQ, Croydon; specialist directory describes a monthly winter Saturday sale, but says 2026 dates were not confirmed. | **Unconfirmed lead only.** No 2027 organiser date verified. |
| Raynes Park Car Boot Sale | Prince Georges Playing Fields, Bushy Road SW20 9EB, Merton; specialist directory says Sundays from mid-April, except antique-fair Sundays, and that the sale returns in spring 2027. | **Directory lead / season return only.** Seek organiser's 2027 dated calendar and confirmation of the exact first Sunday before generating recurrence. |
| Collier Row Bootsale | Whalebone Lane North, Romford, Havering; directory says Sundays in spring to early October and that the 2026 season has closed. | **Directory-only seasonal lead.** No 2027 restart date verified. |
| Willow Farm Car Boot Sale | Rainham RM13 9ED, Havering; directory lists Sunday sales and season through 31 Dec, with next event inferred from schedule. | **Directory listing only in this pass.** Need a direct organiser calendar and confirmed 2027 season dates before treating as active. |

### Data-quality and implementation implications

1. **A recurring rule is not the same as a published dated event.** Kingsmead's Saturday rule is clear, but the school does not publish buyer opening time. Queen Mary's second-Sunday rule is clear, but its 2027 date list is not yet published. Keep recurrence confidence and instance confidence separately.
2. **School venues have exception calendars.** Kingsmead excludes Christmas week and cancels on specified school event days; Chiswick excludes January; Bootyfull has a winter break and indoor weather fallback. Model exceptions/cancellations without deleting the series.
3. **Charity purpose is useful metadata.** Queen Mary's sale is run by the hospital's Friends group; Kingsmead and Upminster Scouts are school/scout fundraising activities. This can support filters and provenance.
4. **A single organiser can operate multiple venue series.** London Car Boot operates Princess May and St Augustine's; each venue has a different physical borough and its own event series.
5. **Temporary venue changes require separate event instances.** Peckham Carboot's Copeland Park collaboration should not silently move the Harris Academy series.
6. **Weather status matters.** Hounslow Heath, Queen Mary's, Hayes Street Farm and Tripes Farm have outdoor/weather-dependent operations. A date may be expected by recurrence but cancelled operationally.
7. **Do not overstate 2027 coverage.** Hayes Street Farm and Tripes Farm say “back in 2027” but do not yet expose dates; Needful Things' 2027 dates currently appear in a specialist directory rather than its own visible calendar.

### Sources

- [Kingsmead School — official car boot information](https://www.kingsmeadschool.org/information/car-boot-sale/)
- [Bootyfull Car Boot — official schedule and 2027 restart](https://www.bootyfullcarboot.com/)
- [Peckham Carboot — official schedule](https://www.peckhamcarboot.com/)
- [Peckham Carboot — official seller booking page and venue details](https://www.peckhamcarboot.com/book-online)
- [Friends of Queen Mary's Hospital — official car boot schedule](https://www.friendsqmh.com/car-boot-sale)
- [Hayes Street Farm Boot Fairs — official schedule and licensing status](https://hayesstreetfarmbootfairs.co.uk/)
- [Tripes Farm — official home and 2027 return notice](https://www.tripesfarm.co.uk/)
- [Tripes Farm — official car boot information](https://www.tripesfarm.co.uk/car-boot-sales)
- [Needful Things — organiser's event site](https://www.needful-things.co.uk/)
- [Antiques Atlas — Needful Things 2027 date list](https://www.antiques-atlas.com/antique_fair/Needful_Things_Antique_Collectors_Fair_Oakley_House/af3553)
- [1st Upminster Scouts — seller booking form with 6 February 2027 date](https://form.jotform.com/260513633059050)
- [Secondhand London — organiser-checked London car boot guide, 25 October 2026](https://secondhandlondon.org/posts/car-boot-sales-london/)
- [Car Boot Directory — Greater London inventory](https://carbootdirectory.co.uk/location/greater-london/)
- [Car Boot Calendar — Hounslow Heath organiser-sourced schedule](https://carbootcalendar.co.uk/boot/hounslow-heath-car-boot-sale/)
- [Saturday & Sunday — London car boot directory and seasonal leads](https://saturdayandsunday.co.uk/car-boot-sales-london/)

### Next research targets

- Verify the organiser's direct Hounslow Heath cancellation/schedule page and identify the operator behind Willow Farm and Collier Row.
- Obtain 2027 dates for Hayes Street Farm, Tripes Farm, Queen Mary's Hospital, Raynes Park and Needful Things from their own organisers.
- Check the Croydon/Purley, Havering, Enfield and Hounslow council event calendars for school-hall and scout-group indoor sales.
- Continue searching for outer-borough church, school and community-centre fairs that do not appear in the mainstream market directories.


## 28. Community-scale makers' markets, seasonal fairs and small-venue discovery

Research checked 30 November 2026. This pass deliberately targets events that are easy to miss in mainstream market directories: curated maker pop-ups in halls, arts-centre fairs, venue-led seasonal events, church/community-centre markets and specialist community formats. A published event date is distinguished from an organiser's annual/seasonal pattern; application listings are not treated as evidence that a trader pitch is booked.

### Strong organiser/venue evidence and published 2027 dates

| Event / series | Physical venue and borough | Verified schedule / status | Evidence and data treatment |
|---|---|---|---|
| Local Makers Market — Abney Public Hall editions | Abney Public Hall, Stoke Newington, Hackney | Sat 6–Sun 7 Feb 2027 (Samples, Seconds & Sale); Sat 20–Sun 21 Nov 2027 (Festive Market); visitor hours 11:00–16:00; free entry. | Organiser's 2027 calendar and venue/location pages. Indoor venue series with separately dated editions. The trader application form explicitly says selection is an application only, not a confirmed pitch. |
| Local Makers Market — Christchurch Hall | Christchurch Hall, Wanstead, Redbridge | Sat 27 Nov 2027, 11:00–16:00; free entry. | Organiser's venue page confirms the single 2027 date and visitor hours. This is distinct from Wanstead's monthly High Street market and from other Christchurch Green events. |
| Local Makers Market — Corner Corner | Corner Corner, Canada Water, Southwark | Sat 3 Apr, 1 May, 5 Jun, 3 Jul, 7 Aug and 4 Sep 2027; 11:00–16:00; free entry. | Organiser's venue page confirms these six dated 2027 editions. Do not infer further monthly dates beyond September. |
| Richmond Craft Fair | Richmond Green, Richmond | Sat 8 May 2027; Grand Marquee on Richmond Green. | Direct organiser site publishes the date and describes a curated collection of arts, crafts, food and design. This is a single confirmed 2027 edition; do not infer an annual recurrence until the organiser publishes it. |
| OSO Arts Centre seasonal fairs | OSO Arts Centre, Old Sorting Office, 49 Station Road, Barnes SW13 0LF, Richmond | Spring Fair Sat 24 Apr 2027 10:00–15:00; Autumn Fair Sat 23 Oct 2027 10:00–15:00; Christmas Fair Fri 3 Dec 2027 15:00–20:00. | Direct venue page now publishes all three 2027 dates, correcting the earlier research note that the spring date was still to be confirmed. Free entry; artisan stalls include arts, crafts, jewellery, homewares, food and drink. |
| Salad Days Market — Corner Corner Sample Sale | Corner Corner, Canada Water SE16 7LL, Southwark | Sat 30–Sun 31 Jan 2027, 11:00–16:00; free entry; organiser advertises 50 brands each day and 20–70% off RRP. | Direct organiser event listing. This is a dated sample-sale edition, not a recurring weekly market. The same venue also hosts a separate Local Makers Market series; keep organiser/series IDs separate. |
| Clapham Vintage & Flea | Omnibus Theatre, Clapham, Lambeth | Organiser homepage announces return Sun 24 Jan 2027 and says it will be a regular event. | Direct organiser homepage, but the page does not yet expose a full 2027 date list or visitor hours. Record the announced first date; do not generate weekly/monthly recurrence until the schedule is published. Keep separate from the Clapham Makers Market series. |
| Go East vintage and makers market | Maltby Street / The Ropewalk, Bermondsey, Southwark | Southwark Council event page describes it as a free weekly weekend market; its dated list includes 16–17 and 23–24 Oct 2027, 11:00–16:00. | Council-hosted event page explicitly says this is a publicly contributed event, not a council event. The recurrence claim and dated instances should be stored separately; the published dates are useful even though the page's date list is not a complete calendar. |
| Sydenham Arts Trail | Sydenham, Lewisham | September 2027; exact dates to be confirmed. | PM Makerspace's own events page confirms a future 2027 trail listing but says dates, venues and participation arrangements remain TBC. This is an arts-trail/community-event lead, not a market instance. |

### Community and specialist leads that should remain unconfirmed or date-pending

| Lead | Borough / venue | What is actually supported | Required next check |
|---|---|---|---|
| Wanstead Market | Wanstead High Street, Redbridge | Local specialist guide says first Sunday monthly, 10:00–16:00 and identifies Ace Events as operator on behalf of Redbridge Council. It explicitly says the 2027 first-Sunday dates are calculated from the rule and are not organiser-confirmed; September can move for the Wanstead Festival. | Obtain the council/organiser's dated 2027 calendar before creating instances. Keep separate from Local Makers Market at Christchurch Hall. |
| Labbaik Events winter markets | Ilford, Redbridge | Organiser site advertises 2026 winter markets at 287 Cranbrook Road and says 2027 dates are coming soon. | Monitor for dated 2027 announcements; do not infer recurrence or exact venue dates. |
| London Metropolitan University Makers Market | Aldgate and Holloway campuses, City of London / Islington; possible off-campus venue | University page confirms 2026 campus/off-campus market days and says applications reopen in 2027. The 2026 dates were marked TBC and no 2027 market dates are yet published. | Monitor the university's 2027 programme. Distinguish student enterprise market from a public recurring market; confirm public access and actual dates. |
| Ealing Festive Fayre | Haven Green Baptist Church, Ealing W5, Ealing | Specialist vendor directory describes a free annual pop-up of West London makers and gives 2027 date as not announced; it attributes the event to Ealing Council, which has not been independently confirmed here. | Treat organiser attribution and annual recurrence as directory-only until council/church or event organiser evidence is found. |
| Honey & Co. Studio Makers' Market | Honey & Co. Studio, Bloomsbury WC1N, Camden | Vendor directory describes an annual free festive makers market, with 2027 date not announced (usually late November). | Find the studio's own announcement before adding a dated 2027 event. |
| Handmade in Highgate Winter Designer/Maker Fair | Highgate Literary and Scientific Institution, N6, Haringey | Vendor directory describes an annual curated designer/maker fair with multiple weekend editions; 2027 dates not announced. | Confirm with the institution/organiser. Do not create multiple dates from the annual description. |
| Friends of Pax Lodge Christmas Bazaar | Pax Lodge, Hampstead NW3, Camden | Vendor directory lists an annual November bazaar, but 2027 date is not announced and details are limited. | Seek direct Friends of Pax Lodge / WAGGGS confirmation. |
| Danish Christmas Fair | Danish YWCA, Maresfield Gardens NW3, Camden | Vendor directory lists an annual late-November fair; 2027 date not announced. | Verify with Danish YWCA before import. |
| Swedish Church Christmas Fair | Swedish Church, Harcourt Street W1H, Westminster | Vendor directory lists an annual mid-November fair; 2027 date not announced. | Verify date and public admission with the church. |
| Not A Phase Market | Signature Brew Blackhorse Road, Waltham Forest | Specialist event listing describes a recurring alternative-maker market and a 7 Feb 2027 date, with further 2027 dates claimed. | Retrieve the organiser's own calendar and verify all editions, access and timings before promotion. Directory listing alone is insufficient. |

### Findings and implementation implications

1. **Community venues are first-class market venues.** Halls, churches, arts centres, schools, university campuses and community spaces can host meaningful markets even when the venue itself is not a permanent market. Store venue and organiser separately from the dated event series.
2. **A series may have only one or a few announced dates.** OSO publishes three annual fairs; Local Makers publishes a defined set of venue-specific dates; Clapham Vintage & Flea announces a 2027 return but not its full calendar. Do not fill gaps using assumed cadence.
3. **Different organisers can use the same venue.** Corner Corner hosts both Local Makers Market and Salad Days Market; these must remain separate event series with their own event categories, dates and source provenance.
4. **A shared place name is not a shared market.** Wanstead High Street Market and Local Makers Market at Christchurch Hall are different markets, operators, venues and schedules.
5. **Venue/operator claims and visitor-facing facts differ.** Trader applications, pitch fees and application deadlines are not visitor opening hours or confirmation that a particular stallholder will attend. The Local Makers application form explicitly disclaims pitch confirmation.
6. **Council event calendars may host third-party events.** Southwark's Go East page says the event is publicly contributed and not a council event. Record the publisher/source host separately from the organiser/operator.
7. **Event trails should not be forced into the market category.** Sydenham Arts Trail is a community arts event with participation details pending; it belongs in the broader neighbourhood-events scope, not automatically in markets.
8. **The research gap is now more about discovering and validating small organisers than finding another general directory.** Local community newsletters, school newsletters, church calendars, venue hire/event pages and organiser social channels are important discovery surfaces. They are leads until the event itself is confirmed.

### Sources

- [Local Makers Market — 2027 calendar](https://localmakers.uk/markets)
- [Local Makers Market — Corner Corner venue and dated programme](https://localmakers.uk/market-locations/corner-corner)
- [Local Makers Market — Christchurch Hall venue and dated programme](https://localmakers.uk/market-locations/wanstead)
- [Local Makers Market — trader application and pitch-status caveat](https://localmakers.uk/apply)
- [Richmond Craft Fair — official 2027 date and event details](https://www.richmondcraftfair.co.uk/)
- [OSO Arts Centre — OSO Fairs and 2027 dates](https://www.osoarts.org.uk/oso-fairs)
- [Salad Days Market — upcoming markets and January 2027 Sample Sale](https://saladdaysmarket.co.uk/events-salad-days-market-south-london)
- [Clapham Makers Market — organiser homepage and Clapham Vintage & Flea announcement](https://www.claphammakersmarket.com/)
- [Southwark Council — Go East at Maltby Street Market](https://www.southwark.gov.uk/southwark-presents/go-east-maltby-street-market)
- [PM Makerspace — Sydenham Arts Trail 2027 listing](https://pmmakerspace.com/events)
- [Made in Wanstead — Wanstead Market guide and explicit 2027 date caveat](https://madeinwanstead.com/posts/wanstead-market)
- [Labbaik Events — official events page](https://www.labbaikevents.com/)
- [London Metropolitan University — Makers Market](https://new-www.londonmet.ac.uk/services-and-facilities/enterprise/programmes/makers-market/)
- [VendorsMap — Ealing Festive Fayre lead](https://vendorsmap.com/events/43503)
- [VendorsMap — Honey & Co. Studio Makers' Market lead](https://vendorsmap.com/events/45474)
- [VendorsMap — Handmade in Highgate lead](https://vendorsmap.com/events/43494)
- [VendorsMap — Friends of Pax Lodge Christmas Bazaar lead](https://vendorsmap.com/events/44957)
- [VendorsMap — Danish Christmas Fair lead](https://vendorsmap.com/events/44992)
- [VendorsMap — Swedish Church Christmas Fair lead](https://vendorsmap.com/events/44991)
- [Not A Phase Market — specialist event listing (date verification still required)](https://ludusguide.com/events/not-a-phase-market-london)

### Next research targets

- Continue the borough-by-borough small-venue sweep using local newsletters, school/community-centre calendars and church event pages, rather than relying on market directories alone.
- Verify the full 2027 calendar and organiser identity for Clapham Vintage & Flea and Not A Phase Market.
- Recheck annual festive fairs in Camden, Haringey, Ealing and Redbridge when their 2027 announcements appear.
- Follow the 2027 announcement pages for Labbaik Events and London Metropolitan University's Makers Market.
- Keep Go East's weekend recurrence and its published dated instances distinct; audit the organiser's own channels for any gaps in Southwark Council's contributed-event listing.


### Specialist book fairs and community fairs: additional dated 2027 pass

Research checked 30 November 2026. This pass broadens the small-venue layer into specialist book fairs and larger volunteer/community fairs. These are relevant to the site's wider events remit, but should retain distinct categories rather than being normalised as recurring street markets.

#### Curated maker markets

- **Local Makers Market — Abney Public Hall, Stoke Newington (Hackney):** organiser publishes 6–7 February 2027, 11:00–16:00, as a Samples, Seconds and Sale market; and 20–21 November 2027, 11:00–16:00, as a Festive Market.
- **Local Makers Market — Corner Corner, Canada Water (Southwark):** organiser publishes 3 April, 1 May, 5 June, 3 July, 7 August and 4 September 2027, each 11:00–16:00. Some are explicitly Spring/Summer editions; the others are not given a separate title.
- **Local Makers Market — Christchurch Hall, Wanstead (Redbridge):** organiser publishes a Festive Market on 27 November 2027, 11:00–16:00.
- Visitor entry is free. The organiser describes the programme as curated independent makers. Its trader application page says applications are not confirmed pitches; keep exhibitor applications and pitch availability out of visitor-facing event facts.
- The organiser's 2027 application deadline is 1 December 2026, with decisions by 11 January 2027. This is trader-facing metadata, not a visitor event date.

#### Specialist book and paper fairs

- **Bloomsbury Book Fair, Holiday Inn, Coram Street WC1N 1HT (Camden):** organiser publishes 17 January, 14 February, 14 March, 11 April, 9 May (Summer Fair), 13 June, 11 July, 19 September and 10 October 2027, all 09:30–15:00. No August date is listed. Regular book-fair admission is stated as £4 cash only. The page also refers to separate Ephemera Fairs; do not merge those into the book-fair series without dated instances.
- **Firsts: London's Rare Book Fair, Saatchi Gallery, Chelsea (Kensington and Chelsea):** organiser publishes 20–23 May 2027. Preview evening 20 May, 17:00–21:00; Friday 21 May, 11:00–20:00; Saturday 22 May, 11:00–18:00; Sunday 23 May, 11:00–17:00 (free entry Sunday). This is a four-day annual specialist fair with 100+ dealers, not a recurring monthly market.
- **London Rare & Antiquarian Book Fair, Mercure London Earls Court, 47 Lillie Road SW6 1UD (Hammersmith & Fulham):** PBFA publishes 22 May 2027, 13:00–19:00, and 23 May, 10:00–16:00. It is a separate event from Firsts at Saatchi Gallery, despite overlapping dates and the similar name. Admission is listed as £2.
- **ABA Chelsea Rare Book Fair, Chelsea Old Town Hall, King's Road SW3 5EE (Kensington and Chelsea):** organiser homepage announces 29–30 October 2027, with Friday 29 October 14:00–19:00 and Saturday 30 October 11:00–17:00. The separate plan-your-visit page currently gives conflicting weekday/date labels (Friday 30 and Saturday 31 October) while retaining those times. Treat the homepage dates as the announced schedule but flag the page inconsistency for recheck before publishing visitor times or tickets.

#### Larger volunteer and neighbourhood fairs

- **Richmond May Fair, Richmond Green TW9 1LX (Richmond upon Thames):** VisitRichmond lists Saturday 8 May 2027, 10:00–17:00, describing a village fair with around 200 stalls, including charities, small businesses and schools.
- **Twickenham Rotary Fair, Twickenham Green TW2 5AG (Richmond upon Thames):** VisitRichmond lists Monday 31 May 2027, 10:00–16:00. Its description emphasises local charities, voluntary groups, music and food.
- **Barnes Fair, Barnes Green SW13 0LF (Richmond upon Thames):** VisitRichmond lists Saturday 10 July 2027, 09:30–17:30, and describes it as a major community event.
- These are dated annual/community events rather than proven market recurrence. The listings support event identity, venue and date; stall counts and descriptions should be attributed to the event listing rather than treated as audited counts.

#### Wanstead recurrence caution

- Wanstead High Street Market is described by a local guide as first Sunday monthly, 10:00–16:00, operated by Ace Events for Redbridge Council. The guide explicitly says its 2027 first-Sunday dates are calculated expectations, not organiser-confirmed dates; September may move to the Wanstead Festival weekend. Do not generate confirmed 2027 instances from that rule alone.
- Keep Wanstead High Street Market distinct from Local Makers Market at Christchurch Hall. They are different organisers, formats, venues and schedules.

#### Data-quality and product implications

1. Keep specialist book fairs as their own category/subcategory (rare books, antiquarian books, ephemera/paper) so users can include or exclude them independently of craft markets and general fairs.
2. Preserve individual daily opening hours for multi-day fairs; a single event-level time range would be wrong for Firsts and the PBFA Earls Court fair.
3. Use exact venue identity and borough attribution. Similar event names do not imply the same series: Firsts at Saatchi and the PBFA fair at Earls Court are distinct.
4. Store organiser-published dates separately from inferred recurrence. Wanstead's calculated first-Sunday dates are not confirmed event instances.
5. Track conflicting organiser pages as explicit source conflicts. The Chelsea Rare Book Fair homepage and visit page disagree on the 2027 Friday/Saturday date labels; retain the discrepancy for revalidation rather than silently choosing one.
6. Treat charity/community fairs as dated events with organiser/charity metadata, not as weekly markets unless recurrence is independently evidenced.

#### Sources

- [Local Makers Market — 2027 dates](https://localmakers.uk/markets)
- [Local Makers Market — Corner Corner dates](https://localmakers.uk/market-locations/corner-corner)
- [Local Makers Market — Christchurch Hall dates](https://localmakers.uk/market-locations/wanstead)
- [Local Makers Market — trader applications and deadline](https://localmakers.uk/apply)
- [Bloomsbury Book Fair — organiser calendar](https://etcfairs.com/book-fairs/)
- [Firsts: London's Rare Book Fair — official visitor information](https://www.firstslondon.com/about/general-information)
- [PBFA — London Rare & Antiquarian Book Fair, May 2027](https://www.pbfa.org/fairs/london-rare-and-antiquarian-book-fair-may-2027)
- [ABA Chelsea Rare Book Fair — 2027 announcement](https://www.chelseabookfair.com/)
- [ABA Chelsea Rare Book Fair — plan your visit (date-label discrepancy)](https://www.chelseabookfair.com/about/plan-your-visit)
- [VisitRichmond — fairs and festivals](https://www.visitrichmond.co.uk/events/fairs-and-festivals)
- [Made in Wanstead — Wanstead Market guide and 2027 date caveat](https://madeinwanstead.com/posts/wanstead-market)

Research only: no application code or live calendar event data changed.


### Church-run charity fair: Danish Fair 2027

- **Danish Fair, St Katharine's / Den Danske Kirke i London, 4 St Katharine's Precinct NW1 4HH (Camden):** the church's official page announces the next Danish Fair for 22 May 2027. The event supports the church's charitable work and is run with more than 100 volunteers. The page describes family activities, stalls, food/community elements and a raffle; it does not yet publish visitor opening hours.
- Treat this as a confirmed dated event with time still unknown. Do not infer hours from previous editions or add an invented time range.
- **Teddington Village Fair, Udney Hall Gardens TW11 9HQ (Richmond upon Thames):** a local event-date page describes its annual early-July Sunday format and 2026 edition, but explicitly says the 2027 date has not yet been published. Keep as a monitored annual-event lead, not a 2027 instance.
- Source: [Den Danske Kirke i London — Danish Fair](https://www.danskekirke.org/en/cultural-house/danish-fair); [Teddington and Richmond local event dates](https://jaflongcatering.com/local-event-dates).

Research only: no application code or live calendar event data changed.


### Specialist collectors' markets and major charity/art fairs: further verification (30 November 2026)

This pass checks for specialist formats that general event directories often flatten into generic markets: weekly collectors' markets, major vetted antiques fairs and charity Christmas markets. These are distinct event types and should be discoverable through category filters without being confused with farmers' or craft markets.

#### Weekly specialist collectors' market

- **Charing Cross Collectors' Market, arches beneath Charing Cross Station, accessed from Northumberland Avenue and Villiers Street (City of Westminster):** the operator's FAQ confirms it operates every Saturday except Easter weekend, Christmas Day, Boxing Day and New Year's Day, 07:00–15:00. The operator describes a typical 25–35 traders, with coins, banknotes, stamps, postcards, militaria and ephemera. Entry is free.
- The market has two stair-access entrances. The operator says wheelchair access is not available without prior arrangement, although special arrangements may be possible with advance notice. This is a material accessibility field, not a minor venue note.
- Model as a recurring specialist collectors' market with explicit holiday exceptions; do not confuse it with the separate Charing Cross antique/second-hand retail area or nearby Covent Garden markets.

#### Major annual art and antiques fair

- **The Treasure House Fair, Royal Hospital Chelsea, South Grounds SW3 4SR (Kensington and Chelsea):** organiser confirms 23–29 June 2027. Preview day Wednesday 23 June is 11:00–21:00; public days 24–29 June have varying daily hours: 11:00–20:00 on 24, 25, 28 and 29 June; 11:00–19:00 on 26 and 27 June. Organiser describes a vetted, curated international art, antiques and design fair.
- Keep this separate from the Decorative Antiques & Textiles Fair at Evolution London and the ABA Chelsea Rare Book Fair. The event's annual nature is stated by the organiser, but only the 2027 instance should be created from this announcement.

#### Charity Christmas market: newly announced 2027 dates

- **Guildhall Christmas Market, Guildhall Art Gallery / Guildhall Yard EC2V 7HH (City of London):** the British Red Cross's official event page now announces 13–14 December 2027 and confirms the market will return. The event is run on behalf of the British Red Cross. Visitor hours, ticket prices and stallholder details are not yet published; do not infer them from earlier years.
- This upgrades the former date-pending Guildhall Christmas Market lead to a confirmed dated 2027 event. Keep it distinct from Leadenhall Market's SoLo Craft Fair and other City of London pop-ups.

#### Annual community fair still awaiting an exact date

- **Parsons Green Fair, Parsons Green (Hammersmith & Fulham):** a trader information page describes the annual first-Saturday-in-July pattern and says the 2027 edition is expected in July, but explicitly states the exact date is not confirmed. Retain as a monitored lead only; do not calculate a date and present it as organiser-confirmed.
- This is an example of why recurrence rules and published event instances need separate confidence states.

#### Data-quality and product implications

1. Add a specialist collectors' market subcategory (coins, stamps, postcards, militaria, ephemera) distinct from antiques fairs, flea markets and book fairs.
2. Capture venue access constraints and the need for advance arrangements as structured accessibility data where supplied by the operator.
3. Store per-day hours for multi-day fairs rather than a single flattened time range.
4. Distinguish announced dates from missing visitor details: Guildhall has confirmed 2027 dates but not hours or ticketing yet.
5. Do not create dated event instances from a recurrence heuristic alone; Parsons Green's 2027 date remains unconfirmed.

#### Sources

- [Charing Cross Collectors' Market — FAQ and weekly schedule](https://charingcrossmarket.com/faq/)
- [Charing Cross Collectors' Market — official homepage](https://charingcrossmarket.com/)
- [The Treasure House Fair — 2027 visitor information and daily hours](https://www.treasurehousefair.com/visitors)
- [The Treasure House Fair — 2027 FAQ](https://www.treasurehousefair.com/faq)
- [British Red Cross — Guildhall Christmas Market, 13–14 December 2027](https://www.redcross.org.uk/get-involved/fundraising-and-events/guildhall-christmas-market)
- [Parsons Green Fair — trader information and date caveat](https://eventtraders.co.uk/events/parsons-green-fair/)

Research only: no application code or live calendar event data changed.


### Specialist collector and hobby fairs: teddy-bear / doll collecting (30 November 2026)

- **Hugglets Winter BearFest and Hugglets BLYTHE & friends, Kensington Town Hall, Hornton Street W8 7NX (Kensington and Chelsea):** the organiser confirms Sunday 28 February 2027. General-public opening is 11:00–16:00; Hugglets Club members enter from 10:30. Winter BearFest brings together antique and modern teddy bears, artists, clothing/accessories and bear-making supplies. The 2027 edition adds a separate additional floor for Blythe dolls, outfits, accessories and community/workshop activity; one ticket covers both floors.
- This is a specialist collector fair rather than a general craft market. It deserves category coverage under collectibles / toys / dolls / teddy bears and a searchable organiser/series relationship. The two branded floors share one date and venue but can be represented as one event with multiple programme areas, rather than duplicate independent market instances.
- Hugglets' own future-dates page confirms the 2027 London event and separately lists its 2027 TEDDIES Festival at the NEC in Birmingham. Only the Kensington Town Hall event belongs in the Greater London dataset.
- **Toy Fair 2027, Olympia, 19–21 January:** the organiser confirms this is an industry trade exhibition and explicitly says the general public and children aged 5–15 are not admitted. It should therefore be excluded from the public-facing visitor calendar (or retained only in a separate trade-only events dataset if the product later supports that audience). This is a useful scope guardrail: a London event being a fair or exhibition does not automatically make it a public visitor event.

#### Sources

- [Hugglets — Winter BearFest 2027 event page](https://hugglets.com/festivals/wbf27-2/)
- [Hugglets — future dates](https://hugglets.com/future-dates/)
- [Hugglets — BLYTHE & friends programme](https://hugglets.com/bf27/)
- [Toy Fair — visitor information and public-access restriction](https://www.toyfair.co.uk/)

Research only: no application code or live calendar event data changed.


### Village, neighbourhood and community fairs: outer-London pass (30 November 2026)

This pass targets annual village fairs and volunteer-run neighbourhood events that are often absent from market directories. The key distinction is between a genuinely announced 2027 instance, an organiser-confirmed recurring pattern whose exact 2027 date is not yet published, and an unverified third-party lead.

#### 2027 dates confirmed by organiser or venue

- **Ham Fair, Ham Common, Richmond upon Thames:** Saturday 12 June 2027. The Ham and Petersham Association states the fair is held annually on the second Saturday in June. The 2027 page describes 150+ stalls spanning small businesses, crafts, art, collectables, vintage clothing and bric-a-brac, alongside food, entertainment, children's rides, an art tent and vintage vehicles. This is a strong public community-fair record, not a recurring weekly market.
- **Handmade in Highgate, Highgate (Camden):** the organiser publishes three 2027 fair weekends: 23–25 April, 19–21 November and 26–28 November. The page gives different opening hours for Friday evening, Saturday and Sunday. This is a curated designer-maker fair; retain each weekend as its own dated edition or a series with three instances, and preserve per-day hours.
- **Hanwell Carnival, Elthorne Park, W7 (Ealing):** the official site has a live 2027 event promotion dated 19 June 2027, while the about page says the annual carnival is held on the third Saturday in June. Another site variant still says the 2027 date is to be confirmed. Record the 19 June date as supported by the current ticket/promo page but flag the duplicate-domain/page inconsistency for a final organiser confirmation before import. The carnival is a free community event with music, arts, crafts, family attractions and community groups; it is broader than a market and should be categorised as a community festival with market/stall content only where programme evidence supports it.
- **Richmond May Fair, Richmond Green:** Saturday 8 May 2027, 10:00–17:00, confirmed by its own organiser site; VisitRichmond describes approximately 200 stalls, charities, small businesses, schools, food and entertainment.
- **Twickenham Rotary Fair, Twickenham Green:** Monday 31 May 2027, 10:00–16:00, listed by VisitRichmond as a community/charity fair.
- **Barnes Fair, Barnes Green:** Saturday 10 July 2027, 09:30–17:30, listed by VisitRichmond and the Barnes community association. Treat as a major annual community event with market, charity, food and entertainment elements, not as a general recurring market.
- **London Lunar New Year Fair, Woolwich Works, SE18 6HD (Greenwich):** 16–17 January 2027. The organiser advertises 100+ East Asian-themed stalls, food, crafts, cultural activities and performances. Some event highlights are explicitly marked TBC; do not represent the unconfirmed programme as final.
- **The Textile Society London Antique & Vintage Textile Fair, Chelsea Old Town Hall, SW3 5EE (Kensington and Chelsea):** Sunday 17 October 2027, 10:00–16:30. The Textile Society confirms early/trade/member entry from 10:00 and general entry from 11:30; ticket price is listed as £5–£15. This is a specialist textile collectors' fair and belongs in the antiques/collectables taxonomy, not the general makers' market category.
- **Affordable Art Fair Battersea Autumn, Evolution London, SW11 4NJ (Wandsworth):** 13–17 October 2027. Organiser confirms the dates and venue. This is a commercial contemporary-art fair; distinct from the Spring edition and from the Decorative Antiques & Textiles Fair.

#### Recurrence confirmed, exact 2027 date not yet published

- **Chislehurst Rotary Summer Fair, Chislehurst Common (Bromley):** Rotary's own page says the fair is held on the second Saturday in June. The 2026 edition was Saturday 13 June, 10:00–16:00. No 2027 event page/date was found in this pass. Store the recurrence rule as organiser-described, but do not generate a 2027 event instance until the Rotary publishes or confirms it.
- **Highgate Fair in the Square, Pond Square N6 (Camden):** the organiser describes an annual Saturday afternoon in June; 2026 was 13 June, 12:30–17:30. Its 2027 performer applications open at the end of January 2027, but no exact 2027 fair date is yet published. Keep date pending.
- **Hanwell Carnival:** the official about page gives the third-Saturday-in-June annual rule, but because the live site has inconsistent 2027 date status, retain an explicit verification flag until the organiser confirms which page is authoritative.
- **Parsons Green Fair, Parsons Green (Hammersmith & Fulham):** trader information says annual first Saturday in July but explicitly says the 2027 exact date is unconfirmed. Do not calculate and import an instance.
- **Chelsfield Village Fair, St Margarets Fair, Eltham Palace Summer Fair, Canons Summer Fair, W3 Harvest Fair and Hanwell Winter Craft Market:** Event Traders lists these as recurring/seasonal discovery leads but says the next dates have not been checked or found. They are leads, not verified 2027 calendar entries.
- **Canons Summer Fair, Canons House & Grounds, Mitcham CR4 4HD (Merton):** official venue page confirms a 2026 event on 18 July, 11:00–16:00, free entry, with community organisations, charities, eco-traders, makers, food and live music. A 2025 edition was postponed due to extreme weather. No 2027 date is published. Capture the weather/postponement history as operational context, not as a recurring date guarantee.
- **Chislehurst Fireworks, Chislehurst Recreation Ground (Bromley):** the official site advertises a November 2027 event but the exact date is not shown in the page text captured. This is a ticketed fireworks/community event, not a market; include only if the calendar's scope includes community festivals and seasonal public events.

#### Exclusions and interpretation

- **Careers fairs** surfaced in broad fair searches are outside the market/community-fair scope unless the product later adds a dedicated careers/exhibitions category.
- A recurring month or weekday pattern is not a confirmed dated edition. The app should preserve the organiser's recurrence statement and separately track whether a particular year's date has been announced.
- Community festivals may contain stalls but should not automatically be classified as markets. Store event type and programme elements separately (e.g. festival with craft stalls, food vendors, charity stalls, dog show, live stage).
- Where two official pages conflict on the 2027 date (Hanwell Carnival), record the discrepancy and do not silently collapse it.

#### Sources

- [Ham Fair 2027 — Ham and Petersham Association](https://hamandpetersham.com/ham-fair-homepage/)
- [Handmade in Highgate — future fairs and daily opening times](https://hand-made-in-highgate.com/future-fairs-and-application-details/)
- [Hanwell Carnival — official 2027 promotion](https://www.hanwellcarnival.co.uk/)
- [Hanwell Carnival — annual date pattern](https://www.hanwellcarnival.co.uk/about)
- [Hanwell Carnival — alternate page with date TBC](https://hanwellcarnival.co.uk/)
- [Richmond May Fair — official 2027 date](https://www.richmondmayfair.co.uk/)
- [VisitRichmond — 2027 fairs and festivals](https://www.visitrichmond.co.uk/events/fairs-and-festivals)
- [Chislehurst Rotary — annual summer fair pattern](https://www.visitchislehurst.org.uk/businesses/rotary-club-of-chislehurst/)
- [Highgate Fair in the Square — 2026 event and annual pattern](https://www.fairinthesquare.co.uk/home)
- [Highgate Fair in the Square — 2027 performer applications](https://www.fairinthesquare.co.uk/be-on-the-stage)
- [Canons House — 2026 Summer Fair](https://www.thecanonsmitcham.co.uk/sustainablefair)
- [Chislehurst Fireworks — 2027 event promotion](https://www.chislehurstfireworks.com/)
- [London Lunar New Year Fair — Woolwich Works 2027](https://urbangardenfair.com/)
- [Textile Society — London Antique & Vintage Textile Fair, 17 October 2027](https://www.textilesociety.org.uk/event/london-antique-vintage-textile-fair-2)
- [Affordable Art Fair — Battersea Autumn 2027](https://affordableartfair.com/fairs/london-battersea-autumn/)
- [Event Traders — London fair discovery leads](https://eventtraders.co.uk/events/region/london/fair/)

Research only: no application code or live calendar event data changed.


---

### Specialist collecting fairs and community festivals with trader/stall components (30 November 2026)

This pass broadens the audit beyond conventional street markets and general fairs. It identifies specialist collecting events and large community/cultural festivals where stalls, traders or food vendors are an explicit part of the visitor proposition. The distinction matters: a festival with stalls is not necessarily a market, and a trade-only exhibition is not a public event.

#### Confirmed 2027 specialist collecting events

| Event | Borough / venue | Published 2027 date(s) | Visitor details and classification | Evidence |
|---|---|---|---|---|
| Ealing Record Fair | Ealing, Christ the Saviour Parish Church, W5 2XA | 13 Feb; 13 Mar; 24 Apr; 15 May; 12 Jun; 24 Jul; 21 Aug; 18 Sep; 30 Oct; 20 Nov; 11 Dec; 18 Dec | Free admission, 10:00–17:00. New and second-hand records; buy/sell/trade. Organiser page gives all dates. | Ealing Record Fair organiser |
| Orpington Record Fair (UK Vinyl Vault) | Bromley, Crofton Halls, BR6 8PR | 6 Feb | 09:30–15:30. Vinyl, CDs and music memorabilia; organiser describes it as a long-running Greater London fair. | UK Vinyl Vault |
| London Coin & Banknote Fair | Hammersmith, Novotel London West, W6 8DR | 6 Feb; 3 Apr; 5 Jun; 4 Sep; 6 Nov | 10:00–15:00; £5 admission. 75+ specialist dealers in coins, banknotes, medals, tokens, books and antiquities. Organiser states four annual editions, with five dates currently published for 2027 (the published list should take precedence over any generic recurrence wording). | Coin Fairs organiser |
| Bloomsbury Book Fair | Camden, Holiday Inn, Coram Street, WC1N 1HT | 17 Jan; 14 Feb; 14 Mar; 11 Apr; 9 May; 13 Jun; 11 Jul; 19 Sep; 10 Oct | 09:30–15:00; £4 cash admission. Rare, second-hand and antiquarian books, maps, prints, manuscripts, postcards and ephemera. No August date is listed. | Etc Fairs organiser |
| Firsts: London's Rare Book Fair | Kensington & Chelsea, Saatchi Gallery | 20–23 May | Four-day rare-book fair with 100+ UK and international dealers; rare books, manuscripts, ephemera and maps. Visitor hours and ticket prices vary by day; use the organiser's visitor page as the authoritative source. | Firsts organiser |
| London Rare & Antiquarian Book Fair (PBFA) | Hammersmith & Fulham, Mercure London Earls Court, SW6 1UD | 22–23 May | 22 May 13:00–19:00; 23 May 10:00–16:00; £2 admission. 80+ booksellers with rare books, maps, prints, ephemera and collector items. | PBFA organiser |
| ABA Chelsea Rare Book Fair | Kensington & Chelsea, Chelsea Old Town Hall, SW3 5EE | 29–30 Oct | 29 Oct 14:00–19:00; 30 Oct 11:00–17:00. Rare books, first editions, maps, prints, manuscripts and ephemera. | ABA Chelsea Rare Book Fair |
| Yo Comics Fair | Lambeth, Stanley Arts | 21 Mar | Free, family-friendly comics event, 11:00–17:00. Workshops, creators and giveaways; young people, local schools and youth groups are explicitly invited to sell comics. This is a strong hybrid of cultural event and youth maker market. | Yo Comics Fair |

#### Community and cultural festivals with explicit market/trader elements

| Event | Borough / venue | Published 2027 date(s) | Confirmed market / stall component | Evidence |
|---|---|---|---|---|
| New Addington Carnival | Croydon, Milne Park, CR0 0BE | 12–13 Jun | Official site confirms the two-day 2027 carnival and provides a dedicated stall page with trader categories and rates. The site describes a funfair, live performances, local procession and community programme. Record as a carnival with stalls, not as a market-only event. | New Addington Carnival organiser |
| Eid on the Square | Westminster, Trafalgar Square, WC2N 5DN | 22 May, 12:00–18:00 | Free Mayor of London event; official page explicitly lists community stalls and food and invites community groups, charities, retailers and caterers to apply for stalls. | Greater London Authority |
| Cross the Tracks | Lambeth, Brockwell Park | 30 May | Music festival with an explicitly described artisan market, local traders, charities, food vendors and workshops. Festival admission is ticketed; classify as a music festival with market component. | Cross the Tracks organiser |
| St Patrick's Festival | Westminster, Trafalgar Square | 14 Mar, 12:00–18:00 | GLA procurement document for the 2026 and 2027 iterations describes market stalls and food offerings alongside performances, family activities and a parade. The 2027 date is stated as Sunday 14 March. Verify the public-facing 2027 programme closer to the event; procurement evidence is primary but not a complete visitor listing. | Greater London Authority programme tender |

#### Important discovery leads and exclusions

- **Greater London record-fair coverage is fragmented.** A specialist directory currently identifies organisers/venues in Ealing, Orpington and central London, while a separate pattern-based index surfaces Bexley, Chiswick, Twickenham, Wimbledon and Wembley. Treat those recurring fairs as discovery leads until their own organisers publish 2027 dates. Do not convert a monthly/bi-monthly pattern into individual dated instances.
- **VIP Record Fairs / London record events:** a third-party listing shows a 14 March 2027 London event with venue unconfirmed and an 18 April 2027 Boxpark Wembley event. The latter is a useful lead, but confirm directly with VIP Record Fairs/Boxpark before import. A venue-unconfirmed event must not be geocoded or shown as a confirmed venue.
- **Old Spitalfields Vinyl Market:** specialist listings describe first/third-Friday activity, but the pages captured in this pass did not establish the complete 2027 schedule directly from the organiser. Preserve as a recurrence/discovery lead pending primary confirmation.
- **Toy Fair, Olympia (19–21 January 2027):** explicitly trade-only; the organiser says the general public and children aged 5–15 are not permitted. Exclude from public visitor listings, but retain as an example for an audience/access eligibility field.
- **Event Traders and FairDigger:** useful discovery indexes for trader-facing and specialist events, respectively, but neither should override an organiser's own published dates, venue or visitor terms.
- **Foodies Festival at Syon Park (29–31 May 2027) and Vegan Life Live at Alexandra Palace (22–24 October 2027):** surfaced in a secondary 2027 food-festival guide. They merit a separate primary-source check for precise trader/market content before being classified as market-bearing events.
- **Taste of London and Meatopia:** the secondary guide says 2027 dates were not yet announced at the time of its 28 November 2026 update. Do not carry forward 2026 dates as 2027 events.

#### Product and data-model implications

1. **Event taxonomy must be compositional.** Keep the primary event type (record fair, book fair, carnival, music festival, cultural celebration) separate from programme features (market stalls, artisan market, food vendors, charity stalls, workshops, funfair, parade).
2. **Audience eligibility is a first-class field.** Public, trade-only, invited industry, age-restricted, ticketed and free events should be distinguishable. The Toy Fair exclusion demonstrates why "event exists" is not equivalent to "public can attend".
3. **Specialist categories need discoverability.** Records/vinyl, coins/banknotes, books/ephemera, comics, toys, textiles, antiques and militaria should be searchable independently of generic "market".
4. **Recurring series and dated editions remain separate.** A monthly fair's series record can exist before every 2027 date is confirmed. Import only dates explicitly published by an organiser or sufficiently authoritative source.
5. **Stall application evidence is not proof of the final trader lineup.** It confirms the event's market component and participation model, not the eventual number or identity of traders.
6. **Keep visitor and exhibitor information distinct.** Entry times, admission charges, trade access, stall fees and application deadlines are different data, each with its own source and update lifecycle.

#### Sources

- [Ealing Record Fair — organiser's 2027 dates, venue and visitor details](https://ealingrecordfair.com/)
- [UK Vinyl Vault — Orpington Record Fair](https://ukvinylvault.co.uk/record-fairs/)
- [London Coin & Banknote Fair — organiser dates, venue, hours and admission](https://www.coinfairs.co.uk/london-coin-fair/)
- [Etc Fairs — Bloomsbury Book Fair calendar and visitor information](https://etcfairs.com/book-fairs/)
- [Firsts: London's Rare Book Fair — 2027 visitor information](https://www.firstslondon.com/about/general-information)
- [PBFA — London Rare & Antiquarian Book Fair, May 2027](https://www.pbfa.org/fairs/london-rare-and-antiquarian-book-fair-may-2027)
- [ABA Chelsea Rare Book Fair — 2027 dates](https://www.chelseabookfair.com/)
- [Yo Comics Fair — 21 March 2027](https://www.yocomicsfair.co.uk/)
- [New Addington Carnival — 2027 event](https://newaddingtoncarnival.co.uk/)
- [New Addington Carnival — stall applications](https://newaddingtoncarnival.co.uk/stalls)
- [Mayor of London — Eid on the Square 2027](https://www.london.gov.uk/events/eid)
- [Cross the Tracks — 30 May 2027](https://www.xthetracks.com/)
- [Mayor of London — St Patrick's Festival 2026/2027 programme partner tender](https://www.london.gov.uk/media/109846/download)
- [FairDigger — Greater London record-fair discovery index](https://fairdigger.co.uk/records/county/greater-london/)
- [The Vinyl Map — London record-fair recurrence patterns](https://thevinylmap.com/record-fairs/uk/london/)
- [Toy Fair — public access restrictions](https://www.toyfair.co.uk/)

Research only: no application code or live calendar event data changed.


---

### Food festivals, cultural celebrations and seasonal trader events (30 November 2026)

This pass targets large food and cultural events that can be missed by market-only directories. Inclusion requires an announced 2027 date and evidence of food vendors, artisan producers, exhibitors, stalls or a market component. Events are classified by their principal identity; a food festival is not silently converted into a street market.

#### 2027 events with organiser/venue evidence

| Event | Borough / venue | Published 2027 date(s) | Confirmed visitor/trader proposition | Classification and confidence |
|---|---|---|---|---|
| Foodies Festival — Syon Park | Hounslow, Syon Park, Brentford | 29–31 May | Organiser's 2027 page confirms the dates, daily hours (Sat/Sun 11:00–21:00; Mon 11:00–20:00), ticketing, street food, artisan producers and a dedicated Artisan Market. | Confirmed food festival with market component |
| Free From Festival — London | Greenwich, Woolwich Works | 29–30 May | Organiser confirms the dates and venue; describes the series as a food festival with pop-up markets, tastings and workshops, focused on gluten-free, dairy-free and allergen-friendly products. | Confirmed specialist food festival; market format described, exact stall layout/programme pending |
| London Coffee Festival | Tower Hamlets, Truman Brewery, Brick Lane | 13–16 May | Organiser confirms 275 artisan coffee and gourmet food brands, street-food vendors, Roasters Village and exhibitor programme. Two industry days (Thu/Fri); public celebration is Sat/Sun. Tickets for 2027 not yet on sale on the page checked. | Confirmed trade + public food/producer festival; do not label all four days public |
| Vegan Life Live (co-located with OM Yoga Show and Mind Body Soul Experience) | Haringey, Alexandra Palace | 22–24 Oct | Organiser confirms 2027 dates, venue, ticketing and exhibitors in plant-based food and drink, ethical lifestyle products and charities. 2027 exhibitor list is still pending. | Confirmed ticketed consumer exhibition/festival; exhibitors rather than open-air market |
| FeastyFest | Sutton, Cheam Park, SM3 8BP | 11–12 Sep | Organiser confirms dates and venue; dedicated trader/food page describes hand-picked independent makers, artisan producers, street-food vendors, produce, craft and shopping across five areas. | Confirmed family food festival with substantial trader/market component |
| Eid on the Square | Westminster, Trafalgar Square, WC2N 5DN | 22 May, 12:00–18:00 | Mayor of London confirms free event and explicitly invites community groups, charities, retailers and caterers to apply for stalls; programme includes community stalls and food. | Confirmed public cultural festival with stalls |
| Vaisakhi on the Square | Westminster, Trafalgar Square, WC2N 5DN | 17 Apr, 12:00–18:00 | Mayor of London confirms free event and explicitly invites community groups, charities, retailers and caterers to host stalls; free vegetarian food and langar tents are also described. | Confirmed public cultural festival with stalls/food |
| Black On The Square | Westminster, Trafalgar Square, WC2N 5DN | 4 Sep, 12:00–18:00 | GLA confirms the 2027 date. The 2026 official visitor page describes stalls with new and established traders and a broad food offer; GLA's 2026/2027 bar procurement confirms a 2027 bar operation. The 2027 visitor stall roster/page is not yet published. | 2027 event date confirmed; market component is strongly evidenced historically, but confirm 2027 stalls before treating as guaranteed |
| St Patrick's Festival | Westminster, Trafalgar Square | 14 Mar, 12:00–18:00 | GLA confirms the 2027 date and free entry. The GLA programme procurement for 2026/2027 describes market stalls and food alongside parade, performances and family activities. | Confirmed festival date; stalls supported by procurement evidence, visitor details still developing |

#### Additional important leads and seasonal coverage

- **Taste of London, Regent's Park:** organiser confirms it will return in 2027 and describes 150 artisan producers, restaurants, food experiences and producer showcases, but has not published exact 2027 dates. Keep as a date-pending series, not an inferred June instance.
- **Meatopia, Tobacco Dock:** the organiser's currently surfaced London FAQ still gives 3–6 September 2026 as the next event. A 2027 date has not been confirmed by the organiser in this pass. Do not use a third-party "expected June 2027" label as a dated event.
- **Diwali on the Square:** no 2027 date found. Previous GLA event pages explicitly describe food and market stalls, but the 2026 edition was cancelled due to severe weather after being announced. Preserve the cancellation as an operational-history record and wait for a 2027 announcement; do not copy forward the 2026 date.
- **Chinese New Year in Chinatown:** a secondary 2027 guide gives 6–20 February as a broad celebration window, not a single verified market/festival date. Do not import this range as the date of a market event without an organiser announcement defining the programme and days.
- **London Coffee Festival exhibitor listings:** organiser pages already expose product categories and exhibitors but the visitor/ticket page distinguishes two industry days from the weekend public programme. This is a concrete example for modelling audience eligibility by date/session, not just at series level.
- **Southbank Centre Winter Market:** the organiser/venue page confirms the 2026–27 season from 2 November 2026 to 3 January 2027, with stalls 11:00–22:00 daily, bars 11:00–23:00, street food and independent craft traders. This overlaps calendar years; preserve one season instance spanning both years rather than splitting it into unrelated annual events.
- **Vegan Life Live exhibitor roster:** 2027 exhibitors are explicitly marked "coming soon". Record the event now, but do not invent vendor names from the 2026 edition.
- **FeastyFest dietary information:** organiser says many traders cater for gluten-free, dairy-free, nut-free, vegan and vegetarian diets but advises visitors to confirm ingredients with individual traders. This is not equivalent to a guarantee that every stall is allergen-safe; model trader-level dietary tags with source and caveat rather than event-wide guarantees.

#### What this adds to the product model

1. **Session-level public eligibility:** London Coffee Festival has industry-only days and public days. Eligibility and ticket type may vary by date, not simply per event.
2. **Market component vs primary event type:** record a Foodies Festival as a food festival with artisan market and street food; record Eid/Vaisakhi as cultural celebrations with community stalls; record Vegan Life Live as a consumer exhibition with exhibitors.
3. **Stall certainty has levels:** organiser invitation to apply proves a planned stall programme, not final trader attendance. A prior-year stall programme does not guarantee the same for the next edition.
4. **Season instances can cross calendar years:** Southbank Winter Market spans November–January; avoid duplicating it as two disconnected events.
5. **Dietary claims need careful scope:** distinguish event-level theme (e.g. gluten/dairy-free festival), vendor-specific claims and individual product allergen advice.
6. **Cancellation history is useful but not predictive:** Diwali 2026 cancellation due to severe weather should be retained as an edition status and not used to suppress future annual editions.
7. **Event directories should index by both event type and features:** users should be able to find a cultural festival by "market stalls" or a food festival by "artisan producers" without misclassifying the event.

#### Sources

- [Foodies Festival — Syon Park 29–31 May 2027, artisan market and street food](https://foodiesfestival.com/events/syon-park-london-2/)
- [Free From Festival — London at Woolwich Works, 29–30 May 2027](https://www.freefromfestival.co.uk/)
- [London Coffee Festival — 13–16 May 2027, public days and street food](https://www.londoncoffeefestival.com/)
- [London Coffee Festival — exhibitor categories](https://www.londoncoffeefestival.com/exhibitors)
- [Vegan Life Live — 22–24 October 2027 at Alexandra Palace](https://london.veganlifelive.com/)
- [Vegan Life Live — 2027 exhibitor information](https://london.veganlifelive.com/exhibitors)
- [FeastyFest — 11–12 September 2027 travel/venue information](https://feastyfest.co.uk/getting-here/)
- [FeastyFest — street food, artisan producers and independent makers](https://feastyfest.co.uk/grub-hub/)
- [Mayor of London — Eid on the Square 2027, stalls and food](https://www.london.gov.uk/events/eid)
- [Mayor of London — Vaisakhi on the Square 2027, stall applications and food](https://www.london.gov.uk/events/vaisakhi-square-2027)
- [Mayor of London — 2027 events listing, including Black On The Square and St Patrick's Festival](https://www.london.gov.uk/events)
- [Mayor of London — Black On The Square 2026 stall programme and 2027 bar procurement reference](https://www.london.gov.uk/events/black-square-2026)
- [Mayor of London — St Patrick's Festival programme partner tender (2026/2027)](https://www.london.gov.uk/media/109846/download)
- [Taste of London — 2027 return and artisan producer programme](https://london.tastefestivals.com/)
- [Meatopia — London organiser FAQ (latest published London date still 2026)](https://www.meatopia.co.uk/home-london)
- [Mayor of London — Diwali 2026 cancellation notice](https://www.london.gov.uk/events/diwali-square-2026)
- [Southbank Centre — Winter Market 2026–27 dates, stalls and hours](https://www.southbankcentre.co.uk/activity/winter-market/?eventId=925063)

Research only: no application code or live calendar event data changed.


---

### Borough community festivals and multicultural food/craft events (30 November 2026)

This pass prioritises organiser- or venue-published 2027 dates and explicit public-facing stalls, food vendors, craft sellers or market areas. It also records high-value cultural events whose 2027 date is confirmed but whose stall programme is not yet confirmed.

#### Newly verified 2027 editions

| Event | Borough / venue | Published 2027 date(s) | Public-facing component evidenced | Classification and confidence |
|---|---|---|---|---|
| London Muslim Shopping Festival | Newham, ExCeL London, E16 1XL | 30–31 Jan; Sat 10:00–19:00, Sun 10:00–18:00 | Organiser ticket page describes 200+ shopping stalls, halal food court, bazaar, kids zone and cookery theatre. | Confirmed ticketed shopping/food festival |
| London Lunar New Year Fair | Greenwich, Woolwich Works, SE18 6HD | 16–17 Jan | Organiser advertises 100+ East Asian-themed stalls, food, handmade crafts, cultural activities and performances; event highlights are marked TBC. | Confirmed fair dates; programme details partly TBC |
| SicilyFEST London | Islington, Business Design Centre, N1 0QH | 29 Apr–3 May; per-day hours published | Venue event page describes a public Mediterranean marketplace with Sicilian produce, food, artisan stalls, street food and family activities. | Confirmed ticketed/public food marketplace |
| East Barnet Festival | Barnet, East Barnet | 3–4 Jul | Organiser announces return after not running in 2026; its programme headings explicitly include stalls and food, music/dance, cars and carnival/funfair. Precise site map and 2027 stall roster not yet published. | Confirmed festival dates and trader component; exact venue/site details to verify |
| Lewisham People's Day | Lewisham, Mountsfield Park | 10 Jul | Organiser says free festival includes community stalls, arts, crafts, food and family activities; trader expressions of interest for 2027 are open. | Confirmed free community festival with trader programme |
| Abbeville Fete | Lambeth, Abbeville area (exact site to confirm) | 19 Jun | Organiser advertises bar, barbecue, stalls, music, dog show and community activities; stall bookings are open. | Confirmed community fete with stalls; exact pin/site address needs confirmation |
| Surbiton Festival Market | Kingston upon Thames, Claremont Gardens / St Andrew's Square / Surbiton town centre | 25 Sep, 10:00–16:00 | Organiser stall page explicitly confirms market day, local business/craft/charity stalls, food and drink trading locations and booking conditions. | Confirmed community market/festival |
| Notting Hill Carnival | Kensington and Chelsea / Westminster, W10–W11 street footprint | 28–30 Aug; Panorama Sat 28, public carnival Sun 29 and Mon 30 | Official organiser confirms dates and food/drink programme. Its FAQ says food trading is managed by Westminster and Kensington & Chelsea councils; no 2027 trader roster is published. | Confirmed major carnival with food-trading component; do not imply every trading pitch is an organiser-run stall |
| Brockley Max | Lewisham, Brockley / Ladywell / Crofton Park / Honor Oak | 4–12 Jun (organiser's 2027 date announcement) | Organiser confirms 2027 dates, but explicitly says the 2027 edition will look quite different and identifies Folk in the Garden as returning. The 2026 Max in the Park had food and craft stalls; do not assume this exact market will recur in 2027. | Confirmed community arts festival dates; 2027 market component unconfirmed |
| Dulwich Festival | Southwark, Dulwich and surrounding SE postcodes | 7–16 May | Official 2027 page confirms festival dates and Artists' Open House on 8–9 and 15–16 May, 11:00–18:00, with craft, design, ceramics, jewellery and other disciplines. The dedicated fairs page currently describes 2026 fairs only; no 2027 fair dates or trader roster found. | Confirmed arts festival/open studios; 2027 market/fair component unconfirmed |

#### Additional borough-wide and cultural leads

- **Know Your Place heritage festival, Richmond upon Thames:** council confirms a return in spring 2027. The current description is talks, exhibitions, walks, tours and workshops, not a market. Retain as a general cultural-event discovery lead; do not classify as a market without later evidence of stalls.
- **Taste of London:** organiser now explicitly says it is back in 2027, but exact dates remain unpublished. Its own site describes 150 artisan producers and a five-day restaurant/food festival. Keep date-pending.
- **London Lunar New Year:** the 2027 Woolwich Works fair is a distinct event from Chinatown's Chinese New Year celebrations. Do not conflate the two or copy an unverified Chinatown date range into a dated event.
- **Notting Hill Carnival trading:** official FAQ directs food traders to the two borough councils, and the organiser's 2027 page has a Food & Drink section. This is a useful data-model distinction between event organiser, licensed street traders and council licensing authorities.
- **Brockley Max:** a 2026 organiser retrospective explicitly confirms food and craft stalls at Max in the Park, but says the 2027 festival will look quite different. Treat 2027 market details as pending, even though the festival dates are published.
- **Dulwich Festival:** Artists' Open House dates are confirmed for 2027, but the Goose Green Fair, Giant Teddy Bears' Picnic and Love West Dulwich fair pages found in this research still describe 2026. Do not carry those exact fair dates forward.

#### Product and data implications

1. **Festival, market and trading operator are separate entities:** Notting Hill Carnival's event organiser is not the licensing authority for food trading; borough councils manage the street-food permissions.
2. **A confirmed festival date does not confirm every associated market:** Brockley Max and Dulwich Festival both demonstrate why the festival series and its constituent fairs/markets need separate dated instances and confidence states.
3. **Stall applications are useful evidence:** Lewisham People's Day, Abbeville Fete and Surbiton Festival have public-facing trader application or booking information. Preserve the application status and source date, but do not present applicants as confirmed attending traders.
4. **Venue-level evidence is valuable:** SicilyFEST's Business Design Centre event listing gives a robust venue-confirmed event record and a detailed visitor proposition.
5. **Event subcomponents may have their own dates and locations:** Dulwich Artists' Open House spans two weekends; Brockley Max uses multiple neighbourhood venues; Notting Hill Carnival has a multi-day structure with different audience/access characteristics.

#### Sources

- [London Muslim Shopping Festival 2027 — dates, 200+ shopping stalls and halal food court](https://www.tickettailor.com/events/algebraconsulting/2084744)
- [London Lunar New Year Fair 2027 — Woolwich Works, 16–17 January, 100+ stalls](https://urbangardenfair.com/)
- [SicilyFEST London 2027 — Business Design Centre, 29 April–3 May](https://www.businessdesigncentre.co.uk/event/sicilyfest-london-2027/)
- [East Barnet Festival — 3–4 July 2027 and stalls/food programme](https://www.eastbarnetfestival.co.uk/)
- [Lewisham People's Day — 10 July 2027, Mountsfield Park, community stalls and trader interest](https://www.wearelewisham.com/page/lewisham-peoples-day/)
- [Abbeville Fete — 19 June 2027, stalls and community programme](https://abbevillefete.com/)
- [Surbiton Festival — 25 September 2027 market and stall booking](https://www.surbitonfestival.com/book-a-stall-2027)
- [Notting Hill Carnival — official 2027 dates and programme](https://nhcarnival.org/carnival-info)
- [Notting Hill Carnival — food trading managed by Westminster and Kensington & Chelsea councils](https://nhcarnival.org/faqs)
- [Brockley Max — 2027 format change and confirmation of 2026 Max in the Park food/craft stalls](https://brockleymax.co.uk/2026/08/magnificent-memories-of-brockley-max/)
- [Brockley Max — 2027 festival date announcement](https://brockleymax.co.uk/2026/10/cartoons-kids-ceilidh-and-festive-frolics-brockley-maxs-autumn-events-schedule/)
- [Dulwich Festival — 2027 dates and Artists' Open House programme](https://dulwichfestival.co.uk/artists-open-house/)
- [Dulwich Festival — fairs page (currently 2026 edition; 2027 fair dates not yet evidenced)](https://dulwichfestival.co.uk/fairs/)
- [Richmond Council — Know Your Place heritage festival returns spring 2027](https://www.richmond.gov.uk/know_your_place)
- [Taste of London — organiser confirms 2027 return, exact dates pending](https://london.tastefestivals.com/)

Research only: no application code or live calendar event data changed.


---

### Further neighbourhood fairs and park festivals: confirmed 2027 dates vs discovery leads (30 November 2026)

This pass revisits the next suggested neighbourhood-festival candidates. It deliberately separates events with official 2027 dates and explicit food/stall components from annual events whose next edition is not yet announced.

#### Additional 2027 events with primary-source date evidence

| Event | Borough / venue | Published 2027 date(s) | Public-facing component evidenced | Classification and confidence |
|---|---|---|---|---|
| Parsons Green Fair | Hammersmith & Fulham, Parsons Green | 4 Jul | Organiser's live visitor page announces Saturday 4 July, free entry, 100+ independent stalls, food stalls, children's attractions and community fundraising. | Confirmed free community fair with stalls and food |
| London Craft Beer Festival | Southwark, Southwark Park | 16–17 Jul (subject to permissions and licence) | Organiser's official page confirms dates and venue and advertises 800+ beers from 150+ breweries, food, drinks and music. No trader roster or separate artisan market is confirmed. | Confirmed ticketed food-and-drink festival; do not classify as general market |
| Park Rock Bexleyheath | Bexley, Danson Park | 14–15 Aug | Official 2027 site confirms the two-day event, venue, ticketing and says there will be food, drinks and music. Opening times and detailed food/vendor arrangements remain pending. | Confirmed ticketed music festival with food/drink offer; vendor market not established |

#### High-value neighbourhood market/festival leads — not yet 2027 event records

| Candidate | Borough / location | What primary or authoritative evidence establishes | 2027 status and treatment |
|---|---|---|---|
| Cally Festival | Islington, Caledonian Road | Official 2026 programme documents a street market with 70+ stalls selling food, art and goods; trading was by invitation to local businesses, organisations, charities and established traders. | No 2027 date/programme found. Keep as a high-priority annual-series lead; do not create a 2027 instance yet |
| Hampstead Summer Festival Big Fair | Camden, Heath Street / Keats House area | Official 2026 programme documents a free Big Fair with 110 craft and food stalls, plus a separate art fair and garden party. | Official site still promotes 2026; no 2027 date found. Keep date-pending |
| North End Road Summer Festival | Hammersmith & Fulham, Fulham | Visit London describes the regular North End Road food/produce market and says its summer festival brings additional street-food, jewellery and home-accessory stallholders, music and entertainment. | No 2027 festival date found. Retain as recurring event lead, separate from the regular market |
| Somers Town Festival | Camden, Somers Town | Festival description identifies food, art, music, dance and theatre; Event Traders lists an expected July 2027 date but explicitly says exact dates are unconfirmed and no trader application page was found. | Secondary-only timing lead; no 2027 instance until organiser confirmation |
| Thamesmead Festival | Greenwich / Bexley edge, Southmere Lake, Thamesmead | Peabody procurement notice (10 Jul 2026) sought an experienced cultural organisation to deliver the annual festival for three consecutive years, 2027–2029. | Establishes planned 2027–2029 series, not exact 2027 date or market component. Track as a cultural-festival lead, not a market |
| Wood Street Festival | Waltham Forest, Walthamstow | Appears in Event Traders' Greater London community-festival discovery index, with no confirmed 2027 date or verified trader application. | Discovery lead only; primary organiser evidence needed |
| Hillingdon Show | Hillingdon, exact 2027 venue/site to confirm | Event Traders lists an expected October 2027 date but says the date is unconfirmed and no trader application was found. | Secondary-only lead; no dated event record |
| Latino Life in the Park | Ealing, Walpole Park | Find.London reports the 2026 edition had food from across Latin America and says organisers are taking 2027 registrations, but no date is announced. | 2027 date pending; food component evidenced historically, verify 2027 trading arrangements |
| As One In The Park | Ealing, Walpole Park (2026 site) | Event Traders reports an expected July 2027 date but explicitly says organiser has not announced an exact date; 2026 edition was at Walpole Park. | Secondary-only timing lead; verify 2027 venue and food/trader programme |
| Pride in London | Central London parade footprint | Official 2027 parade applications are open, but the page reviewed did not establish a 2027 public date or a market/stall programme. | Parade participation application is not evidence of a public market; keep out of market dataset pending date and stall evidence |
| Bermondsey Street Festival | Southwark, Bermondsey Street / Tanner Street Park | Southwark Council's 2026 listing confirms a free annual street festival with food, independent stalls and street entertainment; 2026 edition was 19 September. | No official 2027 date found. Event Traders' "expected September 2027" is a lead, not a confirmed date |

#### Data and discovery implications

1. **A food offer is not automatically a market:** London Craft Beer Festival and Park Rock have food/drink components, but the sources do not establish independent craft or general retail stalls. They should be searchable under food/drink, not presented as markets.
2. **Separate a regular market from its special festival edition:** North End Road Market operates routinely; its summer festival adds temporary stallholders and entertainment. Model the regular market series and special event edition separately, with linked venue/location records.
3. **Procurement can establish a future series without establishing an event instance:** Thamesmead's 2027–2029 delivery contract is strong evidence of a planned series but does not provide the 2027 public date or content.
4. **Do not mistake a trader directory's expected month for organiser confirmation:** Somers Town, Hillingdon Show and As One In The Park remain leads until their organisers publish dates.
5. **Market evidence should be edition-specific:** Cally Festival and Hampstead Summer Festival have excellent 2026 stall evidence, but no 2027 date or programme. Preserve the historic market-component evidence and revisit when the 2027 programme appears.

#### Sources

- [Parsons Green Fair — official 2027 visitor page, 4 July, 100+ independent stalls and food stalls](https://www.parsonsgreenfair.org/)
- [London Craft Beer Festival — official 16–17 July 2027 dates, Southwark Park and food/drink programme](https://londoncraftbeerfestival.co.uk/)
- [Park Rock Bexleyheath — official 14–15 August 2027 dates at Danson Park and food/drink offer](https://bexleyheath.parkliveuk.com/)
- [The Cally Festival — official 2026 programme and 70+ stall street market](https://thecallyfestival.co.uk/programme/)
- [Hampstead Summer Festival — official 2026 Big Fair with 110 craft and food stalls](https://www.hampsteadsummerfestival.com/)
- [Visit London — North End Road Market and additional summer festival stallholders](https://www.visitlondon.com/things-to-do/place/43248475-north-end-road-market)
- [Somers Town Festival — Event Traders date explicitly marked expected/unconfirmed](https://eventtraders.co.uk/events/somers-town-festival/)
- [Peabody Thamesmead Festival 2027–2029 procurement notice](https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=JUL635748&catID=)
- [Event Traders — London community festival discovery index (lead source only)](https://eventtraders.co.uk/events/region/london/community-festival/)
- [Find.London — Latino Life in the Park, 2027 registration but date pending](https://find.london/international-culture/latino-life-in-the-park/)
- [Pride in London — 2027 parade participation applications](https://prideinlondon.org/parade/)
- [Southwark Council — Bermondsey Street Festival 2026 public listing, food and independent stalls](https://www.southwark.gov.uk/southwark-presents/bermondsey-street-festival-0)

Research only: no application code or live calendar event data changed.


---

### Specialist antiques, vintage, flea and decorative-arts fairs — expanded 2027 schedule audit (30 November 2026)

This pass prioritises primary organiser schedules, then uses specialist directories as discovery aids. It also records source conflicts rather than choosing one date silently.

#### Newly verified specialist fairs

| Event | Borough / venue | Published 2027 date(s) | Visitor proposition | Classification and confidence |
|---|---|---|---|---|
| London Antique Rug & Textile Art Fair (LARTA) | Wandsworth, The Decorative Fair, Battersea Park | 19–24 Jan | Official organiser confirms six-day fair, hundreds of antique rugs, textiles, carpets and collectible pieces; private buyers and collectors explicitly included. | Confirmed specialist decorative-arts fair |
| Kensington Antiques Fair | Kensington & Chelsea, Kensington Town Hall, W8 7NX | Sun 30 May | Official organiser confirms return in 2027, circa 150-stall capacity, antiques and collectors' categories, general visitor access 10:30–15:30 and public ticket £6 (early access separately priced). | Confirmed indoor antiques/collectors fair |
| CADA Art Antiques Chelsea | Kensington & Chelsea, Chelsea Old Town Hall, SW3 5EE | Conflicting: 18–21 Mar on CADA organiser page; 18–21 Nov on BADA event page | Both pages describe the same CADA London fair at Chelsea Old Town Hall, with member and guest dealers and a broad art/antiques offer. The dates conflict materially. | Confirmed fair identity and venue; date conflict unresolved — do not create a dated event until CADA confirms |
| The Treasure House Fair | Kensington & Chelsea, Royal Hospital Chelsea, SW3 4SR | 23–29 Jun | Official organiser confirms seven-day art, antiques and design fair; ticketed public admission and curated international galleries. | Confirmed high-end art/antiques fair |
| Firsts: London's Rare Book Fair | Kensington & Chelsea, Saatchi Gallery, SW3 4RY | 20–23 May | Official organiser confirms 100+ dealers, rare books, manuscripts, maps and ephemera; public hours 21–23 May, with 20 May invitation-only preview. | Confirmed specialist book fair; session-level public access required |
| CADA / LAPADA source status | Mayfair / Chelsea | LAPADA: late Oct 2027, exact dates TBA | LAPADA FAQ confirms next fair in Berkeley Square in late October 2027, but does not yet publish exact dates. | Date-pending series; do not infer a week or exact instance |

#### Organiser-published flea and vintage dates

The Hackney Flea organiser's own live event calendar now exposes a much richer 2027 schedule than general market directories. These are individual dated event instances, not a blanket weekly recurrence.

| Event | Borough / venue | Organiser-published 2027 dates captured | Notes |
|---|---|---|---|
| The Giant London Flea | Newham, Queen Elizabeth Olympic Park, E15 2GZ | 3 Jan; 7 Feb; 7 Mar (page date range is malformed and requires confirmation) | Organiser page confirms venue and 10:00–17:00 listing; March start/end dates conflict on the page itself |
| Hackney Flea Market | Hackney, Stoke Newington Church Street, N16 0AS | 9–10 Jan; 13–14 Feb; 13–14 Mar; 3–4 Apr; 8–9 May; 12–13 Jun; 10–11 Jul; 28–29 Aug; 11–12 Sep; 16–17 Oct; 27–28 Nov | Organiser-published selected weekends, generally 10:00–17:00; exact venue/address should be preserved per edition |
| Big South London Flea | Southwark, Unit 8, Copeland Park, SE15 3SN | 16 Jan; 10 Apr; 23 Oct | Organiser-published dates, 10:00–17:00 |
| Peckham Salvage Yard | Southwark, Unit 8, Copeland Park, SE15 3SN | 16–17 Jan; 11 Apr; 24 Oct | Organiser-published dates, 10:00–17:00 |
| Under The Flyover Flea | Hammersmith & Fulham, W6 9PJ | 1 May; 19 Jun; 7 Aug; 18 Sep | Organiser-published Saturdays, 10:00–17:00 |
| Drumsheds Spring Flea | Enfield, 6 Glover Drive, N18 3HF | 6 Jun, 10:00–16:00 | Organiser-published single-day flea event |
| Drumsheds Summer Flea | Enfield, 6 Glover Drive, N18 3HF | 26 Sep, 10:00–16:00 | Organiser-published single-day flea event |
| Walthamstow Flea Market | Waltham Forest, Big Penny Social | 18 Jul and 3 Oct, 11:00–17:00 | Organiser-published dates; confirm venue postal address and any further dates nearer the time |

The Hackney Flea calendar contains a malformed Giant London Flea March entry: it displays a start date of 7 March and an end date of 7 February 2027. This has been recorded as a source-data defect, not silently corrected. The same page also has a likely typo in the 3 January Giant London Flea end time ("5:00 am" despite other flea events showing 5:00 pm); hours need confirmation before visitor-facing publication.

#### Specialist directory findings — useful leads, not yet organiser-confirmed

Antiques Fair Map's London index is a valuable specialist discovery layer. Its own status field says several 2027 dates are "not yet confirmed", even where dates are shown in the season description. Do not treat those as organiser-confirmed instances without checking the underlying organiser page.

- **Crook Log Antique & Collectors Fair, Bexleyheath:** specialist index lists 10 January, 7 March, 9 May and 3 October 2027, but marks them not yet confirmed. This directly validates the user's remembered Crook Log fair as a relevant discovery target, but the dates remain provisional pending the organiser.
- **Wimbledon Homes & Antiques Fair:** directory lists 4 April, 2 May, 20 June, 18 July, 15 August and 5 September 2027, also marked not yet confirmed.
- **Old Spitalfields Thursday antiques/vintage market:** weekly Thursday opening is listed, but no dated 2027 special instance was established. Model as a recurring market only after verifying the market operator's current trader-day details.
- **Marylebone Farmers' Market and Greenwich Market:** included in the same index but are regular market series, not specialist one-off fairs; do not duplicate them as dated events.
- **Chiswick Car Boot Sale:** official organiser confirms first Sunday monthly except January; next listed dates are 7 February, 7 March and 4 April 2027, 06:30–12:30, at Chiswick School, W4 3UN. This is primary evidence for a recurring series and explicit no-January exception.

#### Product and data implications

1. **Source conflict must be first-class:** CADA's own page and BADA's event listing disagree on March vs November 2027 for the same Chelsea fair. Preserve both claims, their source and capture date; suppress the dated event until resolved.
2. **Organiser calendars can expose many event instances:** Hackney Flea's calendar contains multiple named series at different venues and boroughs. The system should parse each listing into its own dated instance and avoid collapsing all into a generic "Hackney Flea".
3. **One organiser can operate several distinct event brands:** The Giant London Flea, Hackney Flea Market, Big South London Flea, Peckham Salvage Yard, Under The Flyover Flea, Drumsheds Fleas and Walthamstow Flea should have distinct event series linked to a common organiser.
4. **Venue borough matters:** the same organiser's events span Hackney, Southwark, Hammersmith & Fulham, Newham, Enfield and Waltham Forest. Never infer borough from organiser name.
5. **Specialist directories should carry provenance and confirmation state:** Antiques Fair Map is useful for discovery and postcode/radius search, but its "not yet confirmed" labels must survive ingestion.
6. **Recurring schedule exceptions are meaningful:** Chiswick Car Boot explicitly skips January. Model recurrence plus exceptions, and preserve the published upcoming dates.
7. **Public session vs preview:** Firsts London has an invitation-only preview on 20 May and public visitor days 21–23 May. Ticketing/access eligibility is session-level, not simply event-level.

#### Sources

- [LARTA — official 19–24 January 2027 dates, venue and dealer/collector offer](https://www.larta.net/)
- [Kensington Antiques Fair — official 30 May 2027 date, circa 150 stalls and visitor information](https://kensingtonantiquesfair.co.uk/)
- [CADA — organiser fair page with 18–21 March 2027 dates](https://www.cotswolds-antiques-art.com/cada-fairs)
- [BADA — CADA Art Antiques Chelsea listing with conflicting 18–21 November 2027 dates](https://www.bada.org/events/cada-art-antiques-chelsea)
- [The Treasure House Fair — official 23–29 June 2027 dates and visitor information](https://www.treasurehousefair.com/)
- [Firsts London — official 20–23 May 2027 dates, 100+ dealers and public/preview hours](https://www.firstslondon.com/about/general-information)
- [LAPADA — late October 2027, exact dates pending](https://lapadalondon.com/faqs/)
- [Hackney Flea Market — organiser's 2027 event calendar and trader profile](https://hackneyfleamarket.com/)
- [The Big South London Flea — 16 January 2027 ticket listing](https://www.eventbrite.co.uk/e/the-big-south-london-flea-tickets-1984116401568)
- [Antiques Fair Map — London market/fair index, including provisional Crook Log and Wimbledon dates](https://antiquesfairmap.co.uk/area/london/)
- [Chiswick Car Boot Sale — official recurrence, January exception and upcoming 2027 dates](https://chiswickcarbootsale.com/)

Research only: no application code or live calendar event data changed.


### Further specialist-fair and dated-vintage-market pass (30 November 2026)

#### Newly verified 2027 visitor events

- **Adams Antiques Fairs — Royal Horticultural Halls, Westminster:** organiser publishes 11 Sunday dates: 24 January, 28 February, 21 March, 18 April, 16 May, 13 June, 4 July, 12 September, 3 October, 7 November and 12 December 2027. Published hours are 10:00–16:30. No August date is listed; do not fill the gap by assuming a monthly recurrence. The organiser's page gives the venue as Elverton Street, SW1 2PB.
- **Kensington Antiques Fair — West London:** organiser confirms Sunday 30 May 2027 and describes capacity for approximately 150 stalls. Its product mix spans antiques, vintage, collectables, watches, toys, jewellery, militaria, stamps and coins. This is a useful generalist specialist-fair record rather than a permanent market.
- **CADA Art & Antiques Fair — Chelsea Old Town Hall, Kensington & Chelsea:** the Cotswold Art & Antiques Dealers' Association page publishes 18–21 March 2027, with daily hours and £10 admission. Retain the organiser page as the primary date source; a conflicting trade-association listing was surfaced during discovery and should be monitored rather than silently blended into the record.
- **The London Antique Rug & Textile Art Fair (LARTA) — The Decorative Fair, Battersea Park, Wandsworth:** 19–24 January 2027. Organiser describes antique rugs, carpets, tribal weavings and textile art, with pieces for sale and public visitor information.
- **Winter Decorative Fair — Battersea Park, Wandsworth:** 19–24 January 2027. The organiser describes a visitor-facing antiques, design and collectors' fair, established in 1985. LARTA is co-located in the same venue/date window but is a distinct specialist fair and must not be deduplicated into the Decorative Fair series.
- **London Antique & Vintage Textile Fair — Chelsea Old Town Hall, Kensington & Chelsea:** 17 October 2027, 10:00–16:30. Textile Society confirms visitor entry, ticket prices (£5–£15), early/trade/member entry from 10:00 and general entry from 11:30.
- **So Last Century — multi-venue vintage programme:** organiser has published a substantial 2027 schedule: Goldsmiths, New Cross on 7 March; Beckenham Place Park on 29 March, 3 May, 31 May, 18 July and 30 August; Dulwich Picture Gallery on 20 June; and St Dunstan's College, Catford on 16–17 October. These are separately dated venue editions of one organiser's programme, not one continuous market or one venue recurrence.
- **East Barnet Festival — Barnet:** organiser confirms its return on 3–4 July 2027 and explicitly promotes stalls and food alongside music, dance, entertainment, cars and funfair attractions. The organiser says the festival will not run in 2026 while it plans its return; do not treat the 2027 edition as a routine uninterrupted annual recurrence.
- **Great Exhibition Road Festival — South Kensington, Kensington & Chelsea:** organiser confirms 19–20 June 2027 for its free science-and-arts festival. The current official description confirms food from around the world but does not establish an independent market or stall marketplace. Include only if the calendar's wider public-event scope admits it; otherwise keep it as a cultural-event lead, not a market record.
- **London Book Fair — ExCeL, Newham:** 16–18 March 2027, with professional publishing-industry attendance criteria. Its exhibitor/illustrators' gallery is industry-facing; do not list it as a general-public market or visitor fair. Model as trade-only or exclude from the public visitor index.
- **London Textile Fair — Business Design Centre, Islington:** 12–13 January 2027, 09:00–18:00. The organiser explicitly describes it as a specialised trade exhibition for fashion fabrics, apparel accessories, print studios and garment manufacturers. Exclude from the general-public visitor calendar; retain as a trade-only classification test if the data model supports it.

#### Dated market and recurring-series evidence

- **Bermondsey Antique Market — Southwark:** Southwark Council's contributed-event page describes a free-to-attend antiques, vintage and collectables market operating every Friday. Its dated schedule currently exposes 25 June, 2 July and 9 July 2027, each 07:00–14:00. Treat the weekly recurrence statement and the individually surfaced dates as separate evidence. The page also labels the event as publicly contributed rather than council-organised, which should be preserved in organiser/provenance fields.
- **The Giant London Flea — Stratford, Newham:** Antiques Fair Map's current directory snapshot reports selected Sunday dates of 3 January, 7 February and 7 March 2027, but the earlier audit already found a malformed 7 March date range in the organiser calendar. Keep 3 January and 7 February as secondary-index leads pending direct organiser confirmation; do not ingest 7 March until the malformed primary listing is corrected.
- **Peckham Salvage Yard — Southwark:** directory reports 16–17 January 2027 as the next selected weekend, but this pass did not locate a corresponding direct organiser event page. Keep as a secondary discovery lead, not a confirmed dated event.
- **Wimbledon Homes & Antiques Fair — Merton:** directory reports 4 April, 2 May, 20 June, 18 July, 15 August and 5 September 2027, while explicitly marking them not yet confirmed. Do not promote these to confirmed instances without the organiser's own 2027 schedule.
- **Crook Log Antique & Collectors Fair — Bexley:** directory repeats 10 January, 7 March, 9 May and 3 October 2027, but marks them not yet confirmed. Preserve the previously established distinction between organiser-backed recurrence information and a dated instance; do not elevate the directory dates.
- **Hackney Flea Market, Walthamstow Flea Market and Greenwich Market:** the specialist directory provides useful current discovery coverage, but this snapshot does not establish new 2027 dated editions for these series. Do not create dated records from their general operating patterns.

#### Data-model and editorial implications

1. **Fair series versus co-located exhibitions:** LARTA and the Winter Decorative Fair share venue and dates but have different organisers, scopes and visitor propositions. Preserve distinct series/instances and allow venue/time overlap; deduplication by venue plus date would be destructive.
2. **Dated editions versus monthly recurrence:** Adams' 11 published dates include an August gap and irregular summer/autumn spacing. Store explicit dated instances, not a simplistic monthly recurrence rule.
3. **Public, trade and mixed sessions:** Textile Society's textile fair has separate early and general visitor entry; London Book Fair and London Textile Fair are trade-oriented. Audience eligibility and entry windows belong at session level.
4. **Organiser versus contributed listing:** Southwark Council explicitly identifies Bermondsey Antique Market as a contributed event, not a council event. The publisher of a listing must not automatically become the event organiser.
5. **Evidence confidence must remain visible:** Antiques Fair Map is useful for discovery and cross-checking, but its own snapshot marks several dates "not yet confirmed". Keep those as leads until an organiser or venue source confirms them.
6. **Event component taxonomy:** Great Exhibition Road Festival confirms food but not a market. A food offer alone is insufficient evidence of an independent market component.
7. **Cancellations and relaunches:** East Barnet Festival's explicit 2026 hiatus followed by a 2027 relaunch is an event-history fact, not a routine recurrence exception. Preserve cancellation/return status and source dates.
8. **Geography:** record the physical venue borough independently of the fair's brand or organiser. For example, the Royal Horticultural Halls are in Westminster, Chelsea Old Town Hall is in Kensington & Chelsea, and the Decorative Fair site is in Wandsworth.

#### Sources

- [Adams Antiques Fairs — official 2027 dates, venue and opening hours](https://www.adamsantiquesfairs.com/fair-dates)
- [Kensington Antiques Fair — official 30 May 2027 date and circa 150-stall visitor offer](https://kensingtonantiquesfair.co.uk/)
- [CADA — organiser's 18–21 March 2027 dates and visitor information](https://www.cotswolds-antiques-art.com/cada-fairs)
- [LARTA — official 19–24 January 2027 dates and specialist scope](https://www.larta.net/)
- [Winter Decorative Fair — official 19–24 January 2027 dates and visitor offer](https://decorativefair.com/winter-fair/)
- [Textile Society — official London Antique & Vintage Textile Fair listing, 17 October 2027](https://www.textilesociety.org.uk/event/london-antique-vintage-textile-fair-2)
- [So Last Century — organiser's 2027 trader/event calendar](https://www.solastcenturyfair.co.uk/traders)
- [East Barnet Festival — official 3–4 July 2027 return announcement](https://www.eastbarnetfestival.co.uk/)
- [Great Exhibition Road Festival — official 19–20 June 2027 dates](https://www.greatexhibitionroadfestival.co.uk/about-us/about-festival/)
- [London Book Fair — official visitor information and 16–18 March 2027 dates](https://www.londonbookfair.co.uk/en-gb/visit.html)
- [The London Textile Fair — official 12–13 January 2027 dates and trade-only positioning](https://thelondontextilefair.co.uk/)
- [Southwark Council — Bermondsey Antique Market recurrence, dated listings and contributed-event status](https://www.southwark.gov.uk/southwark-presents/bermondsey-antique-market)
- [Antiques Fair Map — London market/fair index and provisional 2027 dates](https://antiquesfairmap.co.uk/area/london/)
- [Stallday — broad London vintage/antiques discovery index](https://stallday.co.uk/vintage-markets)

Research only: no application code or live calendar event data changed.


### Seasonal market verification and newly announced community fairs (30 November 2026)

#### New 2027 public-facing additions

- **Danish Fair — St Katharine's Danish Church, Camden:** the church's official page says the next Danish Fair is 22 May 2027, at 4 St Katharine's Precinct, NW1 4HH. The event has a community-fair format, including stalls, children's activities, raffle and fundraising; the organiser invites stallholders and volunteers. The date is explicit, so this is suitable for a confirmed single dated instance. Do not infer the event's opening hours from the 2026 edition unless the 2027 page publishes them.
- **Friends of Tower Hamlets Cemetery Park Summer Fair — Tower Hamlets:** Saturday 7 August 2027, 12:00–17:00, free entry. The organiser confirms local traders, local artists and handmade crafts, food, activities, guided walks and live entertainment, and is recruiting stallholders with an application deadline of 1 May 2027. This is a community fair with a confirmed market/maker component, not a permanent market.
- **Eid on the Square — Trafalgar Square, Westminster:** the Mayor of London's 2027 event page explicitly confirms Saturday 22 May, 12:00–18:00, free entry, community stalls and food, and invites community groups, charities, retailers and caterers to apply for stalls. This strengthens the earlier record from a general stall application to a fully specified dated public event with confirmed programme components.
- **Vaisakhi on the Square — Trafalgar Square, Westminster:** the GLA's official 2027 page confirms the 17 April event and invites community groups, charities, retailers and caterers to apply for stalls. Keep the event date and the stall opportunity as separate evidence fields; an invitation to apply does not prove the final trader roster.
 
#### Cross-year Christmas market schedule audit

- **Southbank Centre Winter Market — South Bank, Lambeth:** the current South Bank London listing states 2 November 2026–4 January 2027, daily 11:00–22:00, with craft traders until 21:00 and closures on 25 and 31 December. It confirms pop-up chalets, street-food stalls and craft traders. This is a season spanning two calendar years, not a 2027-only event. The earlier report's 3 January end date should be treated as superseded by this currently surfaced listing; retain the discrepancy in provenance rather than silently overwriting the older evidence.
- **Borough Market Christmas trading — Southwark:** the organiser confirms its 2026 festive opening from Monday 30 November, seven days a week through December, with day-specific hours and holiday closures. It explicitly states that the market is free to enter. This is an extension of the established permanent food market, not a separately recurring Christmas market series. The organiser's page gives no 2027 Christmas schedule.
- **Other London Christmas markets:** current 2026–27 editorial roundups list seasonal markets at Leicester Square, Trafalgar Square, London Bridge City, Covent Garden, Kingston, King's Cross, Old Spitalfields, Greenwich and Camden, among others. These are useful discovery sources for a future borough-by-borough audit, but they do not establish 2027 Christmas dates. Do not roll 2026 opening/closing dates forward or treat the 2026 season as a confirmed 2027 edition.
- **Wembley Park and Columbia Road seasonal programmes:** editorial guides surface 2026 festive editions, but no organiser-backed 2027 dates were established in this pass. Keep these as date-pending seasonal leads.
- **Event Traders' Christmas-market directory:** it currently marks Greenwich, Leadenhall, Leicester Square, Merton Abbey Mills, The Blue and Walthamstow Market as not yet confirmed for their next Christmas dates. Treat its "not checked yet" labels as a discovery queue, not evidence that a 2027 event is scheduled.

#### Data-model and editorial implications

1. **Cross-year season identity:** retain a season identifier such as 2026–27 and dated opening/closing boundaries. A season ending on 4 January must not be split into unrelated 2026 and 2027 market series.
2. **Permanent market festive extension:** Borough Market's December hours are a date-bounded schedule exception on its permanent market, not a new market entity. Preserve standard schedule, festive override and holiday closures independently.
3. **Market component certainty:** Danish Fair and Tower Hamlets Cemetery Park Summer Fair both have direct organiser evidence for stalls/makers; Eid and Vaisakhi on the Square have official stall invitations. Distinguish confirmed event-market component from the final trader roster.
4. **Community organiser and fundraising purpose:** Friends of Tower Hamlets Cemetery Park is the event organiser; the cemetery park is the venue and charitable beneficiary. Keep organiser, venue and beneficiary roles distinct.
5. **Source freshness and conflicts:** where a current listing differs from a previously captured date (Southbank 3 vs 4 January), retain both source snapshots, retrieval date and the preferred current source. Do not silently erase provenance.
6. **No speculative annual cloning:** Christmas markets are particularly prone to date drift. Keep 2027 as unannounced until each organiser publishes its own 2027–28 dates and trading schedule.

#### Sources

- [Danish Church in London — official Danish Fair 22 May 2027 announcement and stallholder invitation](https://www.danskekirke.org/en/cultural-house/danish-fair)
- [Friends of Tower Hamlets Cemetery Park — official Summer Fair 7 August 2027, hours, trader programme and application deadline](https://fothcp.org/summer-fair-2027/)
- [Mayor of London — Eid on the Square 2027 date, hours, stalls and food programme](https://www.london.gov.uk/events/eid)
- [Mayor of London — Vaisakhi on the Square 2027 stall invitation](https://www.london.gov.uk/events/vaisakhi-square-2027)
- [South Bank London — current Winter Market dates, hours, closures and trader programme](https://southbank.london/whats-on/winter-market)
- [Borough Market — official Christmas 2026 opening hours and holiday closures](https://boroughmarket.org.uk/events/christmas-at-borough-market/)
- [Visit London — 2026 Christmas market discovery guide (not evidence for 2027 dates)](https://www.visitlondon.com/things-to-do/whats-on/christmas/best-christmas-markets-in-london)
- [Roam London — 2026–27 Christmas/winter source comparison (not evidence for 2027–28 dates)](https://roamldn.com/london-christmas-markets-and-winter-events/)
- [Event Traders — London Christmas-market trader directory and unconfirmed-date flags](https://eventtraders.co.uk/events/region/london/christmas-market/)

Research only: no application code or live calendar event data changed.


### Further outer-borough maker-market and seasonal lead audit (30 November 2026)

#### Confirmed 2027 market dates

- **REEvamp Community Market — Edendale Farm, Eltham, Royal Borough of Greenwich:** the organiser's own event page publishes Saturday 13 March 2027 and Saturday 27 November 2027, both 10:00–14:00. It identifies REEvamp as an initiative of Imagine Re-Evolution, invites stall applications for each date and describes a youth-led community-market project. Treat these as two dated editions at one venue, not a monthly recurrence. The page also publishes a 5 December 2026 edition; do not confuse it with either 2027 date.
 
#### Important Bexley evidence and date-quality findings

- **Hall Place Christmas Market Weekend — Bexley:** Bexley Council and Hall Place's own event calendar confirm a new four-day 2026 outdoor festive market, 3–6 December 2026, with 25–30 stalls, food, seasonal shopping, performances and free entry. This is strong evidence that the Hall Place site hosts a distinct outdoor festive-market programme in 2026, separate from the established Hall Place farmers' market and the indoor Hall Place Christmas Craft Fair (14–15 November 2026). No 2027 date was found; do not project the 2026 programme forward.
- **Hall Place Christmas Craft Fair — Bexley:** the council's separate listing confirms 14–15 November 2026, 10:00–16:00, free entry, with craft stalls inside the historic house and the farmers' market outside in the courtyard. The two simultaneous programmes have distinct locations and formats and should not be collapsed into one market record.
- **A&R Events / Bexley Flea, Vintage & Artisan Fair — Bexley:** a social-profile mirror currently displays a 2027 list of 10 Sunday dates (24 January, 28 February, 21 March, 18 April, 16 May, 20 June, 18 July, 19 September, 17 October and 21 November) plus a 12 December Bexley Christmas Fair. However, the listing is surfaced through a third-party profile mirror, while a separate antiques-fair directory still shows only 22 November 2026 as the next Bexley Antiques & Collectors Fair date. Do not import the 2027 series as confirmed until A&R's own primary channel or venue confirms that these are the same Bexley event, the exact venue and public hours. Keep it as a high-priority verification lead, not a confirmed event.
- **Hall Place Farmers Market — Bexley:** a third-party market index currently reports first-Sunday recurrence and 2027 dates, but this pass did not retrieve a current primary organiser 2027 calendar. Do not promote the directory dates on this evidence alone; retain the previously researched Hall Place Saturday and Sunday market formats as distinct until a current organiser schedule establishes the exact 2027 sessions.

#### Data-model and research implications

1. **Youth-led and community-market organisers:** capture the umbrella organisation (Imagine Re-Evolution), named market brand (REEvamp), physical host (Edendale Farm) and dated editions separately. This supports accurate attribution and future organiser/venue changes.
2. **Multiple events at one venue:** Hall Place demonstrates why venue-only deduplication fails: a farmers' market, indoor Christmas craft fair and outdoor festive market can overlap or occur on adjacent dates with different organisers, pitches and visitor hours.
3. **Evidence hierarchy:** social-profile mirrors and directory records are useful leads, but a named 2027 date list does not by itself establish the event's precise venue, public hours or equivalence to a previously listed fair.
4. **Avoid premature recurrence:** REEvamp has two explicitly published 2027 editions, not evidence of a monthly or seasonal recurrence rule. A&R's provisional date list should remain unconfirmed pending primary evidence.
5. **Seasonal event history:** Hall Place's 2026 market is explicitly described as new for 2026. That is evidence of a first edition, not an annual recurrence commitment.

#### Sources

- [REEvamp / Imagine Re-Evolution — organiser's 2027 dates, hours, venue and stall applications](https://imaginereevolution.squarespace.com/reevamp-community-market-1)
- [London Borough of Bexley — Hall Place Christmas Market Weekend, 3–6 December 2026](https://www.bexley.gov.uk/events/hall-place-christmas-market-weekend)
- [Hall Place & Gardens — 2026 festive market programme, stall count and organiser attribution](https://www.hallplace.org.uk/whats-on/)
- [London Borough of Bexley — Hall Place Christmas Craft Fair, 14–15 November 2026](https://www.bexley.gov.uk/events/hall-place-christmas-craft-fair)
- [A&R Events — third-party mirrored social profile showing provisional Bexley 2027 date list](https://www.evepla.com/GB/London/703299349522408/A%26R-Events)
- [Bexley Antiques & Collectors Fair — directory snapshot showing only 22 November 2026 as upcoming](https://linweb-mplace.pmx.ph9.com/bexley-antiques-collectors-fair/fair_1419)
- [Hall Place Bexley Farmers Market — third-party market index (discovery lead, not primary 2027 confirmation)](https://mrktmap.uk/market/hall-place-bexley-farmers-market)

Research only: no application code or live calendar event data changed.


### Borough market coverage and 2027 independent-maker schedule audit (30 November 2026)

#### Newly published 2027 London maker-market dates

**Local Makers Market — organiser's 2027 schedule**

The organiser's 2027 calendar now publishes the following London dates, each described as free entry for visitors. These are confirmed dated market editions, not inferred recurrence dates:

| Date | Market / venue | London area | Published visitor hours |
|---|---|---|---|
| 6 February 2027 | Samples, Seconds & Sale — Abney Public Hall | Stoke Newington, Hackney | 11:00–16:00 |
| 7 February 2027 | Samples, Seconds & Sale — Abney Public Hall | Stoke Newington, Hackney | 11:00–16:00 |
| 3 April 2027 | Spring Market — Corner Corner | Canada Water, Southwark | 11:00–16:00 |
| 1 May 2027 | Spring Market — Corner Corner | Canada Water, Southwark | 11:00–16:00 |
| 5 June 2027 | Corner Corner | Canada Water, Southwark | 11:00–16:00 |
| 3 July 2027 | Summer Market — Corner Corner | Canada Water, Southwark | 11:00–16:00 |
| 7 August 2027 | Summer Market — Corner Corner | Canada Water, Southwark | 11:00–16:00 |
| 4 September 2027 | Corner Corner | Canada Water, Southwark | 11:00–16:00 |
| 20 November 2027 | Festive Market — Abney Public Hall | Stoke Newington, Hackney | 11:00–16:00 |
| 21 November 2027 | Festive Market — Abney Public Hall | Stoke Newington, Hackney | 11:00–16:00 |
| 27 November 2027 | Festive Market — Christchurch Hall | Wanstead, Redbridge | Not stated on the listing |

The organiser's application page also lists events in Norwich and Cambridge; those are outside the Greater London dataset and are not included above. It explicitly says trader applications are applications only and pitches are not booked or confirmed at that stage. That is exhibitor-side availability, not proof of the final public trader lineup. The 2027 application deadline is 1 December 2026 and decisions are due by 11 January 2027.

#### Permanent and weekly market coverage: primary-operator audit

- **London Farmers' Markets (LFM):** the operator's own markets page lists 17 Greater London markets and says it operates 51 weeks of the year. The current schedule is:
  - Balham — Saturday 09:00–13:00, Henry Cavendish Primary School, SW12 0JA.
  - Blackheath — Sunday 10:00–14:00, Blackheath Station car park, SE3 9LA.
  - Bloomsbury Lunch — Wednesday and Thursday 09:00–14:00, Woburn Square, WC1H 0AA.
  - Ealing — Saturday 09:00–13:00, Leeland Road, W13 9HH.
  - Highbury Fields — Sunday 10:00–14:00, Highbury Crescent, N5 1RR; operator says this schedule began 26 July 2026.
  - High Street Kensington — Sunday 10:00–14:00, Phillimore Walk, W8 7RX.
  - Islington — Sunday 10:00–14:00, Chapel Market, N1 9PZ.
  - Marylebone — Sunday 10:00–14:00, St Vincent Street and Aybrook Street, W1U 4DF.
  - Notting Hill — Saturday 10:00–14:00, Fox Primary School, W8 7PP.
  - Parliament Hill — Saturday 10:00–14:00, entrance near the tennis courts / William Ellis School, NW5 1RN.
  - Pimlico Road — Saturday 09:00–14:00, Orange Square, SW1W 8UT.
  - Queen's Park — Sunday 10:00–14:00, Salusbury Primary School, NW6 6RG.
  - South Kensington — Saturday 09:00–14:00, Bute Street, SW7 3EX.
  - Swiss Cottage — Wednesday 10:00–15:00, Eton Avenue, NW3 3EU.
  - Twickenham — Saturday 09:00–13:00, Holly Road Car Park, TW1 4HF.
  - Walthamstow — Sunday 10:00–14:00, Town Square by 17 & Central, E17 7JN.
  - West Hampstead — Saturday 10:00–14:00, Thameslink station forecourt, NW6 1PF.
  - Westminster Bridge Lunch — Thursday 10:00–15:00, St Thomas' Hospital Gardens, SE1 7EP.
  - Wimbledon — Saturday 09:00–13:00, Wimbledon Park Primary School, SW19 8JX.
  
  The operator's current page lists 19 named market locations. The 19 entries above are the source-level count and should be used for coverage auditing. This operator schedule is evidence of recurring market operations, not a complete set of 2027 dated exceptions; the operator should be rechecked for closures and seasonal moves before each visit.
- **Jubilee Market — Covent Garden, Westminster:** the market operator confirms three distinct weekly programmes in the same covered hall: Antiques & Collectables every Monday 05:00–17:00; General Market Tuesday–Friday 10:30–19:00 (the page's header rounds some hours to 19:00, while a linked page has shown 19:00); and Arts & Crafts Saturday–Sunday 10:00–18:00. This is one venue/market operator with three day-specific market formats, not three unrelated venues. The adjacent Apple Market is a separate Covent Garden market, with handmade crafts Tuesday–Sunday and antiques/collectables on Mondays. Do not merge Apple Market and Jubilee Market solely because both are in the Piazza.
- **Wanstead Market — Redbridge:** Made in Wanstead's schedule audit identifies the first-Sunday monthly pattern and lists expected 2027 dates, but explicitly states they are not yet confirmed by Ace Events. Keep a recurring series with provisional candidate dates and a verification task; do not publish the dates as confirmed instances.
- **Bermondsey Antique Market — Southwark:** Southwark Council's contributed-event page describes every-Friday operation and exposes selected 2027 dates. This complements the weekly operator schedule above; retain the contributed-listing status and do not imply that Southwark Council organises the market.

#### Coverage and product implications

1. **Separate market brand, operator, venue and format:** Jubilee Market and Apple Market show that a single destination can host several distinct market propositions. A venue can also host multiple weekday-specific market formats.
2. **Recurring schedules are not event calendars:** LFM's 51-week operating statement and weekly schedule should populate market opening patterns, with exceptions and one-off relocations represented separately. Avoid generating hundreds of false independent event instances without an operational reason.
3. **Market locations can be hosted on school premises:** LFM venues include schools and hospital grounds. The data model must support a market's public access window and the host site's normal access policy, rather than assuming the site is generally open.
4. **Operator coverage is not borough completeness:** LFM's list is a valuable primary-source baseline, but it does not cover every London farmers' market or every independent operator. Keep borough-level source discovery open.
5. **Applications versus visitor confirmation:** Local Makers Market's published 2027 dates are visitor-facing schedule evidence; its stall application form is explicitly not a booked pitch or final trader list.
6. **Count validation:** where a source introduces a count in prose or a heading, count the individual listed markets before repeating it. The LFM page's current itemised list contains 19 entries; retain the itemised list alongside any aggregate count.
7. **Borough geography:** classify Corner Corner as Southwark (Canada Water), Abney Public Hall as Hackney (Stoke Newington), and Christchurch Hall as Redbridge (Wanstead). Preserve venue address/postcode as the primary geographic evidence where available.

#### Sources

- [Local Makers Market — official 2027 visitor dates and market hours](https://localmakers.uk/markets)
- [Local Makers Market — 2027 stall application dates and explicit application-not-booking caveat](https://localmakers.uk/apply)
- [London Farmers' Markets — operator's current market list, weekly hours and 51-week operating statement](https://www.lfm.org.uk/markets-home/)
- [Jubilee Market — official operator weekly market schedule](https://jubileemarket.co.uk/)
- [Jubilee Market — official Antiques & Collectables market details](https://jubileemarket.co.uk/our-markets-stalls/antiques-collectables/)
- [Covent Garden — Apple Market and Jubilee Market distinctions and weekly programmes](https://www.coventgarden.london/Shop/Markets)
- [Made in Wanstead — Wanstead Market dates and explicit unconfirmed 2027 status](https://madeinwanstead.com/posts/wanstead-market)
- [Southwark Council — Bermondsey Antique Market weekly schedule and selected 2027 dates](https://www.southwark.gov.uk/southwark-presents/bermondsey-antique-market)

Research only: no application code or live calendar event data changed.


#### Independent farmers' market directory cross-check and unresolved coverage leads

A separate Greater London farmers' market directory currently lists **22 markets** across the region, including several operators and markets not present in the London Farmers' Markets operator's own current location list. This is a discovery index, not primary confirmation. It provides a useful gap list for follow-up:

- **Brockley Market — Lewisham:** directory reports Saturdays 10:00–14:00.
- **Crouch End Farmers' Market — Haringey:** Saturdays 10:00–14:00; attributed by the directory to London Farmers' Markets, although it is not present in the operator's current 19-item location list.
- **Crystal Palace Food Market — Bromley/Lambeth boundary area:** Saturdays 10:00–15:00; verify exact trading site and borough before assigning a borough.
- **Dulwich Farmers' Market — Southwark:** Fridays 09:00–13:00; directory attributes it to London Farmers' Markets, but it is not present in the operator's current location list.
- **Hampstead Farmers' Market — Camden:** Saturdays 10:00–14:00.
- **Highgate Farmers' Market — Haringey:** Sundays 10:00–14:00.
- **Parsons Green Farmers' Market — Hammersmith & Fulham:** Sundays 10:00–14:00.
- **Stoke Newington Farmers' Market — Hackney:** Saturdays 10:00–14:30.
- **Wandsworth Park Farmers' Market — Wandsworth:** Sundays 10:00–14:00.
- **West Norwood Feast — Lambeth:** first Sunday of the month, 10:00–16:00; this is a broader community high-street market/festival model rather than necessarily a conventional farmers' market.

The directory also lists established markets already represented elsewhere in this report, including Borough Market, Ealing, Blackheath, Islington, Marylebone, Notting Hill, Pimlico Road, Queen's Park, Twickenham, Walthamstow and Wimbledon. Avoid duplicate series records when importing directory data; match on operator, physical site, recurring schedule and market identity, not just display name.

**Operator-count discrepancy:** the LFM operator's current public page visibly enumerates 19 market names, while the independent UK Farmers Markets organiser index attributes 17 markets to London Farmers' Markets. The two sources do not currently reconcile. Preserve both observations with source dates; do not state an authoritative operator total until the operator confirms whether the 19 visible entries include new/renamed markets or whether the directory is stale. In particular, Crouch End and Dulwich are attributed to LFM by the directory but absent from the operator's own list, which is the primary source for its current operation.

The same directory lists **Chislehurst Farmers Market** as monthly, but labels its date range 2000–2025. Treat it as a potentially discontinued market, not a current 2027 event. Its presence in a directory is not evidence of continued operation.

#### Additional sources

- [UK Farmers Markets — Greater London directory, 22 market entries and weekly schedules](https://farmers-market.org.uk/region/greater-london)
- [UK Farmers Markets — London Farmers' Markets organiser index, currently attributing 17 markets](https://farmers-market.org.uk/organisers/london-farmers-markets)
- [London Farmers' Markets — current primary operator market list, 19 visible entries](https://www.lfm.org.uk/markets-home/)
- [Understead — Greater London market directory, including historic Chislehurst listing (discovery lead only)](https://understead.org/uk/greater-london/greater-london/)

Research only: no application code or live calendar event data changed.


## Further official organiser and estate-calendar findings — 30 November 2026

This pass concentrated on estate-managed neighbourhood programming, recurring specialist markets and a cross-check of trade-facing fairs. It adds new dated Chelsea market editions, strengthens the Bermondsey evidence already recorded, and documents a useful audience-eligibility exclusion.

### New 2027 Chelsea market programme — Kensington & Chelsea

**Chelsea Art Market — Duke of York Square / Cadogan estate:** Cadogan's official 2027 estate calendar publishes two Open Art Market dates: **18 April and 13 June 2027**. The event description says visitors can browse and buy work by **30 artists**, spanning painting, ceramics, print, sculpture, embroidery and collage. These are distinct dated market editions, not merely the estate's regular weekly food market. Add as a confirmed market series with two explicit 2027 instances; retain Cadogan as the calendar publisher/estate organiser and verify the final site footprint and visitor hours with the linked event operator before displaying them. Source: [Cadogan Estates — 2027 events calendar](https://www.cadogan.co.uk/cadogan-events-calendar/).

**Duke of York Square Food Market — weekly series plus themed editions:** Cadogan describes a weekly Saturday open-air food market, **10:00–16:00**, with **45 stalls** selling food and drink. Its 2027 estate calendar separately identifies themed editions on **6 February** (Chinese New Year) and **27 March** (Easter), with family entertainment. Model this as one recurring market series with separately tagged themed instances, rather than three independent markets. The 2027 dates are estate-published; the recurring Saturday hours and stall count are published on the same page. Source: [Cadogan Estates — 2027 events calendar](https://www.cadogan.co.uk/cadogan-events-calendar/).

**Chelsea Dog Day — October 2027, date pending:** Cadogan's calendar promises a dog-themed market and related entertainment in October but does not publish a day or visitor hours. Record a month-level announced event/market lead only; do not generate a dated instance or assume that the exact market format, trader count or location footprint is final. Source: [Cadogan Estates — 2027 events calendar](https://www.cadogan.co.uk/cadogan-events-calendar/).

### Bermondsey Antique Market — stronger primary-source reconciliation

The existing Bermondsey record is supported by both Southwark Council's contributed-event listing and the market's own operator site. The operator describes the market as open every Friday, **06:00–14:00**, at **11 Bermondsey Square, London SE1 3UN**; its stall-booking page confirms the operating window and distinguishes indoor and outdoor pitches. Southwark Council's page exposes an extensive set of dated 2027 Friday sessions from **1 January through 9 July**, each shown as **07:00–14:00**. This is a genuine source-level hours conflict (operator 06:00 start; council event instances 07:00 start), not a reason to silently choose one.

**Data decision:** retain the operator's weekly schedule and its 06:00 opening as the primary recurring-hours claim; preserve council's 07:00–14:00 dated-session values as a separately sourced schedule assertion. Do not overwrite either source. The council page explicitly says the listing is publicly contributed and not a council event. The market's own site is [Bermondsey Antique Market](https://bermondseyantiquemarket.co.uk/); see also [operator stall information](https://bermondseyantiquemarket.co.uk/book-a-stall/) and [Southwark Council event listing](https://www.southwark.gov.uk/southwark-presents/bermondsey-antique-market).

### Trade-only boundary: London Book Fair

The London Book Fair publishes **16–18 March 2027** at ExCeL, Newham, and describes itself as an international publishing trade event for publishing professionals, exhibitors and business networking. Although it is a large book-industry exhibition, the reviewed visitor material positions it around professional participation rather than a general public book market. Keep it in a trade-events or industry-discovery dataset if that is in scope, but **exclude it from the public visitor market calendar unless the organiser publishes a general-public access route**. Do not mistake the presence of book exhibitors or public-facing venue pages for unrestricted public access. Sources: [London Book Fair — visitor information](https://www.londonbookfair.co.uk/en-gb/visit.html); [London Book Fair — about the event](https://www.londonbookfair.co.uk/en-gb/about.html).

### Data and research implications

1. **Estate calendars are high-value primary sources for small neighbourhood events.** They expose market editions that can be missed by city-wide directories, including the Chelsea Art Market.
2. **One weekly series can have themed dated instances.** Keep the Duke of York Square Food Market as one weekly series; attach Chinese New Year and Easter as tags/overlays on the explicitly published dates.
3. **Month-only announcements must stay month-only.** Chelsea Dog Day is announced for October, but a date must not be fabricated from the month.
4. **Preserve source-specific hours.** Bermondsey shows why a single flattened opening-time field loses provenance and hides a meaningful 60-minute discrepancy.
5. **Audience eligibility is a first-class field.** The London Book Fair is a large exhibition with an official 2027 date, but its trade/professional orientation means it should not automatically enter a general-public markets calendar.
6. **Do not treat estate-calendar publisher as necessarily the operational event producer.** Cadogan publishes the neighbourhood programme; final event operations, trader booking and on-the-day access may be managed by the market/event operator.

Research only: no application code or live calendar event data changed.


## Greenwich market-operator and council-directory reconciliation — 30 November 2026

A borough-level pass through the Royal Borough of Greenwich's own markets directory and operator pages identified several recurring market programmes and, importantly, conflicting published schedules. These are useful for coverage and source-provenance design, but the pages reviewed do not publish individual 2027 dated instances for these recurring markets. Store the series and recurrence evidence; do not manufacture a year of event instances from a rule.

### Confirmed recurring series and operator details

| Market / format | Physical location | Published schedule | Evidence and treatment |
|---|---|---|---|
| Royal Arsenal Farmers' Market | Artillery Square, Royal Arsenal, Woolwich, SE18 6GD | Second Saturday and last Saturday monthly, 10:00–15:00 | GCDA operator page; more than 40 independent local businesses. Recurring series confirmed; no 2027 date list found. |
| Kidbrooke Village Sunday Market | Kidbrooke Village Centre, Elford Close, SE3 9FA | Fourth Sunday monthly except December, 10:00–15:00 | Royal Borough directory; CC Events operator; fresh bread, cheese, coffee, gifts, small-business and community stalls, plus free live entertainment. |
| Kidbrooke Village Street Food Pop-ups | Pegler Square, Kidbrooke Village, SE3 9FW | Daily, 12:00–19:30 | Royal Borough directory; two street-food traders every day, run by CC Events. Treat as a recurring food offer/pop-up programme, not a full multi-stall market. |
| Severndroog Castle Producers Market | Castle Wood, Shooters Hill, SE18 3RT | First Sunday monthly except April, 10:00–15:00 | Royal Borough directory; CC Events; food, drink, candles, eco-products and health/beauty stalls. The castle's own December 2026 page confirms a monthly market in the grounds and states that it returns in March after the December event, with no January or February markets. |
| Eltham Producers' Market | Passey Place, Eltham High Street, SE9 5DA | Council directory: second and fourth Saturday monthly except December, 10:00–15:00 | Royal Borough directory; CC Events. However, Visit Greenwich pages give a conflicting fourth-Sunday schedule (10:00–14:00) and another local page says fourth Saturday. Do not settle the recurrence until the operator confirms the current schedule. |
| Greenwich Vintage Market | 2 Greenwich Church Street, SE10 9BQ | Operator: Friday–Sunday, 09:00–17:00 | Market's own website; vintage, retro, craft and handmade products, with refreshments. Visit Greenwich's directory currently displays a different weekday pattern and hours (Tuesday, Thursday–Sunday, 08:00–18:00). Preserve the conflict and prefer a direct operator check before publishing hours. |

Sources:
- [Royal Borough of Greenwich — markets directory](https://www.royalgreenwich.gov.uk/directory/37/markets)
- [Royal Arsenal Farmers' Market — GCDA operator schedule and 40+ businesses](https://www.gcdamarkets.org.uk/royalarsenalmarket)
- [Royal Arsenal Farmers' Market — Visit Greenwich listing](https://www.visitgreenwich.org.uk/shopping/royal-arsenal-farmers-market-p1393221)
- [Kidbrooke Village Sunday Market — council directory record](https://www.royalgreenwich.gov.uk/directory_record/352644/kidbrooke_village_sunday_market)
- [Kidbrooke Village Street Food Pop-ups — council directory record](https://www.royalgreenwich.gov.uk/directory_record/8305051/kidbrooke_village_street_food_pop-ups)
- [Severndroog Castle Producers Market — council directory record](https://www.royalgreenwich.gov.uk/directory_record/8305052/severndroog_castle_producers_market)
- [Severndroog Castle — December 2026 Producers' Market and seasonal pause](https://severndroogcastle.org.uk/etn/christmas-producers-market/)
- [Eltham Producers' Market — council directory record](https://www.royalgreenwich.gov.uk/directory_record/2682/eltham_producers_market)
- [Eltham Producers Market — Visit Greenwich listing](https://www.visitgreenwich.org.uk/shopping/eltham-producers-market-p1393551)
- [Eltham shopping — Visit Greenwich local page](https://www.visitgreenwich.org.uk/eltham/shopping)
- [Greenwich Vintage Market — operator website and stated hours](https://www.greenwichvintagemarket.co.uk/)
- [Greenwich Vintage Market — Visit Greenwich directory listing](https://www.visitgreenwich.org.uk/shopping/the-greenwich-vintage-market-p1421051)

### Dataset implications

1. **Recurrence is not a dated instance.** These operator and council pages establish operating rules, not a verified 2027 event calendar. A calendar may calculate candidate dates for navigation, but must label them as generated from a recurring schedule and retain the source rule and last-checked timestamp.
2. **Do not collapse daily food pop-ups into a full market.** Kidbrooke's two daily traders belong in a street-food/pop-up category with a different scale and visitor expectation from its separate fourth-Sunday makers/community market.
3. **One organiser can operate multiple formats at nearby sites.** CC Events operates distinct Kidbrooke and Severndroog/Eltham programmes. Keep series, venue and operator relationships separate.
4. **The first market of the month can be a richer edition.** The council describes Eltham's first monthly market as adding community stalls and free arts/crafts, while its schedule says second and fourth Saturdays. This could be a separate special edition only after the operator clarifies how the first-of-month statement relates to the stated dates; do not infer an extra monthly date.
5. **Source conflicts should be first-class data.** Eltham's Saturday/Sunday conflict and Greenwich Vintage Market's weekday/hour conflict demonstrate why a single opening-hours field is inadequate. Retain source-specific assertions, observation timestamps, and a resolution status.
6. **Seasonal closures are explicit schedule exceptions.** Severndroog Castle's no-market period in January and February and exception in April should be represented as recurrence exceptions, not inferred from generic monthly recurrence.

Research only: no application code or live calendar event data changed.


## Hackney, Camden and Hounslow council-source updates — 30 November 2026

This pass targeted council market pages and current market-service notices rather than event aggregators. It identified a newly established Sunday market offer in Dalston, a material operating-day change in Camden, and several Hounslow licence applications that should become monitored discovery leads rather than assumed events.

### Hackney — Ridley Road Sunday Collective

Hackney Council announced that Ridley Road Market expanded to seven-day trading in March 2026. The new **Ridley Road Sunday Collective** launched on **8 March 2026** and runs every Sunday, **10:00–16:00**, with rotating independent traders, makers and food businesses. The council says the historic market has more than 100 stalls overall; do not misattribute that total to the Sunday Collective, whose own trader lineup rotates. The Sunday programme includes handmade goods, books, clothing, textiles, ceramics and international food stalls.

**Dataset treatment:** model the weekday Ridley Road street market and the Sunday Collective as related but distinct market formats under the same market place/brand. The Sunday Collective is an established recurring series, but no individual 2027 special dates were found. Source: [Hackney Council — Ridley Road Market now opens on Sundays](https://news.hackney.gov.uk/news/ridley-road-market-now-opens-on-sundays).

### Camden — Chalton Street's expanded weekday trial

Camden Council states that **Chalton Street Market expanded from Wednesday–Friday to Monday–Friday from 19 October 2026**, initially on a trial basis. The council's market page gives a typical active trading window of approximately **10:00–16:00**, while licensed trading hours may extend from 07:00 to 19:00 and are weather-dependent. The council describes the market as a traditional food, clothing and household-goods market.

The same council update announces two 2026 festive editions: **Queen's Crescent Market on Saturday 28 November, 12:00–18:00**, and **Chalton Street Market on Friday 4 December, 12:00–18:00**, with entertainment and additional festive stalls/traders. These are dated 2026 instances only; do not roll them forward into 2027.

**Dataset treatment:** preserve the Monday–Friday expansion as a time-bounded trial/schedule change with a source timestamp and review date, not an unconditional permanent recurrence. Record the two festive events as special editions attached to their respective market series. Sources: [Camden Council — market news](https://www.camden.gov.uk/en/market-news); [Camden Council — markets in Camden](https://www.camden.gov.uk/en-GB/web/guest/markets-in-camden).

### Hounslow — pending street-trading applications as a discovery signal

Hounslow Council's current pending street-trading applications index includes documents with names referring to **Chiswick Open Arts Market**, **Chiswick Cheese Market**, **Chiswick Flower Market**, **Chiswick Antiques & Vintage Market** and **Brentford Market**. This is a valuable official lead list for monitoring market activity in the borough, but a pending application is not proof that a licence was granted, that the market is operating, or that any future date is confirmed.

**Dataset treatment:** create research/watchlist leads only, link the application document and capture its publication/status date. Do not create public dated event instances or mark a market as active until a decision, operator page or council trading schedule confirms it. Source: [London Borough of Hounslow — pending street-trading applications](https://www.hounslow.gov.uk/downloads/download/2129/pending-street-trading-applications).

### Related primary-source market references

- [Hackney Council — Chatsworth Road Market](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/chatsworth-road-market): more than 50 active traders, food, street food, handmade and unique goods; Sundays 10:00–17:00.
- [Hackney Council — Broadway Market](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/broadway-market): fresh produce, street food, clothing, arts and crafts; Saturday 09:00–17:00 and Sunday 10:00–17:00.
- [Hackney Council — Kingsland Market](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/kingsland-market): Saturday 09:00–16:00, with a separate Saturday car boot sale 07:00–14:00; goods include vintage clothing, bric-a-brac, antiques, collectables and vinyl.
- [Hackney Council — privately operated markets](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/privately-operated-markets): official register of private markets including Bohemia Place, Growing Communities farmers' market, Westgate Street Market and Netil Market.
- [Hackney Council — Well Street Market](https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/well-street-market): market products include street food, produce, fashion and live music; council page also references teenage/student makers markets.
- [Camden Council — Queen's Crescent Market](https://www.camden.gov.uk/en-GB/web/guest/markets-in-camden): Thursdays and Saturdays, with typical active hours 10:00–16:30 (later in summer); trader hours weather-dependent.
- [Camden Council — Goodge Place, Leather Lane, Plender Street and Swiss Cottage markets](https://www.camden.gov.uk/en/markets-in-camden): official operating days and typical hours, including Swiss Cottage's Wednesday farmers' market (10:00–15:00).

### Dataset implications

1. **A market can add a new weekly format without replacing its existing operation.** Ridley Road's Sunday Collective should coexist with the weekday street market and have its own trader/format evidence.
2. **Trial schedules need validity intervals.** Chalton Street's Monday–Friday expansion began on 19 October 2026 as a trial. Store the start date, trial status and review requirement; do not treat the trial as an eternal recurrence rule.
3. **Special event editions are not ordinary market sessions.** Camden's festive sessions include entertainment and additional stalls, and should be linked as special instances without changing the normal weekly schedule.
4. **Licensing records are leads, not event confirmations.** Hounslow's pending applications provide a useful early-warning feed, but a pending application does not establish approval, trading, public access or event dates.
5. **Separate market-level and format-level trader counts.** Hackney's 100+ Ridley Road stall count describes the overall market, not the Sunday Collective specifically; Chatsworth Road's 50+ active traders is tied to that market page and should not be copied to another series.

Research only: no application code or live calendar event data changed.


## Islington council market inventory and 2027 Southwark dated-instance audit — 30 November 2026

### Islington: additional official market coverage and precise format distinctions

Islington Council's current customer-facing markets page provides a consolidated primary-source schedule for council-managed and privately operated markets. The existing report already records Archway, Stroud Green, Tufnell Park, Whitecross Street and Camden Passage. This audit adds two material omissions and tightens the data model for shared market locations.

| Market / format | Location | Council-published schedule | Dataset treatment |
|---|---|---|---|
| Nag's Head Indoor Market | 22 Seven Sisters Road, Holloway, N7 6AG | Seven days: Mon 08:00–20:30; Tue–Thu 08:00–21:30; Fri–Sat 08:00–22:30; Sun 08:00–20:00 | Established indoor market, operating since 1975; second-hand and antiques, clothes, crafts, jewellery and international hot-food stalls. This is a distinct indoor market, not the Nags Head open-air weekend market. |
| Nags Head Open-Air Weekend Market | Grafton Primary School playground, Bowman's Place, Holloway | Saturday 08:00–16:00 traditional general market; Sunday 10:00–14:30 car boot; free visitor entry | Privately run. Model Saturday market and Sunday car boot as separate market formats/sessions at one venue, with different visitor expectations and inventory. |
| Chapel Market | Angel, Islington | Tuesday–Saturday 09:00–18:00; Sunday 08:30–16:00 | Traditional street market; six-day schedule. The Sunday Islington Farmers' Market is a separate specialist series operating within the same street/market location, 10:00–14:00. |
| Exmouth Market | Clerkenwell | Monday–Friday 09:00–18:00 | Council lists more than 20 designated food pitches. Do not infer weekend trading from surrounding independent shops/restaurants. |
| Camden Passage | Angel | Main days Wednesday and Saturday, approximately 08:00–17:00; extra Thursday/Friday/Sunday stalls are variable and subject to short-notice change | Council identifies three separate market areas: Pierrepoint Arcade, Charlton Place and Camden Passage. Store core recurrence separately from opportunistic extra-day trading. |

The same page reconfirms Archway Market (Saturday 10:00–17:00, 20+ independent businesses), Stroud Green Market (Sunday 10:00–14:30), Tufnell Park Market (Saturday 10:00–14:30, around 20 small businesses) and Whitecross Street (Monday–Thursday 11:00–14:00; Friday 09:00–18:00). These are council-published visitor schedules, not dated 2027 event instances.

**Primary source:** [Islington Council — Market information for customers](https://www.islington.gov.uk/business/markets/market-information-for-customers). The page also provides operator contacts and links for several markets.

### Southwark: Go East at Maltby Street — exact published 2027 coverage

Southwark Council's contributed-event page describes **Go East at Maltby Street Market** as a free weekly vintage and makers market alongside the Ropewalk, featuring vintage fashion, jewellery, art, ceramics, homeware, vinyl and cameras. The listing explicitly says it is a publicly contributed event, not a council event, and states a weekend recurrence.

The page now enumerates Saturday and Sunday instances from **2 January through 24 October 2027**, each shown as **11:00–16:00**. It does not currently expose November or December 2027 dates. This is stronger than a generic recurring-hours claim: preserve the individual council-hosted dated records that are actually listed, but do not auto-generate November/December dates from the recurrence rule. The page's Saturday 11:00–16:00 session also differs from the organiser/market description surfaced elsewhere which states Saturday 10:00–17:00; keep that source-specific hours conflict visible rather than flattening the schedule.

**Primary listing:** [Southwark Council — Go East at Maltby Street Market](https://www.southwark.gov.uk/southwark-presents/go-east-maltby-street-market).

### Barking Market: current council-linked directory still does not resolve the schedule conflict

The Redbridge Council-hosted Barking Market page now explicitly describes the "newly updated" market at **East Street, Barking, IG11 8EU**, with approximately **80 stalls**, a food-court area and public opening **Monday–Saturday, 09:00–17:00**. It publishes the LBBD contact address barkingmarket@lbbd.gov.uk. NMTF's market record still lists Monday, Tuesday, Thursday, Friday and Saturday and approximately 60 stalls per trading day, with LBBD named as operator.

This strengthens the current Monday–Saturday / 80-stall claim as a current council-linked public-information assertion, but the page is hosted by Redbridge rather than LBBD and the NMTF record remains inconsistent. It does not establish whether the market's current manager has explicitly approved the six-day schedule or whether every listed day has the full stall count.

**Dataset treatment:** retain both assertions with source publisher, source timestamp and review status. Do not treat 80 stalls as a guaranteed daily attendance or pitch count, and do not silently delete NMTF's Wednesday omission. Direct confirmation from the LBBD market manager remains outstanding.

Sources: [Redbridge Council-hosted Barking Market listing](https://www.redbridge.gov.uk/discover/directory/barking-market/); [NMTF Barking Outdoor Market record](https://www.nmtf.co.uk/market-near-me/barking-outdoor-market).

### Data-model implications

1. **Same street, different market series:** Chapel Market's Sunday farmers' market should be a distinct series from the general street market, despite co-location and overlapping public hours.
2. **Same venue, different format and audience:** Nags Head's Saturday general market and Sunday car boot need separate recurrence, category, trader inventory and visitor-session records; its indoor market is a third distinct series.
3. **Core versus variable operating days:** Camden Passage's Wednesday/Saturday core schedule should not be contaminated by variable extra-day trading.
4. **Dated recurrence feeds can be incomplete:** Go East's page currently exposes 2027 dates only through 24 October. Preserve the published instances and the recurrence rule separately; missing late-year dates are not confirmation and should be generated only as provisional candidates if the product supports them.
5. **Council-hosted does not mean council-operated:** both Go East and Bermondsey Antique Market are explicitly marked publicly contributed. Store event publisher and event organiser independently.
6. **Market scale claims need scope:** Islington's "20+ pitches" for Exmouth Market and around 20 traders at Tufnell Park belong to those individual markets; Barking's approximate 80 stalls is a current market-level claim, not guaranteed attendance on every trading day.

Research only: no application code or live calendar event data changed.


## Tower Hamlets official market inventory cross-check — 30 November 2026

The borough's visitor-facing markets page provides detailed public schedules for its major markets. A separate council FAQ says the borough supports **10 street markets** and names Sclater Street, while the visitor-facing page says Columbia Road is a flower market and refers to "the other 8" general markets. The two official pages do not present a fully reconciled inventory: Sclater Street appears in the 10-market FAQ but not in the detailed visitor page; the visitor page includes Petticoat Lane Street Food as a weekday format in addition to the Sunday Petticoat Lane market.

### Current visitor schedule from Tower Hamlets Council

| Market / format | Council-published days and public hours | Product / location notes |
|---|---|---|
| Brick Lane Market | Sunday, 10:00–15:00 | Brick Lane, E1; fashion, food, art, flea-market stalls, jewellery and retro clothing. |
| Columbia Road Flower Market | Sunday, 08:00–14:00 | Columbia Road, E2; flowers and plants. |
| Petticoat Lane Market | Sunday, 09:00–15:00 | Main area Middlesex Street plus Cobb, Leyden, New Goulston, Old Castle, Strype, Toynbee and Goulston Streets, E1; textiles, fashion and leather goods. |
| Petticoat Lane Street Food / weekday trading | Monday–Friday, 08:00–16:00 | Wentworth Street / Goulston Street / Bell Lane area; weekday street-food sellers and some general goods. Keep separate from the Sunday multi-street Petticoat Lane market. |
| Whitechapel Market | Monday–Saturday, 08:00–18:00 | Whitechapel Road, E1; produce, spices, fashion, cultural wear and jewellery. |
| Chrisp Street Market | Monday–Saturday, 08:00–18:00 | Chrisp Street, E14; produce, clothing, linens, household goods and food businesses. |
| Roman Road Market | Tuesday, Thursday and Saturday, 08:00–18:00 | Roman Road, E3; clothing, household goods, toys, cosmetics and jewellery. Council notes a retro-style extension on the third Saturday of the month. |
| Roman Road Square / Globe Town Market | Monday–Saturday, 08:00–18:00 | Roman Road Square, E2 0RN; produce, fish and food sellers. Separate from the linear Roman Road Market. |
| Watney Market | Monday–Saturday, 08:30–18:00 | Watney Street, E1; fruit, vegetables, fashion, cultural wear, household goods and gadgets. |
| Bethnal Green Market | Monday–Saturday, 08:00–18:00 | Bethnal Green Road, E2; clothes, fruit and vegetables. |

**Official sources:**
- [Tower Hamlets Council — Markets in Tower Hamlets (visitor locations, commodities and public hours)](https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_in_tower_hamlets.aspx)
- [Tower Hamlets Council — Markets FAQ (10-market inventory including Sclater Street)](https://www.towerhamlets.gov.uk/FAQs/THBusinessOpen/Markets.aspx)
- [Tower Hamlets Council — Market trader information (operator and trader-management context)](https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_information/markets_trader_information.aspx)

### Inventory discrepancy and dataset treatment

- The visitor page lists nine principal market places: Brick Lane, Columbia Road, Petticoat Lane, Whitechapel, Chrisp Street, Roman Road, Roman Road Square, Watney and Bethnal Green. It separately describes weekday Petticoat Lane Street Food.
- The FAQ lists ten street markets: Brick Lane, Bethnal Green Road, Chrisp Street, Columbia Road, Petticoat Lane, Roman Road, Roman Road Square (Globe Town), Sclater Street, Watney and Whitechapel.
- **Sclater Street** is therefore a current council-inventory lead requiring its own location, public hours and commodity verification; do not invent these from the borough-level list.
- The visitor page's "other 8" wording does not reconcile neatly with its detailed list when the separate weekday Petticoat Lane Street Food format is counted. Preserve the actual named pages and source-level inventory counts rather than hard-coding a single borough total.
- Tower Hamlets describes 10 street markets in the FAQ, but its trader-information page also states that it manages, promotes, licences and supports independent commercial street trading with more than 2,500 pitches. The pitch count is borough-wide and must not be allocated to any one market.
- Tower Hamlets' Roman Road Market and Roman Road Square / Globe Town Market are distinct series despite their shared naming and proximity. Columbia Road's 60 independent shops are nearby retail businesses, not 60 market stalls; do not misattribute the shop count to the flower market.

### Product implications

1. **Borough inventory completeness needs a reconciliation state.** Store a borough's official market count as a sourced assertion, and track which named series are individually described, missing, historic or awaiting verification.
2. **One brand can include geographically distributed components.** Petticoat Lane Sunday market spans multiple streets, while weekday food sellers cluster in a smaller Wentworth/Goulston/Bell Lane area; represent the footprint and schedule per format.
3. **Adjacent market names are not duplicates.** Roman Road Market and Roman Road Square must remain separate entities with separate opening schedules.
4. **Monthly extensions are schedule exceptions.** Roman Road's third-Saturday retro extension should be a tagged special edition or component, not an assumption that the whole market has a different weekly recurrence.
5. **Borough pitch totals are not market stall counts.** Keep aggregate trader capacity and actual market-level trader counts as separate metrics.

Research only: no application code or live calendar event data changed.


---

## Additional borough market-inventory audit — 30 November 2026

### Tower Hamlets: Sclater Street resolved as a component of the Brick Lane footprint

The previous inventory gap is now partially resolved. Tower Hamlets' Brick Lane and Sclater Street Market Action Plan distinguishes the two operational areas and reports:

| Trading area | Days and public hours in action-plan snapshot | Product / operational detail | Evidence qualification |
|---|---|---|---|
| Brick Lane | Sunday, 10:00–15:00 | Household goods, fashion, vintage, jewellery, furniture and street food; 60 pitches in the action-plan snapshot | The action plan's snapshot reports 79% pitch occupancy; this is a dated operational measure, not a current guarantee. |
| Sclater Street | Monday–Saturday, 08:00–16:00 | Street food; 13 pitches in the action-plan snapshot | Snapshot reports 37% occupancy; not a live trader count. |

The council's street-trading licence conditions explicitly state that Brick Lane Market includes Bacon, Cygnet, Cheshire and Sclater Streets and Hare Marsh. This establishes a useful distinction between the **operational sub-area** and the **borough's counted market series**: Sclater Street should be individually searchable and schedulable as a weekday street-food component, while its relationship to the wider Brick Lane market should be explicit. Do not count it automatically as an additional independent market series in borough totals.

Sources:
- [Tower Hamlets Council — Brick Lane and Sclater Street Market Action Plan](https://democracy.towerhamlets.gov.uk/documents/s199254/Brick%20Lane%20and%20Sclater%20Street%20Market%20Action%20Plan.pdf)
- [Tower Hamlets Council — Street Trading Licence Conditions, market times appendix](https://www.towerhamlets.gov.uk/Documents/Consumer-affairs/Registration%2C-certification-and-licensing/Licensing/Street_Trading_Licence_Conditions.pdf)
- [Tower Hamlets Council — Markets FAQ, 10 named street markets](https://www.towerhamlets.gov.uk/FAQs/THBusinessOpen/Markets.aspx)

### Havering: Romford Market

The official Romford Market operator site confirms a substantial, all-weather outdoor market operating every Wednesday, Friday and Saturday. It describes more than 150 regular traders and a broad general-retail offer including fresh meat and fish, fruit and vegetables, clothing, household goods, plants, flowers, toys, jewellery, repairs and hot food.

| Field | Verified information |
|---|---|
| Market | Romford Market |
| Borough | Havering |
| Location | Market Place, Romford, RM1 3ER |
| Days | Wednesday, Friday and Saturday |
| Hours | Operator: 09:00–16:30 on Wednesday and Friday; until 17:00 Saturday |
| Trader scale | Operator says 150+ regular traders / stalls |
| Seasonality | Extra trading days in the run-up to Christmas; exact seasonal dates need a dated announcement |

**Source conflict:** a Redbridge Council-hosted directory entry gives 270 stalls and 08:30–16:30, while the official market operator gives 150+ and later Saturday closing. Havering Council's town-centre page independently confirms Wednesday, Friday and Saturday but does not publish hours or stall count. Prefer the operator for the live visitor schedule, retain the council confirmation for recurrence, and flag the 150+ versus 270 count and hours as unresolved source discrepancies. Do not treat Redbridge's hosting of the directory entry as evidence that Romford is in Redbridge.

Sources:
- [Romford Market — official operator site and opening times](https://www.romford-market.co.uk/)
- [Havering Council — Romford town-centre page](https://www.havering.gov.uk/romford)
- [Redbridge Council — Romford Market directory entry (conflicting count/hours)](https://www.redbridge.gov.uk/discover/directory/romford-market)

### Enfield: Enfield Charter Market

The market's current operator website confirms Enfield Charter Market in The Market Place / Church Street, Enfield Town, EN2 6LN, with public trading Thursday, Friday and Saturday, 09:00–16:00. It describes the market as holding a charter dating to 1303 and separately identifies an open-air food court trading daily. The daily food court should not be conflated with the three-day charter market: represent it as a distinct food-court component or linked series with its own recurrence and hours only where the operator publishes them.

Sources:
- [Enfield Market — official operator site](https://enfieldmarket.co.uk/)
- [Enfield Market — visitor information](https://enfieldmarket.co.uk/visit/)

### Barnet: Barnet Market at The Spires

The current market-host venue, The Spires, confirms Barnet Market runs every Wednesday and Saturday, 08:00–15:00. Its current description highlights fresh fruit and vegetables, bread, pastries, cakes, sushi and street food, with a changing weekly trader line-up. A local High Barnet directory independently gives the same recurrence and hours.

| Field | Verified information |
|---|---|
| Market | Barnet Market |
| Borough | Barnet |
| Location | The Spires, High Street / Church Passage area, High Barnet |
| Days and hours | Wednesday and Saturday, 08:00–15:00 |
| Format | General food and produce market with rotating food traders |
| Trader roster | Changes weekly; do not treat the venue's example trader profiles as guaranteed attendance |

Sources:
- [The Spires — Barnet Market](https://thespiresbarnet.com/barnet-market/)
- [Love Barnet — Barnet Market](https://lovebarnet.co.uk/)

### Hammersmith & Fulham: reconcile the council's three regular markets and older operational schedules

A July 2025 council committee report lists three council-operated regular weekly markets:

| Market | Council report schedule | Public hours | Format |
|---|---|---|---|
| North End Road, SW6 1NW | Monday–Saturday | 08:00–18:00 | Mixed market |
| Lyric Square, W6 0QL | Wednesday–Friday | 08:00–17:00 | Food market |
| Wood Lane, W12 7EG | Monday–Friday | 08:00–15:00 | Food market |

The North End Road recurrence is also supported by the current Visit London listing and NMTF operator record. The Wood Lane market is located at Wood Lane / South Africa Road and is described by a local report as a council-launched weekday international food market; the July 2025 council report is the stronger current borough-wide schedule source.

**Important schedule conflict:** an older council street-market cleansing specification lists Lyric Square on Thursdays and Saturdays, with occasional Fridays, 08:00–18:00, and lists Vanston Place on alternate Sundays, 10:00–16:00. The July 2025 council-operated-market report instead lists Lyric Square Wednesday–Friday, 08:00–17:00, and does not list Vanston Place among the three regular council-operated markets. Do not merge these schedules or assume Vanston Place is still a regular market. Record the older schedule as historical/verification-needed and use the July 2025 report as the latest dated council schedule located in this pass.

Sources:
- [Hammersmith & Fulham Council — July 2025 Economy, Arts, Sports and Public Realm report pack](https://democracy.lbhf.gov.uk/documents/g7928/Public%20reports%20pack%2021st-Jul-2025%2019.00%20The%20Economy%20Arts%20Sports%20and%20Public%20Realm%20Policy%20and%20Acc.pdf)
- [Hammersmith & Fulham Council — street-market cleansing specification (older conflicting schedule)](https://www.lbhf.gov.uk/sites/default/files/section_attachments/h_f_waste_collection_and_street_collection_specification_v2.pdf)
- [Visit London — North End Road Market](https://www.visitlondon.com/things-to-do/place/43248475-north-end-road-market)
- [NMTF — North End Road Outdoor Market](https://www.nmtf.co.uk/market-near-me/north-end-road-outdoor-market)

### Dagenham Heathway: do not mistake a shopping centre for a street market

This pass did not find reliable evidence that Dagenham Heathway currently operates a separately scheduled street market. Search results surfaced the Heathway Shopping Centre, whose published opening hours are centre retail hours, not market trading hours. Those must not be imported as a market schedule. Barking Outdoor Market remains a separately evidenced LBBD market; the Dagenham Heathway name stays on the borough research watchlist pending primary evidence of an actual market, trading days and location.

The NMTF Barking Outdoor Market record identifies Monday, Tuesday, Thursday, Friday and Saturday trading, around 60 stalls on each trading day, and LBBD as operator. This conflicts with the Redbridge-hosted directory result previously captured, which described around 80 stalls and Monday–Saturday. Retain the discrepancy rather than silently selecting one count or adding a Monday/Sunday schedule without confirmation.

Sources:
- [NMTF — Barking Outdoor Market](https://www.nmtf.co.uk/market-near-me/barking-outdoor-market)
- [Heathway Shopping Centre — opening information (shopping centre, not market evidence)](https://www.heathwayshoppingcentre.co.uk/)

### Data-model and quality implications

1. **Nested trading areas:** Sclater Street demonstrates that a named sub-area can have its own hours, commodities and pitch count while remaining part of a larger licensed market footprint. Support parent market plus independently schedulable component.
2. **Conflicting live facts:** Romford demonstrates why trader counts and opening hours need source-specific values, timestamps and confidence rather than one overwritten canonical number.
3. **Distinct co-located operations:** Enfield's daily food court must not extend the Charter Market's Thursday–Saturday recurrence.
4. **Venue-hosted markets:** Barnet's market is described by its current venue host; the host's weekly trader profiles are examples, not guaranteed future attendance.
5. **Schedule validity:** Hammersmith & Fulham demonstrates that council market schedules can change; preserve effective dates and historical schedules, and do not treat old cleansing contracts as current visitor guidance.
6. **Negative evidence discipline:** no evidence found for a Dagenham Heathway street market is not proof that none exists. Keep the lead unresolved and avoid converting shopping-centre opening hours into market hours.

Research only: no application code or live calendar event data changed.


---

## Further borough market audit — Kingston, Merton and Hillingdon (30 November 2026)

### Kingston upon Thames: Ancient Market and post-fire operational context

Kingston Council's current markets page identifies the Ancient Market as the borough's one permanent market, operated by Between The Bridges. It reports 20+ permanent stalls and a seven-day schedule, 10:00–17:00, with traditional produce and retail traders plus street food. The market is therefore a year-round market series, not a dated event series.

**Critical incident/provenance note:** a fire at the market in October 2026 damaged stalls. Kingston Council's statement dated 9 October said the market would close from 10–18 October for safety and remedial works, while unaffected perimeter businesses remained open. That is a temporary closure interval, not evidence that the market series ceased. The current council markets page continues to describe the permanent market as trading seven days a week. Store the closure as a dated exception attached to the series, and do not mark the whole market permanently closed or assume every stall resumed unchanged.

| Field | Current council/market page |
|---|---|
| Market | Ancient Market |
| Borough | Kingston upon Thames |
| Location | Market Place, Kingston upon Thames, KT1 1JS |
| Recurrence | Daily, seven days a week |
| Public hours | 10:00–17:00 |
| Trader scale | 20+ permanent stalls |
| Operator | Between The Bridges |
| Status note | October 2026 temporary closure after fire; later current market page describes normal seven-day trading |

Sources:
- [Kingston Council — Markets in Kingston](https://www.kingston.gov.uk/business-and-licensing/licensing/street-trading-licences/markets-kingston)
- [Kingston Council — statement on the fire at Kingston Market, updated 9 October 2026](https://www.kingston.gov.uk/your-council/statements/statement-fire-kingston-market)
- [Kingston Council — Licensing Sub-Committee, Ancient Market application, 24 February 2026](https://moderngov.kingston.gov.uk/mgAi.aspx?ID=52224)

### Merton: council-run Mitcham and Morden markets, plus private markets

Merton Council's current market trading page confirms two council-run market sites and explicitly distinguishes them from private markets that are not subject to the council's street-trading market licensing regime.

| Market | Borough / location | Council-published trading days | Pitch count | Classification |
|---|---|---|---:|---|
| Mitcham Market | Mitcham town centre | Monday–Saturday | 28 | Council-run |
| Abbotsbury Road Market | Abbotsbury Road, Morden | Wednesday, Friday and Saturday | 6 | Council-run |
| Merton Abbey Mills | Merton | Not stated on council page | — | Private operator |
| The Piazza, Wimbledon | Wimbledon | Not stated on council page | — | Private operator |
| Wimbledon Park Farmers Market | Wimbledon Park | Not stated on council page | — | Private/operator-managed; separate series |

Merton's 2023 street-trading policy standard conditions state council market trading hours of 08:30–17:30 Monday–Saturday. The current market page confirms the days but does not repeat hours; treat the policy hours as the published standard condition, not as a guaranteed exact close time for every individual pitch or a substitute for current visitor guidance. The council page says Mitcham is the borough's main authority-run market and describes fruit, vegetables, clothes and pet supplies. It identifies Abbotsbury Road as close to Morden Underground and confirms the Wednesday/Friday/Saturday schedule.

Sources:
- [Merton Council — Market trading and licences](https://www.merton.gov.uk/business-and-consumers/street-trading/markets)
- [Merton Council — Street Trading Policy 2023, council-market standard conditions](https://www.merton.gov.uk/system/files/LB%20Merton%20Street%20Trading%20Policy%202023.pdf)

### Hillingdon: Uxbridge Indoor Market and Ruislip Duck Pond Market

Two distinct formats surfaced in this pass:

**Uxbridge Indoor Market**
- Hillingdon Council's commercial-stalls page identifies stalls in Market Square inside The Pavilions Shopping Centre, available Thursday–Saturday.
- NMTF's market record identifies it as an indoor general-retail market, operated by Uxbridge Market Traders Co. Ltd, with around 25 traders.
- Treat Thursday–Saturday as the confirmed market days; the council page does not publish visitor hours. Do not substitute the shopping centre's opening hours.

**Ruislip Duck Pond Market**
- The organiser's own Ruislip page identifies the artisan food and craft market at The Great Barn, Manor Farm, Ruislip, HA4 7QL, on the first and third Sundays of each month, 10:00–15:00.
- The organiser describes street food and artisan/craft trading and provides trader applications.
- The page currently says the market reopens on 18 January, but the captured page does not establish a complete, dated 2027 calendar. Preserve the recurrence as organiser-stated and keep individual 2027 dates unconfirmed until published.

Sources:
- [Hillingdon Council — market stalls in The Pavilions, Uxbridge](https://pre.hillingdon.gov.uk/land-property/commercial-properties-spaces-rent)
- [NMTF — Uxbridge Indoor Market](https://www.nmtf.co.uk/market-near-me/uxbridge-indoor-market)
- [Duck Pond Market — Ruislip / Manor Farm](https://duckpondmarket.com/ruislip)

### Product and data-quality implications

1. **Temporary closures are exceptions, not series deletion.** Kingston's fire-related closure demonstrates the need for dated operational interruptions with start/end dates and source timestamps.
2. **Market ownership is a first-class attribute.** Merton explicitly separates council-run markets from private markets; do not imply the council operates Merton Abbey Mills, The Piazza or Wimbledon Park Farmers Market.
3. **A policy standard is not always an exact visitor schedule.** Merton's standard trading hours should be stored with their policy provenance and distinguished from a live market-page schedule.
4. **Shopping-centre hours are not market hours.** Uxbridge has an indoor market in a shopping centre, but only Thursday–Saturday market days were confirmed in the council page.
5. **Recurrence and dated instances remain separate.** Ruislip Duck Pond's first/third-Sunday rule is organiser-published, but no complete 2027 date list was captured in this pass; do not manufacture dated instances.

Research only: no application code or live calendar event data changed.


---

## Further borough market inventory audit — Waltham Forest, Newham, Redbridge and Hounslow (30 November 2026)

### Waltham Forest: council directory exposes several distinct market series

Waltham Forest Council's local-markets directory lists Walthamstow Market, Lloyd Park Market, Walthamstow Farmers' Market, Wood Street Indoor Market and Walthamstow Sunday Social Market, plus other flea-market and pop-up vintage formats. These are not all the same market and should be modelled separately.

| Market / series | Location | Recurrence and hours | Evidence / notes |
|---|---|---|---|
| Walthamstow Market | Walthamstow High Street, E17 | Tuesday–Friday 08:00–17:00; Saturday 08:00–17:30 | Council page last updated 5 June 2026; closed Monday and Sunday. General street market, food, clothing and household goods. |
| Walthamstow Farmers' Market | Town Square, top of High Street, E17 7JN | Sunday 10:00–14:00 | Council says 20+ stalls; fresh produce, pasta, eggs, honey, preserves, vegetables, cheese, poultry and plants. |
| Lloyd Park Market | Forest Road, E17 4PP | Saturday 10:00–16:00; Sunday 10:00–16:00, hot-food stalls only | Council says around 30 food stalls on Saturday; Sunday offer is specifically hot food only. |
| Walthamstow Sunday Social Market | Walthamstow High Street, E17 7JY | Sunday 10:00–16:00 | Council describes street food, community entertainment and local brands. Page last updated January 2026; next review date September 2026, so reconfirm current operation before promoting as live. |
| Wood Street Indoor Market | Wood Street, Walthamstow | Not captured in this pass | Council directory confirms it as a separate established market; obtain current days/hours from operator before publishing. |

The borough's visitor-facing market pages are particularly valuable because they distinguish Sunday markets from the Tuesday–Saturday main street market, and specify the Lloyd Park Sunday hot-food-only limitation. The market directory also mentions additional flea markets and pop-up vintage fairs without a complete current schedule; treat these as discovery leads, not dated calendar instances.

Sources:
- [Waltham Forest Council — Local markets directory](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets)
- [Waltham Forest Council — Walthamstow Market](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-market)
- [Waltham Forest Council — Walthamstow Farmers' Market](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-farmers-market)
- [Waltham Forest Council — Lloyd Park Market](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/lloyd-park-market)
- [Waltham Forest Council — Walthamstow Sunday Social Market](https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-sunday-social-market)

### Newham: council's nine-location inventory and market-specific schedules

Newham Council's market risk assessment identifies nine street-trading locations: Queen's Market, Queen's Square, Stratford Indoor, Stratford Outdoor, The Grove, Woodgrange Road, Pilgrim's Way, Kelland Road and High Street North. The council's public visitor pages provide detailed schedules for some markets, while the risk assessment provides a borough-wide operational inventory and days for others.

| Market / location | Council schedule located | Evidence notes |
|---|---|---|
| Queen's Market, Green Street, Upton Park, E13 9BA | Tuesday, Thursday, Friday, Saturday; 09:00–18:00 | Covered market; fresh produce, fish, meat, clothing, jewellery, fabrics, haberdashery and household goods. |
| Queen's Sunday Market | Sunday; 10:00–16:00 | Separate casual-trader-only Sunday format at Queen's Market; variable second-hand and new goods, produce, clothing, jewellery and fabric. Do not fold into weekday roster. |
| Queen's Square Market, Green Street, Upton Park | Tuesday–Saturday 09:00–18:00; Sunday 10:00–16:00 | Separate open-air market next to Queen's Market. |
| Pilgrim's Way Market, East Ham, E6 | Council visitor page says Monday–Sunday, 09:00–18:00; risk assessment says five days Tuesday, Wednesday, Thursday, Friday and Saturday | Explicit source conflict; do not silently reconcile. Council visitor page also describes 13 stalls and produce, crafts, clothing, bedding, footwear and bags. |
| Stratford Indoor Market | Risk assessment: Monday–Saturday, Sunday casual | Seven-day location including Sunday casual trading; visitor hours not captured in this pass. |
| Stratford Outdoor Market | Risk assessment: Tuesday–Saturday, Sunday casual | Visitor hours not captured in this pass. |
| The Grove Market | Risk assessment: Tuesday–Saturday | Visitor hours not captured in this pass. |
| Woodgrange Road | Risk assessment: Saturday only | Visitor hours and current market title/format need verification. |
| Kelland Road | Risk assessment: Monday–Saturday | Visitor hours and current market title/format need verification. |
| High Street North | Risk assessment: Monday–Saturday | Visitor hours and current market title/format need verification. |

The assessment says Newham operates two indoor and seven outdoor locations. Its table includes Sunday casual trading exceptions at several markets; this is not the same as a full permanent Sunday market schedule. The Queen's Sunday Market is explicitly a casual-only format, separate from Queen's Market's permanent weekday trading. The borough inventory should preserve nine location records, with visitor schedule confidence varying by source completeness.

Sources:
- [Newham Council — Markets directory](https://www.newham.gov.uk/community-parks-leisure/newham-markets)
- [Newham Council — Queen's Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/3)
- [Newham Council — Queen's Sunday Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/4)
- [Newham Council — Queen's Square Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/5)
- [Newham Council — Pilgrim's Way Market](https://www.newham.gov.uk/community-parks-leisure/newham-markets/2)
- [Newham Council — Markets and Street Trading Risk Assessment v4](https://www.newham.gov.uk/downloads/file/1946/market-risk-assessment-v4)

### Redbridge: Ilford High Road trial market and monthly farmers' markets

Redbridge Council currently describes an Ilford High Road trial market in the pedestrian area. Its current town-centre events page says the market is open until 18:00 every day except Wednesday; its street-trading licences page and Ilford BID-linked trial-market page specify 09:00–18:00 and Thursday–Tuesday. This aligns on the six trading days, but the council's "every day except Wednesday" statement does not explicitly list opening time. Treat this as a trial market, not as a long-established permanent market, and retain the BID market coordinator as the operational contact.

Redbridge Council also identifies two monthly farmers'/community markets:
- Wanstead High Street: first Sunday of each month.
- George Lane, South Woodford: third Sunday of each month.
Both are operated on the council's behalf by Ace Events Ltd and offer food, craft and plant stalls. The council page includes a special seasonal exception note for Wanstead (additional December date and September date change) but the captured text is tied to a particular annual calendar and must not be projected into 2027 without a fresh schedule.

Sources:
- [Redbridge Council — Town centre events and busking / Ilford BID market](https://www.redbridge.gov.uk/business/licences-and-permits/town-centre-events-and-busking)
- [Redbridge Council — Street trading licences](https://www.redbridge.gov.uk/business/licences-and-permits/street-trading-licences/)
- [Redbridge Council — Ilford trial market](https://www.redbridge.gov.uk/discover/ilford-trial-market/)

### Hounslow: Brentford Market is evidenced, but exact recurrence requires a fresh operational source

Hounslow Council's Brentford town-centre regeneration page explicitly identifies a Sunday food market at Market Place as part of the town's cultural offer. A separate Hounslow Council pending street-trading application record identifies Brentford Market, Market Place, Brentford, TW8 8EN, with a 4 November 2026 representation deadline. The application material found in this pass is a street-trading application, not by itself proof of a settled recurring public schedule. Record Brentford Market as a council-acknowledged Sunday food-market series, but retain the exact hours, trader roster and recurrence details as requiring current operator confirmation.

The borough's pending applications page also lists Chiswick and other street-trading applications. Pending applications are not approved markets and must not be promoted as confirmed operating events.

Sources:
- [Hounslow Council — Brentford town-centre regeneration](https://www.hounslow.gov.uk/regeneration/brentford-town-centre-regeneration)
- [Hounslow Council — Pending street-trading applications](https://www.hounslow.gov.uk/street-market-trading-licensing/pending-street-trading-applications)

### Product and data-quality implications

1. **One borough may have many separate market series and formats.** Waltham Forest and Newham demonstrate why borough market inventory should not collapse all formats into a single "town market".
2. **Sunday casual trading is a distinct schedule type.** Newham's Queen's Sunday Market and other casual-Sunday exceptions need separate availability rules from permanent weekly trader schedules.
3. **Market restrictions belong on the date/format.** Lloyd Park's Sunday hot-food-only restriction is not a property of the Saturday produce market.
4. **Trial status and operator partnerships matter.** Ilford High Road is explicitly a trial market supported by Ilford BID; show trial/validity metadata and the responsible operator/contact.
5. **Visitor schedule and licensing inventory can disagree.** Newham's Pilgrim's Way page says daily while the risk assessment lists five days; preserve both source assertions and flag for reconciliation.
6. **A pending street-trading application is not an operating-market confirmation.** Brentford's application is useful evidence, but only the council's regeneration page supports the Sunday food-market identity; detailed schedule needs verification.

Research only: no application code or live calendar event data changed.


---

## Further borough market inventory audit — Bromley, Croydon, Sutton and Bexley (30 November 2026)

### Bromley: Charter Market and test-trading programme

Bromley Council confirms its Charter Market on the pedestrianised High Street between Market Square and the Churchill Theatre. It operates Thursday, Friday and Saturday, 09:00–17:00, throughout the year. The market offers traditional and specialist goods, produce, gifts, food, jewellery, crafts and vinyl.

A February 2026 procurement notice for the stall assembly and maintenance service specifies 46 market stalls weekly, with the actual number varying according to trader bookings. It also describes up to seven extended markets annually, including the Christmas extension. This is an operational capacity/service requirement, not a guaranteed 46 occupied pitches each day. Bromley Council's test-trading scheme also advertises further New Year opportunities commencing February 2027; this is evidence of a trader-development programme, not an extra weekly public market series.

| Field | Verified information |
|---|---|
| Market | Bromley Charter Market |
| Location | High Street pedestrian area, between Market Square and Churchill Theatre, Bromley |
| Days and hours | Thursday–Saturday, 09:00–17:00 |
| Operational scale | Procurement requirement for up to 46 assembled stalls; weekly trader bookings vary |
| Extended editions | Up to seven extended markets per year; Christmas extension |
| 2027 note | Test-trading opportunities from February 2027; do not create additional public dates without a published schedule |

Sources:
- [Bromley Council — Bromley Charter Market](https://www.bromley.gov.uk/markets/bromley-charter-market)
- [Bromley Council — Information for traders](https://www.bromley.gov.uk/markets/bromley-charter-market/2)
- [Find a Tender — Bromley Market Stalls Assembly & Maintenance Service, published 20 February 2026](https://www.find-tender.service.gov.uk/Notice/015665-2026/PDF)
- [Bromley Council — Test trading stall scheme](https://www.bromley.gov.uk/markets/test-trading-market-stall-scheme/2)

### Croydon: five council-listed market destinations, with different recurrence patterns

Croydon Council's current market directory lists five destinations. They are not five equivalent weekly markets:

| Market / destination | Location | Recurrence / schedule | Classification and caveats |
|---|---|---|---|
| Surrey Street Market | Surrey Street, Croydon town centre, CR0 1RG | Council says seven days a week; Monday–Saturday market trading hours in licence conditions are 06:00–18:00. Sunday market is separately promoted, with Sunday venue/public hours stated as 10:30–17:00. | Long-running daily market; Sunday programme includes a distinct alternative/artisan-food offer and weekly events. Do not assume weekday and Sunday trader mix is identical. |
| New Addington Market | Central Parade, CR0 0JD | Tuesday and Friday, 09:00–16:00 | Council trader page confirms days and hours. |
| Clocktower Market | 18 Station Street, South Norwood, SE25 5AJ | First Saturday monthly | Council directory confirms monthly recurrence; no public hours captured in this pass. |
| Crystal Palace Food Market | Haynes Lane, Upper Norwood, SE19 3AP | Every Saturday | Council describes fish, meat, bread, fruit, crafts and street food; no public hours captured in this pass. |
| North End visiting markets | North End, Croydon town centre, CR0 1TY | Up to four times a year | Croydon BID organises visiting markets; no 2027 dates published in sources captured here. Not a permanent weekly market. |

The Surrey Street sources contain schedule distinctions worth preserving. Croydon's market directory says it is a daily market; its licence conditions specify Monday–Saturday hours, while its market visitor page gives different Sunday public hours and highlights a new Sunday programme. The NMTF entry describes Sunday as an alternative market selling goods and artisan foods. Store the Sunday format separately or as a distinct weekly component under the Surrey Street umbrella.

Sources:
- [Croydon Council — Find a market](https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market)
- [Croydon Council — Surrey Street Market](https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/surrey-street-market)
- [Croydon Council — Apply for a market stall pitch](https://www.croydon.gov.uk/business-licences-and-tenders/markets/apply-market-stall-pitch)
- [Croydon Council — Surrey Street licence conditions](https://www.croydon.gov.uk/sites/default/files/Business%20licences%20and%20tenders/Markets/Application%20forms%20and%20guides/Croydon_Street_Trading_Licence_Conditions.pdf)
- [NMTF — Surrey Street Outdoor Market](https://www.nmtf.co.uk/market-near-me/surrey-street-outdoor-market)

### Sutton: Sutton High Street permanent market pitches

Sutton Council identifies Sutton High Street as one of three designated streets for permanent street trading in the borough. Its market FAQ states that the market runs every day throughout the year, including bank holidays. The FAQ describes trader set-up and exit windows rather than visitor opening hours: Monday–Saturday set-up 05:30–09:00 and exit 16:00–19:00 (later in December); Sunday set-up 08:00–10:00 and exit 15:30–17:30. These are not visitor-facing market opening hours and should not be displayed as such.

The council's permanent-pitch page explains that traders can obtain temporary licences before moving to an annual permanent licence, subject to a minimum of two trading days per week. That flexibility means not every pitch is necessarily occupied every day; the daily market recurrence should not be read as a guarantee of a full daily trader roster.

Sources:
- [Sutton Council — Street trading on Sutton High Street](https://www.sutton.gov.uk/businesses-and-licensing/licensing/street-trading/street-trading-sutton-high-street)
- [Sutton Council — Sutton Market FAQ](https://www.sutton.gov.uk/documents/d/guest/sutton-market-faq-2-)

### Bexley: Hall Place farmers' market, Saturday schedule discrepancy and 2026 seasonal market

Hall Place & Gardens' own Farmers Market page describes a regular market in the arrivals courtyard outside the visitor centre, 10:00–14:00, on the first Sunday and third Saturday of each month. However, its general opening-times page says first Sunday and second Saturday. The Hall Place event listings independently confirm first-Sunday monthly events, and a specialist farmers-market operator's 2026 calendar lists third-Saturday dates. The Saturday recurrence therefore remains a source conflict (second vs third Saturday); preserve the two assertions and do not choose a single recurrence without clarification.

| Series / event | Location | Schedule | Evidence status |
|---|---|---|---|
| Hall Place Farmers Market — Sunday | Arrivals courtyard, Hall Place & Gardens, Bourne Road, Bexley, DA5 1PQ | First Sunday monthly, 10:00–14:00 | Confirmed by venue's recurring listing and dated 2026 event records. |
| Hall Place Farmers Market — Saturday | Same venue | Venue market page says third Saturday; general opening-times page says second Saturday; operator calendar for 2026 lists third Saturdays, 10:00–14:00 | Recurrence conflict. Do not generate 2027 instances until reconciled. |
| Hall Place Christmas Craft Fair | Historic house, Hall Place | Annual event; council page captured a 14–15 November edition, 10:00–16:00 | 2026 edition only in the source captured; no 2027 date confirmed. Separate from the outdoor farmers market. |
| Hall Place Christmas Market Weekend | Courtyard, Hall Place | 3–6 December 2026; Thu/Fri 16:00–21:00, Sat/Sun 12:00–21:00 | Explicitly a new 2026 four-day edition, free entry, 25–30 stalls; do not assume it recurs in 2027. |

Sources:
- [Hall Place & Gardens — Farmers Market](https://www.hallplace.org.uk/farmers-market/)
- [Hall Place & Gardens — opening times and market recurrence](https://www.hallplace.org.uk/opening-times/)
- [Hall Place & Gardens — dated event listings](https://www.hallplace.org.uk/event/)
- [My Farmers Market — Hall Place Bexley 2026 calendar](https://www.myfarmersmarket.co.uk/bexley/)
- [Bexley Council — Hall Place Christmas Craft Fair](https://www.bexley.gov.uk/events/hall-place-christmas-craft-fair)
- [Bexley Council — Hall Place Christmas Market Weekend, 3–6 December 2026](https://www.bexley.gov.uk/events/hall-place-christmas-market-weekend)

### Product and data-quality implications

1. **Capacity is not attendance or occupied stalls.** Bromley's 46-stall assembly requirement is a service capacity, while actual bookings vary week to week.
2. **A market destination can host distinct weekly formats.** Surrey Street's Sunday alternative/artisan-food programme should not inherit weekday trader assumptions.
3. **Temporary visiting markets are not permanent series.** Croydon North End's up-to-four annual markets need individual dated instances when BID announces them.
4. **Trader set-up/exit windows are not public opening hours.** Sutton's FAQ is operational guidance for traders; show visitor hours only when explicitly published.
5. **Recurrence source conflicts must survive ingestion.** Hall Place's second-vs-third-Saturday conflict is precisely the sort of discrepancy a single canonical recurrence field would erase.
6. **A new seasonal event is not automatically annual.** Hall Place's 2026 Christmas Market Weekend is expressly new for 2026; do not infer a 2027 repeat.

Research only: no application code or live calendar event data changed.


### Lewisham and Sutton market inventory clarification — 30 November 2026

#### Lewisham: council-run street markets and separate operator markets

The current Lewisham Council market directory (published 4 November 2026) provides a strong primary-source baseline for the principal public-facing markets:

- **Lewisham Market**, in front of Lewisham Shopping Centre: Monday–Saturday 09:00–18:00; Sunday 10:00–16:00. The council describes around 64 stalls on the Monday–Saturday market and a separate Sunday general/non-perishable-goods format. Do not treat the Sunday session as an identical continuation of the weekday produce-led market.
- **Deptford Market**, comprising Deptford High Street and Douglas Way: Wednesday, Friday and Saturday 09:00–17:30. The High Street closes to traffic on market days; Douglas Way is specifically associated with bric-a-brac and second-hand goods.
- **Catford Broadway Market**: council's current visitor page states Monday–Saturday 09:00–17:00. NMTF's market record instead lists Monday, Wednesday, Thursday, Friday and Saturday. Retain the disagreement and avoid generating a Monday–Saturday schedule as a certainty until reconciled. A historic 2010 council paper gives a different, narrower set of operating days, so it is not a current schedule source.
- **Catford Centre covered market**: Tuesday–Sunday, independently managed and explicitly not operated by the Council. Keep it as a separate indoor market entity, not a covered extension of Catford Broadway Market.

The Council's directory also lists the following farmers' markets, all operated independently of the Council:
- **Brockley Market**, Lewisham College car park, Lewisham Way, SE4 1UT: Saturday 10:00–14:00.
- **Telegraph Hill Market**, Telegraph Hill (Lower) Park, SE14 5LS: Saturday 10:00–15:00.
- **Food & Farmers Market**, Beckenham Place Park, Beckenham Hill Road, BR3 1SY: Sunday 10:00–15:00.
- **Blackheath Station Car Park market** (London Farmers' Markets): Sunday 10:00–14:00.
- **Horniman market**, Horniman Museum, Forest Hill, SE23 3PQ: Sunday 10:00–15:00.

A January 2026 Council response says the Council directly manages eight market/trading locations: Lewisham Market, Deptford Market, Catford Market, Queens Thorpe Square Sydenham Market, Blackheath Market, Grove Park Cemetery, Catford Bridge Coffee trailer and Venner Road (Venner Square). These eight managed locations are a wider operational inventory, not eight equivalent, fully documented public market programmes. Keep the smaller/specialist trading sites in the source register with schedule and public-access verification outstanding; do not silently omit them or invent hours. The same Council response acknowledges dozens of markets across parks, car parks, streets and venues, including independent and pop-up formats.

Source hierarchy and reconciliation:
- Current Council visitor directory: https://lewisham.gov.uk/inmyarea/markets/deptford-markets
- Council markets landing page: https://lewisham.gov.uk/inmyarea/markets
- Council January 2026 member-question response identifying eight managed locations: https://lewisham.moderngov.co.uk/documents/g8820/Public%20reports%20pack%2028th-Jan-2026%2019.30%20Council.pdf
- NMTF Catford market-day listing: https://www.nmtf.co.uk/market-near-me/catford-broadway-market
- NMTF Deptford listing: https://www.nmtf.co.uk/market-near-me/deptford-high-street-market

#### Sutton: all three permanent licensed trading areas

Sutton Council confirms three designated streets/areas for permanent market-pitch street trading:
1. **Sutton High Street**, with designated pitches by Marshall Road.
2. **The Market, Wrythe Lane, Rosehill**.
3. **Woodmansterne Lane**.

The Council's away-from-High-Street page gives pitch and licensing information for Rosehill and Woodmansterne Lane, including the Rosehill restriction on hot food/hot drinks. It does not provide a dependable public visitor timetable or establish that each location has a fully occupied daily market. Therefore:
- retain Sutton High Street as the established public-facing market series with its separately documented visitor schedule;
- represent Rosehill and Woodmansterne Lane as designated permanent trading locations / pitch inventory with schedule and active-trader status requiring verification;
- do not convert licence availability, trader minimum-days requirements or trader setup/exit windows into public opening hours.

Sources:
- Sutton High Street: https://www.sutton.gov.uk/businesses-and-licensing/licensing/street-trading/street-trading-sutton-high-street
- Other permanent pitch locations: https://www.sutton.gov.uk/businesses-and-licensing/licensing/street-trading/street-trading-away-sutton-high-street
- Council Street Trading Policy (three designated areas): https://www.sutton.gov.uk/documents/20124/215674/Street_Trading_Policy.pdf

#### Data and product implications

- A borough's count of council-managed trading locations is not the same as the count of public-facing market series.
- A single market can have materially different weekday and Sunday formats; store those as session/format variants rather than assuming identical inventory.
- Keep council-run, independently operated, council-hosted and council-licensed markets distinct.
- Model an operator's market-day record and a council's visitor-facing schedule as separate source assertions; retain disagreement (Catford) until reconciled.
- A designated licence street or available pitch is not proof of a currently active market, an occupied stall, or a public event on every eligible day.
- Farmers' markets in a borough may be independent of the council even when listed on its official directory; preserve operator attribution and the visitor schedule.

Research only: no application code, calendar entries or live event data changed.


### Further Bexley borough market discovery — 30 November 2026

#### Erith: new Pier Road community market

- **Pier Road Erith Market**, at 68 Erith Hub, Pier Road, Erith: organiser/GCDA market page says it launched in June 2026 and runs on the first Saturday of each month. It describes a community market for local producers, makers, bakers, growers and street-food traders, with free public entry.
- The page confirms the recurring series and its launch month, but the 2027 calendar is not yet enumerated. Preserve the first-Saturday recurrence as an organiser-stated rule; do not generate confirmed 2027 instances until the organiser publishes or confirms the dates.
- This is a new, distinct market series and should not be confused with the historic Erith market. A 2025 Erith cultural/heritage strategy states that there was no longer a regular market at that time and describes previous occasional event markets. The June 2026 Pier Road launch therefore represents a newer initiative, not evidence of uninterrupted historic continuity.

Sources:
- GCDA market page: https://www.gcdamarkets.org.uk/copy-of-home
- Erith Culture, Heritage & Creativity Strategy: https://static1.squarespace.com/static/5ee8a2093afe8a2fbc6fe6a4/t/681a05384fd2fa6188898b99/1746535749704/FINAL-Erith-Culture-Heritage-Strategy.pdf

#### Bexleyheath: monthly indoor brand market and seasonal night-market history

- **Wakuda Market at Broadway Shopping Centre, Bexleyheath**: the organiser lists a monthly indoor market on the first Saturday, 11:00–17:00, free entry. Its published upcoming list includes Bexleyheath dates beginning 6 February 2027 (and subsequent first-Saturday editions in the displayed calendar). This is a specialist marketplace for African and Caribbean Black-owned brands and is separate from a general outdoor street market.
- **Bexleyheath Night Market**, The Broadway by the Clocktower: Bexley Council's High Streets for All page records a programme of night markets on the last Friday of each month from June through October as part of a town-centre initiative. Bexleyheath BID's promotional pages also describe the monthly Friday-evening concept. However, the material located does not establish a continuing 2027 series; retain as a historical/seasonal programme lead, not a confirmed 2027 recurrence.
- **Bexleyheath Christmas Market** appears in third-party market directories, but no current organiser-published 2027 dates were verified in this pass. Keep it as a seasonal lead only.

Sources:
- Wakuda organiser dates and locations: https://www.wakuda.co.uk/markets/
- Bexley Council High Streets for All programme: https://www.bexley.gov.uk/discover-bexley/high-streets-and-town-centres/high-streets-all-programme
- Bexleyheath BID/Enjoy Bexleyheath night-market announcement: https://www.enjoybexleyheath.co.uk/news/n5zirjv15y18mmeaea8ok9cz6tyz2m
- Stallday Bexleyheath seasonal listings (discovery lead only): https://stallday.co.uk/markets/bexleyheath-night-market

#### Hall Place: distinguish two farmers' market series

Further operator verification clarifies that Hall Place has two separate farmers' market series:
- **Hall Place Sunday Farmers Market**: first Sunday monthly, 10:00–14:00.
- **Hall Place Saturday Farmers Market**: third Saturday monthly, 10:00–14:00.

The direct My Farmers Market operator page explicitly lists both series and their separate monthly rules. This resolves the earlier apparent Saturday recurrence ambiguity in favour of a third-Saturday operator schedule, while Hall Place's own general opening-times page has at one point described a second-Saturday schedule. Retain the venue/council discrepancy as a source assertion, but use the market operator's explicit separate Saturday series as the current best-supported operational rule. The operator's 2026 calendar is not itself a confirmed 2027 date list.

Sources:
- My Farmers Market current market overview: https://www.myfarmersmarket.co.uk/
- Hall Place operator market page: https://www.myfarmersmarket.co.uk/bexley/
- Hall Place venue page: https://www.hallplace.org.uk/whats-on/farmers-market/

#### Bexley data-model implications

- A borough can have no established general street-market inventory in a particular town centre yet gain a new community-market series; retain start date and provenance rather than implying historic continuity.
- Distinguish indoor specialist brand markets from outdoor general street markets.
- Separate multiple recurring markets at one venue by series, day, operator and format (Hall Place Sunday vs Saturday).
- A monthly rule is not a list of confirmed dated instances; use recurrence only when the product explicitly labels it as organiser-stated and unconfirmed for individual dates.
- Seasonal BID programmes and third-party seasonal directory pages remain leads until a current organiser publishes the next edition.

Research only: no application code, calendar entries or live event data changed.


### Further Lewisham and Bexley market-series verification — 30 November 2026

#### Wakuda: two distinct monthly borough programmes

The organiser's current market page now exposes both borough programmes and an explicit recurrence:
- **Wakuda Market, Lewisham Shopping Centre**, North Mall, Molesworth Street, SE13 7HB: last Saturday and Sunday of every month, 11:00–17:00, free entry. The organiser's upcoming calendar lists the February–May 2027 weekends (27–28 February, 27–28 March, 24–25 April and 29–30 May).
- **Wakuda Market, Broadway Shopping Centre, Bexleyheath**: first Saturday monthly, 11:00–17:00, free entry. The organiser lists 6 February, 6 March, 3 April and 1 May 2027.

These are indoor specialist markets for African and Caribbean Black-owned brands, not council-run street markets or general farmers' markets. This is direct organiser evidence, stronger than the earlier directory-only Bexleyheath lead. The Lewisham monthly programme is an additional independent series not to be conflated with Lewisham Council's outdoor Lewisham Market.

Source: Wakuda organiser schedule https://www.wakuda.co.uk/markets/

#### Bexley: Welling nearly-new sale dates

Mum2mum Market's official event calendar publishes the following 2027 dates at Falconwood Community Centre, 31–39 Falconwood Parade, Welling:
- 6 February, 10:30–12:30
- 13 March, 10:30–12:30
- 17 April, 10:30–12:30
- 22 May, 10:30–12:30
- 19 June, 10:30–12:30
- 4 September, 10:30–12:30
- 2 October, 10:30–12:30

Classify these as ticketed/entry-policy-to-verify nearly-new baby and children's goods sale events, not recurring open-air public street markets. The published calendar gives exact dates and times but does not by itself establish free admission or walk-in eligibility; preserve the event-specific access terms as unknown until checked on the organiser's individual event page.

Source: Mum2mum organiser event calendar https://tockify.com/mum2mummarketnearlynewsales/agenda?tags=Greater-London

#### Bexley market schedule cross-check

- The direct My Farmers Market organiser listing explicitly maintains two separate Hall Place series: first-Sunday and third-Saturday monthly. The Saturday listing includes a 16 January 2027 instance; the Sunday listing includes 7 February, 7 March, 4 April and 2 May 2027.
- MRKT MAP reproduces the operator's separate recurrence and dated editions. Treat it as a secondary structured calendar, useful for discovery and cross-checking, while retaining the organiser as the source of record.
- Bexleyheath Night Market remains a seasonal BID programme with no next dates announced on the current listing; do not project it into 2027.

Sources:
- My Farmers Market organiser: https://www.myfarmersmarket.co.uk/
- Hall Place organiser page: https://www.myfarmersmarket.co.uk/bexley/
- Secondary date cross-check: https://mrktmap.uk/market/hall-place-bexley-farmers-market
- Bexleyheath Night Market current status: https://stallday.co.uk/markets/bexleyheath-night-market

#### Hillingdon: licence-street inventory is not a market inventory

Hillingdon's current Street Trading Policy lists a large number of designated licence streets across Uxbridge, Hayes, West Drayton, Yiewsley, Ruislip, Northwood, Ickenham, Harefield and other local centres. These are locations where street trading may be licensed, including shop-front displays and tables/chairs; they are not evidence that a public multi-stall market operates at each location.

The policy is useful as a borough-wide candidate-location register for future discovery, but the product must not render every designated licence street as a market. For each candidate, require independent evidence of a market organiser/operator, at least three stalls where the local market-licence definition applies, public visitor access and a current schedule. The Council's separate Pavilions page continues to identify Uxbridge indoor market stalls in Market Square on Thursdays to Saturdays; the licence-street appendix should not be used to infer additional markets in Hayes or Ruislip.

Sources:
- Hillingdon Street Trading Policy, designated licence streets: https://modgov.hillingdon.gov.uk/documents/s30003/Appendix%202%20-%20Street%20Trading%20Policy.pdf
- Hillingdon Pavilions market stalls: https://pre.hillingdon.gov.uk/land-property/commercial-properties-spaces-rent

#### Brent: historic retail evidence cautions against inventing a current market

Brent's 2018 Retail and Leisure Needs Study described Kilburn Market as trading Monday–Saturday, 09:30–17:30, but the same study concluded that Brent's town centres generally lacked street markets of significant scale. This is historic evidence, not a current 2026/2027 schedule. The Council's current street-trading page concerns licences and restrictions, not a live market directory. Keep Kilburn Market as a historical verification lead and do not create current recurring instances without a current operator/council source.

Sources:
- Brent Retail and Leisure Needs Study (2018): https://www.brent.gov.uk/-/media/files/resident-documents/planning-and-bc-documents/eb_e_01-retail-leisure-needs-study-vol1.pdf
- Brent current street trading information: https://brent.gov.uk/business/licences-and-permits/street-trading-licences/street-trading

#### Havering: market rights are a discovery and licensing constraint

Havering Council's market-rights policy states that the Council owns rights to operate a market and license other markets within a 6⅔-mile radius of Romford Market, and defines a market for this purpose as a concourse of buyers and sellers with five or more trading positions. It expressly includes car boots, table-top sales, antiques fairs, speciality markets, farmers' markets and traditional markets as potential rival markets.

This has two implications:
- A proposed event in Havering may require market-rights review even if described by its organiser as a car boot, antiques fair or specialist sale.
- The policy does not prove that any such event is currently operating. Romford remains the only verified regular traditional street market in the present borough inventory; no Upminster, Hornchurch or Rainham recurring market schedule was established in this pass.

Havering's current town-centre pages confirm Romford Market on Wednesdays, Fridays and Saturdays, with extra pre-Christmas trading days; they do not identify a comparable regular market in the other six town centres.

Sources:
- Havering Market Rights Policy: https://democracy.havering.gov.uk/documents/s13323/128%20APPENDIX.pdf
- Havering seven town centres / Romford: https://www.havering.gov.uk/havering-town-centres/haverings-seven-town-centres
- Havering town-centre directory: https://www.havering.gov.uk/havering-town-centres

#### Product implications

- Indoor brand marketplaces, nearly-new sale events, farmers' markets and outdoor street markets must remain distinct event/market formats even when all use stalls.
- Exact organiser-published future instances should be stored independently from the recurrence rule; both are useful and neither should overwrite the other.
- A licensing geography or market-rights restriction is not evidence of an active market. Keep regulatory candidate locations and operating market entities in separate datasets.
- Historic market schedules must carry their source date and confidence, and must not seed current recurrence.
- Borough market discovery should include regulatory constraints (such as Havering's market rights) without treating those constraints as event listings.

Research only: no application code, calendar entries or live event data changed.


### Harrow and Brent follow-up: regulatory evidence versus operating markets — 30 November 2026

#### Harrow

Harrow Council's current street-trading pages distinguish:
- a stall/pitch licence for a trader in an authorised area;
- a market licence for an outdoor space with three or more stalls;
- temporary/event market applications, for which the Council may request a trader/pitch list.

The policy regulates markets and stalls but does not itself provide a public directory or prove that a recurring market is currently operating in Harrow, Wealdstone, Pinner, Stanmore, Kenton or other town centres. Harrow's 2024 Economic Needs Study and town-centre guides are useful for geography and retail context, not as evidence of current market schedules. The Council's Countdown to Christmas Market listing for 21 November 2026 at St Mary the Virgin Kenton is a dated one-off community/festive market; it must not be converted into a recurring annual series without a 2027 announcement.

Sources:
- Harrow street-trading licence and market definition: https://www.harrow.gov.uk/licences/street-trading
- Harrow market-licence application process: https://www.harrow.gov.uk/licences/street-trading/3
- Harrow Countdown to Christmas Market (2026 dated event): https://www.harrow.gov.uk/events/event/11195/countdown-to-christmas-market
- Harrow Economic Needs Study 2024: https://www.harrow.gov.uk/downloads/file/32802/EBLE01_Harrow_Economic_Needs_Study_Update_2024.pdf

#### Brent and Kilburn

Brent's current Kilburn town-centre regeneration page explicitly describes Kilburn as having a local market. This is stronger evidence that the market remains part of the town-centre identity than the 2018 retail study alone, but it does not publish a current operating schedule, public opening hours, operator or trader roster. The 2018 study records a Kilburn Market sign advertising Monday–Saturday 09:30–17:30; this is historic visual evidence and must not be treated as a current timetable.

The 2018 study also concluded that most Brent town centres did not have street markets of significant scale at that time. This is a dated borough-wide planning assessment, not proof that no smaller or newer markets have since opened. Brent's current street-trading licence page describes temporary and casual licensing, not a comprehensive market directory.

Record Kilburn Market as an active-existence lead with schedule and operator verification outstanding. Do not create daily recurrence from the old sign. Do not infer a market in Wembley, Harlesden, Willesden, Kingsbury, Neasden or other centres solely from street-trading restrictions or licence availability.

Sources:
- Brent current Kilburn town-centre page: https://www.brent.gov.uk/business/regeneration/revitalising-our-high-streets/improve-kilburn-high-road
- Brent Retail and Leisure Needs Study (2018): https://www.brent.gov.uk/-/media/files/resident-documents/planning-and-bc-documents/eb_e_01-retail-leisure-needs-study-vol1.pdf
- Brent street-trading licence: https://brent.gov.uk/business/licences-and-permits/street-trading-licences/street-trading
- Kilburn Neighbourhood Plan evidence: https://www.brent.gov.uk/-/media/files/resident-documents/planning-and-bc-documents/spd_010-kilburn-neighbourhood-area-and-forum.pdf

#### Research and data implications

- Current council references to a "local market" can establish likely current existence but not a schedule; store existence confidence separately from hours and recurrence confidence.
- A dated historic photograph/sign may support a former or historic timetable, never a current one without corroboration.
- A council market licence definition is a legal classification threshold, not an assertion that a market is operating at a particular location.
- One-off community/festive market listings must remain dated events unless an organiser explicitly publishes recurrence.
- Borough market inventories should preserve "active existence, schedule unknown" rather than choosing between false precision and omitting a plausible market entirely.

Research only: no application code, calendar entries or live event data changed.


## Additional outer-borough market and boot-sale verification — 30 November 2026

### Bexley: Crook Log Antique & Collectors Fair

- **Series:** Crook Log Antique & Collectors Fair, Crook Log Leisure Centre, Brampton Road, Bexleyheath DA7 4HH.
- **Format:** Indoor antiques and collectors fair; organiser Haddon Events describes capacity of up to 140 stalls, covering antiques, collectables, vintage and memorabilia.
- **2027 dates:** 10 January, 7 March, 9 May and 3 October. Haddon Events' own 2026/27 dates page explicitly confirms the 10 January 2027 event; its page says further 2027 dates are to be announced. Antiques Fair Map and Antiques Atlas list the additional three dates. Treat the latter three as organiser-calendar-derived secondary corroboration, not as independently re-confirmed on the organiser's page in this pass.
- **Hours:** 10:00–16:00; early trade from 09:00 is listed by specialist fair directories. Entry fees should be checked with the organiser before publishing as fixed.
- **Data treatment:** Store the four dated instances with source-specific confirmation levels; do not infer a monthly or quarterly recurrence rule from this selected-date programme.
- **Sources:** Haddon Events 2026/27 dates; Antiques Fair Map Crook Log listing; Antiques Atlas venue listing.

### Bromley: Tripes Farm and Hayes Street Farm boot fairs

- **Tripes Farm**, Chelsfield Lane, Orpington BR6 7RS, is in the London Borough of Bromley. Its official homepage says its annual car boot sales, running for more than 30 years, will return in 2027. However, the linked schedule page still contains only the 2026 date list (22 March through 20 September) and does not yet enumerate 2027 dates. Record the 2027 return as organiser-confirmed season intent, but do not create dated 2027 instances or copy the 2026 fortnightly pattern forward.
- **Hayes Street Farm Boot Fairs**, Hayes Lane, Bromley, says its 2026 season has ended and that no further dates have been approved by Licensing; it asks visitors to watch for proposed 2027 dates and labels the next event only as April 2027. Its general information says the season normally runs April–September, usually fortnightly, but this is not a confirmed 2027 schedule. Keep it in the pending-date watchlist, not the confirmed calendar.
- Hayes Street Farm's page also says dates can change because of weather and licensing. Model approvals/cancellations as dated status changes; do not treat a generic April indication as an exact event date.
- **Sources:** Tripes Farm homepage and schedule; Hayes Street Farm Boot Fairs official homepage.

### Hounslow: Chiswick Flower Market

- **Series:** Chiswick Flower Market, Old Market Place and adjacent Chiswick High Road, W4 2DR (market footprint extends along the High Road).
- **Format:** Monthly specialist flower and plant market; organiser's homepage describes approximately 35 traders, including plant nurseries and British flower growers.
- **Recurrence:** First Sunday of each month except January.
- **Seasonal visitor hours:** 09:00–16:00 May–September; 09:30–15:30 October–April.
- **2027 instances:** The organiser's calendar, checked 30 November 2026, only lists 4 October, 1 November and 6 December 2026. The recurrence is explicitly organiser-published, but no 2027 dates are enumerated on that calendar. Store recurrence as a stated rule with unmaterialised future instances; do not present 2027 first Sundays as confirmed dated events.
- **Operational detail:** A Hounslow Licensing Panel pack from December 2025 describes a permitted market footprint of up to 65 3m x 3m pitches and Sunday trading 09:00–16:00, with set-up from 07:00 and clearance by 17:30. These are licence/pitch parameters, not additional visitor hours; retain the distinction.
- **Sources:** Chiswick Flower Market calendar and homepage; Hounslow Licensing Panel public pack (8 December 2025).

### Havering: 1st Upminster Scouts Indoor Boot Sale

- **Series:** 1st Upminster Scouts Indoor Boot Sale, Gwillcoo Hall, 25–27 Brookdale Avenue, Upminster RM14 2LT.
- **Format:** Scout-group fundraising indoor boot sale; buyers from 10:00, sellers from 09:00, typically finishes around 13:00; buyer entry is listed as free by the specialist directory.
- **Recurrence:** First Saturday of each month, according to the Scout sale description reproduced by a specialist directory and a listing said to be checked against the organiser/council website in September–October 2026.
- **2027 treatment:** A directory calculates 2 January and 6 February 2027 from the monthly recurrence and explicitly labels them expected, not organiser-published dates. Keep these as projected instances only, not confirmed events. Seek the Scout Group's own dated notice before upgrading confidence.
- **Other lead:** Elm Park Indoor Boot Sale appears in the same directory, but its current date pattern and organiser confirmation were not sufficiently established in this pass; retain as an unverified lead only.
- **Sources:** Specialist Car Boot Directory listing; Car Boot Calendar listing referencing the Havering Council/organiser description.

### Cross-borough evidence and data-quality decisions

- A recurring rule and an organiser's intention to return are not equivalent to a dated event instance. The 2027 Tripes Farm return, Chiswick Flower Market's first-Sunday rule and the Upminster Scouts monthly pattern should remain distinct data states until dated instances are published.
- Third-party event directories can provide useful corroboration and discovery coverage, but their derived dates must be labelled as projections where the organiser has not published them. This is particularly important for Crook Log's later 2027 dates and the Upminster Scouts 2027 instances.
- A generic month label (for example, “April 2027”) is not a date. A licence approval pending state must not be rendered as an event that visitors can confidently plan around.
- Licence pitch capacity, trader set-up/clearance windows and public visitor hours are separate fields. The Chiswick Licensing Panel pack is a useful example: pitch footprint and operational windows should not be displayed as public opening hours.
- Boot sales, nearly-new sales, antiques fairs, flower markets and general street markets should remain separately typed even when all are browse-and-buy events. Their recurrence, indoor/outdoor constraints, trader model and public-entry details differ materially.



## Further Brent, Bromley and Richmond market checks — 30 November 2026

### Brent: Queen's Park Farmers' Market and Salusbury Sunday Market are separate series

- **Queen's Park Farmers' Market** is operated by London Farmers' Markets at Salusbury Primary School, Salusbury Road, NW6 6RG. The operator's current market directory states every Sunday, 10:00–14:00; the market has operated since 2003. The directory is the stronger source for the recurrence and hours.
- Third-party event calendars enumerate dated Sunday instances into 2027, including January and later months. The Artisan Food Trail page exposes 2027 dates through at least August, while the operator's own market directory confirms the weekly schedule but does not publish a year-long 2027 date list. The event calendar's dates can be stored as individually sourced third-party instances, with source provenance, but should not be represented as an explicit operator-issued annual calendar.
- **Salusbury Sunday Market** is a distinct indoor curated market trading alongside the farmers' market. Its organiser describes independent makers, small businesses and curated vintage stalls. It operates seasonally: spring February–July and winter September–December. The organiser says seasonal dates are issued in December for spring and July for winter; no exact 2027 dates were established in this pass.
- **Data treatment:** Separate series IDs, organisers, format and instance schedules. The indoor market is not simply an indoor extension of the farmers' market, even though the venue is shared. Do not assume the two markets share trader lists, dates, opening hours or public-access arrangements.
- **Sources:** London Farmers' Markets official market directory; Salusbury Sunday Market organiser page; Artisan Food Trail's dated Queen's Park event calendar; MRKT MAP recurring-series page.

### Bromley: Chislehurst Farmers Market

- **Series:** Chislehurst Farmers Market, Hornbrook House Car Park, High Street, Chislehurst BR7 5AB.
- **Operator:** My Farmers Market.
- **Recurrence and visitor hours:** Third Sunday of the month, 10:00–14:00, according to the operator's market page.
- **Current dated evidence:** The operator page displayed the 15 November 2026 instance and a named stallholder list, with an update timestamp of 13 November 2026. Its organiser-wide events page separately listed the next Chislehurst event on 20 December 2026 and 17 January 2027; the latter is a published dated instance and can be included as confirmed by the operator's event feed.
- **2027 treatment:** Do not extrapolate all third Sundays for 2027 solely from the recurrence. Store the 17 January instance where the operator's own event feed publishes it; keep subsequent dates as recurrence-derived until published.
- **Sources:** My Farmers Market Chislehurst page; My Farmers Market organiser events feed.

### Richmond upon Thames: licensing page clarifies a negative inventory boundary

- Richmond Council's current street-trading page explicitly says there are no permanent market sites in the borough. This is valuable negative evidence for the Council's permanent street-market inventory, but it does not prove that the borough has no temporary fairs, occasional sales, farmers' markets or privately organised events.
- The Council's occasional-sales licensing definition covers sales with five or more stalls, vehicles or pitches where buyers and sellers meet; car boot sales commonly fall within the definition. The Council says car-park sales are included, while indoor-building and highway sales are excluded from this particular licensing category. Several exemptions also apply, including certain legally established markets and charity-led sales.
- **Data treatment:** Keep the Council's permanent-market inventory assertion separate from temporary/occasional-sale licensing. Do not treat a lack of permanent council market sites as evidence that there are no public market events in Richmond. Likewise, the occasional-sale licensing definition is not evidence that a particular sale is taking place.
- **Sources:** Richmond Council street trading page; Richmond Council occasional sales licence page.

### Brentford, Hounslow: pending application is not an active 2027 schedule

- A Hounslow Council-hosted pending street-trading application for Brentford Market lists proposed 2026 market dates from June to November, Saturday/Sunday visitor hours and stall arrangements. This is useful evidence of a proposed event programme and a named local initiative, but the document is a pending application, not proof that every proposed date took place or that the market has an approved 2027 programme.
- The application lists Saturday 11:00–18:00 and Sunday 11:00–17:00 as trading windows and names individual proposed 2026 dates. These are applicant-supplied proposals, not a standing weekly schedule.
- **Data treatment:** Preserve application status and the proposed-date provenance. Do not convert the 2026 application into a recurring weekly market or carry its dates into 2027. Seek a current organiser page, approval decision or dated 2027 announcement before promotion.
- **Source:** Hounslow Council-hosted pending street-trading application for Brentford Market.

### Data-quality implications

- A shared venue can host multiple independent series with different organisers, schedules, formats and trader rosters (Queen's Park / Salusbury is a concrete example).
- An operator's recurrence statement, a third-party event feed's generated instances, and an organiser-published dated event are three different levels of date evidence. Preserve which source asserted each date.
- Negative council inventory statements must be scoped to the inventory they actually describe (for example, permanent market sites), not broadened to all temporary or privately organised public events.
- A pending licensing application is a proposal record. It must not be promoted as an approved, active or recurring public event without an approval or delivery source.



## Central London market inventory and specialist-fair refresh — 30 November 2026

### Westminster: reconcile the current six-market inventory and historic wider strategy

- Westminster Council's current market directory says six markets require street-trading licences and its current City Plan (January 2026) names the six council-run sites: Berwick Street, Church Street, Maida Hill, Rupert Street, Strutton Ground and Tachbrook Street. The current six-market inventory should be used rather than the older 2022 strategy's wider count of nine regular markets, which included privately run farmers' markets and Cardinal Place Food Market.
- **Berwick Street, W1:** Monday–Saturday, 08:00–18:00; fruit/vegetables, flowers, coffee, dairy and international takeaway food. A temporary stall-layout change from 23 November 2026 due to nearby scaffolding is an operational exception, not a closure.
- **Church Street, NW8:** Monday–Saturday, 08:00–18:00; traditional goods, produce, household goods, clothing and takeaway food; antique quarter at the Lisson Grove end.
- **Maida Hill, W9:** Friday and Saturday, 08:00–18:00; community market with food, produce, art/craft and clothing. Council says redevelopment/improvement works have been completed and temporary licence applications are being accepted.
- **Rupert Street, W1:** Monday–Saturday, 15:00–22:00; themed trading by weekday: general market Mon/Tue, artisan food/drink/gifts Wed, world street food Thu, vintage fashion Fri, arts/crafts/jewellery Sat. Themes are subject to trader interest and may change.
- **Strutton Ground, SW1:** Monday–Friday, 08:00–18:00; lunchtime food, coffee, clothing, jewellery and books.
- **Tachbrook Street, SW1:** Monday–Saturday, 08:00–18:00; produce, butcher/fishmonger, clothing, household goods and international hot food.
- **Privately operated Westminster markets:** London Farmers' Markets runs Pimlico Road Farmers' Market on Saturdays 09:00–14:00 and Marylebone Farmers' Market on Sundays 10:00–14:00. They require street-trading licences but are not part of the six council-run street-market sites. Cardinal Place Food Market appears in the older strategy as a privately run Thursday market; its current operation was not reverified in this pass, so keep it as a historical/verification lead rather than current confirmed series.
- **Data treatment:** Maintain separate operator/management ownership and statutory licensing fields. The six current Council markets, two independent farmers' markets and older Cardinal Place listing must not be merged into one “nine Westminster markets” figure. Store Berwick Street's temporary layout as a dated operational notice.
- **Sources:** Westminster Council's markets index and current individual pages for Berwick Street, Church Street, Maida Hill, Rupert Street, Strutton Ground and Tachbrook Street; Council privately run markets page; City Plan January 2026; older Markets Strategy (historical comparison).

### Kensington and Chelsea: distinguish Council-managed markets from licensed independent operators

- The Council's current markets page identifies **Portobello Market and Golborne Road** as its headline market area and describes **Chelsea Riverside Community Market** outside Chelsea Theatre on the World’s End Estate every Friday from 12:00, with rotating stalls and a staple fruit-and-vegetable offer.
- The same Council page lists independent markets for which the Council is not the operator: Notting Hill Gate Farmers' Market; Bute Street (South Kensington) Farmers' Market; Portobello Fashion Market under the A40 Westway flyover; Acklam Village Market; Partridges Food Market at Duke of York Square; and High Street Kensington Farmers' Market.
- The Council's 2022–27 Markets Plan adds useful source provenance: London Farmers' Markets operates High Street Kensington (Sunday) and Bute Street (Saturday); Imperial College market is Tuesday; Notting Hill market Saturday; Partridges at Duke of York Square Saturday; Portobello Green and Acklam Village Friday–Sunday. The plan is a dated strategy, so verify each operator schedule before rendering as current visitor hours.
- **Data treatment:** Model the Portobello/Golborne market area, Portobello Fashion Market and Acklam Village Market as distinct formats/series, not a single continuous operator. Council licensing/management role must not be confused with independent operation. The Chelsea Riverside Friday community market is a distinct weekly series and its rotating stalls mean a stable trader roster should not be implied.
- **Sources:** RBKC Council Markets and Street Trading page (updated 6 May 2026); RBKC Markets Plan 2022–2027.

### City of London / wholesale market boundary

- City of London pages confirm that Smithfield Market operates as a wholesale market Monday–Friday 02:00–08:00 (the page notes the majority of stalls operate approximately 03:00–09:00 and that the market officially closes at midday; reconcile this unusual source wording before presenting visitor hours). It is closed Saturday and Sunday. It is not a conventional public-facing retail market and should be excluded from a consumer market discovery list unless an explicit public-access event is separately announced.
- Billingsgate Market is a wholesale fish market at Trafalgar Way, Poplar, E14 5ST, Tuesday–Saturday 04:00–08:30, closed Sunday/Monday and bank holidays. Children under 12 are not permitted on the market floor. Although geographically outside the City of London and in Tower Hamlets, it is operated by the City of London Corporation; store physical borough and operator separately. Do not list it as a City of London visitor market.
- **Data treatment:** Distinguish public retail markets, wholesale trade markets and public-access events held at market venues. Operator jurisdiction is not the physical borough. Public eligibility and visitor restrictions are first-class attributes.
- **Sources:** City of London Smithfield visitor/access page; City of London Billingsgate visitor/access page.

### Central London specialist antiques and collectors fairs

- **Adams Antiques Fairs**, Royal Horticultural Halls, Elverton Street, SW1 2PB: organiser-published 2027 dates are 24 January, 28 February, 21 March, 18 April, 16 May, 13 June, 4 July, 12 September, 3 October, 7 November and 12 December. All fairs 10:00–16:30. No August date is listed. Treat this as a series with 11 individually confirmed organiser dates, not a monthly recurrence that silently fills August.
- **CADA Our Art & Antiques Fair**, Chelsea Old Town Hall, King's Road, SW3 5EE: 18–21 March 2027. Opening hours vary by day: Thu 12:00–20:00, Fri/Sat 11:00–18:00, Sun 11:00–17:00. Ticket £10, valid all four days. This is a specialist dealer fair with a ticketed public visitor offer.
- **Kensington Antiques Fair**, West London: organiser announces Sunday 30 May 2027 and circa 150-stall capacity. The exact venue address, visitor hours and ticket terms should be fetched from the organiser's event detail before the event record is considered complete.
- **Wimbledon Homes & Antiques Fair:** Antiques Fair Map lists selected 2027 Sundays (4 April, 2 May, 20 June, 18 July, 15 August, 5 September), 09:30–14:00, at Wimbledon. The same specialist directory labels its dates “not yet confirmed”; record these only as a secondary-source lead until the organiser's own date list is verified. The directory lists buyer entry £3 cash and under-16s free, plus seller pitch prices, but those commercial terms also need organiser confirmation.
- **Peckham Salvage Yard:** Antiques Fair Map lists a 16–17 January 2027 weekend at Peckham. No organiser primary-source confirmation was obtained in this pass; retain as a secondary-source lead, not a confirmed date.
- **The Giant London Flea:** Antiques Fair Map lists 3 January, 7 February and 7 March 2027, Sundays 10:00–17:00, but the directory's own status remains “not yet confirmed”. Retain as secondary-source leads until checked against the organiser's dated programme.
- **Sources:** Adams Antiques Fairs official 2027 dates; CADA organiser fair page; Kensington Antiques Fair organiser homepage; Antiques Fair Map London listings and Sunday listing.

### Additional source and completeness rules

- Westminster's historic market strategy and current live inventory are not interchangeable: the strategy's nine-market figure includes independent operators and a Thursday market not reverified in the current directory. Store the source date and inventory scope with every count.
- Borough-wide market lists should distinguish operator, statutory licensing authority, venue owner and event publisher. This prevents false attribution of independently operated markets to councils.
- Wholesale markets should be excluded from ordinary consumer discovery by default, but retained in a separate trade/wholesale category with explicit eligibility and access restrictions.
- A specialist directory's “next date” is useful discovery evidence but must not silently upgrade an event to organiser-confirmed status. Retain exact source and confidence level for each dated instance.



## Camden, London Farmers' Markets and south/east London flea-event refresh — 30 November 2026

### Camden: Council inventory and privately managed markets

- Camden Council's current markets directory states **at least 19 regular markets**, of which **eight are public street markets managed by the Council**; the others are privately managed on private land and school car parks. This is a borough-level inventory statement, not a count of eight total markets.
- Council-managed public street-market series named on the current directory: Chalton Street, Earlham Street, Goodge Place, Inverness Street, Leather Lane, Plender Street, Queen's Crescent and Swiss Cottage.
- **Chalton Street, NW1 1JH:** historically Wednesday–Friday; from 19 October 2026 the Council says it is operating Monday–Friday on a trial basis. Traders are permitted 07:00–19:00, weather-dependent; the market is mostly active 10:00–16:00. The trial is a schedule validity interval and must not be treated as a permanent five-day recurrence without review.
- **Earlham Street, WC2H 9LN:** Monday–Saturday; permitted trader hours 07:00–19:00, mostly active 10:00–19:00; street food and clothing.
- **Goodge Place, W1T 4LZ:** Monday–Friday; permitted trader hours 07:00–19:00, mostly active 10:00–15:00; international street-food/lunchtime market.
- **Inverness Street, NW1 7HJ:** Monday–Sunday; permitted trader hours 07:00–19:00, mostly active 10:00–18:00; souvenirs, fashion and street food.
- Council's current pages for Leather Lane, Plender Street, Queen's Crescent and Swiss Cottage should be used as the primary records for their schedules; retain their existence in the official eight-market inventory even where this pass did not independently extract each page's full current hours. The directory's Open Data Portal link is the route to the authoritative spatial/pitch dataset.
- Camden's private-market category includes Camden Lock/Camden Market, Camden Passage? (Camden Passage is in Islington, not Camden, and must not be included in Camden's borough count), markets in Kings Cross redevelopment areas and school-car-park markets. Preserve the Council's broad 19+ count as an inventory assertion rather than fabricating a full itemised list from it.
- **Data treatment:** Eight Council-managed public street markets are one subset of a larger mixed-operator market ecosystem. Preserve source scope, operator, venue/land ownership and licensing separately. For Chalton Street, retain the trial's start date and a review-needed state; permitted trading hours are not public-facing hours.
- **Sources:** Camden Council, Visit Camden's markets (current page); individual market pages linked from the directory; Camden Council Open Data Portal.

### London Farmers' Markets: operator-wide schedule refresh

The operator's current “The Markets” directory lists 19 London-area market series and weekly visitor schedules. The directory is a strong operator source for these recurring series, but individual date exceptions and holiday closures still need checking before a specific visit:

| Market | Published recurrence | Visitor hours | Venue / postcode |
|---|---|---|---|
| Balham | Saturday | 09:00–13:00 | Henry Cavendish Primary School, SW12 0JA |
| Blackheath | Sunday | 10:00–14:00 | Blackheath Station car park, SE3 9LA |
| Bloomsbury Lunch | Wednesday and Thursday | 09:00–14:00 | Woburn Square, WC1H 0AA |
| Ealing | Saturday | 09:00–13:00 | Leeland Road, W13 9HH |
| Highbury Fields | Sunday, from 26 July 2026 | 10:00–14:00 | Highbury Crescent, N5 1RR |
| High Street Kensington | Sunday | 10:00–14:00 | Phillimore Walk, W8 7RX |
| Islington | Sunday | 10:00–14:00 | Chapel Market, N1 9PZ |
| Marylebone | Sunday | 10:00–14:00 | St Vincent Street / Aybrook Street, W1U 4DF |
| Notting Hill | Saturday | 10:00–14:00 | Fox Primary School, W8 7PP |
| Parliament Hill | Saturday | 10:00–14:00 | William Ellis School / Hampstead Heath entrance, NW5 1RN |
| Pimlico Road | Saturday | 09:00–14:00 | Orange Square, SW1W 8UT |
| Queen's Park | Sunday | 10:00–14:00 | Salusbury Primary School, NW6 6RG |
| South Kensington | Saturday | 09:00–14:00 | Bute Street, SW7 3EX |
| Swiss Cottage | Wednesday | 10:00–15:00 | Eton Avenue, NW3 3EU |
| Twickenham | Saturday | 09:00–13:00 | Holly Road Car Park, TW1 4HF |
| Walthamstow | Sunday | 10:00–14:00 | Town Square, E17 7JN |
| West Hampstead | Saturday | 10:00–14:00 | Thameslink station forecourt, NW6 1PF |
| Westminster Bridge Lunch | Thursday | 10:00–15:00 | St Thomas' Hospital Gardens, SE1 7EP |
| Wimbledon | Saturday | 09:00–13:00 | Wimbledon Park Primary School, SW19 8EJ |

- **Coverage implication:** The LFM operator list includes series across many boroughs and should be reconciled against borough market inventories. It currently lists 19 locations on this page; a wider market-count figure elsewhere should not be substituted for this exact page snapshot.
- **Data treatment:** Each series has its own schedule, venue and likely holiday exceptions. Do not assume the market runs every calendar week just because the operator says 51 weeks per year. Highbury Fields has an explicit 2026 start date; retain it as a new series rather than backdating it.
- **Source:** London Farmers' Markets official “The Markets” directory, retrieved 30 November 2026.

### Hackney and Newham: organiser-confirmed 2027 flea events

The Hackney Flea Market organiser's own event calendar publishes a series of 2027 events. These are dated event instances, not a weekly recurrence:

| Event | Published 2027 dates | Venue | Hours |
|---|---|---|---|
| The Giant London Flea | 3 January, 7 February, 7 March | Queen Elizabeth Olympic Park, E15 2GZ | 10:00–17:00 (3 January listing's end-time text is malformed; verify before display) |
| Hackney Flea Market | 9–10 January; 13–14 February; 13–14 March; 3–4 April; 8–9 May; 12–13 June; 10–11 July; 28–29 August; 11–12 September; 16–17 October; 27–28 November | Stoke Newington Church Street, N16 0AS | 10:00–17:00 |
| Big South London Flea | 16 January; 10 April; 23 October | Unit 8, Copeland Park, SE15 3SN | 10:00–17:00 |
| Peckham Salvage Yard | 16–17 January; 11 April; 24 October | Unit 8, Copeland Park, SE15 3SN | 10:00–17:00 |
| Under The Flyover Flea | 1 May; 19 June; 7 August | Hammersmith, W6 9PJ | 10:00–17:00 |
| Drumsheds Spring Flea | 6 June | 6 Glover Drive, N18 3HF | 10:00–16:00 |
| Walthamstow Flea Market | 18 July | Big Penny Social, Walthamstow | 11:00–17:00 |

- The organiser page contains a malformed Giant London Flea 3 January time range (“10am–5am”) and a March event whose displayed date range reads 7 March to 7 February. These are source defects; retain the exact source snapshot and flag the affected instance for manual confirmation rather than silently correcting it.
- The 2027 Hackney Flea Market events are organised at Stoke Newington Church Street; do not treat the series as a fixed monthly recurrence. The dates are event-by-event publications.
- Big South London Flea and Peckham Salvage Yard share the Copeland Park venue but are separately named event series. Their same-weekend January programme is not a single combined market.
- Under The Flyover Flea is physically in Hammersmith W6 9PJ (Hammersmith & Fulham), not Hackney. Drumsheds is N18 (Enfield), and the Walthamstow Flea listing is at Big Penny Social; classify by venue borough rather than organiser brand or website grouping.
- **Sources:** Hackney Flea Market organiser event calendar; official event ticket links embedded in the calendar.

### Bermondsey Antique Market: Council-hosted dated events versus weekly recurrence

- Southwark Council's public event listing identifies Bermondsey Antique Market as an independently contributed event, not a Council event, and says it takes place every Friday.
- The page currently enumerates dated instances 25 June, 2 July and 9 July 2027, each 07:00–14:00, alongside November/December 2026 dates. This is direct evidence for those three 2027 instances, while the general “every Friday” field is the stated recurrence.
- Earlier operator/council sources in the project disagree on visitor opening time (06:00 vs 07:00). Preserve both source-specific schedules and prefer the Council's explicitly dated 2027 entries for those instances; do not overwrite the operator's claimed 06:00 opening without reconciliation.
- The page says the event is free to attend and includes antiques, vintage, collectables, jewellery and art. Because the page is publicly contributed, its publisher is not the event organiser.
- **Sources:** Southwark Council Bermondsey Antique Market listing; operator/market information already catalogued in the borough source register.

### Coverage and modelling consequences

- Camden's 19+ market count, eight Council-managed street markets and LFM's 19-operator-series directory are three different inventory scopes. Do not compare them as like-for-like totals.
- A single organiser can run series across multiple boroughs; classify event location using the physical venue, not organiser identity.
- One venue can host multiple independent event series (Copeland Park, Queen's Park school, etc.). Use separate series and dated instances with a shared venue entity.
- Source defects in machine-readable event pages must be represented as validation warnings, not silently normalised into plausible dates or hours.
- Council-hosted event platforms can publish independently contributed listings. Publisher, organiser, operator and licensing authority are separate roles.



## Southwark and Lambeth council market inventories — 30 November 2026

### Southwark: current Council-run markets and private/community markets

- Southwark Council's current markets landing page separates Council-run markets from private/community-run markets and states that private market operators need a licence for markets with five or more pitches.
- The current Council-run markets page names five headline destinations: **Deal Porter Square**, **East Street**, **North Cross Road**, **Peckham trading/Rye Lane** and **The Blue Market**. The Blue Market's own page gives a clear current schedule: Monday–Saturday 09:00–17:00, closed Sunday, at 4 Market Place, Southwark Park Road, SE16 3UQ. The other four pages require individual schedule verification; do not infer opening hours from general town-centre or shop hours.
- The current private/community-run page names Bermondsey Square antiques market, Borough Market, Maltby Street Market and other privately run/community destinations. Borough Market is a food market and is physically in Southwark; do not repeat its historic wholesale-market description from the older 2017 policy as if it were the current retail offer.
- Southwark's 2017 Markets Policy lists a wider set of Council-licensed weekly markets: East Street, Choumert Road, Highshore Road, London Bridge, Parkstone Road, North Cross Road, The Blue, Albion Street, Atwell Road, Blackwood Street Flower Market, Westmoreland Road and Deal Porter Square. It separately lists privately operated markets licensed by the Council: Bermondsey Square Antiques Market, Camberwell Green Farmers Market, Peckham Square Farmers Market, Druid Street Market and Camberwell Green Food Market. This is a dated policy inventory, not a verified current operating schedule.
- A later retail background paper (2019) gives another historical inventory: Council-operated East Street, North Cross Road, The Blue, Choumert Road, Deal Porter Square, Peckham Square, Camberwell Green and London Bridge; privately operated/licensed Bermondsey Antiques, Maltby Street, Tabard Street/Borough High Street and Peckham Levels. The differences across sources show why an inventory should carry a source date and status rather than merging every historical name into the current live directory.
- **Data treatment:** Keep current Council directory, dated policy inventory, older retail background paper and independently contributed Council-hosted event listings as separate evidence layers. A licensed operator is not necessarily Council-operated; a Council-hosted event page is not proof the Council runs the event.
- **Sources:** Southwark Council markets and street trading landing page; current Council-run markets directory; Blue Market page; private/community markets page; Southwark Markets Policy (2017); Retail Background Paper (2019).

### Lambeth: four operator-managed markets on behalf of the Council

- Lambeth Council's current markets and street-trading page identifies four markets run on the Council's behalf: **Lower Marsh**, **Herne Hill Market (Sundays)**, **Venn Street (Saturdays)** and **Streatham Market (monthly March–December)**. The Council invites traders to apply directly to trade at these named markets.
- The same page says the Council is not currently designating new street-trading pitches while it focuses on filling existing pitches. This is a licensing/pitch availability statement, not evidence that the four market series are closed.
- The page does not provide a complete set of current public visitor hours for all four markets. Do not substitute trader licence hours, nearby shop hours or third-party old schedules for verified visitor hours. Retrieve each market operator's current schedule and venue details before promoting a specific visit.
- **Data treatment:** Operator is described as running markets “on behalf of” the Council; record Council as licensing/commissioning authority and the named operator separately when confirmed. Streatham's recurrence is monthly March–December, but no 2027 dated instances were established from the Council page in this pass.
- **Sources:** Lambeth Council Markets and Street Trading page (current page checked 30 November 2026).

### Bermondsey Antique Market: expand the Council-hosted dated-instance extraction

- Southwark Council's publicly contributed Bermondsey Antique Market page labels the market “Every Friday” and lists dated 2027 instances at 07:00–14:00. The page currently enumerates 30 April, 7/14/21/28 May, 4/11/18/25 June and 2/9 July 2027, in addition to 1 January and the November/December 2026 dates. It also labels the next upcoming date as 13 November 2026, so its “next up” summary is stale relative to the full dated-instance list.
- The event page explicitly states it is publicly contributed and not a Council event. It is free to attend and describes antiques, vintage, collectables, jewellery and art.
- **Data treatment:** Store the individual dated instances as published; flag the stale “next up” summary and preserve the 07:00–14:00 Council-hosted instance hours alongside the previously captured 06:00–14:00 specialist-directory/operator schedule. Publisher is not organiser.
- **Source:** Southwark Council Bermondsey Antique Market event page, checked 30 November 2026.

### Southwark market data integrity and inventory rules

- The 2017 Council policy, 2019 retail background paper and current Council markets directory expose different inventory scopes and names. Do not sum their rows or report a single definitive number without a dated reconciliation exercise.
- A market may appear as Council-operated, Council-licensed private operation, community-run, independently operated, or simply an event contributed to the Council website. These are separate relationships and must be represented separately.
- The current Council-run directory's short list is a discovery index, not proof that no other regular licensed markets exist. Historical inventory entries absent from the current page should be marked “historical / current operation unverified” rather than deleted or treated as confirmed.
- “Every Friday” recurrence on an event page may coexist with an incomplete or stale list of upcoming dates. Keep recurrence and dated-instance publication state independent.



## Southwark and Lambeth schedule verification and operator reconciliation — 30 November 2026

### Southwark: current visitor schedules recovered for named Council markets

- **East Street Market**, East Street/Walworth Road, SE17 1EL: Tuesday–Friday 08:00–17:00; Saturday 08:00–18:30; Sunday 08:00–16:00; closed Monday. Council describes a broad general market including produce, clothing, African fabrics, jewellery and household goods.
- **Deal Porter Square**, 21 Surrey Quays Road, SE16 7AR: daily 10:00–20:00 according to the Council's page last updated 15 October 2024. It is a food-led street market near Canada Water station and library. Retain the page's update date so this schedule is visibly older than the 2026 snapshot.
- **North Cross Road Market**, East Dulwich, SE22 9ET: Saturday 08:00–17:00. Council page describes specialist food, baked goods, coffee, jewellery, vintage clothing and craft.
- **The Blue Market**, 4 Market Place, Southwark Park Road, SE16 3UQ: Monday–Saturday 09:00–17:00; closed Sunday. Council-managed pedestrianised square with regular and guest traders.
- **Peckham trading / Rye Lane:** Council's directory describes a number of markets along Rye Lane, but the page does not resolve these into one market series or provide a single schedule. Keep as a market-area discovery group and split into separate series only when a specific operator, venue and schedule are sourced.
- **Maltby Street Market:** Operator information states Saturday 10:00–17:00 and Sunday 11:00–16:00 at Ropewalk, SE1 3PA. It is independently operated and should not be presented as Council-run merely because the Council lists it under private/community markets.
- **Borough Market:** current operator visitor page says free public access, Monday–Friday 10:00–17:00, Saturday 09:00–17:00, Sunday 10:00–16:00, with seasonal/holiday changes. It is a public food/produce market, not a wholesale-only market; do not reuse older Council policy wording that described it as wholesale.
- **Sources:** Southwark Council East Street, Deal Porter Square, North Cross Road, Blue Market and current market directory pages; Maltby Street operator page; Borough Market visitor page.

### Lambeth: Lower Marsh schedule and management conflict

- **Lower Marsh Market**, Waterloo, SE1 7RG: current market operator page says Monday–Friday 11:00–15:00, closed Saturday/Sunday. The operator's About page says the market is managed by WeAreWaterloo BID in collaboration with Lambeth Council; day-to-day operations are run by its market team.
- **Conflicting schedules:** Lambeth Film Office's location page gives a different historic/production-facing schedule: Monday–Friday weekday street food 08:00–18:00, Saturday produce/flea market 08:00–18:00, Sunday closed. NMTF lists Monday–Saturday market days. A food trader's own page lists Lower Marsh food hours 11:00–14:30. Use the market operator's current visitor page as the primary schedule and preserve the alternatives as source-specific claims; do not silently merge weekday operator hours with the film office's Saturday programme.
- The operator's trader-application page says the current application form is for the weekday market and is seeking non-food craft/produce traders for Monday, Tuesday, Wednesday and Friday (not Thursday), with hot-food applications targeting Tuesday–Thursday. This is trader recruitment and pitch allocation evidence, not a guarantee of a full daily stall mix.
- **Sources:** Lower Marsh Market Visit, About and Apply pages; Lambeth Film Office Lower Marsh location page; NMTF market details; Newdlez & Co locations.

### Lambeth: Herne Hill Market schedule

- **Herne Hill Market**, Station Square/Railton Road, SE24 0JN: every Sunday 10:00–16:00 according to the operator City & Country Farmers' Markets. Operator describes locally produced food, arts and crafts from within 100 miles and says the market has operated since 2012.
- Lambeth Council lists it among markets run on its behalf, while the operator's own site is the source for public hours and market character. Store operator and Council relationship separately.
- **Sources:** City & Country Farmers' Markets Herne Hill page; Lambeth Council Markets and Street Trading page.

### Lambeth: market operator inventory is broader than the four named Council page entries

- Lambeth Council's September 2024 Markets and Street Trading Guide distinguishes one-day markets from general street-trading pitches and identifies Herne Hill (Sunday) and Venn Street (Saturday) as one-day markets. It says South Bank trading is managed by partners, not the Council, and points to Southbank Centre Food Market and South Bank BID.
- Lambeth's current operator-fees page lists annual market operator fees for Venn Street (one day/week), Herne Hill (one day/week), Streatham Market (monthly, nine market days/year), Stockwell Market and Lower Marsh. It also lists Norwood Feast (nine market days/year) and Urban Art Fair. This is evidence of an operator/fee relationship in the Council's fee schedule, but not by itself a current public event calendar or proof that all listed series are currently active.
- **Stockwell Market** and **Norwood Feast** therefore remain additional Council-fee-schedule leads for current operator/date verification. Do not automatically add Stockwell as a currently operating public market solely from the fee line; seek current operator or Council market-page evidence.
- **Venn Street Market**, Clapham SW4, is Saturday according to Lambeth Council; the 2024 guide links to its dedicated operator website. Current exact visitor hours were not recovered in this pass.
- **Streatham Market** recurrence is monthly March–December according to the Council's current markets page and nine market days per year according to its fee schedule. The specific 2027 dates and current hours were not confirmed; do not instantiate a 2027 calendar by assumption.
- **South Bank Centre Food Market** is partner-managed rather than a Council-operated market, despite being within Lambeth. The 2024 Council guide directs traders to Southbank Centre and South Bank BID.
- **Sources:** Lambeth Council current Markets and Street Trading page; Markets and Street Trading Guide September 2024; street-trading fees page; Venn Street Market operator link.

### Data quality: current schedule is not always the fullest schedule

- For Lower Marsh, operator, Council, NMTF and film-location sources disagree on Saturday trading and opening hours. Record source-specific schedules and use a clear preferred visitor-hours source with a last-verified timestamp.
- Southwark's current market directory is a high-level index; individual market pages contain the actual schedules. Peckham's “a number of markets” description must not be flattened into a single synthetic market.
- A fee schedule can prove that a market operator relationship or fee category exists, but not the current public calendar, active trader count or a 2027 dated instance.
- A market venue may have a public schedule that differs from an individual food vendor's own hours. Model market-level hours and vendor-level opening separately.



## Further Wandsworth and specialist-market verification — 30 November 2026

### Wandsworth: Tooting's two indoor markets are separate series

- **Tooting Market**, 21–23 Tooting High Street, SW17 0SN: the current operator page describes a seven-day indoor market with food, retail and service traders. Published public access hours are Monday–Thursday 08:00–23:00, Friday–Saturday 08:00–12:00, Sunday 08:00–23:00; the Friday/Saturday “12:00” closing time is ambiguous and may be a source formatting error. Preserve the literal claim and flag it for direct confirmation rather than silently interpreting it as midnight.
- **Broadway Market**, 29 Tooting High Street, SW17 0RJ: a separate indoor market, not an extension of Tooting Market. Wandsworth Council's specialist-shops directory describes 100+ stalls and publishes Monday 09:00–18:30, Tuesday–Saturday 09:00–23:00 (shops generally close around 18:30; bars/restaurants later), Sunday 08:00–17:00. This is an older Council directory snapshot; recheck with the operator before presenting as current.
- Wandsworth's Local Plan confirms the two indoor markets occupy distinct parts of the Tooting Market Area and explicitly refers to Broadway Market and Tooting Market separately.
- **Sources:** Tooting Market current operator contact/opening page; Wandsworth Council specialist independent shops directory; Wandsworth Local Plan 2023–38.

### Wandsworth: Ram Quarter farmers' market

- **Ram Quarter Farmers' Market**, Wandsworth High Street, SW18: venue operator publishes a weekly Saturday market, 09:30–14:30, featuring local producers and artisan food/products. Treat the venue's own page as primary evidence for recurrence and hours; no 2027 dated calendar is enumerated.
- Keep separate from the Wandsworth Town Saturday market listing at Ram Quarter on local event directories: the venue's current named programme is specifically a farmers' market, and a generic event listing is not a second market series.
- **Sources:** Ram Quarter official Farmers' Market page; Wandsworth Town market events calendar (discovery cross-check only).

### Wandsworth: Northcote Road and Battersea local market areas

- Wandsworth Council's town-centre page identifies Northcote Road as home to a popular antiques market. Council independent-shop directories describe Northcote Road as a wider outdoor market area, mostly Friday and Saturday, with produce, fish, bread, pizza, olives, flowers/plants, clothing and jewellery. These descriptions should not be collapsed into a single fixed full-street stall roster; retain schedule wording as source-specific and dated.
- The same Council directory identifies **Battersea High Street Market** as a Saturday market, with a small surviving group of local traders. Its description is historical/older and requires current operational verification before promotion.
- **Hildreth Street Market**, Balham, is described by the Council directory as a small daily market with more stalls on Saturday. Treat this as a recurring market-area lead; exact current hours and stall counts were not established.
- **Northcote Antiques Market** is a separate indoor antiques venue, not synonymous with the outdoor Northcote Road street-market area. The Council directory describes it as a long-running indoor market; current public hours were not verified in this pass.
- **Sources:** Wandsworth Council Clapham Junction/Battersea town-centre page; Wandsworth Council specialist independent shops directories (older snapshots).

### Wandsworth: Capital Carboot and Balham Carboot

- **Capital Carboot Sale Pimlico**, Pimlico Academy, Lupus Street, SW1V 3AT: organiser says every Sunday year-round except Christmas, Easter and the final August bank holiday, plus two Saturdays per month. There is a source conflict in the Saturday rule: the current homepage says the first two Saturdays; its About page says the first and third Saturdays. Preserve both claims and do not generate Saturday dated instances until the organiser clarifies. Buyer entry begins at 10:00 by advance early-bird booking; later door-entry bands continue to 14:30. This is a genuine car-boot sale focused on personal second-hand goods, not a professional-trader antiques market.
- **Balham Carboot**, Henry Cavendish Primary School, Hydethorpe Road, SW12 0JA: organiser says every other Sunday from February to December, 10:00–14:00. The page says “Next Balham Carboot February 2027” but does not enumerate the full 2027 dates. Keep recurrence as organiser-stated and the first dated instance as month-only/unconfirmed until an exact date is published. Do not infer every fortnight from an assumed anchor date.
- **Sources:** Capital Carboot current homepage and About page; Balham Carboot official event page.

### 2027 specialist vintage and antiques fair dates

- **Frock Me! Vintage Fashion Fair** has a directly published 2027 programme:
  - 7 February — Chelsea Old Town Hall, 11:00–17:30; 60+ dealers.
  - 14 March — Kensington Town Hall, 11:00–17:30; 100+ dealers.
  - 11 April — Chelsea Old Town Hall, 11:00–17:30; 60+ dealers.
  - 9 May — Chelsea Old Town Hall, 11:00–17:30; 60+ dealers.
  - 6 June — Lindley Hall, Royal Horticultural Halls, 11:00–17:30; 80 dealers.
- These are individual dated editions across multiple venues, not one monthly market with a single fixed venue. Each event should retain its own venue, physical borough, dealer-count claim and date-source provenance.
- **Wembley Park Antiques & Vintage Market**, Canada Lane, Wembley, HA9 0QA: organiser publishes Sunday 4 April 2027. Trade/early entry 08:00; public entry 10:00. Organiser advertises hundreds of indoor/undercover stalls and 300+ long-standing professional dealers as a capacity/marketing claim, not a guaranteed dated trader count.
- **Sources:** Frock Me! official fair-dates pages for February, March, April, May and June 2027; Wembley Park Antiques & Vintage Market official site.

### Data-quality and modelling implications

- Market-area, indoor market, street-market, farmers' market, car-boot and specialist-fair records must remain distinct even when they share a neighbourhood, venue or organiser.
- Preserve source wording where a published time is ambiguous (Tooting Market Friday/Saturday close) or contradictory (Capital Carboot Saturday recurrence); never normalise an apparent typo into a confident visitor schedule.
- A recurring “every other Sunday” rule without an explicit anchor date is insufficient to generate reliable dated instances. Keep recurrence and dated-instance confidence separate.
- A dealer-count or stall-capacity statement is an organiser claim, not a guaranteed attendance or trader roster for each edition.
- Historical Council directories remain useful discovery evidence, but current operator pages should take precedence for live opening hours where available; retain the older Council schedule as provenance rather than silently overwriting it.



## Further independent-market and indoor-market audit — 30 November 2026

### Local Makers Market: corrected full 2027 London schedule

- Rechecked the organiser's dedicated 2027 dates page rather than relying on its trader-application form or the earlier partial snapshot. The visitor page explicitly states all markets are free entry and publishes venue-specific public hours.
- London editions currently listed:
  - **Abney Public Hall, Stoke Newington (Hackney):** Saturday 6–Sunday 7 February 2027, Samples, Seconds & Sale Market, 11:00–16:00.
  - **Corner Corner, Canada Water (Southwark):** Saturday 3 April (Spring Market), 11:00–16:00; Saturday 1 May (Spring Market), 11:00–16:00; Saturday 5 June, 11:00–16:00; Saturday 3 July (Summer Market), 11:00–16:00; Saturday 7 August (Summer Market), 11:00–16:00; Saturday 4 September, 11:00–16:00.
  - **Abney Public Hall, Stoke Newington (Hackney):** Saturday 20–Sunday 21 November 2027, Festive Market, 11:00–16:00.
  - **Christchurch Hall, Wanstead (Redbridge):** Saturday 27 November 2027, Festive Market, 11:00–16:00.
- The organiser's trader application form is not the visitor schedule and labels selected dates as preferences only; successful applications/pitch allocations are not equivalent to visitor event confirmation. Use the public dates page for visitor-facing dates and keep application state separate.
- **Sources:** Local Makers Market official 2027 market dates page; organiser trade application page.

### Greenwich Market: distinguish weekly market formats and seasonal exceptions

- Greenwich Market's official visitor page states seven-day general opening 10:00–17:30, but this is not the same as every stall category trading every day.
- The same official page states Arts & Crafts Market days are Monday, Wednesday, Friday and weekends; Antiques & Collectables Market days are Tuesday, Thursday and Friday.
- The operator's separate information page gives category-level public days and different hours: Thursday 07:30–17:30; Friday, Saturday, Sunday and Bank Holiday Monday 09:30–17:30. It does not clearly explain Monday/Tuesday/Wednesday category schedules in the same way as the visitor page.
- A 2027 temporary exception is explicitly published: stalls will be closed on Mondays 4 January through 8 February 2027 inclusive, reopening Monday 15 February; surrounding shops, pubs and cafés remain open. Record this as a dated closure exception, not a change to the market's permanent recurrence.
- Cutty Sark Street Food Market is a separate adjacent programme at Cutty Sark Gardens, not part of the Greenwich Market stall schedule. The visitor page describes Friday–Sunday service through 29 November 2026, with 10:00 start and differing Friday vs weekend closing times; do not project the 2026 season into 2027.
- **Sources:** Greenwich Market official Visit Us page; Greenwich Market operator Info page; Greenwich Market Online Antiques & Collectables page.

### Alfies Antique Market: current operator visitor details

- **Alfies Antique Market**, 13–25 Church Street, Marylebone, NW8 8DT: official operator says open Tuesday–Saturday, 10:00–18:00; free entry. It is a four-floor indoor antiques/vintage market with nearly 100 dealers according to Visit London. The operator's historic-building FAQ says lifts/stairlifts provide access to several floors but full step-free access throughout is limited; store this as an accessibility qualification, not a blanket accessible/inaccessible label.
- Distinguish the market building's public hours from each independent dealer's own business hours and availability.
- **Sources:** Alfies official Contact and FAQ pages; Visit London Alfies listing.

### Princess May Car Boot: primary organiser evidence and strict classification

- **Princess May Car Boot Sale**, Princess May School, Barretts Grove, Stoke Newington, N16 8DF: the London Car Boot Co operator page confirms every Saturday and Sunday, all year round, indoor/outdoor areas, shoppers 07:30–14:00. Early-bird entry 07:30–09:00 is £5; general entry 09:00–14:00 is £1.
- Crucially, the organiser explicitly says it is **not a market** and sales are strictly second-hand goods only, with food/drink, counterfeit goods and power tools prohibited for sellers. Model it as a car-boot sale / second-hand resale event, not as a general market or professional-trader vintage fair.
- Third-party directory listings disagree on school address wording and some fee/time details; use the organiser's own venue page as primary and retain secondary variants as source notes only.
- **Sources:** The London Car Boot Co official Princess May venue page; organiser homepage; Car Boot Directory secondary verification page.

### Farmers' market directory reconciliation

- Rechecked the London Farmers' Markets operator's current 19-location schedule against a separate Greater London farmers-market directory, which claims 22 markets. The latter includes Battersea Park, Hampstead and Highgate Farmers' Markets not visible on the current LFM operator's 19-location page. Do not add these to the LFM operator roster merely because a directory attributes them to LFM; investigate each location's present operator and active status independently.
- The current LFM operator list itself includes the 19 named series already recorded in the preceding pass. Keep the count as a snapshot of that operator page, not a definitive count of all Greater London farmers' markets.
- **Sources:** London Farmers' Markets official markets page; UK Farmers Markets Greater London directory.

### Data-quality and modelling implications

- One venue may have distinct category-specific market schedules and a general opening schedule; Greenwich demonstrates why visitor access hours must not be mistaken for the days a specific trader category operates.
- Temporary closures of stalls, while adjacent shops remain open, are dated exceptions attached to the relevant market format.
- Market buildings containing independent dealers require market-level hours plus optional dealer-level hours; do not imply all dealers are present or open whenever the building is open.
- A car boot organiser's explicit classification and seller rules override a directory's generic “market” label. Maintain separate event types for car boots, professional vintage fairs and general public markets.
- Directory market counts are scope-dependent. Record the named entities and operator attribution behind each count before comparing totals; do not merge overlapping directory snapshots into a single claimed inventory.
- Accessibility statements should retain granularity (e.g. partial lift/stairlift coverage) rather than collapsing complex buildings into a binary flag.



## Additional specialist vintage markets and car-boot coverage — 30 November 2026

### Judy's Vintage Fair: organiser-published London 2027 calendar

Judy's current London calendar publishes the following 2027 dates. These are dated market instances, not recurrence projections. Times below are visitor-facing event hours as published by the organiser.

| Date | Market / format | Venue and postcode | Visitor hours | Borough | Evidence / qualification |
|---|---|---|---|---|---|
| 16 Jan | Marylebone Market — vintage furniture, homewares, art and lighting | St Cyprian's Church, Clarence Gate, Glentworth Street, NW1 6AX | 10:30–15:30 | Westminster | Organiser calendar |
| 17 Jan | East London Market — vintage fashion, furniture, homewares, thrift and flea | The Art Pavilion, Mile End Park, Clinton Road, E3 4QY | 11:00–15:30 | Tower Hamlets | Organiser calendar |
| 23 Jan | Hampstead Market — vintage furniture, fashion, homewares and independent makers | St Jude-on-the-Hill, Central Square, NW11 7AH | 10:30–15:30 | Barnet | Organiser calendar; described as a new location |
| 29 Jan | Hyde Park Twilight Market — vintage furniture, homewares, art and lighting | St John's Hyde Park, Hyde Park Crescent, W2 2QD | 18:00–21:30 | Westminster | Organiser describes this as an evening preview for industry insiders, designers, stylists and other early-access visitors; do not classify as trade-only |
| 30 Jan | Hyde Park Market — vintage furniture, homewares, art and lighting | St John's Church, Hyde Park Crescent, W2 2QD | 10:30–15:30 | Westminster | Organiser calendar |
| 31 Jan | Crouch End Market — vintage furniture, homewares, art and lighting | Hornsey Town Hall, The Broadway, N8 9JJ | 10:30–15:30 | Haringey | Organiser calendar |
| 13 Feb | Blackheath Market — vintage furniture, homewares and decorative art | Blackheath Halls, 23 Lee Road, SE3 9RQ | 11:00–15:30 | Greenwich | Organiser describes 30 specialist traders |
| 14 Feb | Battersea Market — vintage fashion, furniture, homewares and makers | Battersea Arts Centre, Lavender Hill, SW11 5TN | 10:30–15:30 | Wandsworth | Organiser calendar |
| 21 Feb | Chelsea Market — vintage homewares, furniture, art and lighting | Chelsea Old Town Hall, King's Road, SW3 5EE | 11:00–16:00 | Kensington and Chelsea | Organiser calendar |
| 6 Mar | Regent's Park Market — vintage fashion, furniture, homewares, art and jewellery | Cecil Sharp House, 2 Regent's Park Road, NW1 7AY | 10:30–15:30 | Camden | Organiser calendar |
| 20 Mar | Hyde Park Market — vintage fashion, furniture, homewares, art and lighting | St John's Church, Hyde Park Crescent, W2 2QD | 10:30–15:30 | Westminster | Separate dated instance at same venue |
| 11 Apr | Crouch End Market — vintage furniture, homewares, art and lighting | Hornsey Town Hall, The Broadway, N8 9JJ | 10:30–15:30 | Haringey | Separate dated instance at same venue |

**Data handling:** Judy's ticketed, curated vintage fairs are distinct event instances, even when the same venue and format recur. Retain event-specific admission terms and access information from each event page; the organiser's general FAQ gives varying ticket prices, so do not assign one universal price to every instance. The organiser's event descriptions evidence the advertised product categories, not the final stallholder roster.

**Primary sources:** [Judy's London market calendar](https://judysvintagefair.com/calendar?filter_location=London); [Judy's London market listings](https://judysvintagefair.com/vintage-markets-london).

### So Last Century: 2027 vintage fair and market programme

So Last Century publishes a London programme across Beckenham, Catford, New Cross and Dulwich, with vintage furniture, lighting, ceramics, glass, homewares, decorative objects, prints, maps, records and fashion. The trader availability page lists these dated 2027 events:

| Date | Event | Venue | Borough | Evidence / qualification |
|---|---|---|---|---|
| 7 Mar | Vintage Fair | Goldsmiths, University of London, New Cross, SE14 6NW | Lewisham | Organiser-published date |
| 29 Mar (Easter Monday) | Vintage Market at the Mansion | Beckenham Place Mansion, Beckenham Hill Road, BR3 1SY | Lewisham | Organiser-published date |
| 3 May (Bank Holiday Monday) | Vintage Market at the Mansion | Beckenham Place Mansion, BR3 1SY | Lewisham | Organiser-published date |
| 31 May (Bank Holiday Monday) | Vintage Market at the Mansion | Beckenham Place Mansion, BR3 1SY | Lewisham | Organiser-published date |
| 20 Jun | Summer Vintage Market | Dulwich Picture Gallery, SE21 7AD | Southwark | Organiser-published date |
| 18 Jul | Vintage Market at the Mansion | Beckenham Place Mansion, BR3 1SY | Lewisham | Organiser-published date |
| 30 Aug (Bank Holiday Monday) | Vintage Market at the Mansion | Beckenham Place Mansion, BR3 1SY | Lewisham | Organiser-published date |
| 16–17 Oct | Vintage Fair | St Dunstan's College, Catford, SE6 4TY | Lewisham | Organiser-published two-day date |

The trader availability page does not consistently publish visitor opening hours for these 2027 instances. Do not copy the hours of the December 2026 Beckenham event (10:00–16:00) onto the 2027 events. Trader booking availability is not a public visitor ticket or confirmation of individual traders. The December 2026 Beckenham event page describes more than 40 vintage traders, but that count belongs to that specific 2026 event only.

**Primary sources:** [So Last Century — upcoming events](https://www.solastcenturyfair.co.uk/next-events/); [So Last Century — trader availability and 2027 dates](https://www.solastcenturyfair.co.uk/traders); [So Last Century — organiser and venue overview](https://www.solastcenturyfair.co.uk/).

### Car-boot sales: additional organiser-verified records and classification

| Series | Venue | Public schedule | Trading / access details | Classification and confidence |
|---|---|---|---|---|
| St Augustine's School Car Boot Sale | St Augustine's Primary School, Kilburn Park Road / Oxford Road, London NW6 | Every Saturday, 07:30–14:00; early-bird admission 07:30–10:30, general admission 10:30–14:00 | Indoor and outdoor areas; early-bird entry £5 and general entry £1 on the organiser page. Seller rules explicitly restrict sales to second-hand goods; the organiser states it is not a market. | Active recurring car-boot series; exact 2027 individual dates are not separately enumerated. Keep out of general-market counts while retaining in the wider event calendar. |
| Honeydale Farm Boot Sale | 217 Maidstone Road, Sidcup, Kent DA14 5AW | Organiser states Wednesdays, Sundays and Bank Holiday Mondays, seasonally from April to end October, weather permitting; buyers from 07:30 | Sellers from 06:30; pedestrians 50p, parking £1, under-16s free. No dogs. | Active seasonal car-boot series, but the organiser page's “April 14th” season-start date is not year-qualified and no 2027 dated instances are published. Store recurrence as source-stated / year-unconfirmed; do not generate 2027 dates. |
| Chiswick Car Boot Sale | Chiswick School, Staveley Road, W4 3UN | First Sunday monthly except January; organiser currently lists 7 Feb, 7 Mar and 4 Apr 2027; 06:30–12:30 | Buyers £2; under-12s free. Vehicle entrance Staveley Road; walk-in seller entrance Burlington Lane. | Dated 2027 instances confirmed by organiser; keep classified as a car boot sale, not a general market. |

**Primary sources:** [St Augustine's School — London Car Boot Co](https://www.londoncarboot.com/venues/st-augustines-school/); [London Car Boot Co venue overview](https://www.londoncarboot.com/); [Honeydale Farm Boot Sale](https://honeydale.co.uk/bootsale); [Chiswick Car Boot Sale](https://chiswickcarbootsale.com/).

### Research and data-quality notes

- A weekly or seasonal organiser schedule is evidence of a recurring series, not proof that every future date will operate. Preserve recurrence separately from dated instances and allow weather/venue exceptions.
- The Honeydale page's unqualified season-start date is not safe to convert into a 2027 date. A calendar generator must not silently resolve year ambiguity.
- St Augustine's and Honeydale are useful for a broad events calendar but should not inflate the count of conventional markets. Preserve organiser-defined event type and second-hand-only restrictions.
- Judy's and So Last Century are curated vintage event operators with multiple venues and dated editions. Model operator, event series, venue and dated instance separately; do not flatten all editions into one permanently open market.
- For a multi-day event, preserve the inclusive date range and do not fabricate per-day hours when the organiser has not published them.
- Borough attribution above follows the physical venue location, not the event operator's office or brand name. Postcode districts alone are not authoritative borough evidence where a venue is close to a boundary; verify the venue address against borough geography before ingestion.


## Additional 2027 flea-market operator audit — 30 November 2026

### Flea London at Hackney Bridge: dated winter season

The Queen Elizabeth Olympic Park official event listing confirms Flea London at Hackney Bridge from **1 November 2026 to 28 March 2027**, every Saturday and Sunday. Hackney Bridge and Flea London's own pages publish visitor hours of **11:00–17:00**. The operator describes a curated mix of vintage fashion, jewellery, art, books, vinyl, cameras, brocante, homeware, independent designers, makers and food traders. The venue is Units 1–28, Echo Building, East Bay Lane, London E15 2SJ.

The operator and venue also advertise special Christmas-market dates on 5–6, 12–13 and 19–20 December 2026. Treat these as themed editions within the seasonal programme, not as six extra weekly series. The Olympic Park's event listing gives the season's end date; do not extend the series beyond 28 March 2027 without a fresh announcement.

**Sources:** [Queen Elizabeth Olympic Park — Flea London at Hackney Bridge](https://www.queenelizabetholympicpark.co.uk/whats-on/flea-london-hackney-bridge); [Hackney Bridge — Weekend Flea Market](https://hackneybridge.org/em_event/weekend-flea-market/); [Flea London official site](https://flealondon.com/).

### Hackney Flea operator: published 2027 London dates

The organiser's own events page publishes the following 2027 dates and public hours. These are event instances, not a weekly recurrence.

| Date | Event | Venue / location | Borough | Public hours | Notes |
|---|---|---|---|---|---|
| 3 Jan | The Giant London Flea | Queen Elizabeth Olympic Park, E15 2GZ | Unassigned — exact venue within multi-borough park not specified | 10:00–17:00 | Organiser date; verify precise site before assigning borough |
| 9–10 Jan | Hackney Flea Market | Stoke Newington Church Street, N16 0AS | Hackney | 10:00–17:00 | Organiser date |
| 16 Jan | Big South London Flea | Unit 8, Copeland Park, SE15 3SN | Southwark | 10:00–17:00 | Organiser date |
| 16–17 Jan | Peckham Salvage Yard | Unit 8, Copeland Park, SE15 3SN | Southwark | 10:00–17:00 | Separate event listing at the same venue/weekend; retain separate series identity |
| 7 Feb | The Giant London Flea | Queen Elizabeth Olympic Park, E15 2GZ | Unassigned — exact venue within multi-borough park not specified | 10:00–17:00 | Organiser date |
| 13–14 Feb | Hackney Flea Market | Stoke Newington Church Street, N16 0AS | Hackney | 10:00–17:00 | Organiser date |
| 13–14 Mar | Hackney Flea Market | Stoke Newington Church Street, N16 0AS | Hackney | 10:00–17:00 | Organiser date |
| 1 May | Under The Flyover Flea | Hammersmith, W6 9PJ | Hammersmith and Fulham | 10:00–17:00 | Organiser date; exact site address not specified in listing |
| 8–9 May | Hackney Flea Market | Stoke Newington Church Street, N16 0AS | Hackney | 10:00–17:00 | Organiser date |
| 19 Jun | Under The Flyover Flea | Hammersmith, W6 9PJ | Hammersmith and Fulham | 10:00–17:00 | Organiser date; exact site address not specified in listing |
| 12–13 Jun | Hackney Flea Market | Stoke Newington Church Street, N16 0AS | Hackney | 10:00–17:00 | Organiser date |
| 18 Sep | Under The Flyover Flea | Hammersmith, W6 9PJ | Hammersmith and Fulham | 10:00–17:00 | Organiser date; exact site address not specified in listing |
| 26 Sep | Drumsheds Summer Flea | 6 Glover Drive, N18 3HF | Enfield | 10:00–16:00 | Organiser date |
| 3 Oct | Walthamstow Flea Market | Big Penny Social, Walthamstow | Waltham Forest | 11:00–17:00 | Organiser date; venue address/postcode not included in event listing |
| 16–17 Oct | Hackney Flea Market | Stoke Newington Church Street, N16 0AS | Hackney | 10:00–17:00 | Organiser date |
| 23 Oct | Big South London Flea | Unit 8, Copeland Park, SE15 3SN | Southwark | 10:00–17:00 | Organiser date |
| 24 Oct | Peckham Salvage Yard | Unit 8, Copeland Park, SE15 3SN | Southwark | 10:00–17:00 | Organiser date |
| 27–28 Nov | Hackney Flea Market | Stoke Newington Church Street, N16 0AS | Hackney | 10:00–17:00 | Organiser date |

**Source:** [Hackney Flea — official events calendar](https://hackneyfleamarket.com/). The page contains a malformed Giant London Flea March date (start shown as 7 March and end shown as 7 February 2027). That malformed record is deliberately excluded from the table and must be retained as a source validation warning, not silently repaired or treated as a confirmed March event. The events page also does not state a full street address for every venue; do not infer a precise pin from a venue name alone.

### Source cross-check and data-quality implications

- Flea London at Hackney Bridge is a seasonal weekend market with a published end date, unlike an indefinitely recurring weekly series. Store the 1 November 2026–28 March 2027 validity interval and weekly recurrence separately.
- The Queen Elizabeth Olympic Park spans multiple boroughs. A park-level event listing without a precise sub-venue must not be assigned a borough solely from the park brand or a postcode that may cover a boundary area.
- Hackney Flea's listings sometimes place two distinct event brands at the same Copeland Park venue and on the same weekend. Do not deduplicate solely by venue and date; retain the organiser's distinct series identity.
- The malformed March date demonstrates why event ingestion needs date-range validation and a visible source warning. Preserve the original source text and mark the instance unresolved instead of swapping the start/end dates.
- Event-page hours and venue-wide opening hours are different data. Use the event-specific hours for the market; do not substitute the host venue's longer food-and-drink opening hours.


## Competitor-led 2027 event additions — primary-source verification batch 1 (1 December 2026)

The first parity-audit sweep surfaced public 2027 events not previously named in this research document. The records below were checked against organiser, venue, promoter or official park/estate sources. They are deliberately split between the core public-event calendar and extended entertainment so that market/fair coverage metrics are not inflated by concerts or sport.

| Event / series | 2027 date(s) | Venue / borough | Public access and key details | Source and status |
|---|---|---|---|---|
| **London Parade** (also called London's New Year's Day Parade) | 1 Jan, 13:00–16:30 | Piccadilly to Whitehall, Westminster | Free pavement viewing; grandstands and the new Waterloo Place Fun Zone are ticketed. Route continues via Regent Street St James's, Pall Mall and Trafalgar Square. | Organiser [London Parade](https://londonparade.com/) and Visit London event page. Confirmed public event; retain the official current name and the legacy title as an alias. |
| **Canary Wharf Winter Lights 2027 — RE(IMAGINE)** | 19–30 Jan | Canary Wharf estate, Tower Hamlets | Free public outdoor light-art trail; official estate announcement confirms dates and public access. Visit London gives display hours 17:00–22:00. Artist/installation list and map were not yet published in the reviewed organiser announcement. | Primary [Canary Wharf Group announcement](https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/); hours corroborated by Visit London. Confirmed dates; hours secondary-source corroboration. |
| **London Short Film Festival (LSFF), 24th edition** | 22–31 Jan | Multiple London cinemas and community venues; venue-level schedule pending | Public programme of screenings and events. Organiser states public programme and access hub details are due 3 Dec 2026; industry programme due 10 Dec. Ticket sales begin 3 Dec. | Primary [LSFF 2027 announcement](https://www.shortfilms.org.uk/lsff-2027-official-competition-announced) and [How to LSFF](https://www.shortfilms.org.uk/how-to-lsff). Confirmed festival dates; individual venue/session instances await programme release. |
| **London Art Fair 2027** | 19–24 Jan overall; public days 20–24 Jan | Business Design Centre, Islington | Ticketed public art fair. 19 Jan is VIP preview (17:00–21:00); public hours: 20 Jan 11:00–21:00; 21–23 Jan 11:00–19:00; 24 Jan 11:00–17:00. Do not expose the VIP preview as a general public day. | Primary [Business Design Centre event page](https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/). Confirmed; access/session split recorded. |
| **Johnstone's Paint Masters Snooker 2027** | 10–17 Jan | Alexandra Palace, West Hall, Haringey | Ticketed public sports tournament; doors open 11:30. All ages welcome; under-16s must be accompanied by an adult over 21. Detailed daily match schedule is separate. | Primary [Alexandra Palace event page](https://www.alexandrapalace.com/whats-on/johnstones-paint-masters-snooker-2027/). Confirmed; extended entertainment category. |
| **MCM Comic Con London** | 28–30 May and 24–26 Oct | ExCeL London, Newham | Public ticketed convention. May opening hours: Fri 10:00–18:00 (after-hours to 21:00 with reservation), Sat 09:00–19:00, Sun 10:00–17:00. The organiser FAQ confirms both 2027 London editions. | Primary [MCM London FAQ](https://www.mcmcomiccon.com/london/en-us/help/faqs.html) and [official site](https://www.mcmcomiccon.com/london/en-us.html). Confirmed; public convention / extended events. |
| **Labyrinth on the Thames 2027** | 29 Jul–1 Aug (BICEP LIVE); 7 Aug (HUGEL) | Old Royal Naval College, Greenwich | Ticketed outdoor music series. The venue lists five dated 2027 shows; London Travel Geek's single 31 July listing is only one session, not the full series. | Primary [Old Royal Naval College programme](https://ornc.org/whats-on/labyrinth-on-the-thames/). Confirmed; represent series and individual show sessions separately. |
| **American Express presents BST Hyde Park 2027** | Festival window 24 Jun–11 Jul; currently announced shows 24 Jun, 26 Jun, 3 Jul, 10–11 Jul | Hyde Park, Westminster | Ticketed public music festival. Announced headliners: Bon Jovi (24 Jun), Muse (26 Jun), Billie Eilish (3 Jul), RAYE (10 and 11 Jul). Entry from 14:00; last entry 20:30; shows finish by 22:30 (Sunday by 22:00). | Primary [The Royal Parks event page](https://www.royalparks.org.uk/whats-on/bst-hyde-park) and [BST event information](https://www.bst-hydepark.com/info-details/general-info/). Confirmed; treat each concert date as a session within the festival series. |

### Provisional competitor lead retained pending primary confirmation

- **Cirque du Soleil: KURIOS — Cabinet of Curiosities**, Royal Albert Hall, Kensington and Chelsea, 13 Jan–28 Feb 2027. Visit London and Time Out both publish the run; Visit London says showtimes are yet to be confirmed. A primary venue/organiser event page was not located in this pass, so retain as a strong secondary-source candidate, not yet a primary-verified addition. [Visit London event listing](https://www.visitlondon.com/things-to-do/event/51101701-cirque-du-soleil-royal-albert-hall); [Time Out report](https://www.timeout.com/london/news/cirque-du-soleil-kurios-royal-albert-hall-091526).

### Parity implications

- Competitor-led discovery found several 2027 public events that were absent by exact title from the prior research document. This confirms why borough-by-borough research alone cannot demonstrate competitor parity.
- One multi-day event may contain different access classes: London Art Fair's VIP preview is not a public day; LSFF's public and industry programmes have different eligibility; MCM has public daily hours plus a reservation-required after-hours session.
- A series page may list only one of several sessions: Labyrinth on the Thames and BST Hyde Park require series-to-session modelling.
- Alias handling matters: London Parade is the organiser's current name for the event often described as London's New Year's Day Parade.
- These are competitor-discovered additions, not evidence that the wider 2027 inventory is complete. Continue the month-by-month and site-by-site audit.


## Roam LDN January 2027 market parity — primary-source verification batch 1 (1 December 2026)

Roam LDN's January 2027 calendar reports 124 market-category listings (snapshot 28 November 2026). Indexed extracts surfaced 47 distinct market title strings; 33 had exact-title matches in this benchmark document and 14 did not. This is a partial extraction sample, not a completed enumeration of all 124 records. The category count must not be interpreted as 124 unique market venues because recurring market series, sub-markets and dated sessions overlap.

Nine Roam-discovered series absent by exact title from this document have been verified against primary operator/council/venue sources and should be added to the research inventory as recurring series (with New Year's Day/holiday sessions kept unconfirmed until published):

| Series | Verified schedule / identity | Primary source |
|---|---|---|
| Alfies Antique Market (Roam alias: Alfies Antiques Market) | 13–25 Church Street, Marylebone; Tue–Sat 10:00–18:00 | https://alfiesantiques.com/contact-us/ |
| Brixton Village / Market Row | Daily; Monday 08:00–18:00, Tue–Sun 08:00–23:30; individual units vary | https://www.wearebrixtonvillage.co.uk/plan-your-visit/ |
| Camden Passage Market | Three market areas; principal days Wed and Sat; other days variable | https://www.islington.gov.uk/business/markets ; https://www.camdenpassageislington.co.uk/markets.html |
| Deal Porter Square Market | 21 Surrey Quays Road, SE16 7AR; daily 10:00–20:00 | https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/deal-porter-square |
| Kelland Road Market | Plaistow E13; Tue, Thu, Fri, Sat 09:00–18:00 | https://www.newham.gov.uk/community-parks-leisure/newham-markets/9 |
| Shepherd's Bush Market | Uxbridge Road, W12 8DF; Mon–Sat 09:00–18:00; generally closed bank holidays | https://shepherdsbushmarket.org/visiting/ |
| Portobello Green Market (Roam subcategory: Vintage Market) | Fri–Sun 09:00–17:00; Friday vintage, Saturday fashion, Sunday flea | https://www.portobellofashionmarket.com/ |
| Portobello Road Antiques Market | Saturday antiques/collectables sub-series within Portobello Road Market | https://visitportobello.com/antiques |
| Old Spitalfields Thursday Antiques Market | Every Thursday 08:00–17:00, 80+ specialist stalls | https://www.oldspitalfieldsmarket.com/events/antiques-market |

Additional exact-title candidates still needing current primary confirmation: Holcombe Market, Roman Road Square Market (keep distinct from Roman Road Market), Street Food Market at St James's Piccadilly and Strutton Ground Market. “Southbank Centre Winter Market 2026” appears to be an alias/duplicate of the existing Southbank Centre Winter Market series, with a reported run to 4 January 2027; verify the January tail against the organiser.

The Roam monthly page and its date-filtered map are not a complete static export in the current rendered view. The January market-only map filter returned no event records in the text snapshot, while indexed extracts expose a partial set. Full 124-record enumeration remains outstanding. See the companion audit document docs/research/2027-competitor-event-parity-audit.md, section 11, for the title-level match table, extraction limitations and source register.


## Roam LDN January 2027 market parity — verification batch 2

A second set of indexed extracts surfaced 21 additional title strings, taking the distinct title sample to 68. Thirteen have exact-title matches in this document; eight do not. Combined with batch 1, the current partial sample has 46 exact-title matches and 22 title-level no-hits. This is not a complete extraction of Roam's 124 headline market-category listings.

Five additional candidate series have been verified from primary sources:

| Series | Verified schedule / 2027 evidence | Primary source |
|---|---|---|
| Notting Hill Farmers' Market | Every Saturday 10:00–14:00, Fox Primary School, Edge Street W8 7PP | https://www.lfm.org.uk/markets/notting-hill/ |
| Wimbledon Farmers' Market | Every Saturday 09:00–13:00, Wimbledon Park Primary School, Havana Road SW19 8EJ | https://www.lfm.org.uk/markets/wimbledon/ |
| Stepney City Farm Farmers Market | Every Saturday, north drive off Stepney Green; operator pages conflict on 10:00–15:00 vs 10:00–16:00 | https://stepneycityfarm.org/at-the-farm/farmers-market/ ; https://stepneycityfarm.org/at-the-farm/events/ |
| West Green Market | Operator says first Saturday monthly at Harris Primary School Playground, Tottenham N15 3QR; January's first Saturday is 2 January, but operator's date widget did not load | https://westgreenmarket.com/ |
| The Latin American Market at Liverpool Grove / Elephant Passage | Southwark Council lists 2, 9, 16, 23 and 30 January 2027 sessions, approximately 09:55–15:55 | https://www.southwark.gov.uk/southwark-presents/latin-american-market-liverpool-grove |

Haringey's 2024 council market strategy also documents The Mall Wood Green Market Hall (daily, privately operated) and Holcombe Market (daily Monday–Saturday retail units, explicitly described as not technically a market under market legislation). It labels Lymington Avenue Market as planned/infrequent, while Roam's current neighbourhood listing attributes an active Saturday listing to Haringey Council. Treat all three as unresolved for 2027 until current operating evidence is reconciled. Sources: https://www.minutes.haringey.gov.uk/documents/s150559/Haringey%2BMarket%2BStrategy%2B-%2BFINAL-%2B110624.pdf ; https://woodgreenbid.co.uk/themes/events-and-marketing/lymington-avenue-market/

The companion audit document, section 12, contains the additional title-level matching table, source details, date and hours caveats, and updated pilot totals.


## Roam LDN January 2027 market parity — verification batch 3

Further indexed extracts surfaced 18 additional title strings, taking the distinct January market sample to 86. Seventeen were new title strings; one (Westminster Bridge Lunch Farmers' Market) is already present in the research inventory. The combined sample now has 61 exact-title matches and 25 title-level no-hits. This remains a partial extraction, not a complete reconciliation of the 124 source-reported category listings.

Three additional series with no exact-title match have now been verified against primary sources:
- **Queens Park Farmers' Market:** every Sunday 10:00–14:00 at Salusbury Primary School, NW6 6RG. https://www.lfm.org.uk/markets/queens-park/
- **Victoria Park Market:** Sunday food market on the Nightwalk, 10:00–16:00; Tower Hamlets' concession notice specifies a three-year term beginning 1 April 2026. https://victoriaparkmarket.com/ ; https://www.publicsupply.co.uk/notices/5fb6c682-0158-4323-a3a6-177c76277b09
- **Walthamstow Sunday Market / Sunday Social:** every Sunday 10:00–16:00 on Walthamstow High Street, E17; keep distinct from the traditional Tuesday–Saturday street market and Sunday farmers' market. https://walthamstowsundaysocial.com/visit-us/ ; https://www.walthamforest.gov.uk/events/walthamstow-sunday-market

Three previous candidate gaps have also been resolved from direct local-authority sources:
- **Roman Road Square Market (Globe Town Market):** Tower Hamlets Council confirms Monday–Saturday 08:00–18:00 and explicitly distinguishes it from Roman Road Market. https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_in_tower_hamlets.aspx
- **Strutton Ground Market:** Westminster City Council confirms Monday–Friday 08:00–18:00. https://www.westminster.gov.uk/markets-and-street-trading/markets-westminster/strutton-ground-market-sw1
- **Woodgrange Market:** Newham Council confirms Saturday 10:00–16:00 at Woodgrange Road / Sebert Road, E7. https://www.newham.gov.uk/community-parks-leisure/newham-markets/9

Westminster Bridge Lunch Farmers' Market is already in the inventory; London Farmers' Markets confirms its Thursday 10:00–15:00 schedule at St Thomas' Hospital Gardens, SE1 7EP: https://www.lfm.org.uk/markets/westminster/

Five title-level no-hits remain unresolved or require a scope/alias decision: Holcombe Market (Haringey describes it as retail units rather than technically a market), The Mall Wood Green Market Hall (permanent private retail market; current status/scope), Lymington Avenue Market (current listing conflicts with older “planned” material), Street Food Market at St James's Piccadilly (primary operator source not located), and Southbank Centre Winter Market 2026 (likely duplicate title/alias of the existing Winter Market, with a 1–4 January 2027 tail to confirm).


## Roam LDN rolling market directory cross-reference — verification batch 4

Roam's separate Markets and Flea Markets directory reports 186 market listings in its 20 November–19 December 2026 rolling window, including 120 entries under “On more than one day”. The recurring section is a useful source for additional market-series discovery, but it is not the January 2027 export and must not be added wholesale to the January 124 count.

A cross-reference surfaced 23 additional title strings not in the first 86-title January sample. Seventeen exact-title matches already exist in the benchmark document; six are title-level no-hits. All six no-hit series have primary recurrence evidence:
- **Alexandra Palace Farmers' Market:** every Sunday 10:00–15:00; Alexandra Palace Park or Campsbourne School according to weekly location notice. https://www.alexandrapalace.com/things-to-do/farmers-market/
- **Blackheath Farmers' Market:** every Sunday 10:00–14:00; closes only between Christmas and New Year. https://www.lfm.org.uk/markets/blackheath/
- **Food and Farmers Market at Beckenham Place Park:** weekly Sunday 10:00–15:00; park operator's recurring event listing runs through 1 January 2028. https://www.beckenhamplacepark.com/events/food-and-farmers-market
- **Highbury Fields Farmers' Market:** every Sunday 10:00–14:00, from 26 July 2026; closes only between Christmas and New Year. https://www.lfm.org.uk/markets/highbury-fields/
- **Bloomsbury Lunch Farmers' Market:** every Wednesday and Thursday 09:00–14:00 at the south end of Woburn Square, WC1H 0AA. https://www.lfm.org.uk/markets/bloomsbury/
- **Swiss Cottage Farmers' Market:** every Wednesday 10:00–15:00 at Eton Avenue, NW3 3EU. https://www.lfm.org.uk/markets/swiss-cottage/

Alexandra Palace and Highbury Fields also appear in the January page's indexed Sunday extract. The other four are verified recurring series and January recurrence leads, but their individual records were not separately surfaced in the January page text extraction. Do not count those four as directly extracted January records until a January-filtered Roam record is obtained.

The January page's directly surfaced title sample is now 88 (61 exact-title matches and 27 no-exact-title matches). This remains a partial extraction; the full 124-record enumeration is outstanding. See the companion audit document, section 14, for the title-level comparison, source URLs and the distinction between the January page and the rolling directory.


## Roam winter-market date reconciliation and additional primary-source verification — batch 5

- **Southbank Centre Winter Market:** the Centre's official page sets the season at 2 November 2026–3 January 2027, stalls 11:00–22:00, bars 11:00–23:00, closed 25 December, 31 December and 1 January. Therefore the market is open 2–3 January only. Roam's “Southbank Centre Winter Market 2026” is a duplicate/alias, not a separate event, and its 4 January end date is wrong. https://www.southbankcentre.co.uk/activity/winter-market/
- **King's Cross Winter Market:** King's Cross official page confirms Granary Square, 26 November 2026–3 January 2027; closed 1 January, open 2–3 January 11:00–22:00. Candidate January event addition if absent from the main inventory. https://www.kingscross.co.uk/christmas/markets
- **Kingston Christmas Market:** Kingston First and the council planning record confirm 12 November 2026–3 January 2027, with the break beginning 4 January. Exact New Year's Day opening hours still need organiser confirmation. https://kingstonuponthames.info/christmas ; https://www.planningapp.org/committee-appraisals/ifoorkckhd9mnre6oiq
- **Canopy Market:** operator and King's Cross pages confirm a year-round regular market: full market Friday–Sunday, street-food-only edition Wednesday–Thursday. Keep this distinct from Christmas Under the Canopy, which ends 23 December. https://canopymarket.co.uk/about/ ; https://www.kingscross.co.uk/the-canopy-market
- **Lower Stable Street Market:** Roam's rolling directory/index gives a 16 October 2026–14 January 2027 range, but King's Cross official pages list the seasonal market only 26–29 November and 10–13 December; the regular weekend market runs from Easter. Do not create January 2027 sessions without operator confirmation. https://www.kingscross.co.uk/christmas/markets ; https://localstalls.com/uk/event/london/lower-stable-street-market
- **Street Food Market at St James's Piccadilly:** St James's Church official Visit Us page confirms StreetFoodish Market in the courtyard at 197 Piccadilly, W1J 9LL, Monday–Friday 11:00–15:00, closed bank holidays; vendors rotate weekly. https://www.sjp.org.uk/visit-us/



## Additional year-crossing market reconciliation from Roam — batch 6

- **King's Cross Winter Market:** official King's Cross source confirms Granary Square, 26 November 2026–3 January 2027; closed 1 January, open 2–3 January 11:00–22:00, free. This title was not found in Roam's January indexed extract and is a competitor omission candidate. https://www.kingscross.co.uk/christmas/markets
- **Kingston Christmas Market:** Kingston First and the council planning record confirm 12 November 2026–3 January 2027, with the break beginning 4 January. The main inventory already covers the series; New Year's Day hours need confirmation. https://kingstonuponthames.info/christmas ; https://www.planningapp.org/committee-appraisals/ifoorkckhd9mnre6oiq
- **Canopy Market:** operator and King's Cross pages confirm the regular market runs year-round: full market Friday–Sunday and street-food-only edition Wednesday–Thursday. Keep separate from Christmas Under the Canopy, which ends 23 December. This series was not found in Roam's January indexed extract. https://canopymarket.co.uk/about/ ; https://www.kingscross.co.uk/the-canopy-market
- **Lower Stable Street Market:** Roam's January indexed extract reports a run to 14 January 2027, but King's Cross official pages list the Christmas market only on 26–29 November and 10–13 December 2026; the regular weekend market is seasonal from Easter. Treat Roam's January date range as a false positive and do not generate January sessions. https://www.kingscross.co.uk/christmas/markets
- **Southbank Centre Winter Market:** organiser confirms 2 November 2026–3 January 2027, closed 25 December, 31 December and 1 January; open 2–3 January only. The multiple Roam titles are aliases/duplicates; Roam's 4 January end date is incorrect. https://www.southbankcentre.co.uk/activity/winter-market/



## Roam January index — additional 13 market titles checked (batch 7)

A targeted indexed search of Roam's January 2027 page surfaced 13 further market titles beyond the earlier 89-title sample. All 13 have exact-title matches in the existing research document: Whitechapel Market, Wood Street Indoor Market, Whitecross Street Market, Hoxton Street Market, Fulham Farmers' Market, Pimlico Road Farmers' Market, Brick Lane Market, Chatsworth Road Market, High Street Kensington Farmers' Market, Horniman Market, Islington Farmers' Market, Blackheath Farmers' Market and Food and Farmers Market at Beckenham Place Park.

The January indexed-title sample is now 102 (74 exact-title matches, 28 no-exact-title matches). These are title-level matches only; each source's schedule, date-specific sessions, holiday exceptions and location attribution still require row-level verification. The complete 124-category enumeration remains outstanding. See section 17 of the companion parity audit.


## Roam January market follow-up — weekday and Saturday series (batch 8)

The January indexed extract also surfaces:
- **Balham Farmers' Market:** London Farmers' Markets confirms every Saturday 09:00–13:00 at Henry Cavendish Primary School, SW12 0JA. https://www.lfm.org.uk/markets/balham/
- **Bloomsbury Lunch Farmers' Market:** London Farmers' Markets confirms every Wednesday and Thursday 09:00–14:00 at the south end of Woburn Square, WC1H 0AA. This exact title was not found in the earlier research inventory and is added as a verified series. https://www.lfm.org.uk/markets/bloomsbury/
- **Canopy Market:** operator confirms year-round weekly trading, full market Friday–Sunday and street-food-only Wednesday–Thursday; keep distinct from the Christmas Under the Canopy seasonal programme. https://canopymarket.co.uk/about/

Further cross-checks from Roam's rolling market directory and current primary sources indicate several recurring markets not surfaced in the January indexed extract: Ealing Farmers' Market (LFM, Saturday 09:00–13:00, returned to Leeland Road), Archway Market (Islington Council, Saturday 10:00–17:00), Crystal Palace Food Market (operator/Croydon Council, Saturday 10:00–15:00), Lloyd Park Market (Waltham Forest Council, Saturday 10:00–16:00; Sunday hot-food-only), Columbia Road Flower Market (official site, Sunday 08:00–15:00, with 3 January 2027 still being checked with traders), and Swiss Cottage Farmers' Market (LFM, Wednesday 10:00–15:00). These are possible competitor omissions, not confirmed omissions, until the January-filtered record set is available.

Primary sources: https://www.lfm.org.uk/markets/ealing/ ; https://www.islington.gov.uk/business/markets ; https://www.crystalpalacefoodmarket.co.uk/ ; https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/crystal-palace-food-market ; https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/lloyd-park-market ; https://columbiaroad.info/flower-market/ ; https://www.lfm.org.uk/markets/swiss-cottage/

The January indexed-title sample is now 105 (76 exact-title matches, 29 no-exact-title matches). It remains short of a full 124-record enumeration; repeated sessions, aliases, sub-markets and duplicate winter listings still need to be reconciled.


## Roam January multilingual extraction — further market records (batch 9)

The German and French versions of Roam's January 2027 page expose additional first-occurrence entries:
- **Chapel Market:** Islington Council confirms Tuesday–Saturday 09:00–18:00 and Sunday 08:30–16:00. https://www.islington.gov.uk/business/markets
- **Archway Market:** Islington Council confirms Saturday 10:00–17:00 at Navigator Square. https://www.islington.gov.uk/business/markets
- **Crystal Palace Food Market:** operator/Croydon Council confirms Saturday 10:00–15:00 at Haynes Lane, SE19 3AP. https://www.crystalpalacefoodmarket.co.uk/ ; https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/crystal-palace-food-market
- **Lloyd Park Saturday Market:** Waltham Forest Council confirms Saturday 10:00–16:00. https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/lloyd-park-market
- **King's Cross Winter Market:** King's Cross official page confirms Granary Square, 26 November 2026–3 January 2027; closed 1 January, open 2–3 January 11:00–22:00. Add as a verified year-crossing market. https://www.kingscross.co.uk/christmas/markets
- **Indoor and Outdoor Winter Market, Cygnet Square:** Roam's French January listing includes it for 2 January. Stallday lists 2 January as a scheduled date but currently shows zero traders, so keep provisional pending organiser confirmation. https://stallday.co.uk/markets/indoor-and-outdoor-winter-market

The indexed January title sample is now 111 (80 exact-title matches, 31 no-exact-title matches). Ealing Farmers' Market, Columbia Road Flower Market, Swiss Cottage Farmers' Market and Kingston Christmas Market remain possible omissions from Roam's January indexed records; each has separate primary-source recurrence/date evidence. Lower Stable Street is a Roam false-positive January date range, and Cygnet Square is provisional due zero traders currently listed.


## Roam January monthly-market verification — South Woodford and Kidbrooke (batch 10)

- **South Woodford Market:** Roam's French January page lists Sunday 17 January 2027. Redbridge Council and Ace Events confirm the market runs on the third Sunday each month on George Lane, E18 1AY, 10:00–16:00. This title was not found in the existing research document and is added as a primary-verified market series. https://www.redbridge.gov.uk/business/licences-and-permits/street-trading-licences ; https://www.aceeventsltd.co.uk/our-markets
- **Kidbrooke Village Sunday Market:** Roam lists Sunday 24 January 2027. Royal Greenwich Council's current directory confirms the fourth Sunday of every month except December, 10:00–15:00 at Kidbrooke Village Centre, Elford Close, SE3 9FA, run by CC Events. Older GCDA and Berkeley pages say first Sunday; treat these as superseded/historical and use the current council directory for 2027. https://www.royalgreenwich.gov.uk/directory_record/352644/kidbrooke_village_sunday_market ; https://www.theproducersmarkets.co.uk/

The January indexed-title sample is now 113 (81 exact-title matches, 32 no-exact-title matches). The Roam page headline remains 124 market listings, so the final 11-record difference still needs enumeration and duplicate/alias reconciliation.


## Corrections after multilingual January source reconciliation

The later French/Spanish/Italian January extracts show that King's Cross Winter Market, Canopy Market and Bloomsbury Lunch Farmers' Market are present in Roam's January data; they are not competitor omissions. Archway Market, Crystal Palace Food Market and Lloyd Park Saturday Market are also present in the French Saturday 2 January extract. South Woodford Market is listed for 17 January and Kidbrooke Village Sunday Market for 24 January.

Kingston Christmas Market remains a likely Roam January omission despite its official 12 November 2026–3 January 2027 run. Lower Stable Street Market remains a false-positive Roam date range (official King's Cross dates end in December). Cygnet Square's 2 January listing remains provisional because Stallday currently shows zero traders. Southbank Centre Winter Market is one series, with the organiser's end date 3 January and closure on 1 January.

The January indexed-title sample is 113 (81 exact-title matches, 32 no-exact-title matches); the 124-category count is not yet fully reconciled. Ealing Farmers' Market, Columbia Road Flower Market and Swiss Cottage Farmers' Market remain recurring-directory cross-checks not independently surfaced in the January indexed extract.


## Supplemental January 2027 specialist-market cross-check (outside the 13-site Roam audit)

Primary organiser checks identified six January London markets from Judy's that were not surfaced in Roam's January indexed page or current market inventory:
- **judys Marylebone Market** — 16 Jan, 10:30–15:30, St Cyprian's Church, NW1 6AX.
- **judys East London Market** — 17 Jan, 11:00–15:30, The Art Pavilion, Mile End Park, E3 4QY.
- **judys Hampstead Market** — 23 Jan, 10:30–15:30, St Jude's on the Hill, NW11 7AH.
- **judys Hyde Park Twilight Market** — 29 Jan, 18:00–21:30, St John's Hyde Park, W2 2QD.
- **judys Hyde Park Market** — 30 Jan, 10:30–15:30, St John's Church, W2 2QD.
- **judys Crouch End Market** — 31 Jan, 10:30–15:30, Hornsey Town Hall, N8 9JJ.

Primary organiser calendar: https://judysvintagefair.com/calendar?filter_location=London ; individual details: https://judysvintagefair.com/markets/judys-at-st-cyprians-2027-01-16-ed9201e3 ; https://judysvintagefair.com/markets/judys-at-st-judes-2027-01-23-aac2c037 ; https://judysvintagefair.com/markets/judys-twilight-at-hyde-park-2027-01-29-27e58487

**Jubilee Market, Covent Garden** is a permanent covered market absent from Roam's current 107-market inventory and not surfaced by exact-title search on its January page. Its official weekly pattern is Monday antiques/collectables 05:00–17:00, Tuesday–Friday general market 10:30–19:00, Saturday–Sunday arts and crafts 10:00–18:00. Treat the three formats as sub-series under one market identity. https://jubileemarket.co.uk/ ; https://www.coventgarden.london/Shop/Markets

The Decorative Fair's official Winter Fair is 19–24 January 2027 at Evolution London, Battersea Park, SW11 4NJ, with 130+ specialist dealers. This is an antiques/design fair rather than a weekly market, and is already in the main research inventory. https://decorativefair.com/plan-your-visit/ ; https://decorativefair.com/winter-fair/

Schedule corrections: Greenwich Market's Cutty Sark Street Food Market 2026 season ended 29 November, so there are no January 2027 sessions. Royal Arsenal Producers Market's published 2026 dates end 28 November; do not infer 2027 dates. Royal Greenwich Council identifies Passey Place as Eltham Producers' Market and says second/fourth Saturday monthly except December (10:00–15:00), so January dates would be 9 and 23 January; Roam's current “first of month” description is wrong. Council source: https://www.royalgreenwich.gov.uk/directory_record/2682/eltham_producers_market


## Baseline title-match count correction

The previous running figure of 113 distinct January titles / 81 exact-title matches / 32 no-hits was overstated: Pimlico Road Farmers' Market appeared twice in the extraction tables, and some later comparisons accidentally counted titles added to the research document during the audit. Recomputed against the benchmark document as it stood before any Roam additions, the corrected figures are **112 distinct title strings, 77 exact-title matches and 35 baseline no-exact-title matches**. The Roam January headline remains 124, leaving 12 records to reconcile. The 35 baseline no-hits are listed in section 24 of the companion audit; many have since been added to this expanded research document with primary-source evidence. These are title-level counts, not unique market identity/session counts.


## Final supplemental corrections from Roam's rolling events inventory

Kingston Christmas Market is present in Roam's current rolling events page through 3 January 2027, so it is not an overall Roam omission even though the January page's accessible snippets did not expose its card. King's Cross Winter Market, Canopy Market and Bloomsbury Lunch Farmers' Market are also present in multilingual January extracts.

Passey Place Market appears in Roam's current inventory, but the current Roam description says first market of each month. Royal Greenwich Council identifies it as Eltham Producers' Market and specifies second/fourth Saturdays except December, 10:00–15:00; the likely January dates would be 9 and 23, but no January card was confirmed. Cutty Sark Street Food Market's 2026 season ended 29 November; Royal Arsenal Producers Market has no January 2027 dates published; Extended Play Record Fair is confirmed only for 28 November 2026.

The six Judy's January markets and Jubilee Market remain supplemental coverage gaps against Roam's current inventory, outside the 13-site comparison. The Winter Decorative Fair (19–24 January 2027, Evolution London) is an antiques/design fair already in the main inventory, not a Roam market-category entry.

## Final conclusions and handoff — 1 December 2026

### Executive conclusion

The original research and product-planning objective of issue #56 is satisfied for review: a point-in-time feature benchmark across 13 comparator/reference websites, 39 comparison dimensions, representative cross-site date checks, and dedicated research for all 32 London boroughs plus the City of London. Two targeted investigation passes covered each of the 156 source-month combinations for 2027. Neither exhaustive event discovery nor end-to-end feature parity has been demonstrated.

The companion [audit's closing checkpoint](2027-competitor-event-parity-audit.md#260-final-research-handoff--1-december-2026) supersedes earlier running figures. The [canonical staging register](2027-event-staging-register.json) now contains **324 distinct missing research identities**, of which 157 are standing series and 167 dated programme identities, with 680 published programme days. The prior 325/681 figure double-counted the Hampstead and Regent's Park Wedding Fair; both evidence references remain preserved. All dated programmes have ISO 8601 date arrays, and 68 simple weekly rules are represented as provisional recurrence candidates. No calendar-data changes are made by this PR.

### Product priorities

| Priority | Recommended outcome | Existing issue / handoff |
|---|---|---|
| P0 — correctness | Provenance, precise venues, boroughs, date precision, recurrence exceptions, access and admission evidence; distinguish unknown from free | #43 event data integrity; staged data work under borough research |
| P0 — findability | One consistent filtering model for date ranges, categories, price/free status, multiple boroughs and postcode radius | #31 search and filtering |
| P0 — geography | Reuse filters in map/list view; validated coordinates and location precision | #45 map discovery |
| P1 — coverage | Publish validated staged identities in bounded batches; monitor organiser announcements and unresolved comparator inventories | #42 borough research; separate data and parity follow-up |
| P1 — retention | Calendar export, subscription and sharing with correct dated/recurring semantics | #44 |
| P1 — discoverability | SEO and accessible, responsive presentation; event pages where suitable | #46 |
| P1 — feedback | Correction/submission process with provenance, review and moderation | #50 |
| P2 — differentiation | Participant rosters, route planning and further personalised tools only where useful and supported by reliable data | Later research and implementation decisions |

The minimum useful visitor experience remains accurate public-market/fair discovery by time and geography, clear pricing and source links, responsive navigation and accessible interaction. Generic entertainment listings are not a prerequisite for specialist parity. Retain extended entertainment as a separate scope decision.

### Limitations and merge boundary

- 87 site-month cells have partial evidence, 24 recurring-series evidence and 45 no usable target-month inventory; zero cells are fully reconciled under the stricter parity criteria. All 156 cells nevertheless have two recorded investigation passes. The source-level limitations remain open.
- 181 staged identities have no extracted admission evidence; 273 require admission review including caveats/unknowns. One borough is unassigned and some venue labels are provisional.
- Programme envelopes do not guarantee a separately bookable public session each day; no inferred recurring day is counted as a published date.
- Many late-2027 dates, holiday exceptions and seasonal programmes are not yet announced. Recheck on publication rather than carrying forward 2026 dates.
- Research has not independently tested all live interactive features, mobile behaviour, accessibility or performance. Observed and documented claims remain distinguished.
- Do not conflate a successful research merge with production readiness or full competitor parity. Move validated data additions, outstanding source reconciliation and feature delivery into follow-up issues/PRs.

Historical sections retain their original dated checkpoints, source URLs and evidence lines; current totals are authoritative only in the staging register and the closing audit checkpoint. This closes the research deliverable for review, not all subsequent implementation or evidence work.
