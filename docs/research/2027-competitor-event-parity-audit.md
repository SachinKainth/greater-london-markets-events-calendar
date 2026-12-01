# 2027 competitor event-parity audit

**Started:** 1 December 2026  
**Working branch:** `research/56-london-discovery-benchmark`  
**Parent research:** `docs/research/london-event-discovery-competitor-benchmark-2026-11-30.md`  
**Status:** Research snapshot finalised 1 December 2026 for PR #57; two investigation passes completed (312 cells investigated), but full parity remains unresolved. Current reconciled totals and matrix: [section 260](#260-final-research-handoff--1-december-2026); canonical records: [staging register](2027-event-staging-register.json).

## 1. Purpose and completion criteria

Audit the 13 comparator/reference sites identified in the November 2026 benchmark and determine whether the Greater London calendar's research inventory contains every relevant public 2027 event they publish.

The audit is complete only when:

1. Each of the 13 sites has a defined 2027 source surface and an explicit extraction result (including an explanation where no 2027 event inventory is publicly available).
2. Every identifiable in-scope 2027 listing is normalised to an event series/instance record.
3. Each listing is matched against the existing research inventory by identity, date, venue and borough, not title alone.
4. Every record receives one status: **covered**, **partially covered**, **candidate missing**, **date unconfirmed**, **out of scope**, or **unresolved/source inaccessible**.
5. Candidate gaps are checked against organiser/venue/council primary sources before being promoted to confirmed calendar additions.
6. Duplicates, recurring series, season spans, cancelled events, multi-day sessions and listings with no published date are treated consistently.
7. A final summary reports per-site extraction counts, in-scope counts, matches, partial matches, confirmed gaps, unresolved records and exclusions. No competitor's headline count is treated as a quality score.

## 2. Scope and matching rules

### 2.1 Core calendar scope

Include public-facing Greater London events with an identifiable date or source-backed recurrence, including:

- street, farmers', food, craft, makers', vintage, antiques, flea and specialist markets;
- car boots, collectors' fairs, record fairs, book fairs, craft fairs and community shopping events;
- public festivals, cultural celebrations, community days, parades and neighbourhood fairs;
- food/drink festivals, public tastings, seasonal markets and pop-ups;
- public exhibitions, open studios, conventions and visitor events where they are relevant to the calendar's agreed event-discovery remit.

### 2.2 Extended entertainment scope

Some comparators are broad entertainment calendars. To avoid silently excluding their content, also record concerts, sport, theatre, comedy, film, talks and other ticketed entertainment in a separate **extended entertainment** stream. These records count towards broad event parity only if the product scope is confirmed to include them; they must not be mixed into market/fair coverage statistics.

### 2.3 Exclusions and safeguards

- Exclude events outside Greater London, private/invitation-only events, trade-only sessions without public access, and standard venue opening hours with no event-specific programme.
- A public exhibition/show run that spans dates is one event series with a dated run, not one new event per day.
- A recurring market is represented as a series plus supported recurrence/dated sessions; do not create hundreds of duplicate daily events.
- Do not infer 2027 dates from a 2026 occurrence. Recurrence can be retained separately as an unconfirmed rule.
- A competitor listing is a discovery lead, not proof of the event's date, venue, borough, hours or public eligibility. Verify primary sources before confirming a missing event.
- A title match alone is insufficient: compare event identity, date/session, venue and borough. Preserve aliases and duplicate listings from different platforms.
- Record the competitor's own source timestamp/snapshot where available. A stale page is not evidence of a current 2027 inventory.

## 3. Status definitions

| Status | Meaning |
|---|---|
| Covered | Existing inventory contains the same event/series and the relevant 2027 date/session with sufficiently matching venue/location. |
| Partially covered | The series/event is present, but a material detail or dated 2027 instance is missing or less precise. |
| Candidate missing | Competitor lists a plausible in-scope 2027 event not found in the existing research document; primary-source confirmation and full match still required. |
| Date unconfirmed | Competitor or organiser identifies the event/series but has not confirmed the exact 2027 date. |
| Out of scope | Outside Greater London, non-public, not an event, or outside the agreed product scope; retain reason. |
| Unresolved/source inaccessible | The public source cannot be extracted reliably, is stale/contradictory, or does not expose enough information to classify. |

## 4. Thirteen-site audit register

The first pass below records what could be established from live public pages on 1 December 2026. “Not extracted” is not equivalent to “no events”.

| # | Comparator/reference site | Relevant source surface found | Initial 2027 evidence | Extraction state | Next audit action |
|---:|---|---|---|---|---|
| 1 | What's Going On | Markets browse page and general browse/calendar | Current market page exposes a rolling “new this week” list. Search result surfaced a Wedding Fayre on 5 Feb and LOANHOOD clothes swap on 13 Mar (2027 year needs direct page confirmation). | Partial reconnaissance; no full 2027 export | Test month/date filters and extract all market/fair/community listings for 2027; inspect event detail pages and duplicates. |
| 2 | The LDN Directory | Public borough-led browse page and map | Live page reports 74 events and 33 boroughs, but rendered snapshot does not expose a stable 2027-only event list. | Dynamic inventory not yet extracted | Exercise month/date and borough filters; capture all 2027 records, including recurrence patterns. |
| 3 | London Travel Geek | What's On page, major-events guide, concerts/sport guides | Major-events guide updated 30 Nov 2026 and spans Jan–Dec 2027. It includes sport, concerts, theatre openings and exhibitions. Examples include Johnstone's Paint Masters Snooker (10–17 Jan, Alexandra Palace), MCM Comic Con (28–30 May, ExCeL), Labyrinth on the Thames/BICEP (31 Jul, Old Royal Naval College) and BST Hyde Park dates. | Partial extraction; broad entertainment stream required | Extract all 2027 entries month by month; separate market/festival/public events from concerts, sport, theatre and exhibitions; verify event series/date ranges. |
| 4 | On In London | All Events and Markets category pages | Markets category currently reports 19 events in the category overview, but the separately fetched Markets page rendered 18 entries dated 23–28 May 2026. This is a stale/inconsistent snapshot, not a usable 2027 event inventory. | Unresolved freshness; no 2027 extraction | Revisit date/category filters, inspect indexed 2027 results and confirm whether live pages expose future listings. Do not treat May 2026 records as current. |
| 5 | Time Out London | Annual events calendar, weekly guide, individual event pages and sitemap | The annual calendar page currently remains titled “London events calendar for 2026”; it is an editorial selection. Separate 2027 event pages exist, e.g. Labyrinth on the Thames (31 Jul 2027), and 2027 concert listings such as BST Hyde Park. | Partial extraction; editorial/event pages only | Search 2027 event pages and month guides systematically; extract only London-dated public events and record editorial selection limits. |
| 6 | Antiques Fair Map | London fairs/markets directory and individual sale pages | London guide lists 10 sales. It shows 2027 dates for Crook Log (10 Jan, 7 Mar, 9 May, 3 Oct) and Wimbledon Homes & Antiques Fair (4 Apr, 2 May, 20 Jun, 18 Jul, 15 Aug, 5 Sep), but both are labelled “Not yet confirmed” in the directory. | Inventory located; dates require source-status reconciliation | Extract all 10 London records and individual pages; reconcile each 2027 date against organiser sources; preserve “unconfirmed” status where appropriate. |
| 7 | Roam LDN | Monthly event pages and dedicated Markets & Flea Markets page | January 2027 page reports 860 events, including 124 markets, 118 exhibitions, 91 tours, 38 sports events and other categories; listings snapshot dated 28 Nov 2026. The market category is a high-volume, date-specific comparison set. | High-priority bulk extraction in progress | Apply/locate market-only January filter and extract all 124 market records; repeat month by month for 2027; separately capture all other in-scope categories and extended entertainment. |
| 8 | Stallday | London markets directory, day-specific pages, seasonal markets | London page reports 441 market records and day-level trader rosters. Spitalfields Arts Market has a page listing 33 dates from 4 Dec 2026 to 5 Dec 2027, with individual 2027 sessions. | Series inventory found; full dated 2027 extraction outstanding | Extract all date-limited seasonal markets first, then recurring market series and 2027 session pages; compare trader rosters only as optional detail, not event identity. |
| 9 | London Farmers' Markets | Operator's 19-market directory and individual market pages | Operator lists 19 named London market series, with regular weekly schedules and says it operates 51 weeks/year. This is recurrence data, not a list of individually confirmed 2027 dates. | Series inventory found; schedule exceptions/date sessions outstanding | Match all 19 series to our inventory; verify 2027 holiday closures and venue/date exceptions before generating sessions. |
| 10 | Visit London | Monthly “things to do” guides and editorial market guide | January 2027 guide published 27 Nov lists New Year's Day Parade (1 Jan), Canary Wharf Winter Lights (19–30 Jan), London Short Film Festival (22–31 Jan), London Art Fair (20–24 Jan) and Cirque du Soleil at Royal Albert Hall (13 Jan–28 Feb), among other recommendations. | January 2027 editorial candidates extracted | Extract each month guide as published; separate in-scope festivals/public events and exhibitions from broader attractions; confirm candidates against primary sources. |
| 11 | AskGreaterLondon | Greater London live event feed and Markets & Fairs category | Feed exposes keyword, town and category filters, but current rendered page carries a stale 16 Nov 2026 summary despite a 1 Dec review and reports thousands of further listings. No 2027-filtered list extracted yet. | Unresolved date/filter extraction | Find date-range controls or public API parameters; extract 2027 records and assess geographic precision, recurring schedules and stale records. |
| 12 | OnToday — Greater London | Regional event feed and Shopping & Markets category | Regional page exposes date/category/location filters and a Shopping & Markets view; at inspection it showed 33 upcoming events/attractions overall and current records beginning 1 Dec 2026. Historical total is not a 2027 count. | Dynamic inventory not yet extracted | Exercise future-date/month filters and extract 2027 records; distinguish actual markets from the site's broader Shopping & Markets classification. |
| 13 | In London Today | Seasonal Christmas/markets collection and individual event pages | The inspected seasonal collection was a 2026 Christmas guide; no dedicated 2027 event inventory was surfaced in the first pass. | No 2027 source inventory surfaced yet | Search other 2027 guides and individual event pages; record explicitly when the site has not published 2027 dates rather than projecting 2026 entries. |

## 5. First-pass candidate gaps

The following are present in the inspected comparator sources but were not found by exact title search in the current 3,941-line benchmark research document. They are **candidate gaps only** until the event is verified with a primary organiser/venue source and checked for aliases or an existing broader entry.

| Candidate event | 2027 date(s) / run | Venue / area | Comparator source | Initial classification | Next verification |
|---|---|---|---|---|---|
| London New Year's Day Parade | 1 Jan 2027 | Piccadilly to Parliament Square, Westminster | London Travel Geek; Visit London | Core public parade | Organiser/Mayor primary page; check current calendar inventory under aliases. |
| Canary Wharf Winter Lights | 19–30 Jan 2027 | Canary Wharf, Tower Hamlets | Visit London | Core public festival/illuminations | Canary Wharf official programme and visitor details. |
| London Short Film Festival | 22–31 Jan 2027 | Multiple London venues | Visit London | Extended film festival; possible core public cultural event | Festival official dates/venues; confirm Greater London venue list. |
| London Art Fair | 20–24 Jan 2027 | Business Design Centre, Islington | Visit London | Public art fair/exhibition | Organiser official dates and public access sessions. |
| Cirque du Soleil: Kurios | 13 Jan–28 Feb 2027 | Royal Albert Hall, Kensington and Chelsea | Visit London; Roam LDN | Extended ticketed performance/event run | Venue/organiser official date range and public sessions. |
| Johnstone's Paint Masters Snooker 2027 | 10–17 Jan 2027 | Alexandra Palace, Haringey | London Travel Geek | Extended sport event | Official tournament and venue pages. |
| MCM Comic Con London | 28–30 May 2027 | ExCeL London, Newham | London Travel Geek | Public convention/exhibition | MCM official 2027 dates and ticket/public days. |
| Labyrinth on the Thames — BICEP LIVE | 31 Jul 2027 | Old Royal Naval College, Greenwich | London Travel Geek; Time Out | Extended live music/festival event | Promoter and venue confirmation; distinguish one date from the wider 2027 series. |
| BST Hyde Park 2027 | Multiple dates from 24 Jun 2027 | Hyde Park, Westminster | London Travel Geek; Time Out | Extended music festival/concert series | Official BST 2027 programme and each dated show. |
| Spitalfields Arts Market | 33 sessions, 4 Dec 2026–5 Dec 2027 | Market Street, Spitalfields, Tower Hamlets | Stallday | Core recurring/seasonal arts market | Extract every published 2027 session and verify with Old Spitalfields/market organiser. |
| Wedding Fayre | 5 Feb (year to verify) | Graeae Theatre Company, London | What's Going On | Candidate public fair | Open event detail and confirm year, public access and exact venue. |
| LOANHOOD — Newham Clothes Swap | 13 Mar (year to verify) | East Ham Library, Newham | What's Going On | Candidate community clothes-swap event | Open event detail and verify date/year, public eligibility and organiser. |

**Important:** Exact-title absence was checked against the current competitor-benchmark research document, not against a separate production event database. The current repository branch contains research documentation rather than a canonical event dataset, so these statuses must not be represented as a completed production-data comparison.

## 6. First-pass findings and risks

1. **Roam LDN is the largest immediately quantifiable event-parity workload found so far:** its January 2027 page alone reports 860 total events and 124 markets. A one-month market-only extraction should be our first repeatable pilot.
2. **London Travel Geek and Visit London extend beyond the calendar's existing market/fair emphasis.** Their 2027 guides expose major sport, concerts, theatre, exhibitions and festivals. Keep a separate extended-entertainment ledger so we can make an explicit product-scope decision without losing competitor leads.
3. **The operator/directories do not all publish dated 2027 instances.** London Farmers' Markets gives recurring series; Stallday exposes date sessions; Antiques Fair Map sometimes shows dates with an unconfirmed status. These are different evidence types.
4. **Live page extraction is not always reliable.** On In London's Markets page rendered May 2026 entries; AskGreaterLondon's event summary appeared stale; the LDN Directory and OnToday require interaction with dynamic filters. Mark such rows unresolved, not empty.
5. **Competitor taxonomies are not equivalent.** OnToday's Shopping & Markets includes attractions; Roam separates market events from broader events; Time Out and Visit London curate editorial selections. Preserve the original competitor category and our normalised category.
6. **One competitor event can represent a multi-day run, recurring series or one session.** Normalise event identity and sessions before calculating coverage to avoid inflated or misleading counts.

## 7. Repeatable extraction workflow

For each site and month:

1. Record the exact page URL, date window, category filters, page snapshot/update time and extraction time.
2. Extract all visible event records and follow pagination/load-more/date navigation until the full result set is exhausted or the site limitation is documented.
3. Capture original title, competitor category, date or recurrence, venue/address, borough/area, hours, admission, organiser/source URL, and any status such as cancelled/sold out/TBC.
4. Normalise to series + dated instance/session; retain raw title and source wording.
5. Match against the existing research inventory using aliases, venue and date; record match rationale and confidence.
6. For candidate gaps, locate primary organiser/venue/council confirmation and add to the research inventory only after verification.
7. Report per-site counts with scope labels and do not sum duplicate cross-site listings into a purported number of unique London events.

## 8. Source register — first live reconnaissance

All pages below were inspected or surfaced on 1 December 2026. Snapshots are volatile; re-check before final parity sign-off.

- What's Going On — https://whatsgoingon.london/browse/events/markets
- The LDN Directory — https://theldndirectory.com/
- London Travel Geek — https://www.londontravelgeek.co.uk/whats-on/big-events/
- On In London — https://www.oninlondon.com/events ; https://www.oninlondon.com/events/markets
- Time Out London — https://www.timeout.com/london/things-to-do/london-events-calendar ; https://www.timeout.com/london/music/labryinth-on-the-thames
- Antiques Fair Map — https://antiquesfairmap.co.uk/area/london/
- Roam LDN — https://roamldn.com/events/january/ ; https://roamldn.com/events/markets/
- Stallday — https://stallday.co.uk/london-markets ; https://stallday.co.uk/markets/spitalfields-arts-market
- London Farmers' Markets — https://www.lfm.org.uk/markets-home/
- Visit London — https://www.visitlondon.com/things-to-do/london-by-month/january
- AskGreaterLondon — https://www.askgreaterlondon.co.uk/events
- OnToday — https://greater-london.ontoday.uk/ ; https://greater-london.ontoday.uk/?category=Shopping+%26+Markets
- In London Today — https://www.inlondontoday.com/christmas/markets


## 9. Primary-source verification — batch 1 (1 December 2026)

Eight competitor-discovered 2027 events/series have now been checked against primary organiser, venue, promoter or official estate sources. Exact-title searches against the existing benchmark research document did not find these names before the new additions were written; therefore their status is **confirmed competitor-led addition to the research inventory**, not yet a match against a production event database.

| Event | Verified 2027 date(s) | Primary source | Parity status after this pass |
|---|---|---|---|
| London Parade (London's New Year's Day Parade) | 1 Jan, 13:00–16:30; free street viewing, ticketed grandstands/Fun Zone | https://londonparade.com/ ; https://www.visitlondon.com/things-to-do/event/42844535-new-year-s-day-in-london | Confirmed candidate gap; now added to main research inventory. Current organiser name retained with legacy alias. |
| Canary Wharf Winter Lights 2027 | 19–30 Jan; free public event; 17:00–22:00 hours corroborated by Visit London | https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/ | Confirmed candidate gap; now added. Organiser confirms dates/free access; hours sourced from visitor guide. |
| London Short Film Festival 2027 | 22–31 Jan; public programme across London venues | https://www.shortfilms.org.uk/lsff-2027-official-competition-announced ; https://www.shortfilms.org.uk/how-to-lsff | Confirmed candidate gap; now added as a festival run. Individual venue/session records await programme release (3 Dec). |
| London Art Fair 2027 | 19–24 Jan overall; public access 20–24 Jan; 19 Jan VIP preview only | https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/ | Confirmed candidate gap; now added with separate public and VIP access periods. |
| Johnstone's Paint Masters Snooker 2027 | 10–17 Jan; Alexandra Palace, West Hall; doors 11:30 | https://www.alexandrapalace.com/whats-on/johnstones-paint-masters-snooker-2027/ | Confirmed candidate gap; now added to extended entertainment stream. |
| MCM Comic Con London | 28–30 May and 24–26 Oct; ExCeL; public daily opening hours published | https://www.mcmcomiccon.com/london/en-us/help/faqs.html ; https://www.mcmcomiccon.com/london/en-us.html | Confirmed candidate gap; both London editions now added to main research inventory. |
| Labyrinth on the Thames 2027 | 29 Jul–1 Aug (BICEP LIVE) and 7 Aug (HUGEL); Old Royal Naval College | https://ornc.org/whats-on/labyrinth-on-the-thames/ | Confirmed candidate gap; now added as one series with five dated sessions. London Travel Geek surfaced only the 31 July session, demonstrating partial competitor coverage. |
| BST Hyde Park 2027 | 24 Jun–11 Jul series; announced shows 24 Jun, 26 Jun, 3 Jul, 10–11 Jul | https://www.royalparks.org.uk/whats-on/bst-hyde-park ; https://www.bst-hydepark.com/info-details/general-info/ | Confirmed candidate gap; now added as a festival series with separate concert dates. |
| Cirque du Soleil: KURIOS — Cabinet of Curiosities | 13 Jan–28 Feb; Royal Albert Hall | https://www.visitlondon.com/things-to-do/event/51101701-cirque-du-soleil-royal-albert-hall ; https://www.timeout.com/london/news/cirque-du-soleil-kurios-royal-albert-hall-091526 | Strong secondary-source candidate; primary venue/organiser event page not located in this pass. Retain unresolved pending primary confirmation. |

### Access and session nuances recorded

- London Art Fair: 19 January is a VIP preview, not a general-public day; public visitor days begin 20 January.
- LSFF: public programme, Access Hub and industry programme have separate release dates and potentially different eligibility; only public programme dates are currently established.
- MCM: May and October are separate London editions; do not merge into one May event or assume October access hours without rechecking the FAQ.
- Labyrinth on the Thames: official venue lists five dated sessions; a comparator guide's single 31 July entry is incomplete at series level.
- BST Hyde Park: series window and announced headliner show dates are distinct levels; add future headliners as sessions only when announced.
- London Parade: use current organiser brand as canonical name; retain “London's New Year's Day Parade” as a search alias.
- These records are added to the research document only. They are not yet represented in a structured production event database.

## 10. Current audit progress snapshot

| Measure | Current result |
|---|---:|
| Comparator/reference sites in register | 13 |
| Sites with a first live public source surface identified | 13 |
| Sites with a complete 2027 event extraction | 0 |
| January 2027 Roam LDN headline market count | 124 |
| Competitor-led 2027 candidates primary-verified in batch 1 | 8 |
| Strong secondary-only candidate retained | 1 |
| Full cross-site match and deduplication | Not yet complete |

This is a first reconnaissance and verification batch, not a parity-completion claim. The highest-value next work is to extract Roam LDN's January 2027 market filter (124 entries) and compare those individual market/session records against the existing market research, then repeat by month and by competitor.


## 11. Roam LDN January 2027 market extraction — batch 1 (1 December 2026)

### 11.1 What the source actually exposes

The January page reports **860 events, including 124 market-category listings**, with its own snapshot dated 28 November 2026. The ordinary rendered HTML exposes the category total and the month calendar, but does not render a complete market-only export. The map page exposes event-type filters (including Market) and the January date range, but the public text snapshot returned no event records from that interactive view. Search-indexed extracts of the January page do expose recurring market records and descriptions, including records grouped under the first day of the month and weekend/weekly schedules.

Accordingly, this is a **partial indexed extraction**, not a completed extraction of all 124 records. The unit behind the headline “124 markets” is not sufficiently clear to call it 124 unique market venues: the page includes recurring weekly markets, date-specific sessions and overlapping market sub-series. Do not use 124 as a unique-market count.

Source surfaces:
- January 2027 calendar: https://roamldn.com/events/january/
- January date-filtered map: https://roamldn.com/map/?checkin=2027-01-01&checkout=2027-01-31&show=events
- Roam's rolling market directory (useful for recurrence and source leads, but its current window is November–December 2026, not January 2027): https://roamldn.com/events/markets/

### 11.2 Distinct market titles surfaced so far

The accessible January search-index extracts surfaced the following **47 distinct title strings**. The list is a discovery sample from the rendered/indexed content, not proof that every one of the 124 counted market listings has been extracted.

| # | Roam title | Exact-title match in benchmark document | Initial result |
|---:|---|---|---|
| 1 | Acton Market | Yes | Existing research match; recurrence/location detail still needs parity check. |
| 2 | Alfies Antiques Market | No | Candidate title gap; primary series verified below. |
| 3 | Barking Market | Yes | Existing research match. |
| 4 | Beresford Square Market | Yes | Existing research match. |
| 5 | Bermondsey Antiques Market | Yes | Existing research match. |
| 6 | Berwick Street Market | Yes | Existing research match. |
| 7 | Borough Market | Yes | Existing research match. |
| 8 | Brixton Village | No | Candidate title gap; primary series verified below. |
| 9 | Broadway Market | Yes | Existing research match. |
| 10 | Brockley Market | Yes | Existing research match. |
| 11 | Camden Passage Market | No | Candidate title gap; primary series verified below. |
| 12 | Church Street Market | Yes | Existing research match. |
| 13 | Deal Porter Square Market | No | Candidate title gap; primary series verified below. |
| 14 | Deptford Market | Yes | Existing research match. |
| 15 | East Street Market | Yes | Existing research match. |
| 16 | Holcombe Market | No | Candidate title gap; current schedule requires further verification. |
| 17 | Kelland Road Market | No | Candidate title gap; primary series verified below. |
| 18 | Lewisham Market | Yes | Existing research match. |
| 19 | Lower Marsh Market | Yes | Existing research match. |
| 20 | Maida Hill Market | Yes | Existing research match. |
| 21 | Maltby Street Market | Yes | Existing research match. |
| 22 | Nag's Head Indoor Market | Yes | Existing research match. |
| 23 | Old Spitalfields Market | Yes | Existing research match; keep daily market, antiques and vinyl sub-series distinct. |
| 24 | Queen's Square Market | Yes | Existing research match. |
| 25 | Ridley Road Market | Yes | Existing research match. |
| 26 | Roman Road Square Market | No | Candidate title gap; check whether this is distinct from Roman Road Market. |
| 27 | Romford Market | Yes | Existing research match. |
| 28 | Rupert Street Market | Yes | Existing research match. |
| 29 | Seven Sisters Market | Yes | Existing research match. |
| 30 | Shepherd's Bush Market | No | Candidate title gap; primary series verified below. |
| 31 | Southbank Centre Winter Market | Yes | Existing research match; compare dates and aliases. |
| 32 | Southbank Centre Winter Market 2026 | No | Likely duplicate/alias of Southbank Centre Winter Market, not a new venue; 2026 title retained by Roam into January 2027. |
| 33 | Spitalfields Vinyl Market | Yes | Existing research match; verify first/third-Friday recurrence. |
| 34 | Stratford Indoor Market | Yes | Existing research match. |
| 35 | Stratford Outdoor Market | Yes | Existing research match. |
| 36 | Street Food Market at St James's Piccadilly | No | Candidate title gap; primary confirmation outstanding. |
| 37 | Strutton Ground Market | No | Candidate title gap; primary confirmation outstanding. |
| 38 | Portobello Green Vintage Market | No | Candidate title gap; primary series verified below (operator calls it Portobello Green Market). |
| 39 | Portobello Road Antiques Market | No | Candidate title gap; primary series verified below. |
| 40 | Roman Road Market | Yes | Existing research match; do not conflate with Roman Road Square Market. |
| 41 | Spitalfields Thursday Antiques Market | No | Candidate title gap; primary series verified below. |
| 42 | Chrisp Street Market | Yes | Existing research match. |
| 43 | Petticoat Lane Street Food, Wentworth Street | Yes | Existing research match under the Petticoat Lane/Wentworth Street market entry. |
| 44 | Pilgrim's Way Market | Yes | Existing research match. |
| 45 | Portobello Road Market | Yes | Existing research match; sub-market/antiques entries remain separate. |
| 46 | Parliament Hill Farmers' Market | Yes | Existing research match. |
| 47 | Pimlico Road Farmers' Market | Yes | Existing research match. |

**Title-level comparison:** 33 of the 47 surfaced title strings have exact-title matches in the benchmark research document; 14 do not. These are document-text matches only, not a definitive production-data comparison. A no-hit can be an alias or sub-market within a broader existing entry; a hit does not prove that recurrence, January sessions, address or opening hours are complete.

### 11.3 Primary-source verification of candidate title gaps

The following nine recurring market series have primary operator, council or venue evidence for their identity and normal trading pattern. This confirms the market series, not every January 2027 holiday exception. Add them to the research inventory as series-level records and retain date-specific holiday sessions as unconfirmed until the relevant operator publishes them.

| Roam title | Canonical/alias treatment | Primary-source schedule evidence | Status |
|---|---|---|---|
| Alfies Antiques Market | Canonical: Alfies Antique Market; retain Roam spelling as alias | 13–25 Church Street, Marylebone; Tuesday–Saturday, 10:00–18:00; free entry | Primary series verified; add to inventory. |
| Brixton Village | Canonical: Brixton Village / Market Row | Official visitor page gives daily opening; Monday 08:00–18:00, Tuesday–Sunday 08:00–23:30 (individual units vary) | Primary series verified; add to inventory. |
| Camden Passage Market | Keep Camden Passage as umbrella with distinct market areas; do not collapse into unrelated Camden Market | Islington Council and operator identify three outdoor market areas; principal days Wednesday and Saturday, approximately 08:00/09:00–17:00/18:00; other days variable | Primary series verified; add/normalise. |
| Deal Porter Square Market | Canonical: Deal Porter Square Market | Southwark Council: 21 Surrey Quays Road, SE16 7AR; daily 10:00–20:00 | Primary series verified; add to inventory. |
| Kelland Road Market | Canonical: Kelland Road Market | Newham Council: Plaistow E13; Tuesday, Thursday, Friday and Saturday, 09:00–18:00 | Primary series verified; add to inventory. |
| Shepherd's Bush Market | Canonical: Shepherd's Bush Market | Operator: Uxbridge Road, W12 8DF; Monday–Saturday, 09:00–18:00; generally closed bank holidays | Primary series verified; add to inventory. |
| Portobello Green Vintage Market | Canonical: Portobello Green Market; Roam title retained as alias/subcategory | Operator: Friday–Sunday, 09:00–17:00; Friday vintage, Saturday fashion and Sunday flea market | Primary series verified; add as distinct sub-market. |
| Portobello Road Antiques Market | Canonical: Portobello Road antiques/collectables market; distinct Saturday antiques sub-series | Portobello Road's official market site describes Saturday as the main antiques day and the arcades as antiques/collectables stalls | Primary series verified; add as distinct sub-series. |
| Spitalfields Thursday Antiques Market | Canonical: Old Spitalfields Market — Thursday Antiques Market | Old Spitalfields operator: every Thursday, 08:00–17:00; 80+ specialist stalls | Primary series verified; add as distinct sub-series within Old Spitalfields. |

Primary source URLs:
- Alfies: https://alfiesantiques.com/contact-us/ and https://alfiesantiques.com/faqs/
- Brixton Village: https://www.wearebrixtonvillage.co.uk/plan-your-visit/
- Camden Passage: https://www.islington.gov.uk/business/markets and https://www.camdenpassageislington.co.uk/markets.html
- Deal Porter Square: https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/deal-porter-square
- Kelland Road: https://www.newham.gov.uk/community-parks-leisure/newham-markets/9
- Shepherd's Bush: https://shepherdsbushmarket.org/visiting/
- Portobello Green: https://www.portobellofashionmarket.com/
- Portobello Road antiques: https://visitportobello.com/antiques
- Spitalfields antiques: https://www.oldspitalfieldsmarket.com/events/antiques-market

### 11.4 Outstanding candidate gaps and ambiguity

- **Holcombe Market:** Roam describes a Tottenham market near Bruce Grove. Historic Haringey Council material confirms the market's existence, but a current council market page/schedule was not located in this batch. Do not promote to a confirmed current 2027 series yet.
- **Roman Road Square Market:** Roam describes a separate weekday market at Roman Road Square, while Roman Road Market has a different Tuesday/Thursday/Saturday schedule. Keep them as separate candidates pending direct Tower Hamlets confirmation; do not merge based on similar names.
- **Street Food Market at St James's Piccadilly:** Roam gives a weekday lunchtime schedule, but a primary church/operator source was not located in this batch.
- **Strutton Ground Market:** Roam gives a weekday market description; primary confirmation and a current 2027 schedule remain outstanding.
- **Southbank Centre Winter Market 2026:** treat as a likely duplicate title/alias of the existing Southbank Centre Winter Market series. Roam's listing says the run continues to 4 January 2027; confirm the exact 1–4 January public dates against Southbank Centre before recording the January tail.
- **January public-holiday exceptions:** normal weekly recurrence is not enough to assert opening on 1 January. Confirm New Year's Day and any special closure dates before creating dated sessions.

### 11.5 Batch 1 result and next extraction step

| Measure | Result |
|---|---:|
| Roam January headline market count | 124 (source-reported; not independently enumerated) |
| Distinct market title strings surfaced in indexed extracts | 47 |
| Exact-title matches in benchmark research | 33 |
| No exact-title matches | 14 |
| Candidate gap series primary-verified in this batch | 9 |
| Candidate gaps still awaiting primary verification | 5, including alias/duplicate and identity questions |
| Full extraction of all 124 January records | Not complete |

Next: continue querying/indexing the January source for market entries not in this 47-title sample, obtain individual Roam event-detail/source links where exposed, then reconcile all 12 months of 2027 and the remaining 12 comparator sites. Do not mark Roam's January extraction complete until the 124 source records (or a documented revised total) have been enumerated and deduplicated.


## 12. Roam LDN January market extraction — batch 2 (1 December 2026)

A second set of indexed extracts exposed additional recurring market titles in the January page's day-by-day sections. This takes the distinct title sample from 47 to **68**. The additional records are:

| # | Additional Roam title | Exact-title match in benchmark document | Initial result |
|---:|---|---|---|
| 48 | Surrey Street Market | Yes | Existing research match. |
| 49 | Tachbrook Street Market | Yes | Existing research match. |
| 50 | The Blue Market | Yes | Existing research match. |
| 51 | The Grove Market | Yes | Existing research match. |
| 52 | The Mall Wood Green Market Hall | No | Candidate gap; Haringey Council strategy documents daily trading in 2024, but current operating status needs a fresh check. |
| 53 | Watney Market | Yes | Existing research match. |
| 54 | Walthamstow Market | Yes | Existing research match. |
| 55 | Lymington Avenue Market | No | Candidate gap; Roam attributes the listing to Haringey Council, but the BID's 2024 page described a proposed programme and the council strategy labelled it planned. Current recurrence requires reconciliation. |
| 56 | North Cross Road Market | Yes | Existing research match. |
| 57 | Notting Hill Farmers' Market | No | Candidate gap; London Farmers' Markets confirms weekly Saturday series below. |
| 58 | South Kensington Farmers' Market | Yes | Existing research match. |
| 59 | Stepney City Farm Farmers Market | No | Candidate gap; farm operator confirms Saturday series below; published hours conflict between its pages. |
| 60 | Stoke Newington Farmers' Market | Yes | Existing research match. |
| 61 | Telegraph Hill Market | Yes | Existing research match. |
| 62 | Tufnell Park Market | Yes | Existing research match. |
| 63 | Twickenham Farmers' Market | Yes | Existing research match. |
| 64 | West Green Market | No | Candidate gap; operator confirms first-Saturday monthly recurrence below. |
| 65 | West Hampstead Farmers' Market | Yes | Existing research match. |
| 66 | Wimbledon Farmers' Market | No | Candidate gap; London Farmers' Markets confirms weekly Saturday series below. |
| 67 | Woodgrange Market | No | Candidate gap; Newham Council source verification still required. |
| 68 | The Latin American Market at Liverpool Grove | No | Candidate gap; Southwark Council publishes January 2027 dated sessions below. |

**Updated title-level comparison:** 46 of 68 surfaced title strings match exactly in the benchmark research document; 22 do not. These counts are not unique-market coverage metrics and do not imply that every session/series detail is complete.

### 12.1 Primary verification of additional candidate series

| Series | Primary evidence | 2027 interpretation | Status |
|---|---|---|---|
| Notting Hill Farmers' Market | London Farmers' Markets: Fox Primary School, Edge Street W8 7PP; every Saturday 10:00–14:00 | Recurring Saturday series; confirm holiday exceptions before treating 2 Jan as open. | Primary series verified; add to inventory. |
| Wimbledon Farmers' Market | London Farmers' Markets: Wimbledon Park Primary School, Havana Road, SW19 8EJ; every Saturday 09:00–13:00 | Recurring Saturday series; confirm holiday exceptions before treating 2 Jan as open. | Primary series verified; add to inventory. |
| Stepney City Farm Farmers Market | Farm operator says every Saturday on north drive, off Stepney Green. Dedicated market page says 10:00–16:00; events schedule says 10:00–15:00. | Recurring Saturday series; hours are contradictory and must be confirmed with operator. | Series verified; hours unresolved; add with time-confidence caveat. |
| West Green Market | Operator says first Saturday of every month at Harris Primary School Playground, West Green Road, Tottenham, N15 3QR. Its upcoming-date widget failed to load in the inspected page. | January's first Saturday is 2 Jan 2027, but retain this as a recurrence-derived candidate session, not an individually published date. | Series verified; date/session awaits direct confirmation. |
| The Latin American Market at Liverpool Grove / Elephant Passage | Southwark Council page identifies the public weekly community market at Liverpool Grove, SE17, and lists 2, 9, 16 and 23 January 2027 at 09:55–15:55, plus 30 January in its repeated date block. | Five Saturday sessions explicitly listed for January 2027. The page's general description says Saturdays 10:00–16:00; use its individual session times as the published session times and flag the minor discrepancy. | Primary 2027 dates verified; add series and five sessions. |

Primary sources:
- Notting Hill Farmers' Market: https://www.lfm.org.uk/markets/notting-hill/
- Wimbledon Farmers' Market: https://www.lfm.org.uk/markets/wimbledon/
- Stepney City Farm Farmers Market: https://stepneycityfarm.org/at-the-farm/farmers-market/ ; https://stepneycityfarm.org/at-the-farm/events/
- West Green Market: https://westgreenmarket.com/
- The Latin American Market at Liverpool Grove: https://www.southwark.gov.uk/southwark-presents/latin-american-market-liverpool-grove

### 12.2 Haringey identity and freshness cautions

The Roam January extracts include The Mall Wood Green Market Hall, Holcombe Market and Lymington Avenue Market. Haringey's 2024 market strategy records The Mall Wood Green Market Hall as a daily privately operated indoor retail market and Holcombe Market as daily Monday–Saturday retail units (not technically a market under market legislation). The same strategy labels Lymington Avenue as a planned/infrequent market. A Wood Green BID page also describes the proposed Lymington Avenue programme as a 2024 feasibility initiative, while Roam's current listing attributes an active Saturday market to Haringey Council. Keep these as three distinct records and resolve their current 2027 operating status before treating them as verified market sessions.

Sources:
- Haringey market strategy (official council committee papers): https://www.minutes.haringey.gov.uk/documents/s150559/Haringey%2BMarket%2BStrategy%2B-%2BFINAL-%2B110624.pdf
- Wood Green BID Lymington Avenue page: https://woodgreenbid.co.uk/themes/events-and-marketing/lymington-avenue-market/

### 12.3 Updated Roam January pilot totals

| Measure | Batch 1 | After batch 2 |
|---|---:|---:|
| Distinct title strings surfaced in indexed extracts | 47 | 68 |
| Exact-title matches in benchmark document | 33 | 46 |
| No exact-title matches | 14 | 22 |
| Candidate series primary-verified (excluding historical-only Haringey records) | 9 | 14 |
| Complete enumeration of Roam's 124 January market-category listings | No | No |

The second batch has identified five more series supported by current operator/council pages. It has also exposed that Roam's “124 markets” headline must not be assumed to mean 124 unique market venues. The full January record set still needs enumeration, alias resolution and session-by-session matching.


## 13. Roam LDN January market extraction — batch 3 (1 December 2026)

The Sunday-first-occurrence extract and Thursday market extract surfaced another 18 title strings, taking the distinct sample to **86**. One of these (Westminster Bridge Lunch Farmers' Market) is an exact-title match already in the benchmark document; the other 17 are listed below.

| # | Additional Roam title | Exact-title match in benchmark document | Initial result |
|---:|---|---|---|
| 69 | Bromley Charter Market | Yes | Existing research match. |
| 70 | Camden Market | Yes | Existing research match; keep distinct from Camden Passage Market. |
| 71 | Catford Market | Yes | Existing research match. |
| 72 | Enfield Market | Yes | Existing research match. |
| 73 | Exmouth Market | Yes | Existing research match. |
| 74 | Greenwich Market | Yes | Existing research match. |
| 75 | Marylebone Farmers' Market | Yes | Existing research match. |
| 76 | Myddleton Road Market | Yes | Existing research match. |
| 77 | Petticoat Lane Market | Yes | Existing research match; distinct from weekday Petticoat Lane Street Food / Wentworth Street. |
| 78 | Queen's Sunday Market | Yes | Existing research match; casual Sunday trading at Queen's Market, not Queen's Square Market. |
| 79 | Queens Park Farmers' Market | No | Candidate gap; London Farmers' Markets confirms Sunday series below. |
| 80 | Ridley Road Sunday Collective | Yes | Existing research match; distinct Sunday maker/food market from weekday Ridley Road Market. |
| 81 | Stroud Green Market | Yes | Existing research match. |
| 82 | Victoria Park Market | No | Candidate gap; operator and Tower Hamlets concession evidence below. |
| 83 | Walthamstow Farmers' Market | Yes | Existing research match. |
| 84 | Walthamstow Sunday Market | No | Candidate gap; operator and Waltham Forest Council evidence below. |
| 85 | Wanstead Market | Yes | Existing research match. |
| 86 | Westminster Bridge Lunch Farmers' Market | Yes | Existing research match; LFM confirms Thursday series. |

**Updated title-level comparison:** 61 of 86 surfaced title strings match exactly in the benchmark document; 25 do not. The 25 no-hit titles include sub-market aliases and records whose identity is already embedded in a broader market entry, so the count remains a title audit only.

### 13.1 Primary verification of newly surfaced series

| Series | Primary evidence | 2027 interpretation | Status |
|---|---|---|---|
| Queens Park Farmers' Market | London Farmers' Markets: Salusbury Primary School, Salusbury Road, NW6 6RG; every Sunday 10:00–14:00 | Recurring Sunday series; organiser says weekly, rain or shine. | Primary series verified; add to inventory. |
| Victoria Park Market | Operator site: food market on the Nightwalk, between Bonner Gate and Gore Gate, Sundays 10:00–16:00. Tower Hamlets' 2026 concession notice specifies a Sunday market for a three-year term commencing 1 April 2026. | Recurring Sunday food market; January 2027 falls within the published concession term. | Primary series/concession verified; add to inventory. |
| Walthamstow Sunday Market / Sunday Social | Operator: Walthamstow High Street, E17; every Sunday 10:00–16:00. Waltham Forest Council also lists it as a weekly market. | Recurring Sunday market; keep distinct from Walthamstow's Tuesday–Saturday traditional street market and Sunday farmers' market. | Primary series verified; add to inventory. |
| Westminster Bridge Lunch Farmers' Market | London Farmers' Markets: St Thomas' Hospital Gardens, Westminster Bridge Road, SE1 7EP; every Thursday 10:00–15:00. | Existing exact-title match; recurrence and address are now primary-verified. | Existing entry strengthened. |

Primary sources:
- Queens Park Farmers' Market: https://www.lfm.org.uk/markets/queens-park/
- Victoria Park Market: https://victoriaparkmarket.com/ ; Tower Hamlets concession notice: https://www.publicsupply.co.uk/notices/5fb6c682-0158-4323-a3a6-177c76277b09
- Walthamstow Sunday Social: https://walthamstowsundaysocial.com/visit-us/ ; Waltham Forest Council: https://www.walthamforest.gov.uk/events/walthamstow-sunday-market
- Westminster Bridge Lunch: https://www.lfm.org.uk/markets/westminster/

### 13.2 Resolution of three previously open title gaps

Three previously unresolved candidate titles now have direct local-authority evidence:

| Series | Primary-source evidence | Result |
|---|---|---|
| Roman Road Square Market (also called Globe Town Market) | Tower Hamlets Council explicitly distinguishes it from Roman Road Market; address Roman Road Square, E2 0RN; Monday–Saturday 08:00–18:00. | Primary identity and recurrence verified; add as a separate market, not an alias of Roman Road Market. |
| Strutton Ground Market | Westminster City Council lists the market Monday–Friday 08:00–18:00, with food, coffee, clothing, jewellery and books. | Primary identity and recurrence verified; add to inventory. |
| Woodgrange Market | Newham Council lists the market at Woodgrange Road / corner of Sebert Road, E7, Saturdays 10:00–16:00. | Primary identity and recurrence verified; add to inventory. |

Sources:
- Roman Road Square: https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_in_tower_hamlets.aspx
- Strutton Ground: https://www.westminster.gov.uk/markets-and-street-trading/markets-westminster/strutton-ground-market-sw1
- Woodgrange: https://www.newham.gov.uk/community-parks-leisure/newham-markets/9

### 13.3 Remaining title-level no-hits requiring resolution

- **Holcombe Market:** Haringey's 2024 strategy describes daily Monday–Saturday retail units at Bruce Grove, but explicitly says it is not technically a market under market legislation. Current 2027 public status and exact calendar inclusion need confirmation.
- **The Mall Wood Green Market Hall:** Haringey's 2024 strategy describes a privately operated daily retail market hall. Confirm current operator status and whether this permanent retail cluster belongs in the calendar's agreed scope.
- **Lymington Avenue Market:** Roam's current listing describes a Saturday craft/food market, but Haringey/Wood Green BID material found so far described the initiative as planned or under feasibility in 2024. Seek current operator/borough evidence before including.
- **Street Food Market at St James's Piccadilly:** Roam lists a weekday lunchtime market run with StreetFoodish; primary church/operator evidence not located yet.
- **Southbank Centre Winter Market 2026:** likely an alias/duplicate listing for the already-covered Southbank Centre Winter Market, with the 2026-named listing extending to 4 January 2027. Verify 1–4 January sessions with the organiser; do not count as a separate venue.

### 13.4 Updated Roam January pilot totals

| Measure | Batch 1 | Batch 2 | After batch 3 |
|---|---:|---:|---:|
| Distinct title strings surfaced in indexed extracts | 47 | 68 | 86 |
| Exact-title matches in benchmark research | 33 | 46 | 61 |
| No exact-title matches | 14 | 22 | 25 |
| Candidate series with primary identity/recurrence evidence (excluding stale/alias cases) | 9 | 14 | 20 |
| Complete enumeration of Roam's 124 January market-category listings | No | No | No |

The January page still has not yielded a complete machine-readable market-only export. Search-index extracts now cover first-occurrence records across Friday, Saturday, Sunday and Thursday schedules, but Monday–Wednesday first-occurrence records and any one-off/seasonal market events still need a systematic check. Continue until all 124 source records (or a revised source count) are enumerated, then deduplicate series and sessions.


## 14. Roam's rolling market directory cross-reference — batch 4 (1 December 2026)

A full text extraction of Roam's separate Markets and Flea Markets directory exposes a current rolling window (20 November–19 December 2026), with 186 total market listings and 120 entries under “On more than one day”. This is a much richer recurring-series cross-reference than the January page's static rendered text. It is **not** the January 2027 export: dates, active windows and recurring schedules differ, so these records must not be added wholesale to the January 124 count.

The page states that its listings come from organisers' and venues' own pages and that the list is rebuilt daily. Its visible recurring section includes daily/weekly market series, specialist sub-markets and seasonal listings. The map URL exposes the exact filter parameters (checkin, checkout, etype=market, show=events), but the January date-filtered map URL was not retrievable through the web renderer. The static map snapshot reports no events even when the rolling page's market filter is populated.

Sources:
- Rolling directory: https://roamldn.com/events/markets/
- Example map URL with verified parameter names, for the rolling window: https://roamldn.com/map/?checkin=2026-11-20&checkout=2026-12-19&etype=market&show=events
- January calendar: https://roamldn.com/events/january/

### 14.1 Additional titles from the rolling directory

The following 23 distinct title strings were surfaced from the rolling directory's recurring-market section. Seventeen are exact-title matches in the benchmark research document; six are not. This is a cross-reference against the existing research inventory, not a claim that all 23 appear in the January 2027 page.

| # | Rolling-directory title | Exact-title match in benchmark document | Initial result |
|---:|---|---|---|
| 1 | Whitechapel Market | Yes | Existing research match. |
| 2 | Chapel Market | Yes | Existing research match. |
| 3 | Wood Street Indoor Market | Yes | Existing research match. |
| 4 | Whitecross Street Market | Yes | Existing research match. |
| 5 | Balham Farmers' Market | Yes | Existing research match. |
| 6 | Ealing Farmers' Market | Yes | Existing research match. |
| 7 | Hoxton Street Market | Yes | Existing research match. |
| 8 | Fulham Farmers' Market | Yes | Existing research match; newly relaunched series. |
| 9 | Archway Market | Yes | Existing research match. |
| 10 | Crystal Palace Food Market | Yes | Existing research match. |
| 11 | Lloyd Park Saturday Market | Yes | Existing research match. |
| 12 | Columbia Road Flower Market | Yes | Existing research match. |
| 13 | Alexandra Palace Farmers' Market | No | Candidate gap; also surfaced in January's indexed Sunday extract; primary series verified below. |
| 14 | Blackheath Farmers' Market | No | Candidate gap; rolling-directory series and primary recurrence verified; January page record not independently surfaced in this extraction. |
| 15 | Brick Lane Market | Yes | Existing research match. |
| 16 | Chatsworth Road Market | Yes | Existing research match. |
| 17 | Food and Farmers Market at Beckenham Place Park | No | Candidate gap; rolling-directory series and park operator's weekly event page verified; January page record not independently surfaced. |
| 18 | High Street Kensington Farmers' Market | Yes | Existing research match. |
| 19 | Highbury Fields Farmers' Market | No | Candidate gap; also surfaced in January's indexed Sunday extract; primary series verified below. |
| 20 | Horniman Market | Yes | Existing research match; operator page confirms weekly Sunday market. |
| 21 | Islington Farmers' Market | Yes | Existing research match; London Farmers' Markets confirms weekly Sunday series. |
| 22 | Bloomsbury Lunch Farmers' Market | No | Candidate gap; primary Wednesday/Thursday series verified; January page record not independently surfaced in this extraction. |
| 23 | Swiss Cottage Farmers' Market | No | Candidate gap; primary Wednesday series verified; January page record not independently surfaced in this extraction. |

### 14.2 Primary verification of six title-level gaps

| Series | Primary source and schedule | January 2027 status |
|---|---|---|
| Alexandra Palace Farmers' Market | Alexandra Palace and City & Country Farmers' Markets: every Sunday, 10:00–15:00, at Alexandra Palace Park or nearby Campsbourne School depending on the published location schedule. | Present in Roam January indexed Sunday extract; recurring series verified. Check the operator's weekly location notice for each date. |
| Blackheath Farmers' Market | London Farmers' Markets: Blackheath Station car park; every Sunday 10:00–14:00; operator says it closes only between Christmas and New Year. | Recurrence supports January Sundays after New Year; not separately surfaced in the January page's accessible text. |
| Food and Farmers Market at Beckenham Place Park | Beckenham Place Park operator: weekly Sunday market, 10:00–15:00, operated by The Food Market Company. Its event page currently carries the recurring listing through 1 January 2028. | Primary recurring series spans January 2027; Roam January page record not separately surfaced in the indexed extract. |
| Highbury Fields Farmers' Market | London Farmers' Markets: every Sunday from 26 July 2026, 10:00–14:00, Highbury Crescent N5 1RR; only closes between Christmas and New Year. | Present in Roam January indexed Sunday extract; recurrence supports January Sundays after New Year. |
| Bloomsbury Lunch Farmers' Market | London Farmers' Markets: south end of Woburn Square behind SOAS, WC1H 0AA; every Wednesday and Thursday 09:00–14:00. | Primary recurrence supports January Wednesdays/Thursdays; Roam January page record not separately surfaced in the accessible extract. |
| Swiss Cottage Farmers' Market | London Farmers' Markets: Eton Avenue, NW3 3EU; every Wednesday 10:00–15:00, weekly rain or shine. | Primary recurrence supports January Wednesdays; Roam January page record not separately surfaced in the accessible extract. |

Primary sources:
- Alexandra Palace: https://www.alexandrapalace.com/things-to-do/farmers-market/ and https://www.weareccfm.com/our-markets/alexandra-palace/
- Blackheath: https://www.lfm.org.uk/markets/blackheath/
- Beckenham Place Park: https://www.beckenhamplacepark.com/events/food-and-farmers-market
- Highbury Fields: https://www.lfm.org.uk/markets/highbury-fields/
- Bloomsbury: https://www.lfm.org.uk/markets/bloomsbury/
- Swiss Cottage: https://www.lfm.org.uk/markets/swiss-cottage/

### 14.3 Revised January extraction accounting

The January page's accessible indexed extracts now provide **88 distinct title strings** (the prior 86 plus Alexandra Palace Farmers' Market and Highbury Fields Farmers' Market). The title-level benchmark comparison is 61 exact-title matches and 27 no-exact-title matches. Four of the six new rolling-directory no-hit titles are not independently surfaced in the January page text extraction; the primary weekly recurrence means they are valid market-series leads for January, but they remain separate from the 88 directly surfaced January titles until a January-filtered record is obtained.

| Measure | Current result |
|---|---:|
| Roam January headline category count | 124 |
| Distinct title strings directly surfaced in January indexed extracts | 88 |
| Exact-title matches in benchmark research among those 88 | 61 |
| No exact-title matches among those 88 | 27 |
| Additional recurring-directory title strings cross-referenced | 23 |
| Exact-title matches among those 23 | 17 |
| No exact-title matches among those 23 | 6 |
| Primary-verified recurring series among the six cross-reference gaps | 6 |
| Complete enumeration of the January 124 | Not complete |

The 124 headline count, the 120 recurring records on the rolling market page, the 88 directly surfaced January titles and the 23 cross-reference titles are four different measures. Do not combine them or imply one is a complete export of another. Continue searching the January-filtered source for the remaining records and verify individual session dates.


## 15. Roam January cross-check — long-running markets and source corrections (1 December 2026)

The rolling market directory's “Longer runs” section and the January page's indexed text surface several winter markets that cross the year boundary. These need to be treated separately from weekly market series and checked against their own organisers.

| Roam title / listing | Roam-reported date range | Primary-source result | January 2027 treatment |
|---|---|---|---|
| Southbank Centre Winter Market / Southbank Centre Winter Market 2026 | Roam has duplicate titles; one record says 2 Nov 2026–4 Jan 2027, another says 2 Nov–24 Dec. | Southbank Centre's official activity page says 2 Nov 2026–3 Jan 2027, stalls 11:00–22:00, bars 11:00–23:00; closed 25 Dec, 31 Dec and 1 Jan. | One market series only. Jan 1 closed; Jan 2 and Jan 3 open. Remove the duplicate 2026-named event as a separate record and use the organiser's 3 Jan end date, not Roam's 4 Jan. |
| King's Cross Winter Market | Roam's rolling directory has an earlier 26 Nov–24 Dec range. | King's Cross official Christmas-market page says Granary Square, 26 Nov 2026–3 Jan 2027; 1 Jan closed; 2–3 Jan 11:00–22:00. | Confirmed Jan 2–3 sessions. Candidate January event addition if absent from the main benchmark inventory. |
| Kingston Christmas Market | Roam rolling directory shows Kingston Christmas Market through 3 Jan 2027. | Kingston First's official town Christmas page and the council planning application confirm 12 Nov 2026–3 Jan 2027. Council planning record says break begins 4 Jan. | Confirmed January 1–3 date range. Daily opening hours vary; confirm New Year's Day hours with organiser before publishing exact time. |
| Canopy Market | Roam's rolling directory lists Canopy Market 16 Oct 2026–14 Jan 2027. | Operator and King's Cross official pages describe the regular market as year-round: full market Fri–Sun, street-food-only edition Wed–Thu. The separate Christmas Under the Canopy programme ends 23 Dec. | Treat the regular weekly Canopy Market as a continuing series; do not confuse it with the Christmas Under the Canopy seasonal event. January recurrence is supported by the year-round schedule, subject to holiday closure confirmation. |
| Lower Stable Street Market | Roam's rolling directory and indexed January text show 16 Oct 2026–14 Jan 2027 / Thu–Sun. | King's Cross official page lists Lower Stable Street Christmas Market only on 26–29 Nov and 10–13 Dec 2026. The regular Lower Stable Street weekend market is described by its operator as running from Easter. No January 2027 sessions are published. | **Do not add as a confirmed January market.** Record as a likely stale/over-extended Roam date range requiring correction or direct operator confirmation. |

Primary sources:
- Southbank Centre: https://www.southbankcentre.co.uk/activity/winter-market/
- King's Cross Christmas markets: https://www.kingscross.co.uk/christmas/markets
- Kingston First: https://kingstonuponthames.info/christmas
- Kingston council planning record: https://www.planningapp.org/committee-appraisals/ifoorkckhd9mnre6oiq
- Canopy Market operator: https://canopymarket.co.uk/about/
- King's Cross Canopy Market: https://www.kingscross.co.uk/the-canopy-market

### 15.1 Primary-source resolution of Street Food Market at St James's Piccadilly

The remaining Street Food Market at St James's Piccadilly title gap is now primary-verified. St James's Church's official Visit Us page identifies the StreetFoodish Market in its courtyard at 197 Piccadilly, London W1J 9LL, Monday–Friday 11:00–15:00, closed bank holidays. The page says the market is run in collaboration with StreetFoodish and that vendors rotate weekly.

Primary source: https://www.sjp.org.uk/visit-us/

### 15.2 Outstanding title-level questions after batch 5

- **Holcombe Market:** Haringey's 2024 strategy describes daily Monday–Saturday retail units and says they are not technically a market under market legislation. Roam attributes a current council listing to Haringey, but its direct source page returned HTTP 403 in this inspection. Keep as a market-type retail cluster with legal/scope caveat, not a confirmed licensed market event.
- **The Mall Wood Green Market Hall:** Haringey's 2024 strategy describes a privately operated daily retail market hall. Roam attributes a current listing to Haringey Council, but the direct source page returned HTTP 403. Keep as an ongoing indoor retail-market venue pending a current operator confirmation.
- **Lymington Avenue Market:** Roam attributes an active Saturday listing to Haringey Council, but the direct source page returned HTTP 403; older BID/council material describes a proposed/feasibility project. Current operation and January 2027 sessions remain unresolved.
- **Southbank Centre Winter Market 2026:** resolved as a duplicate title/alias, not a separate market. Use the official Southbank Centre end date and closure dates above.
- **Lower Stable Street Market:** Roam's Jan-range listing conflicts with King's Cross official dates; treat as a source discrepancy and do not create January sessions.



## 16. Roam January index: year-crossing market omissions and false-positive (1 December 2026)

A further pass over the January page's search-indexed text surfaced the Lower Stable Street Market as a long-running January listing, with a reported 16 October 2026–14 January 2027 range. This is a **false-positive date range** against King's Cross's official calendar: Lower Stable Street's 2026 Christmas market dates are 26–29 November and 10–13 December only, while its regular weekend market is described by its operator as running from Easter. Do not create January sessions.

The title-level January sample therefore increases from 88 to **89 distinct title strings** by adding Lower Stable Street Market as a Roam-indexed record. The comparison becomes 61 exact-title matches and 28 title-level no-hits. The no-hit is not a candidate event addition; it is a competitor date-quality defect.

The same source cross-check identifies three real January market series that are confirmed by their own organisers/official local destination pages but were not found in the accessible January indexed extract:

| Market | Primary source dates/schedule | Roam January audit result |
|---|---|---|
| King's Cross Winter Market, Granary Square | 26 Nov 2026–3 Jan 2027; closed 1 Jan; open 2–3 Jan, 11:00–22:00; free | Not surfaced in Roam January indexed search extract. Competitor omission candidate; add to our inventory if not already represented. |
| Kingston Christmas Market, Ancient Market Place | 12 Nov 2026–3 Jan 2027; council planning record confirms opening dates and break from 4 Jan | Not surfaced in Roam January indexed search extract. Competitor omission candidate; the main benchmark already contains Kingston Christmas Market. Confirm New Year's Day trading hours separately. |
| Canopy Market, West Handyside Canopy | Regular market is year-round: full market Fri–Sun; street-food-only edition Wed–Thu. Separate Christmas Under the Canopy event ends 23 Dec. | Not surfaced in Roam January indexed search extract. Competitor omission candidate; the main benchmark already contains Canopy Market. Confirm exact holiday restart dates with operator. |

The Southbank Centre Winter Market is present in Roam's indexed January content under multiple near-duplicate titles. Southbank Centre's official activity page confirms one market series, 2 November 2026–3 January 2027, closed 25 December, 31 December and 1 January; therefore 2–3 January are the only January sessions. The 2026-suffixed Roam entries are aliases/duplicates, and the Roam 4 January end date is not supported by the Centre's current page.

Sources:
- King's Cross official Christmas markets: https://www.kingscross.co.uk/christmas/markets
- Kingston First: https://kingstonuponthames.info/christmas
- Kingston council planning record: https://www.planningapp.org/committee-appraisals/ifoorkckhd9mnre6oiq
- Canopy Market operator: https://canopymarket.co.uk/about/
- King's Cross Canopy Market: https://www.kingscross.co.uk/the-canopy-market
- Lower Stable Street market season: https://www.kingscross.co.uk/christmas/markets ; https://localstalls.com/uk/event/london/lower-stable-street-market
- Southbank Centre: https://www.southbankcentre.co.uk/activity/winter-market/

### 16.1 January extraction status after batch 6

| Measure | Current result |
|---|---:|
| Roam January headline category count | 124 |
| Distinct title strings surfaced in January indexed extracts | 89 |
| Exact-title matches in benchmark research among those 89 | 61 |
| No exact-title matches among those 89 | 28 |
| Additional rolling-directory cross-reference title strings | 23 |
| Primary-verified no-hit recurring series in rolling cross-reference | 6 |
| Independently verified January series absent from Roam's January extract | 3 |
| Roam January false-positive date-range lead | 1 (Lower Stable Street Market) |
| Complete enumeration of the 124 January records | Not complete |

**Important extraction caveat:** the ordinary rendered January page exposes the 124 category count and calendar counts, but not the market-only record set. The search-indexed page extract exposes a partial first-occurrence/long-run sample, and the rolling market directory exposes a separate current-date window. These cannot be treated as a complete export of the 124 January market records. Continue to record this limitation rather than manufacturing a 124-row list.


## 17. Expanded January indexed-market title sample — batch 7 (1 December 2026)

A targeted search-index query returned additional market entries from the January page's daily first-occurrence text. Thirteen titles not included in the earlier 89-title sample were visible in the indexed January extract. All 13 have exact-title matches in the benchmark research document, although exact-title presence alone does not establish that all recurrence, hours, address and January holiday details are complete.

| # | Additional January-indexed title | Exact-title match in benchmark document | Matching research record |
|---:|---|---|---|
| 90 | Whitechapel Market | Yes | Tower Hamlets market inventory. |
| 91 | Wood Street Indoor Market | Yes | Waltham Forest indoor market inventory. |
| 92 | Whitecross Street Market | Yes | Islington street-market inventory. |
| 93 | Hoxton Street Market | Yes | Hackney council market inventory. |
| 94 | Fulham Farmers' Market | Yes | Hammersmith & Fulham farmers' market inventory; relaunch noted 31 Oct 2026. |
| 95 | Pimlico Road Farmers' Market | Yes | London Farmers' Markets / Westminster inventory. |
| 96 | Brick Lane Market | Yes | Tower Hamlets market inventory. |
| 97 | Chatsworth Road Market | Yes | Hackney council market inventory. |
| 98 | High Street Kensington Farmers' Market | Yes | London Farmers' Markets / Kensington and Chelsea inventory. |
| 99 | Horniman Market | Yes | Horniman Museum market inventory. |
| 100 | Islington Farmers' Market | Yes | London Farmers' Markets / Islington inventory. |
| 101 | Blackheath Farmers' Market | Yes | London Farmers' Markets / Greenwich inventory. |
| 102 | Food and Farmers Market at Beckenham Place Park | Yes | Beckenham Place Park / Bromley inventory. |

**Updated January indexed-title sample:** 102 distinct title strings; 74 exact-title matches and 28 title-level no-hits against the benchmark research document. This still does not reconcile the 124 headline category count: the January page's static rendering does not expose all market records, and the indexed extract remains incomplete. The title list contains both market series and sub-market/seasonal records; duplicates must be grouped by identity and date, not title alone.

The 13 records above are not new discovery gaps by title. The follow-up work is to check the underlying source links, session dates, recurring schedules and borough/venue attribution in the existing research inventory.


## 18. January weekday and Saturday market cross-check — batch 8 (1 December 2026)

The January indexed extract also surfaces two recurring market records and one long-running market that were not included in the previous 102-title sample:

| # | Additional January-indexed title | Exact-title match in benchmark document | Result |
|---:|---|---|---|
| 103 | Balham Farmers' Market | Yes | Existing exact-title match; London Farmers' Markets confirms every Saturday 09:00–13:00 at Henry Cavendish Primary School, SW12 0JA. |
| 104 | Bloomsbury Lunch Farmers' Market | No | Candidate gap; London Farmers' Markets confirms every Wednesday and Thursday 09:00–14:00 at the south end of Woburn Square, WC1H 0AA. |
| 105 | Canopy Market | Yes | Existing exact-title match; Roam indexes its long-running series through 14 January 2027; operator confirms the regular weekly market is year-round, with the full market Fri–Sun and street-food-only Wed–Thu. |

This brings the January indexed-title sample to **105 distinct titles**, with **76 exact-title matches and 29 title-level no-hits**. The sample is still not a 124-record export.

### 18.1 Recurring-directory cross-checks not surfaced in the January indexed extract

The following market series are in Roam's rolling directory and have current operator/council recurrence evidence, but a direct January page record was not surfaced in the indexed extracts checked so far. They are therefore **possible Roam January omissions**, not confirmed omissions: the search-index extract is incomplete, and some may have holiday or seasonal exceptions.

| Series | Primary source and normal schedule | January 2027 note |
|---|---|---|
| Ealing Farmers' Market | London Farmers' Markets: every Saturday 09:00–13:00; returned to Leeland Road, W13 9HH. | Recurrence supports January Saturdays; confirm first-weekend/holiday operation. Roam's rolling directory has a stale temporary-location label for The Avenue. |
| Archway Market | Islington Council: every Saturday 10:00–17:00 at Navigator Square. | Recurrence supports January Saturdays. |
| Crystal Palace Food Market | Operator and Croydon Council: every Saturday 10:00–15:00 at Haynes Lane, SE19 3AP. | Recurrence supports January Saturdays. |
| Lloyd Park Market | Waltham Forest Council: Saturday 10:00–16:00, with Sunday hot-food stalls only. | Recurrence supports January Saturdays; Sunday-only food stalls are a distinct schedule. |
| Columbia Road Flower Market | Official market site: every Sunday 08:00–15:00, year-round. | January 3, 2027 is a Sunday, but the market's current holiday note says that date is still being checked with traders. Keep 3 January unconfirmed until organiser confirmation. |
| Swiss Cottage Farmers' Market | London Farmers' Markets: every Wednesday 10:00–15:00 at Eton Avenue, NW3 3EU, weekly rain or shine. | Recurrence supports January Wednesdays; no January page record was surfaced in the extract. |

Primary sources:
- Balham: https://www.lfm.org.uk/markets/balham/
- Bloomsbury: https://www.lfm.org.uk/markets/bloomsbury/
- Canopy: https://canopymarket.co.uk/about/ ; https://www.kingscross.co.uk/the-canopy-market
- Ealing: https://www.lfm.org.uk/markets/ealing/
- Archway: https://www.islington.gov.uk/business/markets
- Crystal Palace: https://www.crystalpalacefoodmarket.co.uk/ ; Croydon Council: https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/crystal-palace-food-market
- Lloyd Park: https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/lloyd-park-market
- Columbia Road: https://columbiaroad.info/flower-market/
- Swiss Cottage: https://www.lfm.org.uk/markets/swiss-cottage/

### 18.2 Updated extraction totals

| Measure | Current result |
|---|---:|
| Roam January headline market count | 124 |
| Distinct title strings surfaced in January indexed extracts | 105 |
| Exact-title matches in benchmark research among those 105 | 76 |
| No exact-title matches among those 105 | 29 |
| Rolling-directory recurring series cross-referenced separately | 23 |
| Possible recurring-series omissions not surfaced in January index | 6 |
| Complete enumeration of the 124 January records | Not complete |

The distinction remains important: 105 is a de-duplicated title sample from the indexed January content, not 105 of 124 individually verified event records. Repeated sessions, aliases, sub-markets and duplicate winter-market entries must still be resolved against the source's 124 count.


## 19. Multilingual January page extraction — batch 9 (1 December 2026)

The German and French January 2027 versions of Roam's page expose additional portions of the same event data, particularly the Saturday 2 January first-occurrence list. Six further title strings not included in the 105-title sample are now identified:

| # | Additional January-indexed title | Exact-title match in benchmark document | Result |
|---:|---|---|---|
| 106 | Chapel Market | Yes | Existing exact-title match; Islington Council confirms Tuesday–Sunday trading. |
| 107 | Archway Market | Yes | Existing exact-title match; Islington Council confirms Saturday 10:00–17:00 at Navigator Square. |
| 108 | Crystal Palace Food Market | Yes | Existing exact-title match; operator/Croydon Council confirm Saturday 10:00–15:00 at Haynes Lane. |
| 109 | Lloyd Park Saturday Market | Yes | Existing exact-title match; Waltham Forest Council confirms Saturday 10:00–16:00. |
| 110 | King's Cross Winter Market | No | New candidate title gap; King's Cross official page confirms the market runs to 3 January 2027, closed 1 January and open 2–3 January 11:00–22:00. |
| 111 | Indoor and Outdoor Winter Market (Cygnet Square / Thamesmead) | No | Provisional Jan 2 listing. Stallday lists 2 January as one of three planned dates but shows zero traders; organiser confirmation is still required. |

**Updated January indexed-title sample:** 111 distinct title strings; 80 exact-title matches and 31 title-level no-hits against the benchmark research document. The title sample is now compiled from English, German and French indexed versions of the same January page. It remains a partial sample, not a 124-row record export.

Sources:
- Roam German January page: https://roamldn.com/de/veranstaltungen/januar/
- Roam French January page: https://roamldn.com/fr/evenements/janvier/
- Chapel Market: https://www.islington.gov.uk/business/markets
- Archway Market: https://www.islington.gov.uk/business/markets
- Crystal Palace Food Market: https://www.crystalpalacefoodmarket.co.uk/ ; https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/crystal-palace-food-market
- Lloyd Park Market: https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/lloyd-park-market
- King's Cross Winter Market: https://www.kingscross.co.uk/christmas/markets
- Cygnet Square Indoor and Outdoor Winter Market: https://stallday.co.uk/markets/indoor-and-outdoor-winter-market ; venue/community operator: https://www.thamesmeadnow.org.uk/whats-on/community/cygnet-square-market-1-february/

### 19.1 Revised possible competitor omissions

The additional language versions confirm that Archway Market, Crystal Palace Food Market and Lloyd Park Saturday Market are present in Roam's January data; remove them from the possible-omission list. The following remain possible omissions from the accessible January indexed records, pending full category extraction and holiday/session checks:

- Ealing Farmers' Market — LFM confirms Saturday 09:00–13:00 at Leeland Road, W13 9HH; not surfaced in the January snippets inspected.
- Columbia Road Flower Market — official site says every Sunday 08:00–15:00, but the 3 January 2027 holiday status is still being checked with traders; not surfaced in the January snippets inspected.
- Swiss Cottage Farmers' Market — LFM confirms Wednesday 10:00–15:00, weekly rain or shine; not surfaced in the January snippets inspected.
- Kingston Christmas Market — primary sources confirm a 12 November 2026–3 January 2027 run; not surfaced in the Roam January indexed snippets inspected, despite the January dates.
- Lower Stable Street Market — surfaced by Roam as running to 14 January, but King's Cross official dates show no January trading; retain as a false positive, not an omission.
- Cygnet Square Indoor and Outdoor Winter Market — Roam lists 2 January but Stallday currently shows zero traders; provisional, not confirmed.



## 20. January monthly-market dates — third and fourth Sunday (batch 10)

The French January page exposes the later-Sunday first-occurrence records that were not visible in the earlier extract:

| # | January-indexed title | Roam-listed date | Primary-source recurrence | Match / status |
|---:|---|---|---|---|
| 112 | South Woodford Market | Sunday 17 January 2027 | Redbridge Council and Ace Events: third Sunday monthly, George Lane, E18 1AY; 10:00–16:00. | No exact-title match in benchmark document; primary series and recurrence verified. Add to inventory. |
| 113 | Kidbrooke Village Sunday Market | Sunday 24 January 2027 | Royal Greenwich Council: fourth Sunday monthly except December, Kidbrooke Village Centre, Elford Close, SE3 9FA; 10:00–15:00; run by CC Events. | Exact-title match in benchmark document; primary date and recurrence verified. |

**Important Kidbrooke recurrence conflict:** older GCDA and Berkeley material describes the market as first Sunday of the month. The current Royal Greenwich Council market directory, crawled last week, says fourth Sunday except December, and Roam's January page lists 24 January 2027 (the fourth Sunday). Use the current council directory and the current Roam listing for January 2027; retain the older first-Sunday pages as historical evidence, not the active schedule.

Primary sources:
- South Woodford Market: Redbridge Council https://www.redbridge.gov.uk/business/licences-and-permits/street-trading-licences ; Ace Events https://www.aceeventsltd.co.uk/our-markets
- Kidbrooke Village Sunday Market: Royal Greenwich Council https://www.royalgreenwich.gov.uk/directory_record/352644/kidbrooke_village_sunday_market ; market operator https://www.theproducersmarkets.co.uk/

### 20.1 Updated January indexed-title sample

| Measure | Current result |
|---|---:|
| Roam January headline market count | 124 |
| Distinct title strings surfaced in English, German and French January indexed extracts | 113 |
| Exact-title matches in benchmark research among those 113 | 81 |
| No exact-title matches among those 113 | 32 |
| Complete enumeration of the 124 January records | Not complete |

The January indexed extract is now close to the headline count, but 113 distinct titles must not be represented as 113 of 124 verified event records: the category count may include duplicate listings, aliases, overlapping sub-markets and date-specific sessions. Continue checking the remaining 11-record difference and reconcile all repeated titles by identity, date and venue.


## 21. Reconciliation corrections after multilingual extraction (1 December 2026)

Later German, French, Spanish and Italian indexed extracts resolve several earlier “not surfaced” assumptions:

- **King's Cross Winter Market** is present in the French January page's Saturday 2 January listing. It is not a Roam omission; its title was absent from the benchmark research document and has now been added as a verified year-crossing market.
- **Canopy Market** is present in the January indexed long-run section. It is not a Roam omission; keep the regular year-round series distinct from Christmas Under the Canopy.
- **Bloomsbury Lunch Farmers' Market** is present in the January Wednesday/Thursday indexed extract. It is not a Roam omission; its series is now added to the benchmark research inventory.
- **Archway Market, Crystal Palace Food Market and Lloyd Park Saturday Market** are present in the French January Saturday 2 January extract. Remove them from the possible-omission list.
- **South Woodford Market** is listed on Sunday 17 January (third Sunday); **Kidbrooke Village Sunday Market** is listed on Sunday 24 January (fourth Sunday). Both are primary-verified.
- **Kingston Christmas Market** remains a likely Roam January omission: Kingston First and the council planning record confirm its run through 3 January, but it was not surfaced in the Roam January indexed extracts reviewed.
- **Lower Stable Street Market** remains a Roam false-positive January range: Roam shows it through 14 January, while King's Cross official dates show only November/December sessions.
- **Cygnet Square Indoor and Outdoor Winter Market** remains provisional for 2 January: Stallday lists the date but currently shows zero traders.
- **Southbank Centre Winter Market** is one series, not three separate markets; official Centre dates end 3 January, with 1 January closed.

The current de-duplicated January title sample remains 113 distinct titles (81 exact-title matches, 32 title-level no-hits). The source-reported category count remains 124. The 11-record difference is unresolved; it may reflect unexposed records, duplicate aliases, or different counting units. Do not infer which without a complete export.

The only recurring-directory series still not independently surfaced in the January indexed text after the multilingual checks are Ealing Farmers' Market, Columbia Road Flower Market and Swiss Cottage Farmers' Market. Their normal recurrence is supported by primary operator pages, but January holiday/session status should be checked before calling them competitor omissions.


## 22. Supplemental specialist-market cross-check outside the 13-site set (1 December 2026)

To test whether the Roam January category is missing specialist vintage and permanent markets, I checked primary organisers and the market operators' own calendars. These sources are outside the agreed 13-site comparator register and are recorded separately; they do not change the 113-title Roam January sample.

### 22.1 Judy's — six confirmed London markets not surfaced by Roam

Judy's official London calendar lists six January 2027 markets. Exact-title searches against Roam's January page did not surface these events, and Judy's titles do not appear in Roam's current 107-market “today” inventory. Treat them as strong candidate omissions from Roam's market discovery coverage:

| Market | Date | Time | Venue |
|---|---|---|---|
| judys Marylebone Market | Sat 16 Jan 2027 | 10:30–15:30 | St Cyprian's Church, Clarence Gate, Glentworth Street, NW1 6AX |
| judys East London Market | Sun 17 Jan 2027 | 11:00–15:30 | The Art Pavilion, Mile End Park, Clinton Road, E3 4QY |
| judys Hampstead Market | Sat 23 Jan 2027 | 10:30–15:30 | St Jude's on the Hill, Central Square, NW11 7AH |
| judys Hyde Park Twilight Market | Fri 29 Jan 2027 | 18:00–21:30 | St John's Hyde Park, Hyde Park Crescent, W2 2QD |
| judys Hyde Park Market | Sat 30 Jan 2027 | 10:30–15:30 | St John's Church, Hyde Park Crescent, W2 2QD |
| judys Crouch End Market | Sun 31 Jan 2027 | 10:30–15:30 | Hornsey Town Hall, The Broadway, N8 9JJ |

Primary organiser pages:
- London market calendar: https://judysvintagefair.com/calendar?filter_location=London
- East London / Hampstead overview: https://judysvintagefair.com/vintage-markets-london
- Marylebone event: https://judysvintagefair.com/markets/judys-at-st-cyprians-2027-01-16-ed9201e3
- Hampstead event: https://judysvintagefair.com/markets/judys-at-st-judes-2027-01-23-aac2c037
- Hyde Park Twilight: https://judysvintagefair.com/markets/judys-twilight-at-hyde-park-2027-01-29-27e58487
- Hyde Park and Crouch End event details: https://judysvintagefair.com/vintage-markets-london

### 22.2 Jubilee Market — permanent daily market absent from Roam's current inventory

Jubilee Market in Covent Garden is a permanent covered market with three distinct weekly formats:
- Monday antiques and collectables, 05:00–17:00
- Tuesday–Friday general market, 10:30–19:00
- Saturday–Sunday arts and crafts, 10:00–18:00

Jubilee Market was not surfaced by exact-title search on Roam's January page or in its current 107-market “today” inventory. It is a candidate Roam coverage omission if the product's scope includes permanent public markets as well as dated events. Keep the three trading formats as sub-series under one market identity.

Primary sources:
- Jubilee Market: https://jubileemarket.co.uk/
- Covent Garden destination operator: https://www.coventgarden.london/Shop/Markets

### 22.3 Other independent checks and schedule corrections

- **The Decorative Fair Winter Fair:** primary organiser confirms 19–24 January 2027 at Evolution London, Battersea Park, SW11 4NJ, with 130+ specialist dealers. This is an antiques/design fair, not a weekly market; it is already in the main research inventory but was not surfaced by Roam January exact-title search. Source: https://decorativefair.com/plan-your-visit/ and https://decorativefair.com/winter-fair/
- **Kingston Christmas Market:** correction to section 16: it is present in Roam's current events/today long-run list through 3 January 2027, so it is not an overall Roam omission. The January-page static/indexed extract did not expose its record clearly. Kingston First and council planning sources confirm the date range.
- **Cutty Sark Street Food Market:** Greenwich Market and Royal Greenwich Council confirm the 2026 season ended 29 November 2026. Do not add January 2027 sessions. Source: https://greenwichmarket.london/cutty-sark-market/ and https://www.royalgreenwich.gov.uk/directory_record/8305049/cutty_sark_street_food_market
- **Royal Arsenal Producers Market:** organiser's published 2026 schedule ended 28 November 2026; no January 2027 dates are published yet. Do not infer January sessions from its second/fourth-Saturday recurrence. Source: https://www.theproducersmarkets.co.uk/ and the organiser's 2026 date sheet.
- **Extended Play Record Fair:** SET Social's official event page only confirms 28 November 2026; no January 2027 date was surfaced. Source: https://setspace.uk/event/extended-play-record-fair-set-social/
- **Passey Place / Eltham Producers' Market:** Roam's current “today” inventory calls this “Passey Place Market” and describes it as the first market of each month. Royal Greenwich Council's current directory identifies the canonical event as Eltham Producers' Market at Passey Place, SE9 5DA, run by CC Events, and says it runs on the **second and fourth Saturday of each month except December**, 10:00–15:00. The official recurrence therefore points to 9 and 23 January 2027, not the first of the month. A January-page exact-title query returned Roam's January page, but the dated event card was not visible in the static snippet; treat the two January sessions as a candidate pending a direct Roam event record. Source: https://www.royalgreenwich.gov.uk/directory_record/2682/eltham_producers_market

### 22.4 Scope of this supplemental pass

The Judy's six events and Jubilee Market are additional market coverage leads, not part of the 13-site competitor count and not included in the 113-title Roam January sample. The Decorative Fair is an antiques fair, not a market; it remains a separate fair-type event. The Eltham Producers' Market recurrence is primary-verified, but Roam's “first of month” description conflicts with the council's second/fourth-Saturday schedule and needs correction.


## 24. Baseline title-match count correction (1 December 2026)

The earlier running totals (113 titles / 81 exact matches / 32 no-hits) were overstated because the same title, **Pimlico Road Farmers' Market**, appeared twice in the extraction tables, and later research additions were inadvertently included when some exact-title comparisons were repeated. The baseline comparison must be made against the benchmark document as it stood before the Roam audit additions, not against the now-expanded document.

After de-duplicating title strings and comparing them against that frozen baseline:

| Measure | Corrected result |
|---|---:|
| Distinct Roam January title strings surfaced in indexed extracts | 112 |
| Exact-title matches in the pre-audit benchmark document | 77 |
| No exact-title matches in the pre-audit benchmark document | 35 |
| Roam January headline category count | 124 |
| Unreconciled difference between headline count and distinct title sample | 12 |

The 35 baseline no-hit titles are:
Alfies Antiques Market; Brixton Village; Camden Passage Market; Deal Porter Square Market; Holcombe Market; Kelland Road Market; Roman Road Square Market; Shepherd's Bush Market; Southbank Centre Winter Market 2026; Street Food Market at St James's Piccadilly; Strutton Ground Market; Portobello Green Vintage Market; Portobello Road Antiques Market; Spitalfields Thursday Antiques Market; Petticoat Lane Street Food, Wentworth Street; The Mall Wood Green Market Hall; Lymington Avenue Market; Notting Hill Farmers' Market; Stepney City Farm Farmers Market; West Green Market; Wimbledon Farmers' Market; Woodgrange Market; The Latin American Market at Liverpool Grove; Queens Park Farmers' Market; Victoria Park Market; Walthamstow Sunday Market; Alexandra Palace Farmers' Market; Highbury Fields Farmers' Market; Lower Stable Street Market; Blackheath Farmers' Market; Food and Farmers Market at Beckenham Place Park; Bloomsbury Lunch Farmers' Market; King's Cross Winter Market; Indoor and Outdoor Winter Market (Cygnet Square / Thamesmead); South Woodford Market.

Important: many of these baseline no-hits have since been added to the expanded research document with primary-source evidence. That is the intended outcome of the gap audit; it does not change the baseline match calculation. Some are aliases/sub-markets rather than wholly new venues (for example the Southbank 2026-suffixed listing), and Lower Stable Street is a false-positive January range. The 112 count is title-level de-duplicated; it is not 112 fully verified market identities or sessions.

The 12-record difference from Roam's 124 headline remains unresolved. It must be closed by identifying the remaining records or explaining the source's counting unit; do not assume all 12 are missing unique market titles.


## 25. Supplemental cross-check corrections and Roam rolling-page findings (1 December 2026)

- **Kingston Christmas Market is not an overall Roam omission.** It appears in Roam's current rolling events page with a run through 3 January 2027, although its card was not exposed in the January page snippets reviewed. The earlier section 16 omission wording is superseded.
- **King's Cross Winter Market, Canopy Market and Bloomsbury Lunch Farmers' Market** are present in the multilingual January extracts (sections 18–19), not Roam omissions.
- **Passey Place Market** appears in Roam's current rolling events/today inventory but not as a verified January event card. Roam describes it as the first market of each month; Royal Greenwich Council's current directory identifies the canonical event as Eltham Producers' Market and says second/fourth Saturdays except December (10:00–15:00). The official January dates would therefore be 9 and 23 January if the series is operating, but no January card was confirmed in this audit. Keep it out of the 112 direct-title sample and record the recurrence mismatch.
- **Cutty Sark Street Food Market** is a seasonal 2026 series ending 29 November; no January 2027 sessions.
- **Royal Arsenal Producers Market** has published 2026 dates only through 28 November; no 2027 January dates were found. Do not infer future sessions from the normal second/fourth-Saturday pattern.
- **Extended Play Record Fair** is confirmed only for 28 November 2026; no January 2027 session was found.
- **Judy's six January markets** and **Jubilee Market** remain additional independent coverage gaps against Roam's current inventory, but these are supplemental checks outside the agreed 13-site comparator set. They are not included in the 112-title count.
- **The Decorative Fair Winter Fair** (19–24 January 2027, Evolution London) is a specialist antiques/design fair already in the main research inventory; it is not a market-category record.

Sources:
- Roam current rolling events page: https://roamldn.com/events/
- Roam current events/today page: https://roamldn.com/events/today/
- Royal Greenwich Council Eltham Producers' Market: https://www.royalgreenwich.gov.uk/directory_record/2682/eltham_producers_market
- Cutty Sark market season: https://greenwichmarket.london/cutty-sark-market/ ; https://www.royalgreenwich.gov.uk/directory_record/8305049/cutty_sark_street_food_market
- Royal Arsenal Producers Market: https://www.theproducersmarkets.co.uk/
- Extended Play Record Fair: https://setspace.uk/event/extended-play-record-fair-set-social/
- Judy's London calendar: https://judysvintagefair.com/calendar?filter_location=London
- Jubilee Market: https://jubileemarket.co.uk/
- Winter Decorative Fair: https://decorativefair.com/winter-fair/


## 26. London Farmers' Markets — complete operator register cross-check (1 December 2026)

Source: https://www.lfm.org.uk/markets-home/ (19 named series; operator states 51 weeks per year). Normal recurrence only; holiday dates not individually confirmed. Exact-title checks against the expanded research document are not production calendar parity.

| Operator market | Normal weekly hours | Exact expanded-document title match |
|---|---|---|
| Balham | Sat 09–13 | Yes |
| Blackheath | Sun 10–14 | Yes |
| Bloomsbury Lunch | Wed/Thu 09–14 | Yes |
| Ealing | Sat 09–13 | Yes |
| Highbury Fields | Sun 10–14 | Yes |
| High Street Kensington | Sun 10–14 | Yes |
| Islington | Sun 10–14 | Yes |
| Marylebone | Sun 10–14 | Yes |
| Notting Hill | Sat 10–14 | Yes |
| Parliament Hill | Sat 10–14 | Yes |
| Pimlico Road | Sat 09–14 | Yes |
| Queens Park | Sun 10–14 | Yes |
| South Kensington | Sat 09–14 | Yes |
| Swiss Cottage | Wed 10–15 | Yes |
| Twickenham | Sat 09–13 | Yes |
| Walthamstow | Sun 10–14 | Yes |
| West Hampstead | Sat 10–14 | Yes |
| Westminster Bridge Lunch | Thu 10–15 | Yes |
| Wimbledon | Sat 09–13 | Yes |

All 19 operator directory entries enumerated. Ealing and Swiss Cottage remain not independently located in the Roam January extract. Do not infer absence from the incomplete extract. This operator register is complete at series level, not dated-session level; Roam's 124 count remains unresolved.


## 27. Site-month coverage control — 1 December 2026

156 required combinations. P = preliminary or partial January investigation; R = annual recurring-series directory enumerated, individual dates outstanding; N = no 2027 inventory located in initial discovery; — = dedicated extraction pending. None of these statuses means complete. C will mean a fully reconciled source-month snapshot, including explicit exclusions and inaccessible or unpublished items tracked separately. Revisit rolling calendars as dates are released.

| Website | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| What's Going On | P | P | P | P | P | P | P | P | P | P | P | P |
| The LDN Directory | P | P | N | N | N | N | N | N | N | N | N | N |
| London Travel Geek | P | P | P | P | P | P | P | P | P | P | P | P |
| On In London | P | P | P | P | P | P | P | N | N | N | P | N |
| Time Out London | P | P | P | P | P | P | P | P | P | P | P | P |
| Antiques Fair Map | R | R | R | R | R | R | R | R | R | R | R | R |
| Roam LDN | P | P | P | P | P | P | P | P | P | P | N | N |
| Stallday | P | P | P | P | P | P | P | P | P | P | P | P |
| London Farmers' Markets | R | R | R | R | R | R | R | R | R | R | R | R |
| Visit London | P | P | P | P | P | P | P | P | P | P | P | N |
| AskGreaterLondon | P | N | N | N | N | N | N | N | N | N | N | N |
| OnToday Greater London | P | N | N | N | N | N | N | N | N | N | N | N |
| In London Today | P | N | N | N | N | N | N | N | N | N | N | N |

### Antiques Fair Map register

Source: https://antiquesfairmap.co.uk/area/london/ (10 series; all labelled not yet confirmed).

| Series | Published 2027 schedule (provisional) |
|---|---|
| Wimbledon Homes & Antiques Fair | 4 Apr, 2 May, 20 Jun, 18 Jul, 15 Aug, 5 Sep |
| Crook Log Antique & Collectors Fair | 10 Jan, 7 Mar, 9 May, 3 Oct |
| Hackney Flea Market | No 2027 dates in directory summary |
| Giant London Flea | 3 Jan, 7 Feb, 7 Mar |
| Big South London Flea | 16 Jan |
| Peckham Salvage Yard | 16–17 Jan; overlap with Big South requires reconciliation |
| Walthamstow Flea Market | No 2027 dates in directory summary |
| Marylebone Farmers' Market | Sundays 10–14 |
| Greenwich Market | Daily, trader-dependent |
| Old Spitalfields Thursday antiques and vintage | Thursdays 08–18, operator hours need reconciliation |

Directory enumeration complete, actual production data and dated-session verification outstanding. Do not treat unannounced months as empty.


## 28. Roam February — first extraction batch

English rendered snapshot 19 November: 519 events, 111 markets. English indexed snapshot: 526 events, 112 markets. French dated 28 November: 668 events, 112 markets, 69 exhibitions. Use 112 as newer headline denominator, not as verified unique identities. Sources: https://roamldn.com/events/february/ and https://roamldn.com/fr/evenements/fevrier/.

Indexed English text explicitly names 26 market titles in this batch, all already encountered in January (normalise curly apostrophes). This is title overlap only, not date validation.

- Alfies Antiques Market
- Borough Market
- Chapel Market
- East Street Market
- Balham Farmers' Market
- Broadway Market
- Brockley Market
- Pimlico Road Farmers' Market
- Portobello Green Vintage Market
- Telegraph Hill Market
- Tufnell Park Market
- Twickenham Farmers' Market
- West Green Market
- West Hampstead Farmers' Market
- Wimbledon Farmers' Market
- Woodgrange Market
- Marylebone Farmers' Market
- Myddleton Road Market
- Petticoat Lane Market
- Queen’s Sunday Market
- Queens Park Farmers' Market
- Ridley Road Sunday Collective
- Victoria Park Market
- Walthamstow Farmers' Market
- Walthamstow Sunday Market
- Wanstead Market

Rendered day-by-day text hides recurring cards. Indexed excerpts expose some but not all. Remaining arithmetic gap 86; not necessarily unique missing titles. Separate discovery lead: Pollock’s Toy Museum Pop-Up, Croydon, 11–16, exact February date and organiser confirmation pending. Roam February status P. Exhibition and festival extraction remains open.


## 29. Roam February — second extraction batch (1 December)

Source: https://roamldn.com/events/february/ indexed English snapshot (526 events, 112 markets). 32 additional distinct market titles directly surfaced, none duplicates of section 28 after apostrophe normalisation. Cumulative 58 titles; headline difference 54, not necessarily missing unique identities.

- Barking Market
- Beresford Square Market
- Berwick Street Market
- Deal Porter Square Market
- Exmouth Market
- Greenwich Market
- Holcombe Market
- Petticoat Lane Street Food, Wentworth Street
- Pilgrim’s Way Market
- Portobello Road Market
- Ridley Road Market
- Roman Road Square Market
- Rupert Street Market
- Seven Sisters Market
- Shepherd's Bush Market
- Watney Market
- Whitechapel Market
- Whitecross Street Market
- The Grove Market
- Acton Market
- Bloomsbury Lunch Farmers' Market
- Camden Passage Market
- Romford Market
- Portobello Road Antiques Market
- South Kensington Farmers' Market
- Stepney City Farm Farmers Market
- Stoke Newington Farmers' Market
- Alexandra Palace Farmers’ Market
- Blackheath Farmers' Market
- Brick Lane Market
- Chatsworth Road Market
- South Woodford Market

All 32 already encountered in January. Comparator prose can be inconsistent with recurrence metadata: Shepherd's Bush Market described Mon–Sat 09–18 but metadata says Monday 11:00; do not ingest automatically. Pollock's Toy Museum Pop-Up January Saturdays 2, 9, 16, 23, 30, 11–16, free, corroborated by https://croydonbid.com/whats-on/category/family/2027-01/?hide_subsequent_recurrences=1 ; February exact sessions still need confirmation. February remains P.


## 30. Roam February — third indexed extraction

Source https://roamldn.com/events/february/ (25 November snapshot, 112 markets). Additional explicitly named titles absent from batches 28–29:

- Camden Market
- Catford Market
- Stratford Indoor Market
- Street Food Market at St James's Piccadilly
- Strutton Ground Market
- Surrey Street Market
- Tachbrook Street Market
- Archway Market
- Crystal Palace Food Market
- Lymington Avenue Market
- North Cross Road Market

Cumulative 69 market titles, arithmetic gap 43. All 11 already encountered in January. Additional separately tracked candidate: Age Exchange Monthly Book Sale, The Bakehouse, 11 Blackheath Village, 6 February 2027, first Saturday except January, April, August and September. Verify with charity; do not add to market denominator until category verified. Pollock's Toy Museum Pop-Up explicitly appears on 6 February, 11–16; organiser confirmation for February pending. Extract also confirms Shepherd's Bush prose and recurrence both Mon–Sat 09–18 in this snapshot; earlier conflicting metadata should not be treated as a current confirmed discrepancy. Apparent neighbourhood labels are unreliable (e.g. Wimbledon Farmers' Market labelled Kensington and Chelsea); derive borough from actual venue. February remains partial.


## 31. Roam February — fourth extraction batch

Source https://roamldn.com/events/february/ indexed English excerpt: 16 further titles, cumulative 74 distinct title strings from 112 headline records (38 arithmetic gap, not necessarily missing identities).

- Stratford Indoor Market
- Street Food Market at St James's Piccadilly
- Strutton Ground Market
- Surrey Street Market
- Tachbrook Street Market
- Queen's Market
- Queen's Square Market
- Crystal Palace Food Market
- Ealing Farmers' Market
- Lymington Avenue Market
- North Cross Road Market
- Columbia Road Flower Market
- Farmers Market at Hall Place
- Food and Farmers Market at Beckenham Place Park
- Horniman Market
- Islington Farmers' Market

Hall Place Bexley listed 7 February 10–14, primary venue confirmation pending. Ealing temporary Avenue location is stale relative to operator directory https://www.lfm.org.uk/markets-home/ (Leeland Road W13 9HH). Columbia Road listed Sundays 08–approximately 15. Queen's Market and Queen's Square require identity/format separation. February remains partial. No actual calendar data changed.


## 32. Roam February — deduplicated bilingual reconciliation

Sections 28–31 contain 85 title rows, 77 unique after apostrophe and case normalisation. Prior running total 74 was incorrect. Additional titles directly exposed by French calendar https://roamldn.com/fr/evenements/fevrier/:

- Brixton Village
- Chrisp Street Market
- Church Street Market
- Lower Marsh Market
- Nag's Head Indoor Market
- Old Spitalfields Market
- The Blue Market
- The Mall Wood Green Market Hall
- Maltby Street Market
- Notting Hill Farmers' Market
- Parliament Hill Farmers' Market
- The Latin American Market at Liverpool Grove
- High Street Kensington Farmers' Market
- Highbury Fields Farmers' Market

Corrected cumulative total 91 distinct title strings, against 112 headline market records; arithmetic gap 21. Not a verified record-level denominator. French text confirms Latin American Market at Liverpool Grove but no recurrence specified. February remains partial.


## 31a. February deduplication and French source cross-check

Mechanically deduplicated bullet-title entries in sections 28 onward (apostrophe and case normalisation). Previous batches overlapped: actual prior unique count 91. French source https://roamldn.com/fr/evenements/fevrier/ directly exposes the following additional titles:



Corrected cumulative distinct title count 91, against headline 112; arithmetic difference 21. Earlier running totals superseded. Title strings are not verified unique event identities. February status remains partial. The English and French indexed excerpts omit some cards; do not infer missing records from absence.

## 33. February candidate verification and extraction blocker (1 December 2026)

- Age Exchange monthly second-hand book sale, The Bakehouse, 11 Blackheath Village, SE3 9LA: organiser explicitly lists 9 January and 6 February 2027. Normally first Saturday with exceptions in January, April, August and September; do not generate later dates without confirmation. Visitor hours not published on the organiser page. Include as specialist/community book sale. Source: https://www.age-exchange.org.uk/hub-cafe/book-sales/.
- Pollock's Toy Museum Croydon, Unit 49 Whitgift Centre: museum confirms free Saturday opening 11:00–16:00; Croydon BID individually lists 6, 13, 20 and 27 February 2027 with those hours. Classify as family/cultural venue activity, not a market; do not assume individual toy theatre performances are guaranteed. Sources: https://www.pollockstoymuseum.co.uk/events/pollocks-croydon-toy-museum/ and https://croydonbid.com/whats-on/category/family/2027-02/?hide_subsequent_recurrences=1.
- Spanish February snapshot dated 28 November reports 668 events and 112 markets, matching the newer French market denominator; German older snapshot reports 111. Spanish and Italian rendered month pages do not expose the complete market inventory in the accessible day-by-day listing. No additional market titles verified in this pass. Retain 91 distinct market title strings, arithmetic difference 21, and February P status. Neither candidate is added to the comparator market denominator without confirmed Roam category membership.
- Sources: https://roamldn.com/es/eventos/febrero/ ; https://roamldn.com/it/eventi/febbraio/ ; https://roamldn.com/de/veranstaltungen/februar/ . Continue with dated/day-filtered market extraction or other indexed excerpts; do not label February fully reconciled.

## 34. February follow-up and March festival audit (1 December 2026)

- Hall Place Sunday Farmers Market: venue confirms 7 February 2027, 10:00–14:00 (https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-02-07/); also 3 January at the same hours (https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-01-03/). Dedicated market page and venue news say third Saturday; general opening-times page says second Saturday. Preserve conflict; do not generate Saturday instances. Sources: https://www.hallplace.org.uk/farmers-market/ ; https://www.hallplace.org.uk/opening-times/ ; https://www.hallplace.org.uk/news/ .
- Attempted date-specific calendar links and date-filtered map (https://roamldn.com/es/mapa/?checkin=2027-02-01&checkout=2027-02-28&show=events). Day links resolve to the same monthly page, and the map's accessible text contains an empty event-list placeholder rather than its interactive records. No extra February comparator market identities verified. Keep 91/112 headline comparison and partial status; revisit using a rendered interactive browser if available.
- Supplemental specialist discovery outside the established 13-site set: Hugglets Winter BearFest, Kensington Town Hall, 28 February 2027, 11:00–16:00 public hours (club members from 10:30). Collectors' fair with antique and artist bears and new BLYTHE & friends section included in same ticket; model one event with sections, not duplicate events. Organiser: https://hugglets.com/festivals/wbf27-2/ . Do not count as a Roam match absent comparator evidence.
- March first snapshot: https://roamldn.com/events/march/ reports 413 total listings including 108 markets and two festivals; counts are snapshot-specific. March extraction now P, not complete.
- St Patrick's Festival: Roam's 14 March 2027 date confirmed by City Hall; Trafalgar Square, Westminster, 12:00–18:00, free. Further programme pending. Primary: https://www.london.gov.uk/events/st-patricks-day . Distinguish festival from 17 March calendar holiday.
- NAYA Music Radio Arts & Culture Festival: Roam lists 19–20 March 2027, Grand Empire, Catford, Lewisham; primary confirms these two days and adds separate Gospel On Spin festival on 21 March at same venue. Organiser describes marketplace/exhibitions and trade fair across the programme. Sunday has separate admission and tickets not yet on sale; do not silently extend Friday/Saturday ticket validity or count as independent standalone market sessions without dates/hours. Primary: https://nayaglobalfest.com/uk ; comparator: https://roamldn.com/events/naya-music-radio-arts-culture-fest-london/ .

## 35. March market extraction — batch 1 (1 December 2026)

March headline snapshots: 24 November English 413 events / 108 markets; 27 November English 582 events / 108 markets; 28 November French 591 events / 108 markets. Sources: https://roamldn.com/events/march/ ; https://roamldn.com/fr/evenements/mars/ ; https://roamldn.com/es/eventos/marzo/ . Indexed day-by-day excerpts explicitly expose the following 44 distinct market titles, of which 43 match the February extracted title set after apostrophe/case normalisation:

- Barking Market
- Beresford Square Market
- Berwick Street Market
- Brixton Village
- Camden Market
- Catford Market
- Chrisp Street Market
- Church Street Market
- Deal Porter Square Market
- Exmouth Market
- Greenwich Market
- Portobello Road Market
- Ridley Road Market
- Roman Road Square Market
- Rupert Street Market
- Seven Sisters Market
- Shepherd's Bush Market
- Stratford Indoor Market
- Street Food Market at St James's Piccadilly
- Strutton Ground Market
- Surrey Street Market
- Tachbrook Street Market
- The Blue Market
- The Mall Wood Green Market Hall
- Watney Market
- Whitechapel Market
- Whitecross Street Market
- Alfies Antiques Market
- Borough Market
- Chapel Market
- East Street Market
- Lloyd Park Saturday Market
- Lymington Avenue Market
- North Cross Road Market
- Notting Hill Farmers' Market
- Parliament Hill Farmers' Market
- Pimlico Road Farmers' Market
- Portobello Green Vintage Market
- Portobello Road Antiques Market
- Marylebone Farmers' Market
- Myddleton Road Market
- Petticoat Lane Market
- Queen's Sunday Market
- Queens Park Farmers' Market

Not seen in the extracted February set: Lloyd Park Saturday Market. This is a title-level difference, not proof of absence from February or new opening. March arithmetic difference 64, not verified missing unique identities; status remains P. Exclude walking tours whose titles contain Market.

Additional specialist verification:

- Affordable Art Fair Battersea Spring: organiser confirms 3–7 March 2027 at Battersea Park, Wandsworth, not Kensington and Chelsea as Roam's neighbourhood label suggests. Roam categorises as exhibition, so do not add to the market denominator. https://affordableartfair.com/fairs/london-battersea-spring/ .
- Old Spitalfields Vinyl Market: dedicated operator event page and Visit London support first and third Friday each month; operator journal's daily-market article instead states first and second Friday. The event directory lists 10:00–17:00. Keep the dedicated event schedule preferred but flag conflicting general article; 5 and 19 March are projected from recurrence, not confirmed dated sessions. Sources: https://oldspitalfieldsmarket.com/events/vinyl-market ; https://oldspitalfieldsmarket.com/journal/discover-the-daily-market ; https://oldspitalfieldsmarket.com/events ; https://www.visitlondon.com/blog/brick-lane-market-guide . French March indexed excerpt describes the vinyl stalls but does not expose the exact card title in this batch; do not count it yet.

## 36. March market extraction — batch 2 (1 December 2026)

Indexed English, French and Spanish monthly extracts expose 25 additional distinct market titles (normalised apostrophes and case; no duplicates against section 35). Sources: https://roamldn.com/events/march/ ; https://roamldn.com/fr/evenements/mars/ ; https://roamldn.com/es/eventos/marzo/ .

- Holcombe Market
- Lewisham Market
- Lower Marsh Market
- Nag's Head Indoor Market
- Old Spitalfields Market
- Pilgrim’s Way Market
- Ealing Farmers' Market
- Victoria Park Market
- Walthamstow Farmers' Market
- Walthamstow Sunday Market
- Wanstead Market
- Stepney City Farm Farmers Market
- Acton Market
- Brockley Market
- Romford Market
- Columbia Road Flower Market
- Archway Market
- Balham Farmers' Market
- Broadway Market
- Crystal Palace Food Market
- West Green Market
- West Hampstead Farmers' Market
- Wimbledon Farmers' Market
- Woodgrange Market
- Blackheath Farmers' Market

Cumulative 69 distinct title strings against the 108 headline listings; arithmetic gap 39, not confirmed missing unique identities. March remains partial. Stepney title spelling normalised to earlier audit form. Latest live English page still reports 591 events / 108 markets as of 28 November, but rendered day-by-day listing excludes recurring cards; indexed older extracts remain useful for title discovery only.

- Roam's neighbourhood labels are not administrative boroughs: Brockley Market is at Lewisham College (Lewisham), Balham Farmers' Market at Henry Cavendish Primary School (Lambeth), Wimbledon Farmers' Market at Wimbledon Park Primary School (Merton); derive borough from venue rather than copying tags. Ealing temporary Avenue location remains a stale-source risk relative to LFM's operator listing. Existing schedule conflicts remain open.
- London Book Fair, 16–18 March 2027, ExCeL London: dates and venue confirmed by organiser, but organiser explicitly identifies the event as B2B for publishing professionals, not a consumer book event. Record as out-of-scope for default public-facing markets/fairs, distinct from consumer rare-book fairs; do not inflate parity count. Sources: https://www.londonbookfair.co.uk/en-gb/visit/venue-and-travel.html ; https://www.londonbookfair.co.uk/en-gb/help.html . Comparator: https://roamldn.com/events/march/ .

## 37. March market extraction — batch 3 (1 December 2026)

The indexed Spanish March snapshot (25 November; 414 total events, 108 markets) and French/Spanish search excerpts expose the following 10 additional distinct market titles. Sources: https://roamldn.com/es/eventos/marzo/ ; https://roamldn.com/fr/evenements/mars/ .

- Fulham Farmers' Market
- South Kensington Farmers' Market
- Stoke Newington Farmers' Market
- Telegraph Hill Market
- Tufnell Park Market
- High Street Kensington Farmers' Market
- Highbury Fields Farmers' Market
- Horniman Market
- Islington Farmers' Market
- Bloomsbury Lunch Farmers' Market

Cumulative 79 distinct market title strings across batches 35–37, arithmetic difference 29 against the headline 108. This is not a verified record-level completeness measure. Live English snapshot still 591 total / 108 markets (28 November); current accessible day-by-day view omits recurring cards. March status P.

- Fulham Farmers' Market: current organiser homepage confirms Saturdays 09:30–15:00 at New Kings Road School (formerly Thomas's Academy), SW6 4LY, Hammersmith and Fulham. Roam's rolling directory identifies relaunch on 31 October 2026. Older organiser At The Market page indexed with Sunday wording; prioritise current homepage, retain historical discrepancy. No exact March 2027 dated instances confirmed by organiser; recurrence evidence only. Sources: https://www.fulhamfarmersmarket.com/ ; https://www.fulhamfarmersmarket.com/at-the-market ; https://roamldn.com/events/markets/ .
- Camden Passage and Brick Lane Market remain additional directory-supported recurrence leads, but this pass did not independently surface their cards in the March indexed snapshot; do not include them in March extracted-title count until direct evidence. Same for Hall Place's March edition.

## 38. March market extraction — batch 4 (1 December 2026)

Indexed English, German, French and Spanish March pages explicitly expose 5 further market titles:

- Camden Passage Market
- Brick Lane Market
- Swiss Cottage Farmers' Market
- Maida Hill Market
- South Woodford Market

Cumulative 84 distinct title strings; arithmetic gap 24 against 108 reported market listings. Count validated from the four title-only bullet blocks (44 + 25 + 10 + 5); narrative bullets excluded. March remains P. Sources: https://roamldn.com/events/march/ ; https://roamldn.com/de/veranstaltungen/maerz/ ; https://roamldn.com/fr/evenements/mars/ ; https://roamldn.com/es/eventos/marzo/ . South Woodford appears in the indexed 21 March section; exact organiser date not separately verified in this pass.

- Camden Passage: Islington Council confirms Wednesday and Saturday 08:00–approximately 17:00, three constituent market areas. Do not equate with Camden Market. https://www.islington.gov.uk/business/markets/market-information-for-customers .
- Swiss Cottage: London Farmers' Markets confirms Wednesday 10:00–15:00, Eton Avenue NW3 3EU; Camden's market directory separately describes general street trading and Friday antiques. Preserve venue/series distinction; recurrence evidence, not independently dated March editions. https://www.lfm.org.uk/markets/swiss-cottage/ ; https://cindex.camden.gov.uk/kb5/camden/cd/service.page?id=6iqymWC-32Q .
- Brick Lane: Tower Hamlets Council confirms Sunday market, separate from the indoor vintage market. https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_in_tower_hamlets.aspx .
- Maida Hill: current Westminster licensing page accepts temporary applications for Fridays and Saturdays, older council page says Monday–Saturday. Licensing availability is not proof of visitor trading days. https://www.westminster.gov.uk/markets-and-street-trading/markets-westminster/maida-hill-w9 ; https://www.westminster.gov.uk/maida-hill-w9 .
- Hall Place: venue first-Sunday rule projects 7 March but no individual March date or March Roam card was obtained. Saturday rule conflict remains. https://www.hallplace.org.uk/ ; https://www.hallplace.org.uk/opening-times/ . Searches for Twickenham, Chatsworth Road, Maltby Street and Westminster Bridge on current March pages did not expose cards. Do not count these based solely on other months or rolling directory.

## 39. March market extraction — batch 5 (1 December 2026)

Directly indexed English, French and Spanish March calendar excerpts expose 4 additional titles, deduplicated against the title-only blocks of sections 35–38. Sources: https://roamldn.com/events/march/ ; https://roamldn.com/fr/evenements/mars/ ; https://roamldn.com/es/eventos/marzo/ .

- Twickenham Farmers' Market
- Maltby Street Market
- Chatsworth Road Market
- Westminster Bridge Lunch Farmers' Market

Cumulative 88 distinct title strings against the 108 headline market listings; arithmetic difference 20, not verified missing identities. March remains P.

- Twickenham: London Farmers' Markets confirms weekly Saturdays 09:00–13:00, Holly Road car park, TW1 4HF, Richmond upon Thames. Westminster Bridge Lunch: same operator confirms Thursdays 10:00–15:00 at St Thomas' Hospital Gardens, SE1 7EP, physically Lambeth rather than Westminster despite Roam's neighbourhood label. Recurrence evidence only, not separately dated March editions. https://www.lfm.org.uk/markets-home/ ; https://www.lfm.org.uk/markets/twickenham/ .
- Maltby Street: Roam presents Friday evening trading without a seasonal qualifier. Operator explicitly limits Fridays 17:30–21:00 to summer months; council gives weekend-only hours. Do not generate March Friday sessions or assume summer boundary dates. https://www.maltbystreetmarket.co.uk/welcome ; https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets/maltby-street .
- Chatsworth Road: current Hackney Council visitor page confirms Sundays 10:00–17:00, Lower Clapton E5 0LH. NMTF lists Easter Sunday and post-Christmas/New Year Sunday closures; Easter Sunday is 28 March 2027, so treat as exception candidate pending current council confirmation, not an assured trading date. https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/chatsworth-road-market ; https://www.nmtf.co.uk/market-near-me/chatsworth-road-market .
- Hall Place and Queen's Square Market still lack direct March card evidence in this pass; rolling market directory evidence is insufficient to increase the March count.

## 40. March market extraction — batch 6 (1 December 2026)

Directly indexed French and Spanish March calendar excerpts expose 4 additional titles, deduplicated against the title-only blocks of sections 35–39. Sources: https://roamldn.com/fr/evenements/mars/ ; https://roamldn.com/es/eventos/marzo/ .

- Ridley Road Sunday Collective
- Petticoat Lane Street Food, Wentworth Street
- The Grove Market
- Queen's Square Market

Cumulative 92 distinct title strings against 108 headline market listings; arithmetic difference 16, not verified missing identities. March remains P.

- Ridley Road Sunday Collective: council announcement confirms Sunday extension to traditional market trading, with rotating independent businesses; retain separate programme at same venue. https://news.hackney.gov.uk/news/ridley-road-market-now-opens-on-sundays ; https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/ridley-road-market .
- Petticoat Lane Street Food (Wentworth Street) is a distinct weekday format from the Middlesex Street market record; do not count these as unrelated venues or conflate days. Comparator directory describes weekday 08:00–16:00; exact March sessions not independently verified. https://roamldn.com/events/markets/ .
- Newham Council separately lists The Grove Market, Queen's Square Market, Queen's Market and Queen's Sunday Market. Keep distinct formats/locations and do not infer public hours from pitch fee descriptions. https://www.newham.gov.uk/community-parks-leisure/newham-markets/8 ; https://www.newham.gov.uk/community-parks-leisure/newham-markets/5 ; https://www.newham.gov.uk/community-parks-leisure/newham-markets/3 ; https://www.newham.gov.uk/community-parks-leisure/newham-markets/4 .
- Beckenham Place Park weekly Sunday Food and Farmers Market is confirmed by venue (https://www.beckenhamplacepark.com/events/food-and-farmers-market), and Roam's rolling directory calls it Greenwich despite the park's Lewisham location. March indexed excerpt references the park trust without exposing the full card title, so retain as candidate only for March count. Hall Place remains unresolved. No claim of exact dated-instance verification.

## 41. March market extraction — batch 7 (1 December 2026)

English and Spanish indexed March snapshots explicitly expose 3 further titles, deduplicated against the title-only blocks of sections 35–40. Sources: https://roamldn.com/events/march/ ; https://roamldn.com/es/eventos/marzo/ .

- Bermondsey Antiques Market
- Spitalfields Thursday Antiques Market
- Spitalfields Vinyl Market

Cumulative 95 distinct market title strings against the 108 headline listings; arithmetic difference 13, not a verified count of missing unique identities. March remains P.

- Bermondsey: operator public homepage and council visitor page agree Fridays 06:00–14:00; operator stall-booking page gives 07:00–14:00. Prefer visitor-facing schedule, preserve discrepancy; Good Friday 26 March remains an exception requiring dated confirmation. Sources: https://bermondseyantiquemarket.co.uk/ ; https://bermondseyantiquemarket.co.uk/book-a-stall/ ; https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets/bermondsey .
- Spitalfields Thursday Antiques and Vinyl Market are separate programmes sharing Old Spitalfields Market. Comparator explicitly lists Thursday 08:00–18:00 and vinyl first/third Fridays 10:00–17:00; retain operator recurrence discrepancy described in section 35. Exact March instances not independently verified.
- Hall Place and Beckenham Place Park searches returned February or rolling directory cards rather than direct March cards; do not increment March count. Roman Road Market and Queen's Market likewise not directly exposed by the current March excerpts, despite independently documented series. Remaining arithmetic gap retained for later reconciliation.

## 42. March checkpoint and April extraction — batch 1 (1 December 2026)

March remains partial at 95 distinct market title strings / 108 reported records. Direct find/search on current March page https://roamldn.com/events/march/ does not expose Hall Place, Beckenham Place Park, Roman Road Market or Queen's Market. Retain 13-record arithmetic difference and revisit via rendered interactive calendar or accessible category feed. Do not infer from adjacent months.

April indexed English snapshot (25 November) reports 385 total events and 109 markets. Spanish indexed page adds Bromley Charter Market; dedicated comparator Grand Designs Live card explicitly classifies it as market. The following 25 titles are directly supported by these April sources: https://roamldn.com/events/april/ ; https://roamldn.com/es/eventos/abril/ ; https://roamldn.com/events/grand-designs-live/ .

- Acton Market
- Alfies Antiques Market
- Deal Porter Square Market
- East Street Market
- Enfield Market
- Exmouth Market
- Greenwich Market
- Pilgrim’s Way Market
- Portobello Road Market
- Queen’s Market
- Queen’s Square Market
- Rupert Street Market
- Seven Sisters Market
- Shepherd's Bush Market
- Westminster Bridge Lunch Farmers' Market
- Whitechapel Market
- Whitecross Street Market
- Wood Street Indoor Market
- Marylebone Farmers' Market
- Myddleton Road Market
- Petticoat Lane Market
- Queen’s Sunday Market
- Queens Park Farmers' Market
- Bromley Charter Market
- Grand Designs Live

April arithmetic difference 84; status P, not complete. Grand Designs Live is counted for comparator extraction but reclassified as a consumer home-design exhibition for our calendar. Primary organiser confirms 30 April–3 May 2027, ExCeL London, Newham: https://www.granddesignslive.com/visit/tickets . Vaisakhi on the Square (festival, not part of market denominator), 17 April 2027 12:00–18:00, Trafalgar Square, Westminster, free; official stall applications offered: https://www.london.gov.uk/events/vaisakhi-square-2027 .

- Enfield Market operator confirms Thursday–Saturday 09:00–16:00; food court is separately described as daily. https://enfieldmarket.co.uk/visit/ ; https://enfieldmarket.co.uk/ .
- Wood Street Indoor Market operator confirms Tuesday–Saturday 10:00–17:30 at 98 and 102 Wood Street, Walthamstow, Waltham Forest, individual traders may operate fewer days. Roam incorrectly labels neighbourhood Stratford. https://woodstreetindoormarket.co.uk/visit.html ; https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/wood-street-indoor-market .
- April comparator Alfies metadata says Thursday 19:00 despite prose describing Tuesday–Saturday 10:00–18:00. Official operator confirms latter; ignore inconsistent metadata. https://alfiesantiques.com/faqs/ .
- April comparator Greenwich Market metadata says weekdays 08:00–16:00, conflicting with its own prose (daily 10:00–17:30). Preserve existing operator-based schedule, not comparator metadata.

## 43. April market extraction — batch 2 (1 December 2026)

The Spanish April snapshot dated 28 November reports 534 total events and 110 markets (previous English 25 November snapshot 385/109). Use 110 as latest observed headline denominator; distinct extracted titles are not confirmed unique records. The Spanish day-by-day excerpt exposes 54 additional titles, deduplicated against the title-only block of section 42. Sources: https://roamldn.com/es/eventos/abril/ ; https://roamldn.com/events/april/ ; https://roamldn.com/fr/evenements/avril/ .

- Beresford Square Market
- Berwick Street Market
- Bloomsbury Lunch Farmers' Market
- Borough Market
- Brixton Village
- Camden Market
- Catford Market
- Chapel Market
- Chrisp Street Market
- Nag’s Head Indoor Market
- Old Spitalfields Market
- Petticoat Lane Street Food, Wentworth Street
- Ridley Road Market
- Roman Road Market
- Roman Road Square Market
- Spitalfields Thursday Antiques Market
- Stratford Indoor Market
- Stratford Outdoor Market
- Street Food Market at St James’s Piccadilly
- Strutton Ground Market
- Surrey Street Market
- Tachbrook Street Market
- The Blue Market
- The Grove Market
- The Mall Wood Green Market Hall
- Walthamstow Market
- Maida Hill Market
- Maltby Street Market
- Archway Market
- Balham Farmers' Market
- Broadway Market
- Brockley Market
- Camden Passage Market
- Crystal Palace Food Market
- Lloyd Park Saturday Market
- Lymington Avenue Market
- North Cross Road Market
- Notting Hill Farmers' Market
- Parliament Hill Farmers' Market
- Pimlico Road Farmers' Market
- Portobello Green Vintage Market
- Tufnell Park Market
- Twickenham Farmers' Market
- West Green Market
- West Hampstead Farmers' Market
- Wimbledon Farmers' Market
- Woodgrange Market
- Alexandra Palace Farmers’ Market
- Blackheath Farmers' Market
- Brick Lane Market
- Chatsworth Road Market
- Columbia Road Flower Market
- Ridley Road Sunday Collective
- Stroud Green Market

Cumulative 79 distinct title strings; arithmetic gap 31 against latest headline. April remains P. Exclude the Notting Hill & Portobello Market walking tour and Pollock's Toy Museum Pop-Up from market title counts unless explicit market classification is obtained. Stratford Outdoor Market and The Grove Market both appear as comparator titles at The Broadway with identical trading-day metadata: investigate possible alias/duplicate before treating as separate series. Geographic labels remain approximate (Surrey Street Market is Croydon, not Brixton; Catford Market is Lewisham, not Greenwich).

- Walthamstow Market council visitor schedule is Tue–Fri 08:00–17:00, Sat 08:00–17:30, closed Mon and Sun. Separate Sunday Social and farmers' market programmes are independently listed; don't transfer their operating days to traditional market. Sources: https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-market ; https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-sunday-social-market ; https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-farmers-market . No exact April instances verified in this pass.
- Stroud Green Market has a council directory entry and Sunday recurrence in comparator, but exact 2027 dates remain to be confirmed. https://www.islington.gov.uk/business/markets/market-information-for-customers .

## 44. April market extraction — batch 3 (1 December 2026)

Direct indexed Spanish and French April calendar excerpts expose 13 further titles, deduplicated against title-only blocks in sections 42–43. Sources: https://roamldn.com/es/eventos/abril/ ; https://roamldn.com/fr/evenements/avril/ .

- Barking Market
- Church Street Market
- Holcombe Market
- Watney Market
- Portobello Road Antiques Market
- South Kensington Farmers' Market
- Stepney City Farm Farmers Market
- Stoke Newington Farmers' Market
- Highbury Fields Farmers' Market
- Horniman Market
- Islington Farmers' Market
- Ealing Farmers' Market
- Telegraph Hill Market

Cumulative 92 distinct title strings against latest observed 110 headline market listings; arithmetic difference 18, not verified missing unique records. April remains P. The live accessible page find function did not expose the recurring Horniman card, but the indexed Spanish excerpt explicitly did; note difference between indexed and live accessible snapshots. Searches for Beckenham Place Park and Walthamstow Farmers' Market did not establish direct April cards in this batch.

- Ealing Farmers' Market: official individual operator page explicitly confirms return to Leeland Road, Saturdays 09:00–13:00, W13 9HH; supersedes comparator's temporary Avenue address. https://www.lfm.org.uk/markets/ealing/ .
- Barking Market: comparator, NMTF and AccessAble agree Mon/Tue/Thu/Fri/Sat; Redbridge Council directory says Mon–Sat 09:00–17:00. Wednesday remains disputed; prefer direct current operating authority when available, no individual April dates confirmed. https://www.nmtf.co.uk/market-near-me/barking-outdoor-market ; https://www.accessable.co.uk/london-borough-of-barking-dagenham/london-borough-of-barking-dagenham/access-guides/barking-market ; https://www.redbridge.gov.uk/discover/directory/barking-market/ .
- LFM operator directory confirms Highbury Fields Sunday 10:00–14:00, Islington Sunday 10:00–14:00 and South Kensington Saturday 09:00–14:00, as recurring schedules rather than individually confirmed April dates. https://www.lfm.org.uk/markets-home/ .
- Matrix status unchanged: 13 P, 24 R, 1 N, 118 pending, 0 fully reconciled out of 156. No production data updated.

## 45. April market extraction — batch 4 and checkpoint (1 December 2026)

Indexed French and German April results explicitly expose 5 more titles: https://roamldn.com/fr/evenements/avril/ ; https://roamldn.com/de/veranstaltungen/april/ .

- Lewisham Market
- Lower Marsh Market
- Fulham Farmers' Market
- Hoxton Street Market
- Food and Farmers Market at Beckenham Place Park

Cumulative 97 distinct title strings / 110 latest headline markets; arithmetic gap 13. April stays P. Live German and French accessible page text does not expose all indexed recurring cards (including Beckenham); retain indexed evidence, not a record-level reconciliation. The French excerpt describes vinyl stalls but did not expose a full distinct title in this pass; do not count. Other searches for Victoria Park, Swiss Cottage and Walthamstow Farmers' Market returned other months or rolling directory only. Carry April gap forward.

- Hoxton Street Market: council describes weekday street-food trading and full Saturday market (Saturday 09:00–16:00). Distinguish format rather than treating every weekday as a full market. Sources: https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/hoxton-street-market ; https://consultation.hackney.gov.uk/parking-markets/fees-and-charges-2026/ .
- Beckenham Place Park: venue confirms weekly Sunday Food and Farmers Market, and Lewisham Council lists 10:00–15:00; not Greenwich as Roam labels it. No individual April dates confirmed. Sources: https://www.beckenhamplacepark.com/events/food-and-farmers-market ; https://lewisham.gov.uk/inmyarea/markets/deptford-markets .

## 46. May market extraction — batch 1 (1 December 2026)

English indexed snapshot: 353 total events / 108 markets; newer Spanish snapshot: 481 total / 109 markets. Sources: https://roamldn.com/events/may/ ; https://roamldn.com/es/eventos/mayo/ ; https://roamldn.com/fr/evenements/mai/ . Explicitly exposed initial May titles:

- Acton Market
- Berwick Street Market
- Borough Market
- Grand Designs Live
- Victoria Park Market
- Walthamstow Farmers' Market
- Swiss Cottage Farmers' Market
- Brockley Market

May P at 8 distinct titles / 109 latest observed headline listings; arithmetic difference 101. Grand Designs Live spans April and May (one event identity, two month memberships), classified as a consumer exhibition in our proposed calendar but comparator market category. RHS Chelsea Flower Show 18–22 May 2027 confirmed by organiser at Royal Hospital Chelsea, with separate member/public admission days and street food/trade stands. Treat as horticultural show, not counted in comparator market denominator without explicit market category evidence. Sources: https://www.rhs.org.uk/shows-events/rhs-chelsea-flower-show ; https://www.rhs.org.uk/shows-events/rhs-chelsea-flower-show/plan-your-visit .

Matrix now 14 P, 24 R, 1 N, 117 pending, 0 fully reconciled (39/156 investigated to some degree). No production calendar data updated.

## 47. May market extraction — batch 2 (1 December 2026)

The Spanish monthly indexed snapshot dated 28 November (481 events, 109 markets) explicitly exposes 65 further titles after deduplication against section 46. Source: https://roamldn.com/es/eventos/mayo/ . English and French older indexed snapshots report 353 events and 108 markets: https://roamldn.com/events/may/ ; https://roamldn.com/fr/evenements/mai/ .

- Beresford Square Market
- Brixton Village
- Broadway Market
- Bromley Charter Market
- Camden Market
- Camden Passage Market
- Catford Market
- Chapel Market
- Chrisp Street Market
- Church Street Market
- Crystal Palace Food Market
- Deal Porter Square Market
- Deptford Market
- Ealing Farmers' Market
- East Street Market
- Enfield Market
- Fulham Farmers' Market
- Lloyd Park Saturday Market
- Lymington Avenue Market
- Maida Hill Market
- Maltby Street Market
- Nag's Head Indoor Market
- North Cross Road Market
- Notting Hill Farmers' Market
- Old Spitalfields Market
- Parliament Hill Farmers' Market
- Pilgrim's Way Market
- Pimlico Road Farmers' Market
- Portobello Green Vintage Market
- Portobello Road Antiques Market
- Portobello Road Market
- Queen's Market
- Queen's Square Market
- Ridley Road Market
- Roman Road Market
- Roman Road Square Market
- Romford Market
- Rupert Street Market
- Seven Sisters Market
- Shepherd's Bush Market
- South Kensington Farmers' Market
- Stepney City Farm Farmers Market
- Stoke Newington Farmers' Market
- Stratford Indoor Market
- Stratford Outdoor Market
- Surrey Street Market
- Tachbrook Street Market
- Telegraph Hill Market
- The Blue Market
- The Grove Market
- The Mall Wood Green Market Hall
- Tufnell Park Market
- Twickenham Farmers' Market
- Walthamstow Market
- Watney Market
- High Street Kensington Farmers' Market
- Highbury Fields Farmers' Market
- Horniman Market
- Marylebone Farmers' Market
- Myddleton Road Market
- Petticoat Lane Market
- Queen's Sunday Market
- Queens Park Farmers' Market
- Ridley Road Sunday Collective
- Stroud Green Market

Cumulative 73 distinct title strings against 109 headline market records; arithmetic difference 36, not a verified count of missing unique identities. May remains P. Stratford Outdoor Market and The Grove Market are separate comparator title strings but potential aliases; do not create duplicate production series. Ealing temporary address and Maltby Street year-round Friday metadata are previously documented source problems. Deptford Market is physically Lewisham, not Greenwich; council and NMTF support Wednesday/Friday/Saturday trading, with High Street and Douglas Way components. Sources: https://lewisham.gov.uk/inmyarea/markets/deptford-markets ; https://www.nmtf.co.uk/market-near-me/deptford-high-street-market ; https://www.nmtf.co.uk/market-near-me/douglas-way-market . No individual May instances confirmed in this batch.

Festival and scope verification:

- Dulwich Festival: organiser's Artists' Open House page confirms festival 7–16 May 2027; older homepage/fairs page still shows 2026 programme, so no individual 2027 fair dates inferred. https://dulwichfestival.co.uk/artists-open-house/ ; https://dulwichfestival.co.uk/fairs/ . Comparator: https://roamldn.com/events/dulwich-festival/ .
- Eid on the Square: GLA confirms 22 May 2027, 12:00–18:00, Trafalgar Square, free. Programme/stall details still pending; record festival, not standalone market. https://www.london.gov.uk/events/eid ; https://www.london.gov.uk/events .
- London Wine Fair: Roam's provisional 18–20 May dates conflict with organiser-confirmed 17–19 May 2027 at Olympia. Trade-focused exhibition; exclude from default public-facing scope, retain discrepancy as competitor quality finding. https://roamldn.com/events/london-wine-fair/ ; https://londonwinefair.com/ ; https://londonwinefair.com/faqs/ .

Matrix unchanged: 14 P, 24 R, 1 N, 117 pending, 0 fully reconciled. No production event data changed.

## 48. May market extraction — batch 3 (1 December 2026)

Indexed Spanish, French and English May calendar excerpts directly expose 8 additional titles, deduplicated against the title-only blocks in sections 46–47. Sources: https://roamldn.com/es/eventos/mayo/ ; https://roamldn.com/fr/evenements/mai/ ; https://roamldn.com/events/may/ .

- Alfies Antiques Market
- Archway Market
- Balham Farmers' Market
- Barking Market
- Kelland Road Market
- Whitechapel Market
- West Green Market
- Wimbledon Farmers' Market

Cumulative 81 distinct title strings against the 109 headline market listings; arithmetic difference 28, not verified missing unique records. Live French page FAQ also reports 481/109, agreeing with newer Spanish headline. Live page find for Wimbledon, Whitecross Street, Beckenham food market and Spitalfields Vinyl does not expose recurring cards; indexed search explicitly supports Wimbledon but not the other three in this pass. May remains P.

- Kelland Road Market, Plaistow E13: Newham Council explicitly confirms Tue/Thu/Fri/Sat 09:00–18:00, eight pitches. The older council risk assessment described six trading days; current market directory takes precedence. Same page confirms Woodgrange Saturday 10:00–16:00, but no direct May card was established for Woodgrange in this batch. https://www.newham.gov.uk/community-parks-leisure/newham-markets/9 .
- London Craft Week: Roam lists usual mid-May timing; organiser homepage accessed on this date does not display exact 2027 festival dates. Do not treat secondary provisional 10–16 May dates as primary-confirmed. https://londoncraftweek.com/ .
- Supplemental specialist event: Future Icons Selects Art & Craft Fair, Shoreditch Tab Centre, 3 Godfrey Place, London E2, 12–15 May 2027. Organiser explicitly announces dates and plans for at least 40 artisans; public visitor hours/admission details pending. The organiser's announcement has one stray 2026 reference but heading and key dates explicitly say 2027. Crafts Council corroborates. Do not count as Roam market title without comparator card. https://www.futureicons.co.uk/blog-1/future-icons-selects-2027 ; https://www.craftscouncil.org.uk/sector-support/opportunities/future-icons-selects-at-london-craft-week-2027 .

## 49. June market extraction — batch 1 (1 December 2026)

Spanish indexed 18 November snapshot reports 291 events / 108 markets. The following 17 market titles are directly exposed by that snapshot: https://roamldn.com/es/eventos/junio/ . English indexed result also reports 291 total events: https://roamldn.com/events/june/ .

- Borough Market
- Brixton Village
- Camden Market
- Catford Market
- Chapel Market
- Chrisp Street Market
- Church Street Market
- Deal Porter Square Market
- East Street Market
- Exmouth Market
- Greenwich Market
- Holcombe Market
- Kelland Road Market
- Queen’s Sunday Market
- Queens Park Farmers' Market
- Ridley Road Sunday Collective
- Stroud Green Market

June P at 17 distinct title strings against 108 headline listings; arithmetic difference 91. Snapshot is older than May's newer index; seek newer June denominators before comparing. Recurrence metadata displayed generically as recurring events, so June dates require independent schedule validation. Matrix now 15 P, 24 R, 1 N, 116 pending, 0 fully reconciled: 40/156 investigated to some degree. No production data changed.

## 50. June market extraction — batch 2 (1 December 2026)

English, Spanish and French indexed snapshots agree on 291 total events and 108 markets (Spanish dated 18 November, French 20 November). Direct indexed cards expose the following 34 additional titles, deduplicated against section 49. Sources: https://roamldn.com/events/june/ ; https://roamldn.com/es/eventos/junio/ ; https://roamldn.com/fr/evenements/juin/ .

- Alfies Antiques Market
- Barking Market
- Beresford Square Market
- Berwick Street Market
- Ridley Road Market
- Roman Road Market
- Roman Road Square Market
- Rupert Street Market
- Seven Sisters Market
- Shepherd's Bush Market
- Stratford Indoor Market
- Stratford Outdoor Market
- Street Food Market at St James’s Piccadilly
- Strutton Ground Market
- Surrey Street Market
- Tachbrook Street Market
- The Blue Market
- The Grove Market
- The Mall Wood Green Market Hall
- Lloyd Park Saturday Market
- Lymington Avenue Market
- North Cross Road Market
- Notting Hill Farmers' Market
- Parliament Hill Farmers' Market
- Pimlico Road Farmers' Market
- Portobello Green Vintage Market
- Portobello Road Antiques Market
- High Street Kensington Farmers' Market
- Highbury Fields Farmers' Market
- Horniman Market
- Islington Farmers' Market
- Ealing Farmers' Market
- Stepney City Farm Farmers Market
- Balham Farmers' Market

Cumulative 51 distinct title strings against 108 headline records, arithmetic difference 57; not a verified unique-record count. June P. Exclude Notting Hill & Portobello Market walking tour from market extraction. Repeated title-level discrepancies: Stratford Outdoor Market/The Grove Market potential aliases; Ealing temporary address superseded by operator's Leeland Road location; Catford and Surrey Street comparator area labels should not be used as boroughs. No exact June recurrence instances independently confirmed in this batch.

Supplemental specialist-event verification (not counted as Roam market cards absent direct category evidence):

- London Film Fair, 6 June 2027: organiser's dated event page confirms collectors' fair, with public adult admission from 10:00. The event page starts at 08:00, so distinguish early entry from standard admission; verify admission tiers and venue details before publishing. https://londonfilmconvention.co.uk/event/june-2027/ .
- Treasure House Fair, 23–29 June 2027, Royal Hospital Chelsea: primary organiser homepage confirms dates; classify as art/antiques/design fair. Verify preview access and daily visitor hours before creating sessions. https://www.treasurehousefair.com/ .
- London Concours, 8–10 June 2027, Honourable Artillery Company: Roam's dedicated card lists the event as sporting, while organiser homepage and ticket page support the dates; one older homepage text calls them provisional. Classify separately as automotive exhibition, not market, and verify day-specific public admission before publishing. https://roamldn.com/events/london-concours/ ; https://londonconcours.co.uk/ ; https://londonconcours.co.uk/tickets/ .

Matrix unchanged: 15 P, 24 R, 1 N, 116 pending, 0 fully reconciled. Production data unchanged.

## 51. June market extraction — batch 3 (1 December 2026)

English indexed snapshot dated 25 November reports 291 events / 108 markets. Twenty-two further title strings are explicitly exposed there, plus four in targeted Spanish and French monthly index searches (Acton, Camden Passage, Fulham and Victoria Park). Deduplicated against title-only blocks in sections 49–50. Sources: https://roamldn.com/events/june/ ; https://roamldn.com/es/eventos/junio/ ; https://roamldn.com/fr/evenements/juin/ .

- Lewisham Market
- Lower Marsh Market
- Walthamstow Market
- Watney Market
- Whitechapel Market
- Romford Market
- Swiss Cottage Farmers' Market
- Maida Hill Market
- Maltby Street Market
- Brockley Market
- Crystal Palace Food Market
- South Kensington Farmers' Market
- Stoke Newington Farmers' Market
- Telegraph Hill Market
- West Green Market
- West Hampstead Farmers' Market
- Wimbledon Farmers' Market
- Woodgrange Market
- Marylebone Farmers' Market
- Myddleton Road Market
- Petticoat Lane Market
- South Woodford Market
- Acton Market
- Camden Passage Market
- Fulham Farmers' Market
- Victoria Park Market

Cumulative 77 distinct title strings against headline 108; arithmetic difference 31. June remains P. This does not establish unique-record completeness, individual dated instances or production parity.

- Whitechapel Market: indexed English comparator attaches Wednesday 19:00 metadata to the market; Tower Hamlets Council explicitly confirms Monday–Saturday 08:00–18:00 visitor schedule. Its November 2026 proposed trading-hour changes are a separate regulatory issue; no implementation assumed. Source: https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_in_tower_hamlets.aspx .
- Maltby Street's Friday trading remains summer-only; no exact seasonal start established. Fulham's relaunch and Saturday schedule previously verified; no separately dated June sessions confirmed. Seven Sisters description/metadata adjacency to unrelated pub quiz in indexed excerpt is a further reason not to ingest extracted recurrence fields blindly.
- Matrix unchanged: 15 P, 24 R, 1 N, 116 pending, 0 C; 40/156 investigated to some degree. Production data unchanged.

## 52. June market extraction — batch 4 (1 December 2026)

The French and Spanish indexed June calendar excerpts directly expose 18 additional titles, deduplicated against the title-only blocks of sections 49–51. Sources: https://roamldn.com/fr/evenements/juin/ (20 November snapshot, 291 total events / 108 markets); https://roamldn.com/es/eventos/junio/ .

- Old Spitalfields Market
- Pilgrim’s Way Market
- Portobello Road Market
- Queen’s Market
- Queen’s Square Market
- Tufnell Park Market
- Twickenham Farmers' Market
- Whitecross Street Market
- Wood Street Indoor Market
- Alexandra Palace Farmers’ Market
- Blackheath Farmers' Market
- Brick Lane Market
- Chatsworth Road Market
- Columbia Road Flower Market
- Walthamstow Farmers' Market
- Walthamstow Sunday Market
- Wanstead Market
- Spitalfields Vinyl Market

Cumulative 95 distinct title strings against 108 headline market listings; arithmetic difference 13. June remains P; the title count does not establish category-level identity or dated instance completeness. The French excerpt confirms Whitechapel Monday–Saturday 08:00–18:00, consistent with council evidence already recorded in section 51, unlike the earlier English metadata. It also explicitly identifies Spitalfields Vinyl Market as first/third Friday, preserving the earlier operator-source conflict. Greenwich Market's French metadata gives unusually long daily hours; do not copy these into public stall schedules. Walthamstow street, Sunday and farmers' markets remain distinct formats. No new individual June dates independently confirmed in this pass.

Matrix unchanged: 15 P, 24 R, 1 N, 116 pending, 0 C; 40/156 investigated to some degree. Production data unchanged.

## 53. June checkpoint and July extraction — batch 1 (1 December 2026)

June retains 95 distinct titles / 108 headline records, arithmetic gap 13. Current accessible English June and French June text searches did not expose Bermondsey Antiques Market or Hall Place respectively. This is a retrieval limitation, not proof of omission. Sources: https://roamldn.com/events/june/ ; https://roamldn.com/fr/evenements/juin/ . June stays P.

July English indexed snapshot (25 November) and accessible page (19 November) both report 280 total events / 108 markets; the rolling best-time guide now reports 343 events, but does not provide a comparable market denominator. Sources: https://roamldn.com/events/july/ ; https://roamldn.com/es/eventos/julio/ ; https://roamldn.com/best-time-to-visit-london/ . The English 1 July and Spanish 3 July indexed excerpts explicitly expose these 12 distinct market titles:

- Acton Market
- Alfies Antiques Market
- Barking Market
- Beresford Square Market
- Archway Market
- Balham Farmers' Market
- Broadway Market
- Brockley Market
- Camden Passage Market
- Crystal Palace Food Market
- Ealing Farmers' Market
- Fulham Farmers' Market

July status P, 12/108 distinct titles, arithmetic difference 96. Not an exact missing-record count. Ealing temporary location and Brockley geographic tag are previously documented discrepancies. No exact market sessions independently confirmed in this batch. Pride in London organiser explicitly confirms 3 July 2027; detailed route and stage programme remain pending. Sources: https://prideinlondon.org/ ; https://events.prideinlondon.org/parade2027/rta . Classify as festival, not market.

Matrix now 16 P, 24 R, 1 N, 115 pending, 0 C; 41/156 investigated to some degree. Production data unchanged.

## 54. July market extraction — batch 2 (1 December 2026)

English, Spanish and French indexed July excerpts expose 48 additional market title strings, deduplicated against the title-only block of section 53. English headline remains 280 events / 108 markets, snapshot dated 25 November. Sources: https://roamldn.com/events/july/ ; https://roamldn.com/es/eventos/julio/ ; https://roamldn.com/fr/evenements/juillet/ .

- Berwick Street Market
- Bloomsbury Lunch Farmers' Market
- Borough Market
- Brixton Village
- Bromley Charter Market
- Camden Market
- Catford Market
- Chapel Market
- Chrisp Street Market
- Church Street Market
- Queen’s Market
- Queen’s Square Market
- Ridley Road Market
- Roman Road Market
- Roman Road Square Market
- Rupert Street Market
- Seven Sisters Market
- Shepherd's Bush Market
- Street Food Market at St James’s Piccadilly
- Strutton Ground Market
- Surrey Street Market
- Tachbrook Street Market
- The Blue Market
- Lloyd Park Saturday Market
- Lymington Avenue Market
- North Cross Road Market
- Walthamstow Market
- Watney Market
- Westminster Bridge Lunch Farmers' Market
- Whitechapel Market
- Whitecross Street Market
- Wood Street Indoor Market
- Queen’s Sunday Market
- Queens Park Farmers' Market
- Ridley Road Sunday Collective
- Stroud Green Market
- Victoria Park Market
- Walthamstow Farmers' Market
- Walthamstow Sunday Market
- Wanstead Market
- Columbia Road Flower Market
- Food and Farmers Market at Beckenham Place Park
- High Street Kensington Farmers' Market
- Highbury Fields Farmers' Market
- Horniman Market
- Islington Farmers' Market
- Stepney City Farm Farmers Market
- Old Spitalfields Market

Cumulative 60 distinct titles against the reported 108 market records; arithmetic difference 48, not a verified count of missing unique identities. July remains P. Exclude walking tours, workshops and pub events. Indexed excerpts contain displaced recurrence fields near event boundaries; do not automatically attach adjacent metadata to titles. Beckenham Place Park and Walthamstow borough corrections already documented. No independent July dates confirmed for these recurring markets in this pass.

BST Hyde Park: the English July summary mentions 10 July, but the official event information confirms separate July headliner dates: Billie Eilish 3 July (sold out at time of check), RAYE 10 and 11 July. Keep distinct dated concerts within the festival series rather than one 10 July record; ticket availability is volatile. This corroborates/updates the existing BST research, not part of the market denominator. Source: https://www.bst-hydepark.com/info-details/general-info/ ; https://www.bst-hydepark.com/events/billie-eilish-sat-3-july/ .

Matrix unchanged: 16 P, 24 R, 1 N, 115 pending, 0 C; 41/156 investigated to some degree. No production data changed.

## 55. July market extraction — batch 3 (1 December 2026)

French July indexed snapshot dated 20 November and Spanish July indexed excerpts explicitly expose 21 additional title strings, deduplicated against the title-only blocks in sections 53–54. English 25 November and French 20 November snapshots agree on 280 total events / 108 markets. Sources: https://roamldn.com/fr/evenements/juillet/ ; https://roamldn.com/es/eventos/julio/ ; https://roamldn.com/events/july/ .

- Deal Porter Square Market
- East Street Market
- Enfield Market
- Exmouth Market
- Greenwich Market
- Pilgrim’s Way Market
- Portobello Road Market
- Petticoat Lane Street Food, Wentworth Street
- Notting Hill Farmers' Market
- Parliament Hill Farmers' Market
- Pimlico Road Farmers' Market
- Portobello Green Vintage Market
- Twickenham Farmers' Market
- West Green Market
- West Hampstead Farmers' Market
- Wimbledon Farmers' Market
- Woodgrange Market
- Lewisham Market
- Lower Marsh Market
- Maida Hill Market
- Maltby Street Market

Cumulative 81 distinct title strings against 108 headline market listings; arithmetic difference 27, not verified missing unique records. July remains P. The Spanish excerpt explicitly distinguishes the Notting Hill & Portobello walking tour from the market cards; exclude the tour. Swiss Cottage and Romford searches returned other months or rolling directory rather than direct July evidence; do not count yet.

- Berwick Street Market: French indexed description gives Mon–Sat 08:00–18:00, but adjacent recurrence metadata gives Thu–Sat 09:00–17:00. Westminster Council page updated 20 November 2026 confirms Mon–Sat 08:00–18:00 and temporary stall relocation from 23 November without interruption of market trading. Prefer primary schedule, not comparator metadata; no individually dated July instances verified. https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster/berwick-street-w1 .
- Maltby Street Friday trading remains seasonal; July comparator listing alone does not establish exact summer operating dates. German July index shows additional concert records but a comparable market denominator was not obtained from that snapshot.

Matrix unchanged: 16 P, 24 R, 1 N, 115 pending, 0 C; 41/156 investigated to some degree. Production data unchanged.

## 56. July checkpoint (1 December 2026)

The indexed English July result explicitly exposes 2 further distinct titles, deduplicated against sections 53–55: https://roamldn.com/events/july/ .

- Holcombe Market
- Romford Market

July cumulative 83/108 distinct title strings; arithmetic difference 25, not verified missing records. The French indexed excerpt describes vinyl stalls, but the exact title was not exposed in that excerpt and the live page search returned no match, so it is not counted. Swiss Cottage likewise remains unverified for July. July P, revisit later.

## 57. August market extraction — batch 1 (1 December 2026)

English snapshot dated 25 November reports 278 events / 108 markets; Spanish snapshot dated 28 November reports 319 events / 108 markets. Indexed English, Spanish and French monthly results explicitly expose the following 23 title strings: https://roamldn.com/events/august/ ; https://roamldn.com/es/eventos/agosto/ ; https://roamldn.com/fr/evenements/aout/ .

- Romford Market
- Nag’s Head Indoor Market
- Acton Market
- Barking Market
- Ealing Farmers' Market
- Stepney City Farm Farmers Market
- High Street Kensington Farmers' Market
- Highbury Fields Farmers' Market
- Horniman Market
- Islington Farmers' Market
- Lewisham Market
- Maltby Street Market
- Marylebone Farmers' Market
- Portobello Green Vintage Market
- Queen’s Square Market
- Queen’s Sunday Market
- Queens Park Farmers' Market
- Tufnell Park Market
- Twickenham Farmers' Market
- West Green Market
- Borough Market
- Walthamstow Farmers' Market
- Woodgrange Market

August P, 23/108 distinct titles, arithmetic difference 85. The live accessible calendar omits recurring cards. No individual August market dates independently confirmed. Retain previously documented Ealing location and Maltby Street seasonal-hour corrections.

Notting Hill Carnival: official organiser confirms ticketed Panorama steel band competition Saturday 28 August, free family day Sunday 29 August and free adult parade Monday 30 August 2027. Roam headline festival range is 29–30 August; model the Saturday competition as an associated separate ticketed event. Primary https://nhcarnival.org/carnival-info ; comparator https://roamldn.com/notting-hill-carnival/ . Do not count these festivals in market-title totals. Spanish monthly snapshot also lists Greenwich+Docklands International Festival with usual dates 21 August–6 September explicitly unconfirmed; retain as lead, not fixed dates.

Matrix now 17 P, 24 R, 1 N, 114 pending, 0 C; 42/156 investigated to some degree. No production data changed.

## 58. August market extraction — batch 2 (1 December 2026)

Explicitly named cards in the indexed English, Spanish and French August results expose 23 additional distinct market titles after deduplication against section 57. Sources: https://roamldn.com/events/august/ ; https://roamldn.com/es/eventos/agosto/ ; https://roamldn.com/fr/evenements/aout/. English page dated 25 November reports 278 events / 108 markets; the accessible day-by-day section only displays non-recurring Carnival, despite recurring cards being exposed in search excerpts.

- Old Spitalfields Market
- Petticoat Lane Market
- Pilgrim’s Way Market
- Deal Porter Square Market
- Street Food Market at St James’s Piccadilly
- Strutton Ground Market
- Tachbrook Street Market
- The Blue Market
- Alexandra Palace Farmers’ Market
- Brixton Village
- Broadway Market
- Camden Market
- Berwick Street Market
- Archway Market
- Balham Farmers' Market
- Brockley Market
- Crystal Palace Food Market
- Fulham Farmers' Market
- Hoxton Street Market
- Lloyd Park Saturday Market
- Columbia Road Flower Market
- East Street Market
- Food and Farmers Market at Beckenham Place Park

Cumulative 46 distinct title strings against 108 headline market listings; arithmetic difference 62. August remains P. Do not treat this as a count of verified unique records or exact dated instances. The French snippet references vinyl stalls but does not expose the full title in this pass; not counted.

- St James's Piccadilly: venue visitor page and operator support weekday food-market hours and bank-holiday closure. 30 August 2027 is the summer bank holiday; exclude that Monday under the published recurrence exception, subject to any later special announcement. https://www.sjp.org.uk/visit-us/ ; https://www.sjp.org.uk/street-food-market/ ; https://www.streetfoodish.com/ . The venue's TAP artisanal marketplace is a separate event with published dates only through December; no August 2027 dates verified. https://www.sjp.org.uk/whats-on/tap-at-piccadilly-artisanal-marketplace/ .
- Pilgrim's Way current Newham Council directory confirms daily trading; do not copy the five-day schedule in older risk assessment. https://www.newham.gov.uk/community-parks-leisure/newham-markets/2 .
- Correction to section 57: Roam's Carnival headline is 29–30 August, but its full description explicitly mentions the ticketed 28 August steel-band competition; not an omission from its prose. Preserve distinct event/session modelling, without claiming competitor absence.
- Camden Fringe: Roam labels 3–30 August 2027, but festival organiser homepage identifies 3–30 August as 2026 and confirms only the return in 2027. Do not publish the carried-over date range as confirmed. https://camdenfringe.com/ ; https://www.thecockpit.org.uk/camden .

Matrix unchanged: 17 P, 24 R, 1 N, 114 pending, 0 C; 42/156 investigated to some degree. No production data changed.

## 59. August market extraction — batch 3 (1 December 2026)

The Spanish monthly index dated 18 November (278 total events / 108 markets) directly exposes the first 24 additional titles below; the French indexed result explicitly exposes Catford and Chrisp Street. Sources: https://roamldn.com/es/eventos/agosto/ ; https://roamldn.com/fr/evenements/aout/ . The English snapshot dated 25 November also reports 278/108: https://roamldn.com/events/august/ . These are older snapshots than the 28 November Spanish result recorded in section 57 (319/108); market headline unchanged. Deduplicated against title-only blocks of sections 57–58.

- Beresford Square Market
- Blackheath Farmers' Market
- Brick Lane Market
- Chapel Market
- Chatsworth Road Market
- Greenwich Market
- Myddleton Road Market
- Ridley Road Sunday Collective
- Seven Sisters Market
- Church Street Market
- Exmouth Market
- Holcombe Market
- Ridley Road Market
- Roman Road Square Market
- Rupert Street Market
- Shepherd's Bush Market
- North Cross Road Market
- Notting Hill Farmers' Market
- Parliament Hill Farmers' Market
- Pimlico Road Farmers' Market
- Portobello Road Antiques Market
- South Kensington Farmers' Market
- West Hampstead Farmers' Market
- Wimbledon Farmers' Market
- Catford Market
- Chrisp Street Market

Cumulative 72 distinct title strings / 108 reported market records; arithmetic difference 36, not a verified missing-record count. August P. The indexed Spanish list presents generic recurrence rather than specific confirmed sessions. The Notting Hill & Portobello Market walking tour is excluded. Existing borough and schedule conflicts remain open; no new individual August market dates independently confirmed. Matrix unchanged: 17 P, 24 R, 1 N, 114 pending, 0 C; 42/156 investigated to some degree. Production data unchanged.

## 60. August market extraction — batch 4 and checkpoint (1 December 2026)

Direct August indexed results expose three additional title strings, deduplicated against sections 57–59. Sources: https://roamldn.com/events/august/ (Whitechapel), https://roamldn.com/es/eventos/agosto/ (Surrey Street), https://roamldn.com/fr/evenements/aout/ (Spitalfields Vinyl).

- Whitechapel Market
- Surrey Street Market
- Spitalfields Vinyl Market

Cumulative 75/108 title strings, arithmetic difference 33. Targeted Swiss Cottage and Watney searches returned rolling directory or adjacent month evidence rather than direct August cards. August remains P; no exact dated sessions verified. Carry unresolved difference forward rather than infer recurrence membership.

## 61. September market extraction — batch 1 (1 December 2026)

English snapshot dated 25 November reports 275 events / 108 markets. Direct English day-by-day results expose the first 19 titles below; Spanish and French indexed results expose the final five. Sources: https://roamldn.com/events/september/ ; https://roamldn.com/es/eventos/septiembre/ ; https://roamldn.com/fr/evenements/septembre/ .

- Acton Market
- Alfies Antiques Market
- Beresford Square Market
- Berwick Street Market
- Bloomsbury Lunch Farmers' Market
- Borough Market
- Brixton Village
- Camden Market
- Camden Passage Market
- Ridley Road Market
- Roman Road Square Market
- Romford Market
- Rupert Street Market
- Seven Sisters Market
- Archway Market
- Balham Farmers' Market
- Broadway Market
- Brockley Market
- Crystal Palace Food Market
- Notting Hill Farmers' Market
- Parliament Hill Farmers' Market
- Surrey Street Market
- Tachbrook Street Market
- Spitalfields Vinyl Market

September P at 24/108 title strings; arithmetic difference 84, not verified missing unique records. No individual recurring market dates independently confirmed. English comparator describes two headline festivals and one provisional date. Official London Design Festival homepage now explicitly confirms its 25th anniversary edition 18–26 September 2027: https://londondesignfestival.com/ ; https://londondesignfestival.com/about/ . City Hall confirms Black On The Square 4 September 2027, 12:00–18:00: https://www.london.gov.uk/events?type=all . Both dates primary-confirmed; separate programme/venue details pending. Classify festivals separately from market denominator. London Fashion Week comparator card remains provisional, no new primary date verified.

Matrix now 18 P, 24 R, 1 N, 113 pending, 0 C; 43/156 investigated to some degree. No production data changed.

## 62. September market extraction — batch 2 (1 December 2026)

The French indexed snapshot dated 18 November, Spanish indexed excerpt and English indexed excerpt agree with or corroborate the earlier 275 events / 108 markets headline. Direct named cards and snippets expose 28 additional market title strings, deduplicated against section 61. Sources: https://roamldn.com/fr/evenements/septembre/ ; https://roamldn.com/es/eventos/septiembre/ ; https://roamldn.com/events/september/ .

- Catford Market
- Maida Hill Market
- Maltby Street Market
- Myddleton Road Market
- Petticoat Lane Market
- Queen’s Sunday Market
- Chrisp Street Market
- Church Street Market
- Deal Porter Square Market
- Deptford Market
- East Street Market
- Exmouth Market
- Swiss Cottage Farmers' Market
- Ealing Farmers' Market
- Fulham Farmers' Market
- North Cross Road Market
- Pimlico Road Farmers' Market
- Wimbledon Farmers' Market
- Woodgrange Market
- High Street Kensington Farmers' Market
- Highbury Fields Farmers' Market
- Horniman Market
- Islington Farmers' Market
- Victoria Park Market
- Walthamstow Farmers' Market
- Walthamstow Sunday Market
- Wanstead Market
- Stepney City Farm Farmers Market

Cumulative 52 distinct titles / 108 headline market records; arithmetic difference 56. September P. These are comparator title memberships, not independently confirmed September dated sessions or unique event identities. Ealing temporary location, Maltby Street Friday seasonality and inaccurate geographic tags for Deptford, Catford and Walthamstow are previously recorded caveats. French indexed Pimlico Road text appears to include an adjacent West Hampstead venue description; do not transfer the Iverson Road address to Pimlico. No new primary schedule verification in this batch.

Separate provisional comparator festival cards: Totally Thames (1–30 September), Open House London (12–20 September), London Fashion Week (17–21 September) explicitly label 2027 dates unconfirmed and cite earlier editions. Retain leads only, not confirmed 2027 dates. https://roamldn.com/es/eventos/totally-thames/ ; https://roamldn.com/es/eventos/open-house-london/ ; https://roamldn.com/events/london-fashion-week/ .

Matrix unchanged: 18 P, 24 R, 1 N, 113 pending, 0 C. 43/156 cells investigated to some degree. No production data changed.

## 63. September market extraction — batch 3 (1 December 2026)

French indexed monthly page dated 18 November explicitly names the first five titles below; Spanish indexed monthly excerpts explicitly name the final five. The English page continues to report 275 events / 108 markets. Sources: https://roamldn.com/fr/evenements/septembre/ ; https://roamldn.com/es/eventos/septiembre/ ; https://roamldn.com/events/september/ . Deduplicated against title-only blocks in sections 61–62.

- Walthamstow Market
- Watney Market
- Whitechapel Market
- Whitecross Street Market
- Wood Street Indoor Market
- Greenwich Market
- Holcombe Market
- Portobello Green Vintage Market
- Portobello Road Antiques Market
- South Kensington Farmers' Market

Cumulative 62 distinct title strings / 108 reported market records; arithmetic difference 46. September remains P. This is not a verified count of missing unique records or independently confirmed dated market sessions. The French index places Friday 19:30 metadata beneath Wood Street Indoor Market, despite the prose identifying daytime Tue–Sat trading; Deptford Market similarly has Mon/Wed/Fri 11:00 metadata that conflicts with previously verified Wed/Fri/Sat recurrence. These may be displaced adjacent event metadata; preserve primary-source schedule decisions from sections 42 and 47 rather than interpreting the fields as definitive comparator schedules. Spanish excerpts do not expose exact recurrence hours for these entries. No additional primary schedule verification performed in this batch.

Matrix unchanged: 18 P, 24 R, 1 N, 113 pending, 0 C. 43/156 cells investigated to some degree. No production data changed.

## 64. September checkpoint and October extraction — batch 1 (1 December 2026)

September retains 62 recorded distinct titles against 108 headline market listings (46 arithmetic difference). Rechecked English monthly page dated 24 November (275 events / 108 markets) and Spanish page dated 28 November (328 events / 108 markets). The accessible day-by-day sections omit recurring cards; targeted searches for Walthamstow, Watney, Whitechapel, Greenwich and Holcombe returned other-month or rolling-directory evidence rather than additional September title membership. No increment and no claim of complete reconciliation. Sources: https://roamldn.com/events/september/ ; https://roamldn.com/es/eventos/septiembre/ .

The newer Spanish September snapshot explicitly lists D&D Fan Expo opening night and main show. The O2 and organiser confirm rescheduling from 2026 to 4–5 September 2027. Opening night at indigo at The O2 on 4 September at 19:00 and main show at The O2 on 5 September at 18:30 are separate ticketed sessions, confirmed by the official ticket partner. Classify as fan convention/entertainment, not market; do not count in market extraction. Sources: https://www.theo2.co.uk/events/detail/dd-fan-expo-london-opening-night ; https://www.dndfanexpo.com/ ; https://www.axs.com/uk/series/31758/dungeons-dragons-fan-expo-london-tickets .

October English indexed snapshot reports 332 total events / 108 markets; older Spanish snapshot reports 268 total events / 108 markets. Direct named cards in English, French and Spanish monthly search extracts expose the following 15 distinct market titles. Sources: https://roamldn.com/events/october/ ; https://roamldn.com/fr/evenements/octobre/ ; https://roamldn.com/es/eventos/octubre/ .

- Acton Market
- Alfies Antiques Market
- Barking Market
- Beresford Square Market
- Bermondsey Antiques Market
- Berwick Street Market
- Borough Market
- Brixton Village
- Bromley Charter Market
- Lewisham Market
- Lower Marsh Market
- Maida Hill Market
- Maltby Street Market
- Nag’s Head Indoor Market
- Old Spitalfields Market

October P at 15/108 title strings, arithmetic difference 93. No individual October dates independently verified. Chelsea History Festival comparator card explicitly labels 1–4 October 2027 as usual dates derived from 2026; retain provisional lead, not confirmed date: https://roamldn.com/events/chelsea-history-festival/ .

Matrix now 19 P, 24 R, 1 N, 112 pending, 0 C; 44/156 investigated to some degree. Production data unchanged.

## 65. September market extraction — batch 4 and checkpoint (1 December 2026)

The French indexed September page explicitly exposes Brick Lane, Columbia Road, Alexandra Palace and Blackheath; Spanish indexed excerpts expose Tufnell Park, Twickenham, West Green and West Hampstead; English indexed excerpts expose Bermondsey Antiques and The Blue Market. Sources: https://roamldn.com/fr/evenements/septembre/ ; https://roamldn.com/es/eventos/septiembre/ ; https://roamldn.com/events/september/ . Deduplicated against sections 61–63.

- Brick Lane Market
- Columbia Road Flower Market
- Alexandra Palace Farmers’ Market
- Blackheath Farmers' Market
- Tufnell Park Market
- Twickenham Farmers' Market
- West Green Market
- West Hampstead Farmers' Market
- The Blue Market
- Bermondsey Antiques Market

Cumulative 72/108 title strings, arithmetic difference 36. Count excludes October titles from the overlapping prior checkpoint. September remains P. The French live snapshot dated 28 November now reports 328 events / 108 markets / 6 festivals, versus the older English 24 November snapshot of 275 events / 108 markets / 2 festivals. The live accessible day-by-day text omits recurring cards even though older indexed excerpts expose them. Targeted searches for Barking, Lower Marsh, Stratford and Old Spitalfields did not return direct September cards in this pass; retain the gap, not a finding of omission. No individual September market sessions independently confirmed. Other categories remain incompletely audited.

## 66. October market extraction — batch 2 (1 December 2026)

English indexed monthly snapshot dated 28 November reports 332 total events / 108 markets / 3 festivals. Direct named cards in the English indexed results and Spanish October excerpts expose 22 title strings, of which 11 are additional to the 15 in section 64 (including the final three from Spanish): https://roamldn.com/events/october/ ; https://roamldn.com/es/eventos/octubre/ .

- Deal Porter Square Market
- Deptford Market
- East Street Market
- Roman Road Square Market
- Romford Market
- Rupert Street Market
- Seven Sisters Market
- Shepherd's Bush Market
- Stratford Indoor Market
- Tufnell Park Market
- Twickenham Farmers' Market

October P at 26/108 cumulative title strings; arithmetic difference 82, not verified missing identities. The accessible opened English page still gives the headline count but omits recurring market cards. Chelsea History Festival is shown as 1–4 October with usual dates, not confirmed; retain as provisional. MCM London Comic Con appears in the day grid 24–26 October, requiring reconciliation against existing organiser-backed research before importing. Do not infer dates from the day grid alone. No exact recurring sessions independently verified in this batch.

Matrix now 19 P, 24 R, 1 N, 112 pending, 0 C; 44/156 investigated to some degree. Production event data unchanged.

## 67. October market extraction — batch 3 (1 December 2026)

English indexed October snapshot dated 28 November (332 total events / 108 markets) explicitly names the first 35 market titles below in its 1–3 October excerpts; the Spanish indexed Saturday 2 October excerpt explicitly names Crystal Palace. Sources: https://roamldn.com/events/october/ ; https://roamldn.com/es/eventos/octubre/ . Deduplicated exclusively against October title blocks in sections 64 and 66 (26 distinct titles), not the intervening September section.

- Camden Market
- Catford Market
- Petticoat Lane Street Food, Wentworth Street
- Pilgrim’s Way Market
- Queen’s Square Market
- Ridley Road Market
- Archway Market
- Balham Farmers' Market
- Broadway Market
- Brockley Market
- Camden Passage Market
- West Green Market
- West Hampstead Farmers' Market
- Wimbledon Farmers' Market
- Woodgrange Market
- Alexandra Palace Farmers’ Market
- Blackheath Farmers' Market
- Brick Lane Market
- Chatsworth Road Market
- Columbia Road Flower Market
- Food and Farmers Market at Beckenham Place Park
- High Street Kensington Farmers' Market
- Highbury Fields Farmers' Market
- Horniman Market
- Islington Farmers' Market
- Marylebone Farmers' Market
- Myddleton Road Market
- Petticoat Lane Market
- Queen’s Sunday Market
- Queens Park Farmers' Market
- Ridley Road Sunday Collective
- Victoria Park Market
- Walthamstow Farmers' Market
- Walthamstow Sunday Market
- Wanstead Market
- Crystal Palace Food Market

Cumulative 62 distinct title strings / 108 headline market listings; arithmetic difference 46, not verified missing unique records. October remains P. The opened English page's find tool does not expose recurring West Green and Petticoat Lane Street Food cards, although indexed excerpts name them. Preserve distinction between indexed and live accessible text. No individually dated recurring October sessions independently confirmed. Existing geographic and seasonal trading caveats apply.

- MCM London Comic Con: official organiser FAQ explicitly confirms 24–26 October 2027 at ExCeL London, Newham, alongside 28–30 May 2027. This corroborates earlier research and resolves section 66's date verification requirement. Classify as fan convention with retail exhibitors, not conventional market. https://www.mcmcomiccon.com/london/en-us/help/faqs.html .
- The Whisky Show: organiser and ticket seller explicitly confirm 1–3 October 2027, Old Billingsgate, City of London; public specialist whisky festival/exhibition rather than conventional market. French October index names it; do not include in market title count without explicit category evidence. https://roamldn.com/fr/evenements/octobre/ ; https://whiskyshow.com/london/ ; https://www.thewhiskyexchange.com/events/16729/whisky-show .
- November and December 2027 preliminary retrieval: direct monthly URLs https://roamldn.com/events/november/ and https://roamldn.com/events/december/ currently explicitly identify 2026, with snapshots dated 22 and 28 November respectively. No 2027 denominator inferred. Mark both N (no target-year inventory located via standard monthly URL), not complete or zero events. Further targeted search for year-specific routes and dated events remains necessary.

Matrix now 19 P, 24 R, 3 N, 110 pending, 0 C; 46/156 investigated to some degree. Production data unchanged.

## 68. October market extraction — batch 4 and winter retrieval follow-up (1 December 2026)

Spanish indexed October snapshot explicitly dated 18 November 2026 reports 268 total events and 108 markets for October 2027. Its 1–3 October day-by-day results directly name the following 33 additional titles after deduplication against October title blocks in sections 64, 66 and 67. Source: https://roamldn.com/es/eventos/octubre/ . The newer English snapshot still reports 332 total events and the same 108 market denominator: https://roamldn.com/events/october/ .

- Chapel Market
- Chrisp Street Market
- Church Street Market
- Enfield Market
- Exmouth Market
- Greenwich Market
- Portobello Road Market
- Queen’s Market
- Spitalfields Vinyl Market
- Stratford Outdoor Market
- Street Food Market at St James’s Piccadilly
- Strutton Ground Market
- Surrey Street Market
- Tachbrook Street Market
- Walthamstow Market
- Watney Market
- Whitechapel Market
- Whitecross Street Market
- Wood Street Indoor Market
- Lloyd Park Saturday Market
- Lymington Avenue Market
- North Cross Road Market
- Notting Hill Farmers' Market
- Parliament Hill Farmers' Market
- Pimlico Road Farmers' Market
- Portobello Green Vintage Market
- Portobello Road Antiques Market
- Roman Road Market
- South Kensington Farmers' Market
- Stepney City Farm Farmers Market
- Stoke Newington Farmers' Market
- Telegraph Hill Market
- Stroud Green Market

Cumulative 95 distinct title strings / 108 headline market listings; arithmetic difference 13. October P. The older Spanish snapshot labels these as recurring events; no individually dated market sessions independently verified. Exclude the Notting Hill & Portobello Market walking tour. Stratford Outdoor Market/The Grove Market potential alias remains unresolved. The indexed French excerpt corroborates some recurring trading information but no additional distinct titles were extracted from it in this pass: https://roamldn.com/fr/evenements/octobre/ .

November/December retrieval follow-up: exact-target-year site searches for market listings in November 2027 and December 2027 returned no results. Attempts to access https://roamldn.com/events/november/?year=2027 and https://roamldn.com/events/december/?year=2027 failed in the accessible web retrieval tool; these are attempted parameter variants, not verified supported routes. Spanish November page explicitly displays November 2026: https://roamldn.com/es/eventos/noviembre/ . The comparator's seasonal Christmas guide explicitly covers 2026–27 winter, not the late-2027 Christmas season: https://roamldn.com/london-christmas-markets-and-winter-events/ . Retain N for both months, no 2027 denominator or absence of events inferred. Do not migrate 2026 Christmas listings into 2027. All 12 Roam month cells have now received investigation, none fully reconciled. Matrix unchanged: 19 P, 24 R, 3 N, 110 pending, 0 C; 46/156 investigated to some degree. No production data changed.

## 69. Stallday directory extraction — batch 1 (1 December 2026)

Source: https://stallday.co.uk/markets (retrieved 1 December; crawl labelled yesterday). Directory header reports 441 market records across 230 areas, 60 with traders out today. The map inventory at https://stallday.co.uk/explore corroborates the mixed venue/series structure. This is a rolling directory, not 441 confirmed 2027 dated events. Extracted the first four area groups in displayed order, 35 titles (Spitalfields 10, Brick Lane 9, Angel 8, Chelsea 8). Names are recorded for identity comparison, not copied descriptions.

### Spitalfields

- Old Spitalfields Antiques Market
- Old Spitalfields Market
- Old Spitalfields Vinyl Market
- Spitalfields Arts Market
- Spitalfields Saturday Style Market
- Spitalfields Street Food Kiosks (Lamb Street)
- Spitalfields Traders Market
- The Kitchens at Old Spitalfields Market
- Urban Makers at Old Spitalfields Market
- Urban Makers Wednesdays

### Brick Lane

- Artisan
- Backyard Market
- Brick Lane Market
- Brick Lane Vintage Market
- Ely's Yard Food Trucks
- Provisions
- Rinse Showrooms
- The Tea Rooms
- Upmarket

### Angel

- Angel Central Market
- Camden Passage Market
- Chapel Market
- Charlton Place Market
- Good Housekeeping Live with Country Living Christmas Market
- Islington Farmers' Market
- Islington Square’s Saturday Market
- Pierrepont Arcade Market

### Chelsea

- ABA Chelsea Rare Book Fair
- Chelsea Art Market
- Chelsea Physic Garden Christmas Fair
- Chelsea Winter Village
- Duke of York Square Food Market
- Handmade Chelsea - The Contemporary Craft & Design Fair
- London Antique & Vintage Textile Fair
- The Chelsea Vintage Furniture & Flea Market

Exact title substring check against benchmark document as fetched for this pass: 14 hits, 21 no-hits. This is not production database matching; generic short titles can create false positives and aliases false negatives. No-hit leads: Spitalfields Arts Market; Spitalfields Saturday Style Market; Spitalfields Street Food Kiosks (Lamb Street); Spitalfields Traders Market; The Kitchens at Old Spitalfields Market; Urban Makers at Old Spitalfields Market; Backyard Market; Ely's Yard Food Trucks; Provisions; Rinse Showrooms; The Tea Rooms; Upmarket; Angel Central Market; Charlton Place Market; Good Housekeeping Live with Country Living Christmas Market; Islington Square’s Saturday Market; Pierrepont Arcade Market; Chelsea Physic Garden Christmas Fair; Chelsea Winter Village; Handmade Chelsea - The Contemporary Craft & Design Fair; The Chelsea Vintage Furniture & Flea Market. All titles still require identity and schedule reconciliation.

Primary checks:
- London Antique & Vintage Textile Fair: Textile Society confirms Sunday 17 October 2027, 10:00–16:30, Chelsea Old Town Hall, London. Stallday dated record agrees. https://www.textilesociety.org.uk/event/london-antique-vintage-textile-fair-2 ; https://stallday.co.uk/markets/london-antique-vintage-textile-fair .
- Truman Brewery's operator directory confirms Artisan, Backyard Market, Upmarket, Provisions, Rinse Showrooms, The Tea Rooms and Brick Lane Vintage Market as differentiated offerings. Backyard and Rinse are weekend operations; Upmarket's operator page says seven days, while Visit London distinguishes its weekend craft/retail edition. Separate food hall, retail formats and individual market series rather than creating duplicate venue events. https://www.trumanbrewery.com/web/markets.pl ; https://www.trumanbrewery.com/web/markets.pl?wtID=15 ; https://www.trumanbrewery.com/web/markets.pl?wtID=1864 ; https://www.trumanbrewery.com/web/markets.pl?wtID=17 ; https://www.visitlondon.com/blog/brick-lane-market-guide . No exact 2027 recurring sessions established.
- Islington Council treats Pierrepoint Arcade, Charlton Place and Camden Passage as constituent areas of Camden Passage Market; Stallday lists them separately. Keep parent/child geography and avoid counting these as three independent series without distinct programme evidence. Islington Square's Saturday market has a separate venue/operator visitor page. https://www.islington.gov.uk/business/markets/market-information-for-customers ; https://www.islingtonsquare.com/market-in-islington .
- Stallday's status labels (no dates listed, next dates not announced, trading today) are not evidence that a 2027 series is confirmed or cancelled. Existing dated 2026 entries are not automatically projected to 2027.

Directory checkpoint: 35/441 titles extracted, arithmetic gap 406. Next area group: Peckham. Stallday January remains P; October also P from the directly dated textile fair. Other months remain pending until inventory/dated evidence is assigned. Matrix: 20 P, 24 R, 3 N, 109 pending, 0 C; 47/156 investigated to some degree. Production calendar unchanged.

## 70. Stallday directory extraction — batch 2 (1 December 2026)

Direct directory records https://stallday.co.uk/markets (retrieved 1 December, lines 27–50 in accessible snapshot) show 41 additional names across six area groups. The source reports 441 records, 230 areas, 53 trading today (volatile). This recovers the interrupted prior research turn; all names rechecked before committing.

### Peckham

- Atwell Road
- Choumert Road
- Elm Grove (Blenheim Grove)
- Independent Ceramics Market
- Moncrieff Place
- Parkstone Road
- Peckham Carboot
- Satanic Flea Market

### Walthamstow

- CRATE St James Street
- Lloyd Park Market
- Walthamstow Farmers' Market
- Walthamstow Flea Market
- Walthamstow Market
- Walthamstow Saturday Social
- Walthamstow Sunday Social
- Wood Street Indoor Market

### King's Cross

- Canopy Market
- Crafty Fox Christmas Market - King's Cross
- Lower Stable Street Market
- Mexican Christmas Market
- Real Food Market, King's Cross
- Shōtengai pan-Asian Market
- Welsh Autumn Market

### Camden Town

- BOXPARK Camden
- Camden Market
- Camden Vintage Market
- Hawley Wharf
- Inverness Street Market
- Plender Street Market

### Chiswick

- Chiswick Car Boot Sale
- Chiswick Cheese Market
- Chiswick Flower Market
- Chiswick High Road Antique and Vintage Market
- Duck Pond Market @ Chiswick House & Gardens
- Food St

### Kensington

- Frock Me! Vintage Fair
- High Street Kensington Farmers' Market
- Open Art Market (Kensington)
- The Big Kensington Vintage Flea Market
- The Kensington Botanical Market
- The London International Antique Doll, Bear & Toy Fair

Benchmark substring check: 21 matches, 20 no-hits. Candidate gaps: Elm Grove (Blenheim Grove); Satanic Flea Market; CRATE St James Street; Walthamstow Saturday Social; Crafty Fox Christmas Market - King's Cross; Mexican Christmas Market; Real Food Market, King's Cross; Shōtengai pan-Asian Market; Welsh Autumn Market; BOXPARK Camden; Camden Vintage Market; Inverness Street Market; Plender Street Market; Chiswick High Road Antique and Vintage Market; Duck Pond Market @ Chiswick House & Gardens; Frock Me! Vintage Fair; Open Art Market (Kensington); The Big Kensington Vintage Flea Market; The Kensington Botanical Market; The London International Antique Doll, Bear & Toy Fair. Neither match nor no-hit proves identity or production coverage. Directory cumulative 76/441.

- London International Antique Doll, Bear & Toy Fair: organiser ticket page confirms 10 October 2027, Kensington Town Hall, public admission from 10:30, premium early entry from 08:30 and 09:30, event ends 15:00. Event metadata starts 08:00 but admission options differ. Stallday has no next dates listed. https://antiquedollbearandtoyfair.com/tickets/london-international-antique-doll-bear-and-toy-fair-2027/ ; https://stallday.co.uk/markets/the-london-international-antique-doll-bear-toy-fair .
- Walthamstow Saturday Social: official visitor homepage confirms every Saturday 11:00–17:00 in Town Square; trader page states 11:00–18:00. Keep public-facing hours preferred, conflict retained. Separate from traditional street market and Sunday Social. https://walthamstowsundaysocial.com/ ; https://walthamstowsundaysocial.com/become-a-trader/ .
- Food St: Hounslow pending street trading application lists representation deadline 7 December 2026; no licence approval inferred from application. https://www.hounslow.gov.uk/street-market-trading-licensing/pending-street-trading-applications .
- Peckham's five street-location records may be components of a larger market network, not distinct scheduled public events. Retain identity review. Seasonal listings without new dates not automatically repeated in 2027.

## 71. Stallday directory extraction — batch 3 (1 December 2026)

Direct directory records https://stallday.co.uk/markets (lines 51–92 in accessible snapshot) show 41 additional names across nine area groups.

### Brixton

- Black Culture Market
- Brixton Farmers' Market
- Brixton Market
- Brixton Village
- Pop Brixton

### Catford

- Catford Centre covered market
- Catford Food Market
- Catford Market
- Mountsfield Park Market
- So Last Century Vintage Fair, Catford

### Deptford

- Cockpit Open Studios Deptford
- Deptford Market
- DMY Saturday Market
- DMY Sunday Market
- Douglas Way Market

### Fulham

- Fulham Palace Christmas Fair
- North End Road Christmas Market
- North End Road Market
- North End Road Summer Festival
- Riverside Market at Fulham Pier

### Victoria

- Adams Antiques Fair
- Cardinal Place Market
- Market Halls Victoria
- Market Place Food Hall Victoria
- Strutton Ground Market

### Bermondsey

- Bermondsey Antique Market
- Maltby Street Market
- Spa Terminus
- The Blue Market

### Clapham

- Clapham Makers Market
- Clapham Vintage & Flea
- The Common Market
- Venn Street Market

### Hammersmith

- Hammersmith Food Market
- Hammersmith Summer Street Fest
- Wednesday Mixed Market
- World Food Market

### Highgate

- Courtyard Market N6
- Duck Pond Market Highgate
- Handmade In Highgate
- The Highgate Vintage Furniture & Flea

Benchmark substring check: 19 matches, 22 no-hits. Candidate gaps: Black Culture Market; Pop Brixton; Catford Food Market; Mountsfield Park Market; So Last Century Vintage Fair, Catford; DMY Saturday Market; DMY Sunday Market; Fulham Palace Christmas Fair; North End Road Christmas Market; Riverside Market at Fulham Pier; Cardinal Place Market; Market Halls Victoria; Market Place Food Hall Victoria; Spa Terminus; The Common Market; Hammersmith Food Market; Hammersmith Summer Street Fest; Wednesday Mixed Market; World Food Market; Courtyard Market N6; Duck Pond Market Highgate; The Highgate Vintage Furniture & Flea. Treat as title-level search only. Distinguish food halls, separate programmes, retail venues and constituent street locations before importing.

- Handmade In Highgate: organiser confirms 23–25 April, 19–21 November and 26–28 November 2027, at Highgate Literary and Scientific Institution, 11 South Grove N6 6BS. For each edition Friday 17:00–20:00, Saturday 10:00–18:00, Sunday 11:00–17:00. Stallday dated record agrees. No listed traders does not imply event cancellation. https://hand-made-in-highgate.com/future-fairs-and-application-details/ ; https://stallday.co.uk/markets/handmade-in-highgate .
- Cockpit Open Studios Deptford: organiser's current listing confirms winter 2026 dates only; no 2027 open-studios dates found in this pass. Retain recurring seasonal lead, not projected date. https://cockpitstudios.org/open-studios/ ; https://cockpitstudios.org/open-studios-faq/ .
- Further identity/schedule checks pending for remaining records. No new exact 2027 dates inferred from generic recurrence.

Cumulative Stallday directory 117/441 records, arithmetic gap 324. Next area Holloway. Stallday January, April, October and November P; other cells pending. Matrix: 22 P, 24 R, 3 N, 107 pending, 0 C; 49/156 investigated to some degree. No production event data changed.

## 72. Stallday directory extraction — batch 4 (1 December 2026)

Direct directory snapshot https://stallday.co.uk/markets lines 93–227, 441 records across 230 areas, lists 86 further directory records across 27 area groups. Record order verified by consecutive listing link numbers 144–255 (including area links); no claim of event-date completeness. Names only for audit comparison. 

### Holloway

- Nags Head Indoor Market
- Nag's Head Open-Air Weekend Market
- Nag's Head Open-Air Weekend Market (Sunday car boot)
- The Junction Market

### Marylebone

- 55 Baker Street Food Market
- Marylebone Farmers' Market
- Summer in the Square
- Swedish Church Christmas Fair

### Pimlico

- Capital Antique Market Pimlico
- Capital Carboot Sale Pimlico
- Pimlico Road Farmers' Market
- Tachbrook Street Market

### Poplar

- Aberfeldy Village Market
- Billingsgate Market
- Chrisp Street Market
- Cotall Street Market

### Stoke Newington

- Princess May Car Boot Sale
- Stoke Newington Farmers' Market
- Stoke Newington Makers Market
- The Assembly Market

### Balham

- Balham Car Boot Sale
- Balham Farmers' Market
- Hildreth Street Market

### Battersea

- Battersea Boot
- Battersea High Street Market
- Northcote Road Market

### Bloomsbury

- Bloomsbury Lunch Farmers' Market
- Card Market London
- Clerkenwell Vintage Fashion Fair

### Canada Water

- Corner Corner
- Deal Porter Square
- Salad Days Market at Corner Corner

### Canary Wharf

- Canary Wharf Lunch Market
- Market Halls Canary Wharf
- Mercato Metropolitano Wood Wharf

### Colliers Wood

- Abbey Mills Market
- Merton Abbey Mills Night Market
- Vintage Market

### Dalston

- Kingsland Market
- Ridley Road Market
- Ridley Road Sunday Collective

### Gospel Oak

- Bootyfull Car Boot
- Parliament Hill Farmers' Market
- Queen's Crescent Market

### Greenwich

- Cutty Sark Street Food Market
- Greenwich Market
- Greenwich Market Antiques & Collectables Market

### Hackney Wick

- Hackney Bridge Kitchens
- Weekend Flea Market (Hackney Bridge)
- Wick Wonderland

### Leadenhall

- SoLo Craft Fair at Leadenhall Market
- The Vintage Furniture & Flea Market at Leadenhall
- T&T Street Food Market at The Leadenhall Building

### Mayfair

- Grays Antique Market
- Mayfair Christmas Market
- Mercato Mayfair

### Notting Hill

- Notting Hill Farmers' Market
- Open Art Market (Portobello)
- Portobello Road Market

### Shoreditch

- A TOAST Festive Market
- BOXPARK Shoreditch
- Shoreditch Street Food Market (Urban Food Fest)

### St Paul's

- International Food Market Paternoster Square
- Market Place St Pauls
- Paternoster Square Christmas Market

### Stratford

- Stratford Indoor Market
- Stratford Outdoor Market
- The Grove Market

### Sutton

- Sutton Craft and Farmers Market
- Sutton Market
- The Northend Market

### Upton Park

- Queen’s Market
- Queens Square Market
- Queen’s Sunday Market

### Wandsworth Town

- Ram Quarter Farmers' Market
- Southside Shopping Centre market
- Wandsworth New Acres Duck Pond Market

### Wembley Park

- BOXPARK Wembley
- London Antiques & Vintage Market at Wembley Park
- Wembley Park Market

### Wimbledon

- Hartfield Market
- Monthly Market On The Piazza
- Wimbledon Christmas Market

### Woolwich

- Beresford Square Market
- Dial Arch Street Food Pop-ups
- Royal Arsenal Producers Market

Benchmark substring check: 41 matches, 45 no-hits. Candidate gaps: Nags Head Indoor Market; Nag's Head Open-Air Weekend Market; Nag's Head Open-Air Weekend Market (Sunday car boot); The Junction Market; 55 Baker Street Food Market; Summer in the Square; Capital Antique Market Pimlico; Aberfeldy Village Market; Cotall Street Market; Stoke Newington Makers Market; The Assembly Market; Balham Car Boot Sale; Card Market London; Clerkenwell Vintage Fashion Fair; Salad Days Market at Corner Corner; Canary Wharf Lunch Market; Market Halls Canary Wharf; Mercato Metropolitano Wood Wharf; Abbey Mills Market; Merton Abbey Mills Night Market; Greenwich Market Antiques & Collectables Market; Hackney Bridge Kitchens; Weekend Flea Market (Hackney Bridge); Wick Wonderland; SoLo Craft Fair at Leadenhall Market; The Vintage Furniture & Flea Market at Leadenhall; T&T Street Food Market at The Leadenhall Building; Grays Antique Market; Mayfair Christmas Market; Mercato Mayfair; Open Art Market (Portobello); A TOAST Festive Market; BOXPARK Shoreditch; Shoreditch Street Food Market (Urban Food Fest); International Food Market Paternoster Square; Market Place St Pauls; Paternoster Square Christmas Market; Sutton Craft and Farmers Market; The Northend Market; Southside Shopping Centre market; Wandsworth New Acres Duck Pond Market; London Antiques & Vintage Market at Wembley Park; Hartfield Market; Monthly Market On The Piazza; Wimbledon Christmas Market. These are title-level leads, not verified missing production events. Generic titles can give false hits; aliases can give false misses.

Primary-source checks:
- Card Market London: organiser's calendar explicitly lists 21 February and 31 October 2027 at Royal National Hotel, Bloomsbury, Camden, both starting 10:00. February ticket listing states 10:00–16:00; October closing time not independently checked. Trading-card collectors' fair; distinct from other card-show brands. Organiser's calendar also lists non-London locations; July 10 is Loughborough, not London. https://cardmarketevents.com/ ; https://cardmarketevents.com/page/2/ ; https://cardmarketevents.com/event/london-4/ ; https://www.eventbrite.co.uk/e/london-card-market-february-2027-tickets-2005147926425 . Stallday currently displays next 6 December 2026; 2027 editions sourced directly from organiser.
- Wembley Park Antiques & Vintage Market: organiser confirms 4 April 2027, corroborating existing benchmark and Stallday's dated record. Venue page confirms Canada Lane off First Way, Brent; Stallday lists Atlantic Crescent, off First Way, so preserve entrance/address distinction. https://wembleyantiquesmarket.com/ ; https://wembleypark.com/whats-on/wembley-park-antiques-vintage-market/ ; https://stallday.co.uk/markets/london-antiques-vintage-market-at-wembley-park .
- Salad Days Sample Sale at Corner Corner, 30–31 January 2027: organiser and Stallday agree; previously recorded, not a new event. https://saladdaysmarket.co.uk/events-salad-days-market-south-london ; https://stallday.co.uk/markets/salad-days-market-at-corner-corner .
- Capital Antique Market Pimlico: operator publishes first and third Saturdays 10:00–15:00 (free visitor entry), but upcoming dates section is empty. Keep separate from Capital Carboot's second-hand sale, with projected dates not confirmed. https://www.capitalantiquemarket.com/ ; https://www.capitalcarboot.com/about .
- Separate food halls, parent venues and individual fair editions; Stratford Outdoor Market and The Grove Market share a location and remain possible aliases; Billingsgate is trade-access rather than ordinary public retail. Remaining recurrence/status verification outstanding.

Directory cumulative 203/441 records, arithmetic gap 238. Next area Abbey Wood. February advances to P based on directly verified Card Market edition linked to directory series. Matrix: 23 P, 24 R, 3 N, 106 pending, 0 C; 50/156 investigated to some degree. Production calendar unchanged.

## 73. Stallday directory extraction — batch 5 (1 December 2026)

Directory https://stallday.co.uk/markets, accessible snapshot lines 228–346, reports 441 records / 230 areas. Extracted 44 further directory records across 22 areas, in displayed order. Record names only; not confirmed event instances.

### Abbey Wood

- Lesnes Abbey Christmas Market
- Lesnes Abbey Farmers Market

### Acton

- Acton Market
- Your Acton Maker's Market

### Aldgate

- Petticoat Lane Market
- Petticoat Lane Street Food

### Barking

- Barking Market
- Barking’s Street Food Market

### Battersea Power Station

- River Walk Market
- Salad Days Christmas Market

### Beckenham Place Park

- Beckenham Place Park Market
- So Last Century Vintage Market at the Mansion

### Bethnal Green

- Bethnal Green Market
- Columbia Road Flower Market

### Bexley

- Hall Place Bexley Farmers Market
- Hall Place Bexley Saturday Farmers Market

### Bexleyheath

- Bexleyheath Christmas Market
- Bexleyheath Night Market

### Brentham

- Trash & Treasure Market at The Brentham Club
- Trash & Treasure Street Food Night Market

### Charlton

- Charlton House Christmas Market
- Horn Fair at Charlton House

### Covent Garden

- East Colonnade Market
- The Apple Market

### Croydon town centre

- North End
- Surrey Street Market

### Enfield Town

- Enfield Market
- Enfield Vegan Market

### Euston

- Crafty Fox Market at The British Library
- Real Food Market, Euston Station

### Harrow

- Greenhill Place Market Harrow
- Market Place Harrow

### Herne Hill

- Friends of Brockwell Park Car Boot Sale
- Herne Hill Market

### Ilford

- Ilford High Road Market
- Maison Noor

### Kidbrooke

- Kidbrooke Village Street Food Pop-ups
- Kidbrooke Village Sunday Market

### Kingston

- Kingston Ancient Market
- Kingston Christmas Market

### Leicester Square

- Christmas in Leicester Square
- Market Place Food Hall Leicester Square

### Lewisham

- Lewisham Market
- Wakuda Market

Benchmark substring check: 24 matches, 20 no-hits. Candidate gaps: Lesnes Abbey Christmas Market; Lesnes Abbey Farmers Market; Barking’s Street Food Market; River Walk Market; Salad Days Christmas Market; Beckenham Place Park Market; So Last Century Vintage Market at the Mansion; Trash & Treasure Market at The Brentham Club; Charlton House Christmas Market; Horn Fair at Charlton House; East Colonnade Market; The Apple Market; Enfield Vegan Market; Crafty Fox Market at The British Library; Real Food Market, Euston Station; Greenhill Place Market Harrow; Friends of Brockwell Park Car Boot Sale; Maison Noor; Christmas in Leicester Square; Market Place Food Hall Leicester Square. Generic names, aliases and food-hall records require identity and scope checks. Directory record counts are not unique event counts.

Primary checks:
- Brentham Club: T&T operator homepage explicitly confirms Friday night markets returning in 2027, at 38A Meadvale Road W5 1NP, and gives second-Friday recurrence 17:00–21:00. No individual 2027 dates announced. Older separate page advertises a last-Sunday vintage/artisan market; do not assume this is the same programme or still active in 2027. https://www.tandtmarkets.com/ ; https://www.tandtmarkets.com/home .
- So Last Century: organiser's trader calendar explicitly lists Beckenham Place Mansion on 29 March, 3 May, 31 May, 18 July and 30 August 2027; applications not yet open, visitor hours not published there. Previously recorded dates corroborated; distinguish trader-facing planned dates from individual public admission details. Its public events page includes a malformed December 2026–2027 range; trader calendar clarifies the 12–13 December edition is 2026 only. https://www.solastcenturyfair.co.uk/traders ; https://www.solastcenturyfair.co.uk/next-events/ .
- Hall Place: dedicated market page and venue homepage specify first Sunday and third Saturday; general opening-times page specifies second Saturday. January 3 and February 7 individually published 10:00–14:00, already recorded; no March instance obtained. Keep Saturday conflict open. https://www.hallplace.org.uk/farmers-market/ ; https://www.hallplace.org.uk/ ; https://www.hallplace.org.uk/opening-times/ ; https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-02-07/ .
- Enfield Vegan Market: Stallday next dates unannounced, organiser's Enfield trader page references 2023; current organiser calendar does not list Enfield. Retain historic lead, not a confirmed annual 2027 edition. https://stallday.co.uk/markets/enfield-vegan-market ; https://www.veganmarkets.co.uk/enfield-traders ; https://www.veganmarkets.co.uk/calendar .
- Supplemental discoveries (not established Stallday records, separate organiser): Vegan Events UK confirms Walthamstow 4 April 2027 12:00–18:00, Big Penny Social, E17 6AL, and Kingston 18 September 2027 10:30–16:30, Tolworth Recreation Centre, KT6 7LQ. Vegan Society's Walthamstow hours conflict (10:30–16:30); prefer organiser visitor page, retain discrepancy. These events are distinct from Vegan Market Co's Enfield series. https://www.veganeventsuk.co.uk/cus-events/london-vegan-festival-walthemstow ; https://www.veganeventsuk.co.uk/cus-events/london-vegan-festival-kingston ; https://www.vegansociety.com/news/events/london-walthamstow-vegan-festival .

Directory cumulative 247/441; arithmetic gap 194. Next area Leyton. March, May, July and August Stallday cells advance to P on directory-linked So Last Century planned dates, not fully verified sessions. September vegan festival is supplemental and does not change Stallday cell status. Matrix: 27 P, 24 R, 3 N, 102 pending, 0 C; 54/156 investigated to some degree. Production calendar unchanged.

## 74. Stallday directory extraction — batch 6 (1 December 2026)

Directory https://stallday.co.uk/markets, accessible snapshot lines 348–520, reports 441 records / 230 areas. Extracted 64 directory rows across 32 area groups in displayed order. This counts directory rows, including repeated identities from earlier areas; not unique market series or confirmed event instances.

### Leyton

- Leyton Carboot
- New Spitalfields Market

### Lisson Grove

- Alfies Antique Market
- Church Street Market

### London Bridge

- Borough Market
- Vinegar Yard

### London Fields

- Broadway Market
- Netil Market

### Mile End

- The East London Vintage Furniture & Flea Market
- Urban Makers Christmas Market

### Morden

- Abbotsbury Road Market
- Young Makers' Christmas Market

### Muswell Hill

- Muswell Hill Creatives Fairs
- Muswell Hill Market

### Nine Elms

- New Covent Garden Flower Market
- Nine Elms Market and Boot Sale

### Orpington

- Orpington Market
- Walnuts Craft Market

### Paddington

- Market Halls Paddington
- Merchant Square Food Market

### Primrose Hill

- Primrose Hill Food Market
- The Camden Vintage Furniture & Flea Market

### Queen's Park

- Queens Park Farmers' Market
- Salusbury Sunday Market

### Raynes Park

- Antique Fair
- Raynes Park Car Boot Sale

### Richmond

- Richmond Craft Fair
- Richmond Duck Pond Market

### Romford

- Romford Market
- Romford Shopping Hall

### Rotherhithe

- Joulumyyjäiset // Christmas Fair (Finnish Church in London)
- Julebasar (Norwegian Church in London)

### Seven Dials

- Earlham Street Market
- Seven Dials Market

### Soho

- Berwick Street Market
- Rupert Street Market

### Swiss Cottage

- Swiss Cottage Farmers' Market
- Swiss Cottage Market

### Sydenham

- Sydenham Car Boot Sale
- Sydenham Night Market

### Tottenham

- Tottenham Car Boot Sale
- Tottenham Green Market

### Trafalgar Square

- Christmas in Trafalgar Square
- St Martin in the Fields Market

### Uxbridge

- Pavilions Market Square, Uxbridge
- Uxbridge Markets

### Vauxhall

- Market Place Vauxhall
- Metropolis Vauxhall

### Wanstead

- STAAR Market
- Wanstead Market

### Wapping

- Go East Vintage Flea at Wapping Power Station
- Wapping Market

### Waterloo

- Lower Marsh Market
- Westminster Bridge Lunch Farmers' Market

### West Green / Tottenham

- No Car Boot Sale
- West Green Market

### West Hampstead

- West Hampstead Christmas Market
- West Hampstead Farmers' Market

### White City

- KERB White City
- Wood Lane Food Market

### Wimbledon Village

- Christmas in the Village
- Wimbledon Village farmers market

### Wood Green

- The Mall Wood Green Market Hall
- Wood Green Saturday Market

Benchmark substring check: 31 matches, 33 no-hits. Candidate gaps: Leyton Carboot; Vinegar Yard; The East London Vintage Furniture & Flea Market; Urban Makers Christmas Market; Young Makers' Christmas Market; Muswell Hill Creatives Fairs; New Covent Garden Flower Market; Walnuts Craft Market; Market Halls Paddington; Merchant Square Food Market; The Camden Vintage Furniture & Flea Market; Antique Fair; Romford Shopping Hall; Joulumyyjäiset // Christmas Fair (Finnish Church in London); Julebasar (Norwegian Church in London); Earlham Street Market; Seven Dials Market; Sydenham Night Market; Tottenham Car Boot Sale; Christmas in Trafalgar Square; St Martin in the Fields Market; Pavilions Market Square, Uxbridge; Market Place Vauxhall; Metropolis Vauxhall; STAAR Market; Go East Vintage Flea at Wapping Power Station; Wapping Market; No Car Boot Sale; West Hampstead Christmas Market; KERB White City; Christmas in the Village; Wimbledon Village farmers market; Wood Green Saturday Market. Generic titles (e.g. Antique Fair) can produce false matches; aliases can produce false misses. Berwick Street and Borough Market are repeated directory identities from earlier comparators/areas; deduplicate by market identity before production import. No Car Boot Sale is the literal directory title, not a closure notification inferred by the audit. Wholesale and permanent food-hall entries require scope review.

Primary and secondary verification:
- Richmond Craft Fair: organiser confirms 8 May 2027, 10:00–17:00, Grand Marquee on Richmond Green; explicitly part of Richmond May Fair, which runs concurrently. Previously documented dates corroborated. Model parent event and associated craft programme, avoid double counting. https://www.richmondcraftfair.co.uk/about ; https://www.richmondcraftfair.co.uk/contact ; https://www.richmondmayfair.co.uk/ .
- Leyton Carboot: Stallday says future dates unannounced. Time Out and MATO describe 2026 trial at George Mitchell School, three autumn dates. No 2027 confirmation found; do not extrapolate first-Sunday recurrence. https://stallday.co.uk/markets/leyton-carboot ; https://www.timeout.com/london/news/peckham-car-boot-sale-leyton-081926 ; https://ma.to/event/leyton-carboot-01-nov-2026 .
- Muswell Hill Creatives: organiser's dedicated fairs page lists 2026 dates; 2027 fair sessions not independently confirmed. https://www.muswellhillcreatives.com/fairs.html .
- Go East Vintage: Wapping Power Station festive weekend remains a 2026 edition (5–6 December); the organiser has other 2027 announcements but do not assume they are Wapping editions. https://www.goeast.uk/ ; https://towerhamletsslice.co.uk/events/go-east-vintage-festive-weekender-at-wapping-powerhouse/ .

Cumulative directory rows 311/441, arithmetic gap 130. Next area Alexandra Palace / Muswell Hill. No new monthly cells advanced: Richmond May already P. Matrix unchanged: 27 P, 24 R, 3 N, 102 pending, 0 C; 54/156 investigated to some degree. Production calendar unchanged.

Supplemental check of upcoming Battersea Park directory record: Stallday https://stallday.co.uk/markets/the-decorative-antiques-textiles-fair explicitly lists 19–24 January and 11–16 May 2027. Organiser additionally confirms 28 September–3 October 2027 at Evolution London: https://decorativefair.com/ ; https://decorativefair.com/autumn-fair/ . LARTA is an associated specialist fair on the mezzanine during 19–24 January, independently confirmed: https://larta.net/visitor-info/ . Keep parent/child event relationship. September advances to P because dated evidence is linked to a directory series; no individual recurring sessions established.

## 75. Stallday directory extraction — batch 7 and inventory checkpoint (1 December 2026)

Source: https://stallday.co.uk/markets, retrieved 1 December, lines 522–1256. The remaining 130 single-entry area groups are enumerated below in directory order. Directory header: 441 markets across 230 areas. Prior batch 6 appeared twice in the audit because of interrupted turns; removed the duplicate list, retaining both sets of verification findings. These are directory records, not independently confirmed 2027 events.

| Area | Directory record |
|---|---|
| Alexandra Palace / Muswell Hill | Alexandra Palace Farmers' Market |
| Archway | Archway Market |
| Barnes | Barnes Farmers Market |
| Battersea Park | The Decorative Antiques & Textiles Fair |
| Bayswater | Bayswater Road exhibition site |
| Beckenham | Market On The Green |
| Bexley Village | Bexley Country Market |
| Blackheath | Blackheath Farmers' Market |
| Borough | Flat Iron Square |
| Bow | Roman Road Market |
| Bowes Park | Myddleton Road Market |
| Brent Cross | District |
| Brentford | Brentford Market |
| Brockley | Brockley Market |
| Bromley | Needful Things Antique & Collectors Fair |
| Bromley town centre | Bromley Charter Market |
| Brook Green | Brook Green Market |
| Bruce Grove / Tottenham | Holcombe Market |
| Camberwell | Camberwell Green Market |
| Canning Town | Rathbone Market |
| Carshalton | Carshalton Frost Fair |
| Chadwell Heath | Bonzer Bootsales |
| Chelsfield | Tripes Farm Car Boot Sales |
| Chingford | Chingford Saturday Social |
| Chislehurst | Chislehurst Farmers Market |
| Church End, Willesden | Willesden Market |
| Clerkenwell | Exmouth Market |
| Colindale | Bang Bang Oriental Foodhall |
| Crystal Palace Park | Crystal Palace Car Boot Sale |
| De Beauvoir Town | De Beauvoir Christmas Fair |
| Dulwich | So Last Century Vintage Market at the Gallery |
| East Croydon | BOXPARK Croydon |
| East Dulwich | North Cross Road Market |
| East Finchley | Christmas Courtyard Market at The Engine Rooms |
| East Ham | Pilgrim’s Way Market |
| East Sheen | East Sheen Saturday Garden Market |
| Edmonton | Edmonton Green Market |
| Elephant and Castle | Mercato Metropolitano Elephant & Castle |
| Eltham | Eltham Producers' Market |
| Enfield (Southbury) | Kingsmead Car Boot Sale |
| Falconwood | Bexley Mum2mum Nearly New Market |
| Fitzrovia | Goodge Place Market |
| Forest Gate | Woodgrange Market |
| Forest Hill | Horniman Market |
| Forty Hill | Forty Hall Farmers' Market |
| Globe Town | Roman Road Square Market |
| Green Park | Green Park exhibition site |
| Greenwich Peninsula | Canteen Food Hall & Bar |
| Guildhall | Guildhall Christmas Market |
| Gunnersbury | Duck Pond Market at Gunnersbury Park |
| Hackney Central | Hackney Homemade Market |
| Ham | Ham Parade Market |
| Hampstead | Hampstead Community Market |
| Hampton Court | Hampton Court Palace Festive Fayre |
| Hanwell | Drayton Manor High School PTA Car Boot Sale |
| Harrow town centre | Harrow Street Market |
| Hayes | Hayes Street Farm Boot Fairs |
| Headstone | Artisans at Headstone Museum, Harrow |
| High Barnet | Barnet Market |
| Highbury | Highbury Fields Farmers' Market |
| Holborn | Leather Lane Market |
| Homerton | Well Street Market |
| Hounslow | Hounslow Market |
| Hounslow Heath | Hounslow Heath Car Boot Sale |
| Hounslow West | Hounslow West Market and Car Boot |
| Hoxton | Hoxton Street Market |
| Hyde Park | Hyde Park Winter Wonderland |
| Hyde Park Estate | The Hyde Park Vintage Furniture & Flea Market |
| Isleworth | Old Isleworth Market |
| Kew | Kew Village Market |
| Kilburn | St Augustine's School Car Boot Sale |
| Ladbroke Grove | Portobello Green Market |
| Lambeth | Beautiful & Useful at the Garden Museum |
| Liverpool Street | BOXHALL City |
| Lower Clapton | Chatsworth Road Market |
| Maida Hill | Maida Hill Market |
| Mitcham | Mitcham Market |
| New Addington | New Addington Market |
| New Cross | So Last Century Vintage Fair, New Cross |
| North Harrow | Harrow Gateway Saturday Market |
| North Kensington | Golborne Road Market |
| Northwood | Northwood Craft Market |
| Olympia | Spirit of Christmas Fair |
| Oval | Oval Farmers' Market |
| Oxford Street | Market Halls Oxford Street |
| Palmers Green | Devonshire Square Market |
| Parsons Green | Fulham Farmers' Market |
| Penge | Maple Road Market |
| Piccadilly | StreetFoodish Market |
| Plaistow | Kelland Road Market |
| Rainham | Willow Farm Car Boot Sale |
| Roehampton | Queen Mary's Hospital Car Boot Sale |
| Ruislip | Ruislip Duck Pond Market |
| Shadwell | Watney Market |
| Shepherd's Bush | Shepherd's Bush Market |
| Shooters Hill | Severndroog Castle Producers Market |
| Sidcup | Honeydale Boot Sale |
| Smithfield | Smithfield Market |
| Somers Town | Chalton Street Market |
| South Bank | SoLo Craft Fair South Bank Christmas Market |
| South Harrow | South Harrow Market |
| South Kensington | South Kensington Farmers' Market |
| South Norwood | Clocktower Market |
| South Woodford | South Woodford Market |
| Southall (Western International Market) | Western International Sunday Market |
| St Helier | Sutton Car Boot Sale |
| St Luke's | Whitecross Street Market |
| Stepney | Stepney City Farm Farmers' Market |
| Strand | Crafty Fox Christmas Market at the RSA House |
| Streatham | Streatham Village Market |
| Stroud Green | Stroud Green Market |
| Surbiton | Surbiton Farmers' Market |
| Telegraph Hill | Telegraph Hill Market |
| Thamesmead | Indoor and Outdoor Winter Market |
| Tooting | Broadway Market |
| Tottenham (Lordship Rec) | Lordship Hub Annual Festive Fair |
| Tufnell Park | Tufnell Park Market |
| Twickenham | Twickenham Farmers' Market |
| Upminster | 1st Upminster Scouts Indoor Boot Sale |
| Upper Norwood | Crystal Palace Food Market |
| Victoria Park | Victoria Park Market |
| Wallington | Wallington Farmers’ Market |
| Walworth | East Street Market |
| Wandsworth | St Anne's Christmas Makers Market |
| Welling | Welling Sparkle |
| West Ealing | Ealing Farmers' Market |
| West Harrow | Oneforty Christmas Markets |
| Whitechapel | Whitechapel Market |
| Wimbledon Park | Wimbledon Farmers' Market |
| World's End, Chelsea | Chelsea Riverside Community Market |

Benchmark substring check: 72 matches and 58 no-hits. Candidate title-level gaps: Barnes Farmers Market (Barnes); Bayswater Road exhibition site (Bayswater); Market On The Green (Beckenham); Bexley Country Market (Bexley Village); Flat Iron Square (Borough); Brook Green Market (Brook Green); Camberwell Green Market (Camberwell); Rathbone Market (Canning Town); Bonzer Bootsales (Chadwell Heath); Tripes Farm Car Boot Sales (Chelsfield); Chingford Saturday Social (Chingford); Willesden Market (Church End, Willesden); Bang Bang Oriental Foodhall (Colindale); Crystal Palace Car Boot Sale (Crystal Palace Park); De Beauvoir Christmas Fair (De Beauvoir Town); So Last Century Vintage Market at the Gallery (Dulwich); BOXPARK Croydon (East Croydon); Christmas Courtyard Market at The Engine Rooms (East Finchley); East Sheen Saturday Garden Market (East Sheen); Mercato Metropolitano Elephant & Castle (Elephant and Castle); Kingsmead Car Boot Sale (Enfield (Southbury)); Bexley Mum2mum Nearly New Market (Falconwood); Goodge Place Market (Fitzrovia); Forty Hall Farmers' Market (Forty Hill); Green Park exhibition site (Green Park); Canteen Food Hall & Bar (Greenwich Peninsula); Duck Pond Market at Gunnersbury Park (Gunnersbury); Hackney Homemade Market (Hackney Central); Ham Parade Market (Ham); Hampstead Community Market (Hampstead); Hampton Court Palace Festive Fayre (Hampton Court); Drayton Manor High School PTA Car Boot Sale (Hanwell); Harrow Street Market (Harrow town centre); Artisans at Headstone Museum, Harrow (Headstone); Leather Lane Market (Holborn); Hounslow Market (Hounslow); Hounslow West Market and Car Boot (Hounslow West); Hyde Park Winter Wonderland (Hyde Park); The Hyde Park Vintage Furniture & Flea Market (Hyde Park Estate); Old Isleworth Market (Isleworth); Beautiful & Useful at the Garden Museum (Lambeth); BOXHALL City (Liverpool Street); So Last Century Vintage Fair, New Cross (New Cross); Spirit of Christmas Fair (Olympia); Oval Farmers' Market (Oval); Market Halls Oxford Street (Oxford Street); Devonshire Square Market (Palmers Green); Honeydale Boot Sale (Sidcup); SoLo Craft Fair South Bank Christmas Market (South Bank); South Harrow Market (South Harrow); Western International Sunday Market (Southall (Western International Market)); Crafty Fox Christmas Market at the RSA House (Strand); Streatham Village Market (Streatham); Surbiton Farmers' Market (Surbiton); Lordship Hub Annual Festive Fair (Tottenham (Lordship Rec)); St Anne's Christmas Makers Market (Wandsworth); Welling Sparkle (Welling); Oneforty Christmas Markets (West Harrow). Retain area and venue identity, especially Broadway Market (Tooting versus Hackney), and avoid automatically publishing permanent food halls or wholesale markets as dated public events.

Primary verification:
- Spirit of Christmas Fair: official organiser confirms 1–7 November 2027, Olympia. The visitor information still includes 2026 details, so 2027 daily opening hours are not assumed. https://www.spiritofchristmasfair.co.uk/ ; https://www.spiritofchristmasfair.co.uk/plan-your-visit .
- Historic Royal Palaces' 2027 trade programme confirms Hampton Court Palace Festive Fayre 3–5 and 10–12 December 2027; separate Food Festival 28–30 August 2027; separate Winter Palace experience 27 November 2027–3 January 2028. Festive Fayre is directly tied to the Stallday listing. The visitor event page still focuses on 2026. No daily 2027 hours inferred. https://www.hrp.org.uk/travel-trade/fanfare-newsletter/ ; https://www.hrp.org.uk/hampton-court-palace/whats-on/hampton-court-palace-festive-fayre/ .
- Drayton Manor High School PTA Car Boot Sale, Hanwell: official PTA page announces suspension while recruiting a new manager, but notice does not clearly identify year; no dated 2027 restart confirmed. Keep suspended/return-unverified status rather than active recurrence. https://www.draytonmanorhighschool.co.uk/pta.html .

Cumulative 441/441 directory rows; 0 arithmetic difference. All accessible area groups enumerated; verify prior transcription and identity matching before claiming full reconciliation. Exact-title counts are preliminary. All Stallday months have now been considered against the annual directory, June remains recurring-inventory-only, December P from confirmed Hampton Court dates. No complete monthly event reconciliation or production-data changes. Matrix: 29 P, 25 R, 3 N, 99 pending, 0 C; 57/156 investigated to some degree.

## 76. Stallday dated programme and access-policy follow-up (1 December 2026)

Inventory checkpoint in section 75 reports 441/441 directory rows enumerated. Verified the current directory headline remains 441 markets across 230 areas (https://stallday.co.uk/markets). The previous duplicated section 74 has been consolidated; no extra directory rows counted. Full independent identity reconciliation remains outstanding.

Spitalfields Arts Market: the estate's official visitor page explicitly confirms ten three-day 2027 editions on Market Street, Tower Hamlets: 5–7 March, 2–4 April, 7–9 May, 4–6 June, 2–4 July, 6–8 August, 3–5 September, 1–3 October, 5–7 November and 3–5 December. January and February have no published editions. This is separate from the daily Traders Market; participating artists vary by edition and visitor hours have not been independently confirmed here. Primary: https://www.spitalfields.co.uk/spitalfields-arts-market/ . Comparator: https://stallday.co.uk/markets/spitalfields-arts-market (33 days includes three December 2026 days; not 33 days in 2027). June advances from R to P, with independently confirmed dates.

Access-policy finding: https://stallday.co.uk/for-developers describes a read-only REST API and MCP with field provenance, free attributed non-commercial access subject to terms and key limits, and commercial/bulk/redistribution licensing requirements. Do not use the audit as an import feed or redistribute their directory. Independently verify event facts with primary organisers; review https://stallday.co.uk/data/licence and obtain appropriate permission before any further bulk acquisition or integration. No API credentials requested, no API calls made, no production event data changed.

Matrix now 30 P, 24 R, 3 N, 99 pending, 0 C; 57/156 investigated to some degree. All Stallday cells P, none fully reconciled. Next comparator: What's Going On, February onward, while preserving outstanding primary-source reconciliation for the existing sites.

## 77. What's Going On — dated market and fair follow-up (1 December 2026)

The citywide markets page https://whatsgoingon.london/browse/events/markets showed 193 events across its rolling inventory, including December 2026. Its public date filters expose any date/today/tomorrow/weekend/week/next week, not an explicit 2027 month selector. The accessible first page ends at 5 December 2026 and a Show more events button; no full year export established. Category and individual detail pages can reveal dated 2027 instances. This is a targeted extraction, not a complete denominator.

| Record | 2027 dates | Venue | Evidence and classification |
|---|---|---|---|
| Wedding Fayre | 5 February–27 March tour | Multiple UK venues | Misclassified as Craft Market at Graeae's Hackney office. Primary producer confirms musical, opening in Derby; actual Greater London run is Queen's Theatre Hornchurch 19–20 February. Retain only in extended entertainment if appropriate. |
| Groundwork Flower Market | 13–14 February | Dray Walk Gallery, Truman Brewery, Tower Hamlets | Organiser ticket listing confirms florists, plant sellers and makers; public market. |
| LOANHOOD Newham Clothes Swap | 13 March, 11:30–15:30 | East Ham Library, 328 Barking Road | Organiser ticket listing confirms date, free public clothes swap. |
| LOANHOOD Barking & Dagenham Clothes Swap | 9 January, 11:30–15:30 | Barking Learning Centre | Comparator detail and secondary listings agree; organiser ticket detail not separately retrieved. Keep venue/address and primary confirmation pending. |
| Calthorpe's Flea Market | 17 Jan, 21 Feb, 21 Mar, 18 Apr, 16 May, 20 Jun, 18 Jul | Calthorpe Community Garden, 258–274 Gray's Inn Road, Camden | Comparator lists seven dates; organiser website and current organiser ticket listing confirm third Sunday recurrence 10:00–14:00. Individual 2027 dates not visible on primary ticket page, so mark dates comparator-published with primary recurrence support; £15 is seller pitch fee, not visitor admission. |
| National Wedding Show | 10–11 April | ExCeL London, Newham | Official organiser confirms public consumer wedding exhibition; separate from Wedding Fayre musical. |

Sources:
- https://whatsgoingon.london/events/s/ee25152d ; https://graeae.org/event/wedding-fayre/
- https://whatsgoingon.london/events/s/ea554aa0 ; https://www.eventbrite.co.uk/e/groundwork-flower-market-tickets-2003593425872
- https://whatsgoingon.london/events/s/d6ed05e0 ; https://www.eventbrite.co.uk/e/loanhood-newham-clothes-swap-tickets-2005553819462
- https://whatsgoingon.london/events/s/38fc4a11
- https://whatsgoingon.london/events/s/0654f0f2 ; https://www.calthorpecommunitygarden.org.uk/calendar-1/calthorpes-flea-market ; https://www.eventbrite.co.uk/e/calthorpes-flea-market-tickets-2001876093284
- https://whatsgoingon.london/browse/events/craft-market/newham ; https://www.nationalweddingshow.co.uk/london-excel

Other indexed leads: Crown & Greyhound Dulwich Boutique Wedding Fair, Venue 28 Beckenham wedding fair (14 March), Listed Property Show (5 February), Go East Vintage & Creatives Market at Eastway (23 January). Primary verification outstanding. Search also surfaced Walthamstow, Islington, Bloomsbury and Twickenham farmers' market series with June headings; compare against existing LFM primary inventory rather than assuming all generated dates valid. August–December targeted search yielded no additional directly applicable public market records in this pass; retain pending for systematic category/borough extraction. June street-food category misclassifies Robert Plant concert, a second illustration of unreliable category metadata.

Matrix: January–July What's Going On P, August–December pending. Overall 36 P, 24 R, 3 N, 93 pending, 0 C; 63/156 investigated to some degree. No production data changed.

## 78. What's Going On — outstanding leads and August–December targeted pass (1 December 2026)

Targeted indexed event and borough/category searches, with explicit 2027 year checks, yielded the following records. No complete year-filtered inventory or denominator established. The distinction between core and extended entertainment is retained.

| Event | 2027 date(s) | Location | Evidence / scope |
|---|---|---|---|
| Go East Vintage & Creatives Market | 23 Jan, 14:00–19:00 | Eastway Baths, 80 Eastway, Hackney | Organiser confirms free public market. https://www.goeast.uk/ ; https://whatsgoingon.london/events/s/8895c96c |
| Listed Property Show | 5–6 Feb | Olympia | Venue confirms both days, comparator lists first day; public specialist consumer exhibition, exact hours not reconciled. https://www.olympia.co.uk/events/the-listed-property-show ; https://whatsgoingon.london/events/s/48d530db |
| Venue 28 Boutique Wedding Fair | 14 Mar, 11:00–14:00 | Beckenham, Bromley | Ticket index corroborates borough listing; direct ticket page returned HTTP 429, organiser attribution not independently inspected. https://www.eventbrite.co.uk/e/wedding-fair-venue-28-beckenham-tickets-1993659286594 ; https://whatsgoingon.london/browse/events/markets/bromley |
| Crown & Greyhound Boutique Wedding Fair | 21 Mar, 11:00–14:00 | Dulwich, Southwark | Ticket index corroborates comparator; public wedding fair. https://www.eventbrite.co.uk/e/crown-greyhound-dulwich-boutique-wedding-fair-tickets-2004356945580 ; https://whatsgoingon.london/events/s/24a7fb69 |
| WAH In The City | 15 Aug | Gunnersbury Park, Ealing/Hounslow park area | Promoter confirms new location and date; extended music festival stream. https://worriedabouthenry.com/event/wah-in-the-city-gunnersbury-park/ ; https://whatsgoingon.london/events/s/347ff803 |
| Parched | 29 Sep, 18:00–20:30 | Mare Street Market King's Cross | Official site confirms public consumer non-alcoholic drinks tasting, separate from trade/press registration. https://www.parchedevent.com/ ; https://whatsgoingon.london/events/s/c7cc80d3 |
| Mind Body Soul Experience | 22–24 Oct | Alexandra Palace, Haringey | Organiser confirms public marketplace and wellbeing show; shared admission with OM Yoga Show and Vegan Life Live. https://www.mindbodysoul.show/ ; https://london.omyogashow.com/ ; https://london.veganlifelive.com/ ; https://whatsgoingon.london/events/s/ae561b56 |
| Red Bull Dance Your Style World Final | 6 Nov | Copper Box Arena | Organiser and ticket partner confirm; extended dance competition, not market. https://www.redbull.com/gb-en/events/red-bull-dance-your-style-world-final-london-2027 ; https://www.ticketmaster.co.uk/red-bull-dance-your-style-world-london-06-11-2027/event/35006555B18251BA ; https://whatsgoingon.london/events/s/17e0f78a |
| Aladdin | 7 Dec 2027–9 Jan 2028 | Lyric Hammersmith | Venue confirms currently published run, further dates to be announced; extended theatre stream. https://lyric.co.uk/shows/aladdin-2027/ ; https://whatsgoingon.london/events/s/15bad432 |

October's Mind Body Soul Experience is linked to two separately branded co-located events (OM Yoga Show, Vegan Life Live), both independently organiser-confirmed for the same dates and venue. Model shared admission and programme relationship; do not count as three unrelated trips. The latter two are supplemental primary-source discoveries rather than proven direct comparator entries in this pass.

Exclusion/uncertainty: September Trade Drinks Expo, F&B Retail Expo, Street Food Business Expo and Hospitality Tech Expo comparator listings describe B2B shows (28–29 Sep); KBX describes a trade show (15–17 Sep). Exclude from public-market inventory unless public eligibility separately demonstrated. https://whatsgoingon.london/events/s/0fd83846 ; https://whatsgoingon.london/events/s/232fd71b ; https://whatsgoingon.london/events/s/a4c053fe ; https://whatsgoingon.london/events/s/f985e729 ; https://whatsgoingon.london/events/s/ee9a2623 . Search hit for Sutton Big Purple Psychic & Holistic Fair references Sunday 22 November (2026, not 2027); a 2027 calendar heading is insufficient evidence of a target-year edition. https://whatsgoingon.london/events/s/38ab2bc3 . No late-year market-only full inventory located. August, November and December are partial on extended entertainment evidence only in this pass; September and October have core leads. No exact-title comparison or production matching attempted here; all records require identity/date/location reconciliation.

All 12 What's Going On cells now P. Overall 41 P, 24 R, 3 N, 88 pending, 0 C; 68/156 investigated to some degree. No production event data changed. Next: The LDN Directory, inspect its accessible listing and date/borough surfaces.

## 79. The LDN Directory — visible inventory and month-specific retrieval (1 December 2026)

Source https://theldndirectory.com/ : accessible open snapshot (crawl labelled last month) reports 74 live events, 33 boroughs, and no individual event cards; indexed snapshot (crawl labelled last week, page header Sunday 22 November) reports 61 live events and exposes ten named cards. The controls are All, Today, Week, Month, Free, category and borough. No explicit target-year/date-range control exposed in accessible text; interactive filters were not executed. Site-restricted searches for 2027 and each month March through December returned no results for the target year. No stable denominator for 2027 established. Ten titles observed, not 10/61 proven 2027 events.

| Directory listing | Comparator schedule | Independent evidence / disposition |
|---|---|---|
| Crystal Palace Food Market | Saturday 10–15 | Operator agrees; https://www.crystalpalacefoodmarket.co.uk/getting-there/ |
| Brockley Market | Saturday 10–14 | Visit London and trader corroborate; operator site located, hours not exposed in retrieved snippet. https://www.brockleymarket.com/ ; https://www.visitlondon.com/things-to-do/place/38017566-brockley-market ; https://myolivebranch.co.uk/about/brockley-market/ |
| Walthamstow Market | Monday–Saturday 08–17 | Incorrect: council confirms Tue–Fri 08–17, Sat 08–17:30, Monday closed. https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-market |
| Herne Hill Market | Sunday 10–14 | Operator confirms Sunday 10–16. https://www.weareccfm.com/our-markets/herne-hill/ |
| Netil Market | Saturday 11–18 | Operator confirms venue identity but retrieved text does not establish hours; Visit London reports daily operation with different hours. Distinguish venue opening from specific trader or event schedule. https://eatworkart.com/netil-market ; https://www.visitlondon.com/things-to-do/place/44017602-netil-market |
| Brentford Art Trail | Weekend 11–17, undated | Creative Mile organiser explicitly announces LOVE Art Trail 13–14 February 2027, 11–17; related dated edition, not proof of the directory's undated card referring to this edition. https://www.creativemile.org/ |
| Bush Theatre Sunday Matinee | Sunday 15:00 | Extended theatre lead, named programme and individual dates unverified. |
| Hackney Empire Comedy Night | First Friday 20:00 | Extended comedy lead, individual dates unverified. |
| Life Drawing: Drop-In | Tuesday 19–21, Brixton | Extended workshop, venue/organiser identity unresolved. |
| Screenprint Workshop | First Saturday 10–14, Peckham | Extended workshop, venue/organiser identity unresolved. |

No specific 2027 recurring market sessions verified. All five market identities also occur in earlier Stallday directory research; no claim of production parity. February P based on directly verified related art-trail programme; January retains previous P. March–December N (dated comparator inventory not located after separate month searches; recurring leads do exist, not zero events). These statuses reflect investigation attempts, not enumeration of the complete site. Overall matrix: 42 P, 24 R, 13 N, 77 pending, 0 C; 79/156 investigated to some degree. Production calendar unchanged. Next comparator: London Travel Geek, dated major events guide, February onward.

## 80. London Travel Geek — all-month initial pass and specialist guides (1 December 2026)

Major events guide https://www.londontravelgeek.co.uk/whats-on/big-events/ has explicit Jan–Dec 2027 sections; indexed snapshot updated 30 November, older opened snapshot dated 26 November. Other surfaces: https://www.londontravelgeek.co.uk/whats-on/ ; https://www.londontravelgeek.co.uk/articles/london-food-festivals-2027/ ; https://www.londontravelgeek.co.uk/articles/exhibitions-conventions-london/ ; https://www.londontravelgeek.co.uk/articles/london-exhibitions-2027/ ; https://www.londontravelgeek.co.uk/articles/london-music-festivals-2027/ ; https://www.londontravelgeek.co.uk/articles/london-sporting-events-2027/ . Targeted extraction of core leads and sample extended records across all months, not full enumeration. Editorial guide and full What's On inventory are distinct; no total denominator established.

Primary date checks:

| Event | 2027 dates | Venue | Primary source / scope |
|---|---|---|---|
| Motorsport Expo | 26–28 Feb | ExCeL | https://www.excel.london/visitor/whats-on ; public eligibility/ticket type further check |
| Car Culture UK | 27–28 Feb | ExCeL | https://www.excel.london/visitor/whats-on/car-culture-uk ; overlapping event, separate identity |
| London Cocktail Week | 15–21 Mar | Various London bars | https://londoncocktailweek.com/bars/search/?filter=0%2C0%2C0%2C0%2C1&search= ; citywide tasting festival, moved from October |
| MOVE IT | 19–21 Mar | ExCeL | https://www.excel-london.co.uk/visitor/whats-on/move-it-2027 ; public dance exhibition |
| Ideal Home Show | 2–11 Apr | Olympia | https://www.idealhomeshow.co.uk/plan-visit/faqs ; consumer show |
| Eat & Drink Festival | 2–11 Apr | Olympia | https://www.idealhomeshow.co.uk/show-sections/eat-drink-festival ; associated programme within Ideal Home Show |
| Grand Designs Live | 30 Apr–3 May | ExCeL | https://www.granddesignslive.com/visit/tickets ; consumer exhibition |
| Ceramic Art London | 6–9 May | Olympia West | https://www.ceramicartlondon.com/ ; https://www.ceramicartlondon.com/visitor-information/ ; 6 May private view 18–21 with limited tickets, regular admission from 7 May |
| London Coffee Festival | 13–16 May | Truman Brewery | https://www.londoncoffeefestival.com/ ; public/trade day split still to verify |
| Foodies Festival | 29–31 May | Syon Park | https://foodiesfestival.com/events/syon-park-london-2/ ; food festival |
| Meltdown | 10–20 Jun | Southbank Centre | https://www.southbankcentre.co.uk/events/meltdown/ ; extended music/arts, programme pending |
| Kaleidoscope Festival | 10 Jul | Alexandra Palace | https://www.alexandrapalace.com/whats-on/kaleidoscope-festival-2/ ; extended music/arts |

Other comparator observations (not independently date-verified in this pass):

- February: Chinese New Year season 6–20 Feb; distinguish lunar calendar from London's specific parade date, which City Hall's retrieved page only confirms for 2026. Do not treat the whole fortnight as a confirmed public festival programme.
- March: Agentic Expo 23–24 March described as trade exhibition, public eligibility unresolved; do not add to core automatically.
- May: MCM Comic Con 28–30 May, already primary-verified earlier in audit. October: Vegan Life Live 22–24 Oct, already verified in section 78.
- June: Taste of London date still pending per food guide. July: music guide includes Embrace LDN and Rock N Roll Circus; separate extended programme ledger required.
- August: major-events guide lists Tour de France Femmes London time trial (1 Aug), London T100 (21–22 Aug), and Harry Styles (three dates from 25 Aug).
- September: The Big Half (5 Sep), Foo Fighters (9–11 Sep comparator span, concert guide specifies 9 and 11 only), ODI at Lord's (16 Sep). Meatopia 2027 dates not announced in food guide.
- October: Andrea Bocelli (1 Oct), other concerts; David Hockney exhibition opens 7 Oct per separate art guide, primary date not retrieved. Royal Academy source retrieval blocked by robots; art-exhibition dates need direct reconciliation, not assumed from editorial guide.
- November: comparator section contains seven entertainment entries: Billy Ocean and Powerwolf (3 Nov), Frank Turner Lost Evenings X (four dates from 4 Nov), Nanny McPhee opening (6 Nov), West Side Story opening (12 Nov), Within Temptation (13 Nov), Ricky Gervais (19 Nov).
- December: comparator section contains five entertainment entries: The Winslow Boy opening (1 Dec; Almeida https://almeida.co.uk/whats-on/the-winslow-boy/ confirms Dec 2027–Jan 2028 but not exact day in accessible text), Bros (3 Dec), Heilung (8 Dec), Sophie Ellis-Bextor (15 Dec), Human League (19 Dec). No core seasonal market inventory located for these two late months in this pass.
- Exclude Pub in the Park Marlow (outside Greater London). Retain unknown dates for Taste of London/Meatopia rather than repeating 2026 editions.

Supplemental primary venue leads not proven comparator listings: ExCeL's https://www.excel-london.co.uk/visitor/whats-on lists London International Motor Show 26–28 Feb, Photography & Video Show 13–16 Mar, London Card Show XL 16–18 Apr. Keep distinct from Card Market London; public admission and identity reconciliation outstanding.

All London Travel Geek cells now P on partial evidence, not full extraction. Overall matrix: 53 P, 24 R, 13 N, 66 pending, 0 C; 90/156 investigated to some degree. No production data changed. Next: complete targeted core exhibition and festival extraction, then On In London.

## 81. London Travel Geek — specialist guide verification (1 December 2026)

Reviewed https://www.londontravelgeek.co.uk/articles/london-food-festivals-2027/ and https://www.londontravelgeek.co.uk/articles/exhibitions-conventions-london/ ; museum exhibition guide https://www.londontravelgeek.co.uk/articles/london-exhibitions-2027/ contains distinct long-running dated exhibitions, still requiring individual reconciliation. Findings below are targeted primary-source updates, not proven missing production records.

| Event | 2027 date / qualification | Primary evidence |
|---|---|---|
| Collect, Somerset House | 26–28 Feb; previews 24–25 Feb | https://www.craftscouncil.org.uk/whats-on/collect-open-2027-q-and-a-session |
| Affordable Art Fair Battersea spring | 3–7 Mar | https://affordableartfair.com/fairs/london-battersea-spring/ |
| Affordable Art Fair Hampstead | 5–9 May | https://affordableartfair.com/fairs/ |
| Photo London, Olympia National Hall | 12–16 May overall; secondary evidence 12 May VIP preview, regular public days 13–16 May; public ticket detail pending | https://photolondon.org/applications-2027/ ; https://photolondon.org/ |
| London Coffee Festival, Truman Brewery | 13–16 May overall; two trade days and public weekend 15–16 May; visitor page still displays some 2026 hours | https://www.londoncoffeefestival.com/ ; https://www.londoncoffeefestival.com/visiting |
| British Art Fair, Saatchi Gallery | 23–26 Sep | https://www.britishartfair.co.uk/fair-information |
| Affordable Art Fair Battersea autumn | 13–17 Oct | https://affordableartfair.com/london/ |
| London Vegan Fayre | 4 Dec, 10–18, explicitly TBC; 2027 venue not confirmed by retrieved organiser page | https://www.vegfest.co.uk/about-2/our-events/ |
| Hyper Japan | London return announced, dates pending | https://hyperjapan.co.uk/festival/ |

Supplemental MCM organiser FAQ also lists 24–26 October 2027; recheck before publication, particularly autumn date range, and do not treat as comparator-confirmed from its 2026 retrospective. https://www.mcmcomiccon.com/london/en-us/help/faqs.html . London Restaurant Festival autumn dates pending in comparator, as are Taste of London and Meatopia. Knit + Stitch 7–10 Oct lead from secondary sources still needs direct organiser confirmation. No museum exhibition full enumeration or production identity reconciliation completed. London Travel Geek statuses unchanged.

## 82. On In London — editorial source initial dated follow-up (1 December 2026)

https://onin.london/ is an editorial article archive with publication-month navigation, not an event-date calendar in accessible current snapshot. This differs from the earlier stale category surface; do not confuse publication date with event date. Site-restricted searches for 2027 retrieved the following dated leads; not a full denominator.

- Hyde Park Winter Wonderland through 3 Jan 2027, part of the 2026/27 edition, independently confirmed by organiser and Royal Parks; not evidence of 2027/28 edition. https://onin.london/hyde-park-winter-wonderland-opens-registration-for-winter-wishes-2026-a-free-accessible-low-sensory-experience-for-all/ ; https://hydeparkwinterwonderland.com/ ; https://www.royalparks.org.uk/whats-on/hyde-park-winter-wonderland-0 .
- Brick Lane Music Hall adult pantomime at Silvertown, 21 Jan–6 Mar, confirmed by venue; extended theatre, discrete performance dates require matching. https://onin.london/brick-lane-music-hall-celebrates-35th-anniversary-with-new-pantomime-for-grown-ups-sleeping-beauty-and-the-little-prick/ ; https://bricklanemusichall.co.uk/whats-on/ .
- BST Hyde Park Bon Jovi 24 June and RAYE 10 July; official festival also confirms additional RAYE date 11 July. Extended music programme, not core market coverage. https://onin.london/american-express-presents-bst-hyde-park-announces-first-headliner-for-2027-bon-jovi-thursday-24-june-2027/ ; https://www.bst-hydepark.com/info-details/general-info/ .
- LUMINISCENCE, Westminster Cathedral: comparator and ticket partner report through 30 Jan, Visit London reports through 6 Feb; resolve conflicting extension dates before confirming final end date. https://onin.london/luminiscence-announces-christmas-show-and-extension-at-westminster-cathedral/ ; https://feverup.com/m/643072?seasonal=pd3ae5p ; https://www.visitlondon.com/things-to-do/event/51197626-luminiscence-london .
- Line of Duty: Operation Echo is announced for early 2027, no exact date in comparator; extended immersive experience. https://onin.london/line-of-duty-operation-echo/ .
- Exclude Download Festival (Donington Park) and Victorious Festival (Portsmouth) outside Greater London; ordinary restaurant opening Kuchisabi excluded from event inventory unless separate dated public programme identified.

February, March, June and July advance to P on extended entertainment evidence only. January remains P. Other months remain pending for dedicated extraction; no assertion that no events exist. Overall matrix: 57 P, 24 R, 13 N, 62 pending, 0 C; 94/156 investigated to some degree. Production unchanged. Next: On In London remaining months, then Time Out London.

## 83. On In London — remaining month searches and year-error correction (1 December 2026)

Separate indexed searches for April, May, August, September, October, November and December 2027 found these additional records. Editorial publication dates do not identify event months. No complete dated inventory or denominator established.

| Event | Target-year dates / location | Evidence and disposition |
|---|---|---|
| The Hallelujah House: Inside Handel's HQ | Until 14 Mar, Handel Hendrix House, Westminster | Comparator and museum agree; opening date still to reconcile. |
| Ronnie Wood: The Jimi Hendrix Portraits | Until 11 Apr, same museum | Comparator and museum agree; opening date still to reconcile. |
| Pirates of the Caribbean: The Immersive Adventure | From 16 Feb; extended run through 6 Jun, Greenwich Peninsula | Original comparator announced February opening; Disney ticketing confirms extension booking period 27 Apr–6 Jun, not daily performances. Visit London heading is stale (11 Mar–25 Apr). Extended entertainment. |
| Comedy vs AI: Garrett Millerick's I, Robot | 27 Feb, 29 May, 17 Jul at 19:00, Royal Institution, Westminster | Comparator lists all dates; venue confirms event identity, age 18+ and 19:00 time but accessible venue page lacks explicit 2027 session dates. Treat as announced comparator dates pending individual venue listings. February/May Library, July Faraday Theatre. |
| Terry Pratchett Saved My Life | 6 Nov, Bloomsbury Theatre, Camden | Announced comparator and Chortle agree; tickets advertised on sale 4 Dec 2026. Artist site no readable text; primary date remains pending. Other UK tour dates are outside Greater London. |

Sources:
- https://onin.london/christmas-at-handel-hendrix-house/ ; https://handelhendrix.org/whats-on
- https://onin.london/world-exclusive-secret-cinema-announces-disneys-pirates-of-the-caribbean-the-immersive-adventure-a-world-premiere-production-coming-to-london-in-february-2027/ ; https://www.disneytickets.co.uk/secret-cinema-pirates-of-the-caribbean-tickets/group-enquiry ; https://www.ticketmaster.co.uk/disneys-pirates-of-the-caribbean-the-tickets/artist/5756159
- https://onin.london/comedy-vs-ai-garrett-millericks-i-robot/ ; https://www.rigb.org/whats-on/comedy-vs-ai-garrett-millericks-i-robot
- https://onin.london/terry-pratchett-saved-my-life-marc-burrows-announces-new-uk-tour/ ; https://www.chortle.co.uk/comics/m/34724/marc_burrows/tour ; https://www.marcburrows.co.uk/live-dates

False positives: Holy Fool review says 10 October 2027, but Park Theatre explicitly confirms 10 October 2026. Exclude wrong-year result (https://onin.london/holy-fool-at-park-theatre-review/ ; https://parktheatre.co.uk/events/holy-fool/). Other Art Fair and London Restaurant Festival articles explicitly concern October 2026; Old Spitalfields switch-on and Battersea Fireworks are November 2026; Hawk's Nest and Winter Wildfire Christmas events are December 2026. Retain recurrence leads only where separately needed, not confirmed 2027 dates. The South Africa safari, Portsmouth Victorious festival, and Warner Bros Studio Tour in Hertfordshire fall outside Greater London. September and October dates of the Pratchett tour are outside London. January follow-up: newer comparator article announces Line of Duty: Operation Echo bookings from 26 Jan 2027, superseding vague early-2027 lead; primary ticket date not inspected. https://onin.london/66066-2/ .

April, May and November advance to P; August, September, October and December to N (dated in-scope inventory not located in targeted searches, not zero events). On In London all 12 cells investigated to some degree, 8 P and 4 N. Overall 60 P, 24 R, 17 N, 55 pending, 0 C; 101/156 investigated to some degree. No production changes.

## 84. Time Out London — annual exhibition programmes and festival leads (1 December 2026)

Source https://www.timeout.com/london/things-to-do offers rolling Today/Week/Weekend and editorial planning guides; no complete 2027 denominator established. Targeted retrieval of year-specific exhibition announcements and festival articles, not complete event extraction. All months intersect at least one dated comparator exhibition or event; long-running exhibitions are one series, not separate monthly events.

| Event | Published run | Venue |
|---|---|---|
| Monet: Painting Time | 25 Feb–27 Jun 2027 | Tate Modern |
| Punk to Pop | 13 Mar 2027–2 Jan 2028 | V&A South Kensington |
| South Asia Now: Fashion. Art. Design. | 24 Apr 2027–23 Jan 2028 | V&A East Museum |
| Sculpture in Clay | 29 May 2027–6 Feb 2028 | V&A South Kensington |
| Chintz | 18 Sep 2027–4 Jun 2028 | V&A South Kensington |
| Dayanita Singh | 10 Mar–23 May 2027 | Barbican, The Curve |
| Characters of Fashion | 15 Apr–29 Aug 2027 | Barbican Art Gallery |
| Ximena Garrido-Lecca | 6 May–1 Aug 2027 | Barbican Sculpture Court |
| Magdalene Odundo | 2 Sep 2027–9 Jan 2028 | Barbican Lakeside Gallery |
| Rosa Barba | 23 Sep 2027–30 Jan 2028 | Barbican foyer |
| Alice Adams | 7 Oct 2027–6 Feb 2028 | Barbican Art Gallery |
| Field Day | 29 May 2027 | Brockwell Park |
| Meltdown | 10–20 Jun 2027 | Southbank Centre |
| Labyrinth on the Thames, BICEP | 31 Jul 2027 | Old Royal Naval College |

Sources and verification:
- https://www.timeout.com/london/art/monet-painting-time ; Tate primary exhibition page https://www.tate.org.uk/whats-on/tate-modern/monet returned 403, retain comparator dates pending direct confirmation.
- https://www.timeout.com/london/news/v-and-a-museums-london-programme-2027-071626 ; https://www.vam.ac.uk/whatson?type=exhibition confirms openings (24 April East opening as reported in comparator; closing dates need individual primary checks). https://www.vam.ac.uk/exhibitions/sculpture-in-clay ; https://www.vam.ac.uk/exhibitions/south-asia-now-fashion-art-design .
- https://www.timeout.com/london/news/barbican-centre-2027-art-programme-091726 ; all six dates directly confirmed by venue's announcement https://www.barbican.org.uk/our-story/press-room/barbican-announces-2027-visual-arts-programme-couture-returns-to-the-concrete . Two public installations and four exhibitions, not six separate market events.
- https://www.timeout.com/london/news/field-day-2027-headliners-fakemink-overmono-tickets-prices-112426 ; https://www.fielddayfestivals.com/ confirms 29 May. Extended music.
- https://www.timeout.com/london/music/fka-twigs-meltdown ; https://www.southbankcentre.co.uk/events/meltdown/ (previously verified section 80).
- https://www.timeout.com/london/music/labryinth-on-the-thames ; https://ornc.org/whats-on/labyrinth-on-the-thames/ (prior audit covers additional dates; don't add duplicate series).

Seasonal markets: Time Out Christmas market articles are 2026 editions, some extending into January 2027: Kingston and Leicester Square until 3 Jan, Southbank Winter Market until 3 Jan. Verify individual end dates and prior coverage; not evidence for winter 2027/28. https://www.timeout.com/london/news/christmas-market-opening-dates-2026-110626 ; https://www.timeout.com/london/things-to-do/leicester-square-christmas-market ; https://www.timeout.com/london/things-to-do/southbank-centre-winter-market . King's Cross article overall seasonal end 3 Jan does not imply all constituent market sessions run to that date. https://www.timeout.com/london/things-to-do/kings-cross-at-christmas .

February–December Time Out cells advance to P on dated programme evidence (November/December principally long-running exhibitions, not dedicated seasonal market inventory). January remains P. This is a preliminary cross-month programme pass, not a month-by-month complete source extraction. Dedicated market, seasonal and entertainment categories plus primary and production matching remain outstanding. Overall 71 P, 24 R, 17 N, 44 pending, 0 C; 112/156 investigated to some degree. No production data changed. Next: Time Out targeted festival/market follow-up and Visit London month guides February onward.

## 85. Time Out — festival and seasonal-market follow-up (1 December 2026)

Time Out article https://www.timeout.com/london/news/great-exhibition-road-south-asia-arts-festival-june-2027-102126 describes the collaboration between Great Exhibition Road Festival and Serendipity Arts. Independently verified the distinct programme dates:
- Great Exhibition Road Festival: 19–20 June 2027, South Kensington, free public programme, 12:00–18:00 daily. https://www.greatexhibitionroadfestival.co.uk/ ; https://www.greatexhibitionroadfestival.co.uk/visit-us/faqs/
- Serendipity Arts Festival London: 19–27 June 2027, South Kensington, multi-venue cultural programme. https://serendipityarts.org/serendipity-arts-festival-london-2027 . Related but not a duplicate of the two-day Great Exhibition Road programme.

Time Out Christmas market roundups https://www.timeout.com/london/shopping/christmas-markets-and-fairs-in-london and https://www.timeout.com/london/news/christmas-market-opening-dates-2026-110626 remain about 2026/27 season. Do not promote their 2026 dates into November or December 2027. The planned Time Out Market Piccadilly opens in 2028 (https://www.timeout.com/london/news/time-out-market-london-piccadilly-080626), excluded from 2027. No new complete monthly market extraction; statuses unchanged.

## 86. Visit London — February–December guides and primary date verification (1 December 2026)

Source surfaces: https://www.visitlondon.com/things-to-do/london-by-month plus individual pages ending /february, /march, /april, /may, /june, /july, /august, /september, /october, /november, /december; https://www.visitlondon.com/things-to-do/whats-on/special-events/london-events-calendar and https://www.visitlondon.com/things-to-do/whats-on/special-events . February–October guides have 2027 headings, November/December still 2026. August's heading says 2027 but standfirst says 2026: validate each event year. Annual calendar has mixed-year entries and conflicting dates, not a single consistent 2027 dataset. Targeted extraction of dated core and extended leads, not full enumeration.

| Event | 2027 dates | Verification and scope |
|---|---|---|
| Kew Orchid Festival | 6 Feb–14 Mar | Kew Gardens; primary https://www.kew.org/kew-gardens/whats-on/orchids ; comparator February/March |
| Orchids After Hours | 12–13, 19–20, 26–27 Feb | Supplemental primary related programme https://www.kew.org/kew-gardens/whats-on/orchids-after-hours ; six evenings, separate tickets, not assumed comparator listing |
| Hackney Flea Market | 3–4 Apr | Operator https://hackneyfleamarket.com/?page=2 confirms dates and hours 10–17; precise venue identity check needed before publication |
| London Games Festival | 12–19 Apr | https://festival.games.london/ ; separate public and trade sessions, individual admission eligibility to reconcile |
| Brick Lane Jazz Festival | 22–25 Apr | Truman Brewery and surrounding venues; https://www.bricklanejazzfestival.com/ ; extended music |
| RHS Chelsea Flower Show | 18–22 May | Royal Hospital Chelsea; https://www.rhs.org.uk/shows-events/news/rhs-shows-2027 ; public versus members-only days still to check |
| Pride in London | 3 Jul | Organiser https://prideinlondon.org/ and https://events.prideinlondon.org/parade2027/rta confirm date; route details subject to update |
| London Design Festival | 18–26 Sep | Organiser https://londondesignfestival.com/ confirms anniversary edition; individual programme pending |
| EFG London Jazz Festival | 12–21 Nov | Organiser indexed homepage https://efglondonjazzfestival.org.uk/ confirms date, direct crawling restricted; annual comparator still lists 13–22 Nov 2026. Extended music |

Further comparator leads by month, awaiting individual primary-source verification (not publishable as confirmed):
- Feb: Lunar New Year celebrations on 7 Feb per month guide, annual calendar 6–20 Feb and special-events page exact date TBC. Distinguish lunar date from parade. London Fashion Week 19–23 Feb per month guide, annual calendar TBC; Pancake Day 9 Feb, individual market races not confirmed.
- Mar: St Patrick's Day parade date not confirmed (annual page 15 Mar without year); Tri Design Festival TBC; Easter weekend 26–29 Mar, not an individual event. Annual calendar misplaces Good Friday Passion of Jesus under April, so verify separately.
- Apr/May: Hampton Court Tulip Festival comparator 11 Apr–5 May conflicts with organiser's predicted peak flowering 3–18 Apr (https://hrp-prd-tm.trafficmanager.net/hampton-court-palace/whats-on/tulip-festival/). Do not equate bloom forecasts with public festival operating dates; resolve. Vaisakhi 17 Apr and Eid on the Square 22 May listed in annual calendar; City Hall confirmation outstanding. St George's Day 19 Apr listed without year. Multitudes 22 Apr–2 May, London Craft Week, Cross the Tracks 30 May.
- Jun: Trooping the Colour 12 Jun per summer guide but special-events page TBC; separate exact ceremonial dates from public tickets. Meltdown already verified. 
- Jul: Rathayatra 24 Jul per annual calendar, organiser verification outstanding. Proms date span conflict: annual calendar 16 Jul–1 Sep, summer guide 16 Jul–11 Sep. Do not adopt either end date without organiser confirmation.
- Aug: Notting Hill Carnival 28–30 Aug per comparator; individual day and primary confirmation outstanding; Greenwich+Docklands International Festival Aug/Sep dates pending, All Points East dates to verify.
- Sep: Totally Thames 1–30 Sep and Black on the Square 4 Sep comparator dates; primary confirmation pending. Open House Festival, Great River Race, CelebrASIA, Fashion Week dates TBC.
- Oct: BFI London Film Festival 6–17 Oct from updated month guide; annual guide TBC, retrieved BFI programme still 2026. Frieze London and Masters dates TBC. Diwali in Trafalgar Square 29 Oct comparator-only; do not confuse religious festival date with public square programme. Black History Month is a programme umbrella, not a single bookable event.
- Nov: dedicated month guide and annual calendar carry 2026 Lord Mayor's Show, Remembrance and fireworks details; only the Jazz Festival edition independently advanced to 2027 here. 
- Dec: month guide still 2026; annual calendar's Christmas tree switch-on and Chanukah Menorah dates lack explicit year, no 2027 December programme established in this pass. Do not roll forward 2026 events. Exclude Warner Bros Studio Tour in Hertfordshire even when marketed as London. Generic holiday dates, restaurants and standard attraction opening hours are not dated public events.

February–November P (November based on comparator annual series lead independently updated to 2027); December N (no dated target-year inventory in inspected guide; not zero events). Visit London all 12 cells investigated to some degree. Overall 81 P, 24 R, 18 N, 33 pending, 0 C; 123/156 investigated to some degree. No production data changed; detailed per-event reconciliation and remaining source extraction outstanding. Next AskGreaterLondon, OnToday Greater London, In London Today (11 outstanding months each).

## 87. AskGreaterLondon — outstanding 2027 source discovery (1 December 2026)

https://www.askgreaterlondon.co.uk/events remains a stale 16 November 2026 snapshot, with 3,846 further-out entries in the summary. It exposes town, keyword and category controls but no accessible explicit future month selector. The Markets & Fairs category link https://www.askgreaterlondon.co.uk/events?category=Markets+%26+Fairs&town= returned HTTP 429. No authenticated access, undocumented endpoints or rate-limit circumvention attempted. Grouped indexed searches spanning February–December, plus individual February/March checks, returned mostly wrong-year or out-of-region records. Not a complete extraction.

- Welly Wednesdays, George & Dragon: repeated records https://askgreaterlondon.co.uk/events/1367773 and https://www.askgreaterlondon.co.uk/events/1178185 describe six genuine 2027 dates across Jan–Mar, but venue primary https://www.georgeanddragonchipstead.com/whats-on locates it in Chipstead near Sevenoaks, Kent. Exclude all six; one comparator URL also returned 404.
- Forest School Training at Gillham Wood, Bexhill-on-Sea, includes 23–25 February 2027 module, postcode TN39 3BA, outside Greater London. https://www.askgreaterlondon.co.uk/events/1639 .
- Rochester Art Fair 12 March 2027 is indexed on https://www.askgreaterlondon.co.uk/towns/the%20precinct ; venue in Rochester, not Greater London; not primary date-verified as out-of-scope.
- Prague Christmas Market trip via Gatwick, https://www.askgreaterlondon.co.uk/events/858926 ; actual event overseas, departure airport outside Greater London.
- Rural Resilience 2027 is a November 2026 conference in Wittersham, Kent (https://askgreaterlondon.co.uk/events/1167067); multiple Kent school tours are for 2027 admissions but take place in 2026. Exclude wrong-year and wrong-region results.
- Live feed itself labels Tonbridge, Sittingbourne, Rochester, Uckfield and Folkestone as Greater London; geographic label cannot be trusted. News stories also appear as events. Require independently established borough/postcode and actual event date.

Jan P retained; Feb–Dec N (no reliable in-scope target-year inventory located in this grouped discovery pass, not individually enumerated months). 81 P, 24 R, 29 N, 22 pending, 0 C; 134/156 attempted to some degree.

## 88. OnToday Greater London — remaining month source discovery (1 December 2026)

https://greater-london.ontoday.uk/ current snapshot reports 432 today and 3,378 upcoming events/attractions; https://greater-london.ontoday.uk/?category=Shopping+%26+Markets reports 16 today, 33 upcoming and 9,276 historical/current events across the site. These counts are not 2027 counts, are dynamic, and cannot be reconciled against the previous snapshot as if a fixed inventory. Public navigation exposes weekend, Christmas, Boxing Day, booking, category and district filters, but no explicit date-range/year selector established in accessible page. Grouped indexed February–December searches and separate February/March checks did not locate a reliable target-month dataset.

Sample category quality: Camden Lock Market, Netil Market, Walthamstow Market and Tooting Market listed as attractions (recurring venue operation rather than independently dated 2027 events); Kingston Christmas Market lists a seasonal venue with no 2027/28 dates. Private Lives and History in the Making are exhibitions categorised Shopping & Markets, not markets. Advertised tours and standard attractions are mixed in. Hogwarts in the Snow through 17 January 2027 is at Leavesden, Hertfordshire, outside Greater London. The education feed includes a museum closure on 1 January, not an event. An indexed January wellness event (Intuitive Activations with Laura Day, 29 January, HOME Wellness Primrose Hill, https://greater-london.ontoday.uk/?booking=Required&category=Health%2C+Fitness+%26+Wellbeing) is an extended workshop lead, not primary-verified. No complete extraction or production identity matching.

Jan P retained; Feb–Dec N (grouped discovery only, no reliable target-year inventory located). 81 P, 24 R, 40 N, 11 pending, 0 C; 145/156 attempted to some degree.

## 89. In London Today — New Year's Day correction and later-month discovery (1 December 2026)

Newly located https://www.inlondontoday.com/christmas/new-years-day has ten explicitly dated 1 January 2027 listings; January upgrades N to P. The ten titles are enumerated below, not the entire January inventory. https://www.inlondontoday.com/christmas/markets remains the 2026 season guide. Grouped indexed searches February–December plus individual February–May searches did not locate later 2027 inventory; no year selector or complete source denominator established.

| New Year's Day listing | Evidence and disposition |
|---|---|
| Queen's House Ice Rink | Greenwich, comparator date; primary session still to check https://www.rmg.co.uk/queens-house/attractions/queens-house-ice-rink |
| Winter Palace: Christmas Beast Ball | Hampton Court Palace, distinguish 2026/27 edition from separately announced 2027/28 edition; primary session pending https://www.hrp.org.uk/hampton-court-palace/whats-on/winter-palace/ |
| Kingston Christmas Market | Local BID confirms 12 Nov 2026–3 Jan 2027; All Saints Church extension ends 24 Dec, separate location. https://www.kingstonfirst.co.uk/christmas-in-kingston-2026-everyones-coming-to-ours/ ; https://kingstonuponthames.info/christmas |
| Festive Lights at Young V&A | Museum confirms until 4 Jan 2027; listing start date varies between museum pages (27 vs 30 Nov), exact 1 Jan opening to verify. https://www.vam.ac.uk/event/p1O2wn5Vn1e/festive-lights-at-young-v-a-nov-2026-jan-2027 |
| Hampton Court Palace Ice Rink | Separate from Winter Palace; comparator session, primary check pending https://www.hamptoncourtpalaceicerink.co.uk/opening-times-prices/ |
| Save the Sleigh Trail | Morden Hall Park; National Trust confirms end 3 Jan 2027, headline start 28 Nov 2026, verify exact 1 Jan site access and gift collection. https://www.nationaltrust.org.uk/visit/london/morden-hall-park/events/5630136f-0e87-427a-8f16-3ee98cd1432a |
| Skate at Somerset House | Comparator ends 10 Jan 2027; primary session check pending https://www.somersethouse.org.uk/skate-times-tickets-faqs |
| Southbank Centre Winter Market | Incorrect comparator 1 Jan opening and 4 Jan end. Organiser explicitly closed 1 Jan and from 3 Jan onwards, despite headline season ending 3 Jan. Treat 2 Jan as last indicated trading day, verify schedule before production update. https://www.southbankcentre.co.uk/activity/winter-market/?eventId=925038 |
| Skate Leicester Square | Comparator includes market stalls alongside skating; separate market/ice-rink programme and session verification pending https://www.skateleicestersquare.co.uk/ |
| Hyde Park Winter Wonderland | Comparator ends 3 Jan 2027, previously verified section 82 https://hydeparkwinterwonderland.com/ |
| Christmas at Kew | Comparator ends 3 Jan 2027; primary session check pending https://www.kew.org/kew-gardens/whats-on/christmas |

Correction: the New Year's Day guide contains eleven listings (the earlier quick count of ten omitted one of the two Hampton Court programmes). All eleven listed above; no claim of completeness for January. Scope includes Hampton Court only under the agreed Greater London geographic boundary where venue coordinates/borough support it; postal address alone insufficient.

Jan P, Feb–Dec N. Final initial-discovery matrix: 82 P, 24 R, 50 N, 0 pending, 0 C; 156/156 attempted to some degree. N is a grouped or targeted discovery outcome, not evidence of no events or exhaustive month extraction. No production changes.

## 90. Initial matrix milestone and reconciliation plan (1 December 2026)

All 13 comparators now have a preliminary status for all 12 months. This is the end of initial discovery only, not completion of the parity audit. Section 27 remains the live matrix. 82 partial cells, 24 recurring-directory cells, 50 unavailable/unlocated dated-inventory cells, zero fully reconciled cells. The remaining work is substantive:
1. Establish an explicit source denominator where accessible, or document source limitations and schedule revisits for rolling/unannounced programmes.
2. Build a structured identity ledger of unique event series and dated instances, preserving comparator links and primary evidence, with date/venue/borough and scope classification.
3. Compare against actual 2027 production data as well as the research inventory. Mark covered, partial, missing, date unconfirmed, excluded, unresolved. Resolve duplicate and wrong-year records.
4. Start with core markets/fairs and previously enumerated Roam and Stallday identities, respecting Stallday's licensing/access restrictions; then specialist operators and primary confirmed fairs/festivals. Do not republish competitor directory content as a feed.
5. Independently confirm missing in-scope dates, stage additions in a separate implementation PR with tests/validation, and revisit unresolved months as organisers announce dates.

No claim of full parity, no production changes, no automatic merge.

## 91. Production-data baseline and reconciliation batch 1 (1 December 2026)

Inspected actual annual schedule and shared catalogue on main and research branch (identical blobs: js/data/2027/calendar.js 53537f658d4518c32e303b178018358bdf6f0e7e; js/data/eventCatalog.js f64a4cbb62917984936c2e5a95540100c288a1fd). Parsed the JSON individualEvents array and enumerated the recurring rules. There are 94 individual entries, 13 distinct individual event IDs, six monthly rules and one weekly rule (20 unique scheduled IDs overall). These are not 20 physical series: some IDs cover multiple venues/editions. Catalogue-only definitions are not scheduled coverage. Public ACTIVE_YEAR remains 2026. Earlier benchmark references to additions do not establish actual code coverage; use these blobs as the comparison baseline.

### London Farmers' Markets — 19 absent series

All 19 operator directory identities in section 26 are missing from the actual annual file/catalogue, not just missing title matches. Official https://www.lfm.org.uk/markets-home/ and https://www.lfm.org.uk/markets/show_nearest/ establish standing schedules; confirm exceptions and venue/borough before staging. Ealing's dedicated https://www.lfm.org.uk/markets/ealing/ confirms return to Leeland Road W13 9HH, resolving older temporary The Avenue W13 8PH listings (https://www.lfm.org.uk/news/a-busy-few-weeks-ahead/). Use individual operator URLs for implementation and do not infer every 2027 date is confirmed. Bloomsbury Lunch is one series on two weekdays; Chapel Market's general street market is a separate identity from Islington Farmers' Market. The Westminster Bridge Lunch market is at St Thomas' Hospital Gardens on the Lambeth side. Marylebone appears in both comparator sources; count once.

### Antiques Fair Map and additional primary market leads

| Series | Published dates / rule | Production comparison | Primary source and caveat |
|---|---|---|---|
| Crook Log Antique & Collectors Fair, Bexleyheath | 10 Jan, 7 Mar, 9 May, 3 Oct | Missing, four announced dates | https://www.haddonevents.co.uk/2027-dates.html confirms all four, DA7 4HH; public 10–16 shown for January, later hours to check; old /20262027-dates.html now 404 |
| Wimbledon Homes & Antiques Fair, Raynes Park | 4 Apr, 2 May, 20 Jun, 18 Jul, 15 Aug, 5 Sep | Missing, six announced dates | https://sentry.sunburyantiques.com/wimbledon/ confirms full schedule, SW20 8TE, 09:30–14:00 |
| Hackney Flea Market, Abney Hall | 9–10 Jan, 13–14 Feb, 13–14 Mar, 3–4 Apr, 8–9 May, 12–13 Jun, 10–11 Jul, 28–29 Aug, 11–12 Sep, 16–17 Oct, 27–28 Nov | Missing, 22 announced day entries | https://hackneyfleamarket.com/?page=2 and https://hackneyfleamarket.com/ ; 10–17, N16 0AS; not Local Makers Market despite overlapping venue |
| Giant London Flea, Olympic Park | 3 Jan, 7 Feb, 7 Mar | Missing; Jan/Feb clear, March date range malformed | Same operator; Jan ticket https://www.eventbrite.co.uk/e/the-giant-london-flea--tickets-2002795436063 confirms 10–17 (operator erroneously says 05:00 end); March ticket link returned 404, hold March pending |
| Big South London Flea, Copeland Park | 16 Jan, 10 Apr, 23 Oct | Missing, three announced dates | Operator and January ticket https://www.eventbrite.co.uk/e/the-big-south-london-flea-tickets-1984116401568 confirm Jan 16 10–17 |
| Peckham Salvage Yard, Copeland Park | 17 Jan, 11 Apr, 24 Oct | Missing, three announced dates | January separate ticket https://www.eventbrite.co.uk/e/peckham-salvage-yard-tickets-1984116759639 confirms Sunday 17 Jan only; do not duplicate Jan 16 based on broader operator range. Related weekend with Big South London Flea. |
| Walthamstow Flea Market, Big Penny Social | 18 Jul, 3 Oct | Missing, two announced dates | Operator, 11–17, E17 6AL |
| Marylebone Farmers' Market | Sundays | Missing, counted within 19 LFM | Operator directory above |
| Greenwich Market | Standing daily market | Missing identity; individual 2027 operation not checked here | Primary recurrence and hours still to reconcile |
| Old Spitalfields Thursday antiques and vintage | Standing Thursday market | Missing identity; individual 2027 operation not checked here | Primary recurrence and hours still to reconcile |
| Under The Flyover Flea, Hammersmith | 1 May, 19 Jun, 7 Aug, 18 Sep | Missing, four announced dates; supplemental operator lead | https://hackneyfleamarket.com/?page=2 ; 10–17, W6 9PJ; exact pitch location to verify |
| Drumsheds Flea, Tottenham | 6 Jun, 26 Sep | Missing, two announced dates; supplemental operator lead | https://hackneyfleamarket.com/?page=2 ; 10–16, N18 3HF; both editions share series |
| Spitalfields Arts Market, Market Street | 5–7 Mar, 2–4 Apr, 7–9 May, 4–6 Jun, 2–4 Jul, 6–8 Aug, 3–5 Sep, 1–3 Oct, 5–7 Nov, 3–5 Dec | Missing, 30 announced day entries | https://www.spitalfields.co.uk/spitalfields-arts-market/ ; public hours still to verify; separate from Old Spitalfields Thursday antiques and daily traders market |

Batch counts: 31 unique missing identities (19 LFM + 9 additional Antiques Fair Map identities after removing Marylebone overlap + two supplemental flea series + Spitalfields Arts Market). Of these, 19 have primary standing recurrence, 10 have at least one clearly announced 2027 date, two require primary recurrence verification. Count of clearly announced dated day entries is 78 (Crook 4 + Wimbledon 6 + Hackney 22 + Giant 2 + Big South 3 + Peckham 3 + Walthamstow 2 + Flyover 4 + Drumsheds 2 + Arts 30); additional Giant March unresolved. No individual weekly market days counted in that total. Some hours/precise boroughs remain outstanding. No source-month cell promoted to C because broader source and identity reconciliation is incomplete. No production edits, tests or deployment in this research pass. Next: reconcile Roam market series against this baseline, extend operator-primary register, then stage implementation separately.

## 92. Roam market reconciliation — council/operator batch (1 December 2026)

Compared against the unchanged production blobs recorded in section 91. The following 21 canonical candidate identities are absent from the actual 2027 schedule and from the 31 missing identities already counted. All have current council/operator evidence for market operation. The identifiers below are research ledger keys, not production IDs. This is a targeted Roam-led batch with council directory cross-checks, not complete Roam enumeration. Bethnal Green Market is included on council evidence as a supplemental lead if its direct Roam card cannot be established. Standing trading patterns are not independently confirmed future sessions.

| Ledger key | Identity | Borough | Location | Published schedule | Source key |
|---|---|---|---|---|---|
| columbia-road-flower | Columbia Road Flower Market | Tower Hamlets | Columbia Road E2 | Sun 08:00–14:00 | TH |
| petticoat-lane | Petticoat Lane Market | Tower Hamlets | Middlesex Street E1 | Sun 09:00–15:00 | TH |
| petticoat-lane-food | Petticoat Lane Street Food | Tower Hamlets | Wentworth Street E1 | Mon–Fri 08:00–16:00 | TH |
| whitechapel | Whitechapel Market | Tower Hamlets | Whitechapel Road E1 | Mon–Sat 08:00–18:00 | TH |
| chrisp-street | Chrisp Street Market | Tower Hamlets | Chrisp Street E14 | Mon–Sat 08:00–18:00 | TH |
| roman-road | Roman Road Market | Tower Hamlets | Roman Road E3 | Tue/Thu/Sat 08:00–18:00 | TH |
| roman-road-square | Roman Road Square Market (Globe Town) | Tower Hamlets | Roman Road Square E2 0RN | Mon–Sat 08:00–18:00 | TH |
| watney | Watney Market | Tower Hamlets | Watney Street E1 | Mon–Sat 08:30–18:00 | TH |
| bethnal-green | Bethnal Green Market | Tower Hamlets | Bethnal Green Road E2 | Mon–Sat 08:00–18:00 | TH |
| kelland-road | Kelland Road Market | Newham | Plaistow E13 | Tue/Thu/Fri/Sat 09:00–18:00 | N9 |
| woodgrange | Woodgrange Market | Newham | Woodgrange Road E7 | Sat 10:00–16:00 | N9 |
| stratford-indoor | Stratford Indoor Market | Newham | Stratford Shopping Centre E15 1NG | Mon–Sat 09:00–18:00; Sun 10:00–16:00 | N6 |
| stratford-outdoor | Stratford Outdoor Market | Newham | The Broadway E15 1NG | Tue–Sat 09:00–18:00; casual Sunday (check hours) | N7 |
| the-grove | The Grove Market | Newham | The Broadway E15 1NG | Tue–Sat 09:00–18:00 | N8 |
| stepney-farm | Stepney City Farm Farmers' Market | Tower Hamlets | Stepney Green E1 3DG | Sat 10:00–15:00 operator; farm says 16:00 | ST |
| victoria-park | Victoria Park Market | Tower Hamlets | Nightwalk E2 9JW | Sun 10:00–16:00 | VP |
| walthamstow-sunday-social | Walthamstow Sunday Social Market | Waltham Forest | High Street E17 7JY | Sun 10:00–16:00 | WS |
| deal-porter-square | Deal Porter Square Market | Southwark | 21 Surrey Quays Road SE16 7AR | Daily 10:00–20:00 | DP |
| strutton-ground | Strutton Ground Market | Westminster | Strutton Ground SW1 | Mon–Fri 08:00–18:00 | SG |
| shepherds-bush | Shepherd's Bush Market | Hammersmith and Fulham | Uxbridge Road W12 8DF | Mon–Sat 09:00–18:00; generally closed bank holidays | SB |
| elephant-passage | Latin American Market at Liverpool Grove / Elephant Passage | Southwark | Liverpool Grove SE17 2HH | 52 council-published Saturdays, 2 Jan–25 Dec 2027; listed 09:55–15:55, description 10:00–16:00 | LA |

Primary source register (rechecked in this pass):
- TH: https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_in_tower_hamlets.aspx
- N9: https://www.newham.gov.uk/community-parks-leisure/newham-markets/9
- N6: https://www.newham.gov.uk/community-parks-leisure/newham-markets/6
- N7: https://www.newham.gov.uk/community-parks-leisure/newham-markets/7
- N8: https://www.newham.gov.uk/community-parks-leisure/newham-markets/8
- ST: https://www.weareccfm.com/our-markets/stepney/ ; https://stepneycityfarm.org/at-the-farm/farmers-market/
- VP: https://victoriaparkmarket.com/
- WS: https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-sunday-social-market
- DP: https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/deal-porter-square
- SG: https://www.westminster.gov.uk/markets-and-street-trading/markets-westminster/strutton-ground-market-sw1
- SB: https://shepherdsbushmarket.org/visiting/
- LA: https://www.southwark.gov.uk/southwark-presents/latin-american-market-liverpool-grove

Decisions and unresolved details:
- Stratford Outdoor Market and The Grove have the same broad address but separate council pages and differing trading arrangements; retain separate identities/subareas, not an automatic alias. Verify pitch boundaries and display grouping before implementation. Stratford Indoor is separately located inside the shopping centre.
- Roman Road Square (Globe Town) and Roman Road Market have distinct locations and weekly schedules. Petticoat Lane Sunday general market and weekday street-food programme are separate trading formats. Columbia Road Flower Market is unrelated to the scheduled Chiswick Flower Market.
- Stepney market operator lists a 15:00 close while the farm's market page says 16:00; prefer the operator for a provisional schedule, retain conflict. Walthamstow Sunday Social is distinct from the traditional Walthamstow street market, LFM farmers' market and flea market.
- Southwark's Latin American Market page explicitly lists every Saturday from 2 January through 25 December 2027 (52 entries); the stated times differ by five minutes between description and individual listings. The final Christmas Day occurrence looks generated by the council's weekly calendar, so obtain specific holiday confirmation; 52 published dates are not 52 independently confirmed openings. Count once as a dated series, not also as a new standing-only series. 
- Many general street markets operate most days. Include them in the agreed public-market research scope, but avoid treating ordinary shop opening hours as special events. Implementation should support weekday sets and holiday exclusions, and consider separate visual treatment for frequent/daily markets. No assumption that every bank holiday trades.
- Do not count LFM identities, Greenwich Market, Spitalfields Arts Market or Thursday antiques again. Full remaining Roam title extraction and alias reconciliation still needed.

Batch: 21 additional missing market identities (20 standing schedules, one with 52 explicitly listed dates). Cumulative 52 missing identities: 39 primary standing schedules, 11 with published target-year dates, two awaiting recurrence verification. Prior 78 announced dated entries plus 52 newly council-published dates = 130 published day entries, with the above qualifications; no extrapolated weekly sessions included. No cells promoted to fully reconciled. No production changes. Next: remaining Newham markets and London council/operator street-market and specialist-market identities in Roam's extracted registers.

## 93. Roam reconciliation — traditional and independent markets (1 December 2026)

Rechecked production schedule/catalogue blobs against section 91; unchanged. Cross-referenced the earlier Roam title registers and sections 91–92 to avoid recounting identities. The following 26 additional identities are absent from both scheduled data and prior missing-series batches. Public schedules are standing rules, not guaranteed 2027 sessions; borough/location metadata must be verified at implementation, in particular Stroud Green Primary School near the borough boundary.

| Ledger key | Market | Borough | Location | Standing trading pattern | Source |
|---|---|---|---|---|---|
| archway | Archway Market | Islington | Navigator Square | Sat 10–17 | I |
| camden-passage | Camden Passage Market | Islington | Angel, Camden Passage | Wed/Sat 08–approx 17; other days variable | I |
| chapel | Chapel Market | Islington | Chapel Market, Angel | Tue–Sat 09–18; Sun 08:30–16 | I |
| exmouth | Exmouth Market | Islington | Exmouth Market, Clerkenwell | Mon–Fri 09–18 | I |
| nags-head-indoor | Nag's Head Indoor Market | Islington | 22 Seven Sisters Road N7 6AG | Mon 08–20:30; Tue–Thu 08–21:30; Fri/Sat 08–22:30; Sun 08–20 | I |
| stroud-green | Stroud Green Market | Haringey | Stroud Green Primary School | Sun 10–14:30 | I |
| tufnell-park | Tufnell Park Market | Islington | Yerbury Primary School | Sat 10–14:30 | I |
| whitecross | Whitecross Street Market | Islington | Whitecross Street | Mon–Thu 11–14; Fri 09–18 | I |
| broadway-hackney | Broadway Market | Hackney | London Fields E8 | Sat 09–17; Sun 10–17 | H1 |
| ridley-road | Ridley Road Market | Hackney | Ridley Road E8 2NP | Mon–Sat 09:30–16; public/bank holidays closed except Good Friday | H2 |
| hoxton-street | Hoxton Street Market | Hackney | Hoxton Street N1 | Sat 09–16; public/bank holidays closed except Good Friday | H3 |
| chatsworth-road | Chatsworth Road Market | Hackney | Lower Clapton E5 0LH | Sun 10–17 | H4 |
| catford | Catford Market | Lewisham | Catford Broadway | Mon–Sat 09–17 | L |
| deptford | Deptford Market | Lewisham | Deptford High Street / Douglas Way | Wed/Fri/Sat 09–17:30 | L |
| lewisham | Lewisham Market | Lewisham | Lewisham Shopping Centre frontage | Mon–Sat 09–18; Sun 10–16 | L |
| brockley | Brockley Market | Lewisham | Lewisham College car park SE4 1UT | Sat 10–14 | L |
| telegraph-hill | Telegraph Hill Market | Lewisham | Lower Park SE14 5LS | Sat 10–15 | L |
| beckenham-place | Food & Farmers Market at Beckenham Place Park | Lewisham | Beckenham Hill Road BR3 1SY | Sun 10–15 | L |
| horniman | Horniman Market | Lewisham | 100 London Road SE23 3PQ | Sun 10–15 | L |
| berwick-street | Berwick Street Market | Westminster | Soho W1 | Mon–Sat 08–18 | W1 |
| church-street | Church Street Market | Westminster | Church Street NW8 | Mon–Sat 08–18 | W2 |
| rupert-street | Rupert Street Market | Westminster | Soho W1 | Mon–Sat 15–22; themed trading days variable | W3 |
| tachbrook | Tachbrook Street Market | Westminster | Pimlico SW1 | Mon–Sat 08–18 | W4 |
| east-street | East Street Market | Southwark | Walworth Road SE17 1EL | Tue–Fri 08–17; Sat 08–18:30; Sun 08–16 | S1 |
| blue-market | The Blue Market | Southwark | 4 Market Place SE16 3UQ | Mon–Sat 09–17 | S2 |
| old-spitalfields-daily | Old Spitalfields Daily Market | Tower Hamlets | Old Spitalfields Market | Fri–Wed; retail stalls closed Thursday for antiques; exact daily times pending | O |

Primary sources (accessed 1 Dec 2026):
- I: https://www.islington.gov.uk/business/markets/market-information-for-customers
- H1: https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/broadway-market
- H2: https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/ridley-road-market
- H3: https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/hoxton-street-market
- H4: https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/chatsworth-road-market
- L: https://lewisham.gov.uk/inmyarea/markets/deptford-markets
- W1: https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster/berwick-street-w1
- W2: https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster/church-street-nw8
- W3: https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster/rupert-street-w1
- W4: https://www.westminster.gov.uk/markets-and-street-trading/markets-westminster/tachbrook-street-market-sw1
- S1: https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/east-street
- S2: https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets/blue-market
- O: https://www.oldspitalfieldsmarket.com/events/daily-market (indexed operator snippet; direct fetch 502)

### Reconciliation corrections for two previously counted identities

- Greenwich Market: official operator https://greenwichmarket.london/visit-us/ confirms daily 10:00–17:30 including bank holidays except Christmas Day. Explicit stall closures on Mondays 4, 11, 18, 25 January and 1, 8 February 2027; normal Mondays resume 15 February. Surrounding shops may remain open during these closures. Arts/crafts trades Mon/Wed/Fri/weekends; antiques/collectables Tue/Thu/Fri. Represent as one market with day-specific formats unless independently bookable events justify separate identities. The separate Cutty Sark Street Food Market's page has a 2026 end date; do not infer its 2027 restart. Promote existing Greenwich identity from awaiting recurrence to standing schedule; no new identity count.
- Old Spitalfields Thursday Antiques Market: operator indexed page https://www.oldspitalfieldsmarket.com/events/antiques-market confirms Thursday trading; official Visit London listing https://www.visitlondon.com/things-to-do/place/449058-old-spitalfields-market corroborates. Direct operator page timed out on this pass, so retain prior hours evidence from section 11 pending recheck. Promote existing identity from awaiting recurrence to standing schedule. The newly counted Daily Market is a separate operator-defined retail stall programme excluding Thursdays (not the opening hours of the entire venue); do not conflate with Spitalfields Arts Market, vinyl market or Thursday antiques.

### Implementation and data-quality notes

- Islington Farmers' Market already counted in the LFM batch; distinct from Chapel Market's general trading. Camden Passage umbrella has multiple areas; avoid counting them again without a genuinely independent programme. Nag's Head open-air market and Sunday car boot are separate supplemental leads not counted in this batch.
- Lewisham council's current directory explicitly supports the Beckenham Place Park market within its own borough listing, despite BR3 postal address. Blackheath is already counted with LFM; Catford's covered market is a separate uncounted supplemental lead. Deptford High Street and Douglas Way retained under one series until distinct schedule evidence warrants splitting.
- Westminster's Rupert Street themed days may change. Maida Hill was not counted because the retrieved council snippet does not establish current trading days. Council trading hours are published hours, not promises that every stall is present throughout.
- Hackney's public-facing current market pages take priority over older trader licensing rules for visitor hours. Ridley Road's published holiday exceptions require implementation, not just ordinary weekly recurrence.
- Existing counts: 52 missing identities (39 standing, 11 published dates, two unresolved). Added 26 standing identities; upgraded both unresolved identities to standing. Cumulative 78 missing identities (67 standing, 11 dated, zero awaiting basic recurrence within this counted set). The previous 130 published missing day entries remain unchanged; closure dates are not additional event days. No full source-month reconciliation completed. No production edits or tests run. Next: remaining Roam market titles, notably specialist antique/food market operators and outer borough council markets.

## 94. Roam reconciliation — specialist antiques and independent food markets (1 December 2026)

Compared all 17 identities below with the production baseline in section 91 (annual and catalogue blobs unchanged) and previously counted identities in sections 91–93. Each is a missing market identity with primary standing-schedule evidence, not a claim that all future sessions are independently dated. Prior Roam extraction sources are in sections 11–68; operator sources rechecked in this pass.

| Ledger key | Market | Borough | Location | Published standing pattern | Primary source |
|---|---|---|---|---|---|
| bermondsey-antiques | Bermondsey Antique Market | Southwark | Bermondsey Square SE1 3UN | Fri 06–14 | https://bermondseyantiquemarket.co.uk/ |
| maltby-street | Maltby Street Market | Southwark | Ropewalk SE1 | Sat 10–17; Sun 11–16; summer Fri 17:30–21 | https://www.maltbystreetmarket.co.uk/welcome |
| fulham-farmers | Fulham Farmers' Market | Hammersmith and Fulham | New Kings Road School SW6 4LY | Sat 09:30–15 | https://www.fulhamfarmersmarket.com/ |
| alexandra-palace-farmers | Alexandra Palace Farmers' Market | Haringey | Alexandra Palace Park or Campsbourne School | Sun 10–15; location varies | https://www.alexandrapalace.com/things-to-do/farmers-market/ |
| crystal-palace-food | Crystal Palace Food Market | Croydon | Haynes Lane SE19 3AP | Sat 10–15 | https://www.crystalpalacefoodmarket.co.uk/getting-there/ |
| north-cross-road | North Cross Road Market | Southwark | East Dulwich SE22 | Sat 08–17 | https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/north-cross-road |
| west-green | West Green Market | Haringey | West Green Road N15 | First Sat monthly; hours not established | https://westgreenmarket.com/ |
| lower-marsh | Lower Marsh Market | Lambeth | Lower Marsh SE1 7RG | Mon–Fri 11–15; reopens 4 Jan | https://www.lowermarshmarket.com/visit |
| st-james-street-food | St James's Piccadilly Street Food Market | Westminster | 197 Piccadilly W1J | Mon–Fri 11–15; holiday exceptions | https://www.sjp.org.uk/whats-on/street-food-market/ |
| borough-market | Borough Market | Southwark | 8 Southwark Street SE1 1TL | Tue–Sun; closed Mondays normally; daily in festive period; normal hours return 2 Jan | https://boroughmarket.org.uk/frequently-asked-questions/ ; https://boroughmarket.org.uk/events/bank-holiday-opening-times/ |
| canopy | Canopy Market | Camden | West Handyside Canopy N1C 4BH | Wed 12–19, Thu/Fri 12–20, Sat/Sun 11–18; bank holiday Mon 11–18; Wed/Thu food only | https://www.kingscross.co.uk/the-canopy-market |
| brixton-village-market-row | Brixton Village / Market Row | Lambeth | Atlantic Road / Coldharbour Lane SW9 | Mon 08–18; Tue–Sun 08–23:30; individual units vary | https://www.wearebrixtonvillage.co.uk/plan-your-visit/ |
| alfies | Alfies Antique Market | Westminster | 13–25 Church Street NW8 | Tue–Sat 10–18 (prior section 11 evidence) | https://alfiesantiques.com/faqs/ |
| stoke-newington-farmers | Stoke Newington Farmers' Market | Hackney | St Paul's Church Stoke Newington Road N16 | Sat 10–14:30 | https://growingcommunities.org/market |
| portobello-green | Portobello Green Market | Kensington and Chelsea | Under Westway W10 | Fri–Sun 09–17; day-specific vintage/fashion/flea formats | https://www.portobellofashionmarket.com/index.html |
| portobello-road | Portobello Road Market | Kensington and Chelsea | Portobello Road / Golborne Road | Full market Fri/Sat; Sat main antiques day; partial weekday trading and seasonal Sundays; detailed hours pending | https://kensingtonandchelsea.london/events/portobello-road-market ; https://visitportobello.com/antiques |
| spitalfields-vinyl | Old Spitalfields Vinyl Market | Tower Hamlets | Old Spitalfields Market E1 6EW | First and third Fri 10–17 preferred; conflicting older operator article | https://www.oldspitalfieldsmarket.com/journal/25-years-of-the-vinyl-market ; https://oldspitalfieldsmarket.com/events |

### Schedule and identity decisions

- Borough Market: official FAQ says normally closed Mondays; the currently displayed December hours are explicitly festive, not a normal year-round schedule. Official holiday page states 1 January 2027 closed and normal hours resume 2 January. Recheck normal weekday hours after festive season. https://boroughmarket.org.uk/visit-us/ ; https://boroughmarket.org.uk/events/christmas-at-borough-market/
- Maltby Street: do not generate Friday sessions outside summer, and do not invent summer start/end dates. Bermondsey antiques is a separate Friday series. Its visitor-facing homepage gives 06–14; earlier trader-booking page gave 07–14, as noted in section 47.
- Lower Marsh: current operator footer explicitly says closed from 25 December and reopening 4 January; exclude New Year's Day rather than blindly applying weekday recurrence. https://www.lowermarshmarket.com/visit
- Canopy: estate's year-round page confirms Wed/Thu food-only edition, full Fri–Sun market and bank holiday Monday trading. Current operator contact page displays seasonal Christmas hours through 23 December; do not propagate temporary Tue–Sun pattern into 2027. https://canopymarket.co.uk/contact/
- Alexandra Palace has an alternating venue arrangement; do not publish fixed location for every date. West Green monthly rule is explicit but no individually dated first Saturday or confirmed opening hours were visible.
- Portobello Road and separately managed Portobello Green are two counted identities. Treat Saturday antiques as a format of the main road market, not a third independent identity; same for Portobello Green's Friday/Saturday/Sunday formats. Brixton Village and Market Row are counted as one grouped trader-market identity, not two independent events. Alfies is a permanent antiques market, not a dated fair; retain under public-market scope with venue-specific treatment.
- Spitalfields Vinyl: direct event page timed out on recheck; multiple official operator articles state first and third Friday, one states first and second. Prefer first/third as provisional schedule, retain conflict and holiday exceptions. https://www.oldspitalfieldsmarket.com/journal/independent-traders-restaurants-stalls-oldspitalfields ; https://oldspitalfieldsmarket.com/journal/discover-the-daily-market . Do not recount daily, Thursday antiques or Market Street Arts series.
- Stoke Newington operator's current indexed page confirms Saturday hours, direct fetch presented an access challenge; separate official article corroborates. https://growingcommunities.org/blog/2026/05/why-shopping-stoke-newington-farmers-market-something-you-dont-want-miss . Alfies hours retained from previous research; holiday exceptions outstanding.

Batch total: 17 additional missing standing-schedule market identities. Cumulative 95 missing identities (84 standing, 11 with published 2027 dates). Published missing dated day entries remain 130, excluding extrapolated recurrences; closures do not increase this figure. This is not full Roam reconciliation, and no source-month cells are marked C. No production edits, tests or deployment. Next: remaining outer-borough council and community markets, including Acton, Romford, Enfield, Barking, Bromley, Walthamstow and Greenwich borough records; resolve seasonal January tails separately.

## 95. Roam reconciliation — outer London and community markets (1 December 2026)

Rechecked annual and catalogue blobs; unchanged from section 91. Compared identities with prior counted batches 91–94. Nineteen additional missing standing-schedule identities below; includes Royal Arsenal as a supplementary council/operator lead rather than asserting a direct Roam card. Barking identity is established but its exact weekday set remains disputed.

| Ledger key | Identity | Borough | Location | Standing pattern | Primary evidence / corroboration |
|---|---|---|---|---|---|
| acton-general | Acton Market | Ealing | The Mount, King Street W3 9NW | Wed–Sat 10:00–16:30; January closure | https://www.actonmarket.co.uk/opening-times |
| romford | Romford Market | Havering | Market Place, Romford | Wed/Fri/Sat; Wed/Fri 09:00–16:30, Sat 09:00–17:00 per NMTF | https://www.havering.gov.uk/romford ; https://www.nmtf.co.uk/market-near-me/romford-outdoor-market |
| enfield | Enfield Market | Enfield | Church Street EN2 6LN | Thu–Sat 09:00–16:00 | https://enfieldmarket.co.uk/visit/ |
| bromley-charter | Bromley Charter Market | Bromley | High Street pedestrian area | Thu–Sat; exact hours not established | https://www.bromley.gov.uk/markets/bromley-charter-market |
| barking | Barking Market | Barking and Dagenham | East Street IG11 8EU | Mon/Tue/Thu/Fri/Sat provisionally; Redbridge directory says Mon–Sat 09:00–17:00; Wednesday disputed | https://www.redbridge.gov.uk/discover/directory/barking-market/ ; https://www.nmtf.co.uk/market-near-me/barking-outdoor-market |
| walthamstow-traditional | Walthamstow Market | Waltham Forest | High Street E17 7JX | Tue–Fri 08:00–17:00; Sat 08:00–17:30 | https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-market |
| wood-street-indoor | Wood Street Indoor Market | Waltham Forest | 98/102 Wood Street E17 3HX | Tue–Sat 10:00–17:30; trader days vary | https://woodstreetindoormarket.co.uk/visit.html |
| lloyd-park | Lloyd Park Market | Waltham Forest | Forest Road E17 4PP | Sat/Sun 10:00–16:00; Sunday hot food only | https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/lloyd-park-market |
| surrey-street | Surrey Street Market | Croydon | Surrey Street CR0 1RG | Mon–Sat 06:00–18:00; Sun 10:30–17:00 | https://www.croydon.gov.uk/business-licences-and-tenders/markets/find-market/surrey-street-market |
| beresford-square | Beresford Square Market | Greenwich | Beresford Square SE18 6AY | Daily 08:00–16:00; holiday hours vary | https://www.royalgreenwich.gov.uk/directory_record/2678/beresford_square_market |
| eltham-producers | Eltham Producers' Market (Passey Place) | Greenwich | Passey Place SE9 5DA | Second/fourth Sat 10:00–15:00 except Dec | https://www.royalgreenwich.gov.uk/directory_record/2682/eltham_producers_market |
| kidbrooke-village | Kidbrooke Village Sunday Market | Greenwich | Elford Close SE3 9FA | Fourth Sun 10:00–15:00 except Dec | https://www.royalgreenwich.gov.uk/directory_record/352644/kidbrooke_village_farmers_market |
| royal-arsenal | Royal Arsenal Producers Market | Greenwich | Artillery Square, Woolwich | Second/fourth Sat 10:00–15:00 except Dec; operator edition gaps possible | https://www.royalgreenwich.gov.uk/directory_record/168707/royal_arsenal_riverside_farmers_market ; https://www.theproducersmarkets.co.uk/events |
| queens-market | Queen's Market | Newham | Green Street E13 9BA | Tue/Thu/Fri/Sat 09:00–18:00 | https://www.newham.gov.uk/community-parks-leisure/newham-markets/3 |
| queens-sunday | Queen's Sunday Market | Newham | Green Street E13 9BA | Sun 10:00–16:00; distinct casual trading programme | https://www.newham.gov.uk/community-parks-leisure/newham-markets/4 |
| queens-square | Queens Square Market | Newham | Adjacent to Queen's Market E13 9BA | Tue–Sat 09:00–18:00; Sun 10:00–16:00 | https://www.newham.gov.uk/community-parks-leisure/newham-markets/5 |
| pilgrims-way | Pilgrim's Way Market | Newham | Pilgrim's Way E6 | Daily 09:00–18:00; festive exceptions | https://www.newham.gov.uk/community-parks-leisure/newham-markets/2 |
| wanstead | Wanstead Market | Redbridge | High Street E11 2AE | First Sun 10:00–16:00; annual seasonal exceptions | https://www.aceeventsltd.co.uk/our-markets ; https://www.redbridge.gov.uk/business/licences-and-permits/street-trading-licences |
| south-woodford | South Woodford Market | Redbridge | George Lane E18 1AY | Third Sun 10:00–16:00 per operator; local society says 11:00 start | https://www.aceeventsltd.co.uk/our-markets ; https://www.redbridge.gov.uk/business/licences-and-permits/street-trading-licences |

### Two additional missing series with published 2027 dates

| Ledger key | Identity | Borough | Announced days | Visitor hours | Primary |
|---|---|---|---|---|---|
| myddleton-road | Myddleton Road Market | Haringey | 2 Jan (Saturday), 7 Feb, 7 Mar, 4 Apr, 2 May | 11:00–16:00 | https://www.myddletonroadmarket.co.uk/markets |
| hall-place-farmers | Hall Place Farmers' Market | Bexley | 3 Jan, 7 Feb | 10:00–14:00 | https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-01-03/ ; https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-02-07/ |

### Exceptions, identity decisions and unresolved leads

- Acton general market at The Mount is not Your Acton Makers Market; current 2027 schedule contains neither (catalogue-only makersMarket is not scheduled). Operator opening-times page confirms Wed–Sat 10:00–16:30. Its homepage and closure page contain contradictory normal hours; use the dedicated current opening-times page, retain conflict. Closure policy explicitly says reopen third week January, but not exact day: https://www.actonmarket.co.uk/market-closures-and-bad-weather . Do not generate early January sessions.
- Myddleton Road's specific Jan 2 Saturday date overrides its standing first-Sunday rule. Five dates confirmed; subsequent months not individually dated in inspected programme. Hall Place's dedicated market page states first Sunday and third Saturday, while prior opening-times evidence says second Saturday; retain single grouped series with two confirmed Sunday dates and unresolved Saturday format. https://www.hallplace.org.uk/farmers-market/ . Do not extrapolate Saturday dates.
- Lymington Avenue / Wood Green Saturday Market now has genuine operator evidence of a 5 Sep–14 Nov 2026 programme, extended as a Christmas market 21 Nov–20 Dec 2026. This resolves historical existence but does not prove a 2027 return. Keep outside counted batch until target-year continuation or standing schedule established. https://www.myddletonroadmarket.co.uk/markets ; https://www.myddletonroadmarket.co.uk/
- Queen's Sunday Market is explicitly a separate casual-trader programme at the same venue as Queen's Market; Queens Square is a separate open-air area alongside. Retain relationships; avoid double-counting a visit as three trips. Walthamstow traditional market is distinct from previously counted Sunday Social, LFM and flea market. Lloyd Park counted once with day-specific hot-food-only Sunday format.
- Royal Arsenal council and current CC Events operator say second/fourth Saturday, not last Saturday as older GCDA/visitor directory states. Operator's 2026 date list omits several otherwise expected dates; wait for exact 2027 dates or note provisional rule. https://www.gcdamarkets.org.uk/royalarsenalmarket . Eltham and Kidbrooke follow different rules; exclude December from standard recurrence, add seasonal sessions only if announced.
- Barking current neighbouring council directory includes Wednesday; trade federation/accessibility information from earlier audit excludes it. No controlling authority schedule located this pass. Retain provisional five-day rule, no confirmed Wednesday or bank-holiday assumptions. South Woodford operator gives 10:00 start; local society gives 11:00 (https://sowosoc.org/get-involved/collaborations/monthly-market/). Redbridge seasonal Wanstead changes lack explicit target-year date and correspond to 2026; do not copy them forward.
- Supplemental operator leads: Severndroog Castle, Lesnes Abbey, Danson House from https://www.theproducersmarkets.co.uk/events ; 2026 dates only, not counted in this batch. Epping Eats is outside Greater London.

Batch: 21 additional missing identities (19 standing/provisional schedules, two dated series), seven published target-year days. Cumulative 116 missing identities (103 standing, 13 dated), 137 published missing day entries, excluding extrapolated recurrences. Counts are identity-ledger totals, not complete Roam parity. No source-month cells promoted to C, no production changes or tests. Next: reconcile remaining Roam title aliases, unresolved Haringey and seasonal January tails, then the independently confirmed dated fair/festival candidates against the actual schedule.

## 96. Remaining market identities, January seasonal tails and dated specialist fairs (1 December 2026)

Compared actual 2027 annual and catalogue blobs with section 91 (unchanged). Deduplicated against counted identities in sections 91–95. Six additional standing market identities:

| Ledger key | Identity | Borough | Location and standing schedule | Primary |
|---|---|---|---|---|
| camden-market | Camden Market | Camden | Camden Lock Place NW1 8AF; daily 10–19 estate hours, individual trader hours vary | https://camdenmarket.com/visit-us ; https://camdenmarket.com/faqs/when-are-you-open |
| brick-lane-street | Brick Lane Sunday Market | Tower Hamlets | Brick Lane E1; Sun 10–15 | https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_in_tower_hamlets.aspx |
| ridley-road-sunday | Ridley Road Sunday Collective | Hackney | Ridley Road; Sun 10–16 | https://news.hackney.gov.uk/news/ridley-road-market-now-opens-on-sundays |
| seven-sisters | Seven Sisters Market | Haringey | 245–253 High Road N15 5BT; Mon–Sat 09–20; Sun/bank holidays 10–16 | https://sevensisters.market/visit-us/ |
| maida-hill | Maida Hill Market | Westminster | Maida Hill W9; Fri/Sat 08–18 according to 1 May 2026 council page; redevelopment context, check actual trader participation | https://www.westminster.gov.uk/markets-and-street-trading/markets-westminster/maida-hill-w9 |
| jubilee-covent-garden | Jubilee Market | Westminster | Jubilee Hall, Covent Garden; Mon antiques 05–17, Tue–Fri general 10:30–19, Sat/Sun arts and crafts 10–18 | https://jubileemarket.co.uk/ |

Jubilee is a supplementary primary lead (not proven Roam January membership). Seven Sisters operator explicitly groups two connected indoor/outdoor areas as one market; distinguish current operation from historic closed market building. Camden estate hours differ from most individual stall hours (FAQ 10–18); do not count Hawley Wharf or its food hall automatically as independent Roam events. Brick Lane street market is distinct from Truman Brewery's indoor vintage and food markets. Ridley Sunday Collective is an explicitly named programme distinct from Mon–Sat Ridley previously counted. Maida Hill's latest council page explicitly identifies operating days, not just licensing application days; older Mon–Sat evidence is superseded provisionally. Holcombe and Wood Green indoor market current visitor schedule not established in this pass; Lymington Avenue 2027 restart remains unconfirmed. Keep these uncounted unresolved leads. Lower Stable Street January range not supported by operator; no January sessions added.

### Ten additional dated market/fair identities

| Ledger key | Identity | Borough | Published 2027 dates / hours | Source |
|---|---|---|---|---|
| kings-cross-winter | King's Cross Winter Market | Camden | 2–3 Jan, 11–22; closed 1 Jan | https://www.kingscross.co.uk/event/kings-cross-winter-market |
| southbank-winter | Southbank Centre Winter Market | Lambeth | 2 Jan only, stalls 11–22; bars until 23 | https://www.southbankcentre.co.uk/activity/winter-market/?eventId=925047 |
| kingston-christmas | Kingston Christmas Market | Kingston upon Thames | Published season through 3 Jan; 2–3 Jan counted as range days, 1 Jan held pending daily closure check; hours pending | https://www.kingstonfirst.co.uk/christmas-in-kingston-2026-everyones-coming-to-ours/ ; https://kingstonuponthames.info/christmas |
| judys-marylebone | Judy's Marylebone Market | Westminster | 16 Jan 10:30–15:30, St Cyprian's Church NW1 6AX | https://judysvintagefair.com/markets/judys-at-st-cyprians-2027-01-16-ed9201e3 |
| judys-east-london | Judy's East London | Tower Hamlets | 17 Jan 11–15:30, Art Pavilion, Mile End Park E3 4QY | https://judysvintagefair.com/calendar?filter_location=London |
| judys-hampstead | Judy's Hampstead Market | Barnet | 23 Jan 10:30–15:30, St Jude's on the Hill NW11 7AH | https://judysvintagefair.com/markets/judys-at-st-judes-2027-01-23-aac2c037 |
| judys-hyde-park | Judy's Hyde Park Market | Westminster | 29 Jan Twilight 18–21:30; 30 Jan regular 10:30–15:30, St John's Church W2 2QD | https://judysvintagefair.com/venues/st-johns-church-hyde-park ; https://judysvintagefair.com/markets/judys-at-hyde-park-2027-01-30-16f2a743 |
| judys-crouch-end | Judy's Crouch End Market | Haringey | 31 Jan 10:30–15:30, Hornsey Town Hall N8 9JJ | https://judysvintagefair.com/calendar?filter_location=London |
| hampton-court-food | Hampton Court Palace Food Festival | Richmond upon Thames | 28–30 Aug, daily times pending | https://www.hrp.org.uk/travel-trade/fanfare-newsletter/ |
| hampton-court-festive | Hampton Court Palace Festive Fayre | Richmond upon Thames | 3–5 and 10–12 Dec, daily times pending | https://www.hrp.org.uk/travel-trade/fanfare-newsletter/ |

Southbank detailed closure notice explicitly states closed 1 Jan and from 3 Jan onwards, overriding headline season and older sections 15–16 which inferred 3 Jan trading. Kingston seasonal range is established but Jan 1 closure/individual hours not confirmed; the All Saints Church extension ended 24 Dec 2026, not part of January tail. Judy's Hampstead individual live detail and ticket link are present despite its omission from the current summary calendar; recheck before release. Hyde Park Twilight and daytime event are grouped as one series with separate session formats and tickets; six Judy's days across five venue series. Outside-London Bristol/Brighton editions excluded; filter_location=London page still includes these. HRP trade newsletter explicitly announces 2027 dates; public ticket details and opening hours pending, do not reuse 2026 visitor page. Palace proper is within Richmond upon Thames; postal address East Molesey is not sufficient alone for borough metadata.

### Counts and next steps

Six additional standing identities and ten dated identities: 16 added, cumulative 132 missing identities (109 standing, 23 dated). Published missing day entries: previous 137 plus 20 (winter market tails 5 including two Kingston range days, Judy's 6, Hampton Court fairs 9) = 157. This is a published-day ledger, not 157 independently verified daily openings. No extrapolated weekly days included. Some entries require final admission/hour/session checks. No production changes or tests, no source-month cell promoted to C. Next: compare prior primary-confirmed core fairs and festivals from sections 77–86 with actual data, distinguish existing covered series from missing and partial, then undertake remaining Stallday-led independent verification within licensing limits.

## 97. Core dated fairs, festivals and consumer exhibitions — production reconciliation (1 December 2026)

Rechecked unchanged annual schedule and catalogue blobs from section 91. Compared candidate identity, venue and dates against the actual 94 individual records and seven recurring rules; none of the 18 identities below are present in that schedule. Current primary event sources rechecked. Published programme dates are not necessarily daily public admission, so the count is programme-day coverage, not independently booked sessions.

| Ledger key | Identity | Borough | Venue | Published programme dates | Day entries | Primary source |
|---|---|---|---|---|---:|---|
| go-east-vintage | Go East Vintage & Creatives Market | Hackney | Eastway Baths | 23 Jan 14–19 | 1 | https://www.goeast.uk/ |
| listed-property | Listed Property Show | Hammersmith and Fulham | Olympia | 5–6 Feb | 2 | https://www.olympia.co.uk/events/the-listed-property-show |
| groundwork-flower | Groundwork Flower Market | Tower Hamlets | Dray Walk Gallery, Truman Brewery | 13–14 Feb | 2 | https://www.eventbrite.co.uk/e/groundwork-flower-market-tickets-2003593425872 |
| creative-mile-love | LOVE Art Trail | Hounslow | Brentford, multiple venues | 13–14 Feb 11–17 | 2 | https://www.creativemile.org/ |
| collect-fair | Collect contemporary craft fair | Westminster | Somerset House | 26–28 Feb; previews 24–25 Feb not counted | 3 | https://www.craftscouncil.org.uk/whats-on/collect-open-2027-q-and-a-session |
| loanhood-newham | LOANHOOD Newham Clothes Swap | Newham | East Ham Library | 13 Mar 11:30–15:30 | 1 | https://www.eventbrite.co.uk/e/loanhood-newham-clothes-swap-tickets-2005553819462 |
| ideal-home | Ideal Home Show | Hammersmith and Fulham | Olympia | 2–11 Apr; includes Eat & Drink Festival as related programme, not separate counted trip | 10 | https://www.idealhomeshow.co.uk/plan-visit/faqs |
| national-wedding | National Wedding Show | Newham | ExCeL | 10–11 Apr | 2 | https://www.nationalweddingshow.co.uk/london-excel |
| grand-designs | Grand Designs Live | Newham | ExCeL | 30 Apr–3 May | 4 | https://www.granddesignslive.com/visit/tickets |
| ceramic-art-london | Ceramic Art London | Hammersmith and Fulham | Olympia West | 6–9 May; 6 May limited ticketed private view 18–21; 7–8 May 10–18; 9 May 10–17 | 4 | https://www.ceramicartlondon.com/visitor-information/ |
| photo-london | Photo London | Hammersmith and Fulham | Olympia National Hall | 13–16 May public; 12 May VIP preview not counted | 4 | https://photolondon.org/?mod=article_inline |
| rhs-chelsea | RHS Chelsea Flower Show | Kensington and Chelsea | Royal Hospital Chelsea | 18–22 May; 18–19 members only, 20–22 public; 21 May late programme | 5 | https://www.rhs.org.uk/shows-events/rhs-chelsea-flower-show/plan-your-visit |
| mcm-comic-con | MCM London Comic Con | Newham | ExCeL | 28–30 May and 24–26 Oct (organiser FAQ; reconfirm autumn before release) | 6 | https://www.mcmcomiccon.com/london/en-us/help/faqs.html |
| great-exhibition-road | Great Exhibition Road Festival | Kensington and Chelsea / Westminster | South Kensington, multi-venue | 19–20 Jun 12–18 | 2 | https://www.greatexhibitionroadfestival.co.uk/visit-us/faqs/ |
| serendipity-arts | Serendipity Arts Festival London | Kensington and Chelsea / Westminster | South Kensington, multi-venue | 19–27 Jun | 9 | https://serendipityarts.org/serendipity-arts-festival-london-2027 |
| pride-london | Pride in London parade | Westminster | Central London; route pending | 3 Jul | 1 | https://events.prideinlondon.org/parade2027/rta |
| london-design-festival | London Design Festival | Multiple boroughs | London, programme pending | 18–26 Sep | 9 | https://londondesignfestival.com/ |
| mind-body-soul | Mind Body Soul Experience / OM Yoga Show / Vegan Life Live | Haringey | Alexandra Palace | 22–24 Oct; related co-located programmes grouped for count | 3 | https://www.mindbodysoul.show/ |

Counting and admission decisions: Collect Open is part of Collect and not an additional trip; preview days held pending general ticket eligibility. Ceramic Art London's private view has limited publicly offered tickets and is included with a distinct admission label; Photo London's VIP preview excluded. RHS member days are included as programme days but must be labelled, with public dates 20–22 May. The official RHS visitor page also identifies 21 May late admission and Saturday 17:30 closure, not extra day entries. MCM autumn 24–26 October is published on the organiser FAQ; as the dates are Sunday–Tuesday, reconfirm before publication. Ideal Home Show incorporates Eat & Drink Festival (https://www.idealhomeshow.co.uk/show-sections/eat-drink-festival); no second set of ten days counted. Mind Body Soul and its two co-located shows are grouped pending visitor ticket verification (https://london.omyogashow.com/ ; https://london.veganlifelive.com/), rather than three duplicated trips. Great Exhibition Road and Serendipity overlap but have distinct programmes and are separate series. Borough metadata for multi-venue festivals is provisional; do not invent a single venue or postcode. Distinguish festival envelope from confirmed individual sessions.

### Already covered — exact schedule-date check

The following five catalogue IDs (seven editions/programmes) have all of the expected dates in the actual annual individualEvents array, with relevant location fields checked against prior source register. This is date/identity coverage, not a complete check of visitor hours or admission terms.

| Event | ID | Exact existing scheduled dates | Primary |
|---|---|---|---|
| Affordable Art Fair (three editions) | affordableArtFair | 2027-03-03, 2027-03-04, 2027-03-05, 2027-03-06, 2027-03-07, 2027-05-05, 2027-05-06, 2027-05-07, 2027-05-08, 2027-05-09, 2027-10-13, 2027-10-14, 2027-10-15, 2027-10-16, 2027-10-17 | https://affordableartfair.com/london/ |
| London Coffee Festival | londonCoffeeFestival | 2027-05-15, 2027-05-16 | https://www.londoncoffeefestival.com/ |
| Foodies Festival Syon Park | foodiesFestival | 2027-05-29, 2027-05-30, 2027-05-31 | https://foodiesfestival.com/events/syon-park-london-2/ |
| British Art Fair | britishArtFair | 2027-09-23, 2027-09-24, 2027-09-25, 2027-09-26 | https://www.britishartfair.co.uk/fair-information |
| Spirit of Christmas Fair | spiritOfChristmas | 2027-11-01, 2027-11-02, 2027-11-03, 2027-11-04, 2027-11-05, 2027-11-06, 2027-11-07 | https://www.spiritofchristmasfair.co.uk/ |

No missing identity or date counts added for these 31 existing day entries (15+2+3+4+7). The London Coffee Festival organiser confirms two industry days, 13–14 May; public 15–16 May already covered, no gap. Spirit of Christmas Fair's 2027 schedule is already correct; the co-located Luxury Travel Fair 5–7 Nov is a new lead, pending separate scope/admission and grouping verification. Affordable Art Fair previews and visitor hours still need a final check.

### Held / next verification

Calthorpe flea market recurring rule, Herne Hill Market, Netil Market, LOANHOOD Barking, Parched, wedding fairs, London Cocktail Week, MOVE IT, Car Culture, Motorsport Expo, Future Icons Selects, Kew Orchids and London Games Festival remain for next batch; no counts here. Extended entertainment and long-running exhibitions retain separate scope/representation review, rather than duplicating every calendar day indiscriminately. London Vegan Fayre date TBC and Hyper Japan return undated. No claim of complete comparator parity.

Batch: 18 new dated programme identities and 70 published day entries. Cumulative 150 missing identities (109 standing, 41 dated) and 227 published missing day entries, including labelled membership/preview days but excluding extrapolated recurrences. No source-month cell promoted to C. No production changes, tests or deployment. Next: second dated-core batch, unresolved admission/date evidence, and independent primary-market checks from remaining comparator leads.

## 98. Second dated core batch and remaining market leads (1 December 2026)

Actual annual/catalogue blobs unchanged since section 91. Compared the following identities against existing annual records and sections 91–97; all absent. Dates verified from current primary pages in this pass. MegaCon and Photography & Video Show and Card Show XL are supplemental venue/organiser leads, not asserted as direct comparator listings. Count programme envelopes as published days, not guaranteed independently bookable public sessions.

| Ledger key | Identity | Borough | Venue | 2027 programme | Published days | Primary source |
|---|---|---|---|---|---:|---|
| kew-orchids | Kew Orchid Festival | Richmond upon Thames | Princess of Wales Conservatory | 6 Feb–14 Mar | 37 | https://www.kew.org/kew-gardens/whats-on/orchids |
| kew-orchids-after-hours | Kew Orchids After Hours | Richmond upon Thames | Kew Gardens | 12–13, 19–20, 26–27 Feb; finishes 22:00 | 6 | https://www.kew.org/kew-gardens/whats-on/orchids-after-hours |
| london-games-festival | London Games Festival | Multiple boroughs | Multiple venues including Business Design Centre | 12–19 Apr; programme envelope, not daily public sessions | 8 | https://festival.games.london/ |
| move-it | MOVE IT | Newham | ExCeL | 19–21 Mar | 3 | https://www.excel.london/visitor/whats-on/move-it-2027 |
| future-icons-selects | Future Icons Selects | Tower Hamlets | Shoreditch Tab Centre | 12–15 May; public hours/admission pending | 4 | https://www.futureicons.co.uk/blog-1/future-icons-selects-2027 |
| parched | Parched | Camden | Mare Street Market King's Cross | 29 Sep; public evening, trade separate | 1 | https://www.parchedevent.com/ |
| london-cocktail-week | London Cocktail Week | Multiple boroughs | Participating London bars | 15–21 Mar; individual venues and age restrictions | 7 | https://londoncocktailweek.com/bars/search/?filter=0%2C0%2C0%2C0%2C1&search= |
| car-culture-uk | Car Culture UK | Newham | ExCeL | 27–28 Feb; general admission includes Motorsport Expo | 2 | https://carshowco.com/culture/car-culture-uk-tickets/general-admission/ |
| motorsport-expo | Motorsport Expo | Newham | ExCeL | 26–28 Feb, 10–18; mixed industry/fan audience; 26 Feb independent ticket eligibility pending | 3 | https://www.excel.london/visitor/whats-on/motorsport-expo |
| photography-video-show | Photography & Video Show | Newham | ExCeL | 13–16 Mar; consumer tickets and distinct trade/student terms | 4 | https://www.photographyshow.com/ |
| megacon-live | MegaCon Live London | Newham | ExCeL | 23–24 Jan | 2 | https://megaconlive.com/london/tickets/ |
| london-card-show-xl | London Card Show XL | Newham | ExCeL | 16–18 Apr | 3 | https://londoncardshow.co.uk/lcs-xl-info/ |

Two additional standing market identities absent from the annual schedule and previous counted batches:
- Calthorpe's Flea Market, Calthorpe Community Garden, 258–274 Gray's Inn Road, Camden WC1X 8LH: third Sunday monthly 10–14. Venue https://www.calthorpecommunitygarden.org.uk/calendar-1/calthorpes-flea-market-1-9kw4c-2b8cz-cmt2a and organiser ticket page https://www.eventbrite.co.uk/e/calthorpes-flea-market-tickets-2001876093284 establish recurrence. Comparator https://whatsgoingon.london/events/s/0654f0f2 lists seven 2027 dates through July; primary page does not independently enumerate them, so count as standing only, no seven days added. Seller pitch fee is not public entry price.
- Herne Hill Market, Railton Road by Herne Hill station, Lambeth/Southwark boundary: operator https://www.weareccfm.com/our-markets/herne-hill/ confirms every Sunday 10–16. Exact pitch borough and holiday exceptions pending. No individual 2027 dates counted.

### Programme and admission distinctions

- Kew daytime festival envelope is 37 calendar days; separate six evening events are distinct ticketed sessions, not six additional unique calendar dates. Kew confirms Monday quiet-entry sessions (8/15/22 Feb and 1/8 Mar) within existing programme, no extra count. Morning Orchids Tour page https://www.kew.org/morning-orchids-tour extends through 20 March, beyond main festival end; do not infer additional festival days or tour availability, investigate separate tour dates if in scope.
- Games Festival eight-day envelope confirmed, but public New Game Plus expo is two days and exact 2027 session dates not established in inspected pages. Games Finance Market 15–16 Apr is explicitly B2B and not a separate public entry: https://festival.games.london/gfm/registration/introduction/studio . Official ticket site still displays 2026 dates. Do not generate eight guaranteed public events.
- Car Culture and Motorsport Expo have separately branded programmes and overlapping tickets. Organiser Car Culture general admission explicitly includes Motorsport Expo; model linked programmes and shared visit, not unrelated trips. Motorsport Expo's first day public eligibility remains pending. London International Motor Show listed by ExCeL on 26–28 Feb remains held pending distinct organiser identity and admission; avoid counting same co-located programme three times.
- Future Icons 2027 announcement confirms date but site still carries 2026 visitor ticket details; do not reuse hours. London Cocktail Week organiser confirms change from October to March. Parched public event and trade/press portions must remain distinct.
- LOANHOOD Barking 9 Jan remains secondary/comparator-supported only; organiser ticket not retrieved. Venue 28 and Crown & Greyhound wedding fair direct organiser/admission confirmation still outstanding; Netil Market exact trading schedule unresolved. Hold these out of counted set.
- Additional CCFM operator directory https://www.weareccfm.com/our-markets/ identifies Oval as a further primary lead; not counted until identity/schedule reconciliation. Do not recount Alexandra Palace, Stepney or Telegraph Hill.

### Counts

Added 12 dated programme identities and two standing market identities, 80 programme-day entries, including 37-day Kew and eight-day Games Festival envelopes. Cumulative 164 missing identities (111 standing, 53 dated), 307 published programme-day entries. These include overlapping programmes, range days and some restricted/unverified admission days, not independent confirmed public sessions. No extrapolated market recurrence days. No source-month cell promoted to C. No production changes or tests. Next: primary verification of held local fairs, remaining primary dated leads from initial audit and independent operator checks on remaining Stallday leads; maintain separate long-running exhibition and extended entertainment ledgers.

## 99. Cultural festivals, specialist vintage fairs and local wedding fairs (1 December 2026)

Rechecked actual annual and catalogue blobs (unchanged section 91 baseline), prior missing identity batches 91–98, and primary sources in this pass. All fifteen dated identities below are absent. Frock Me! and Judy's new venue series are independent supplementary organiser leads, not claimed as direct comparator card membership; distinct venue series are counted consistently with section 96.

| Ledger key | Identity | Borough | Venue | Published 2027 programme | Day entries | Primary evidence |
|---|---|---|---|---|---:|---|
| london-parade | London Parade | Westminster | Central London | 1 Jan, starts 13:00 | 1 | https://londonparade.com/ ; https://www.visitlondon.com/things-to-do/london-by-month/january |
| canary-wharf-winter-lights | Canary Wharf Winter Lights | Tower Hamlets | Canary Wharf | 19–30 Jan, free; visitor guide 17–22 | 12 | https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/ |
| st-patricks-festival | St Patrick's Festival | Westminster | Trafalgar Square | 14 Mar 12–18, free | 1 | https://www.london.gov.uk/events/st-patricks-day |
| vaisakhi-square | Vaisakhi on the Square | Westminster | Trafalgar Square | 17 Apr 12–18, free | 1 | https://www.london.gov.uk/events/vaisakhi-square-2027 |
| eid-square | Eid on the Square | Westminster | Trafalgar Square | 22 May 12–18, free | 1 | https://www.london.gov.uk/events/eid |
| notting-hill-carnival | Notting Hill Carnival | Kensington and Chelsea / Westminster | Notting Hill, multi-location | 28–30 Aug; Saturday Panorama ticketed, Sunday/Monday free | 3 | https://nhcarnival.org/carnival-info |
| black-on-square | Black on the Square | Westminster | Trafalgar Square | 4 Sep 12–18, free | 1 | https://www.london.gov.uk/events |
| frock-me-chelsea | Frock Me! Chelsea | Kensington and Chelsea | Chelsea Old Town Hall | 7 Feb, 11 Apr, 9 May, 11–17:30 | 3 | https://frockmevintagefair.squarespace.com/fair-dates |
| frock-me-kensington | Frock Me! Kensington | Kensington and Chelsea | Kensington Town Hall | 14 Mar 11–17:30 | 1 | https://frockmevintagefair.squarespace.com/fair-dates |
| frock-me-victoria | Frock Me! Victoria | Westminster | Lindley Hall, Royal Horticultural Halls | 6 Jun 11–17:30 | 1 | https://frockmevintagefair.squarespace.com/fair-dates |
| judys-blackheath | Judy's Blackheath Market | Lewisham (venue borough to verify) | Blackheath Halls, 23 Lee Road SE3 9RQ | 13 Feb 11–15:30 | 1 | https://judysvintagefair.com/markets/judys-at-blackheath-2027-02-13-cf2127b0 |
| judys-battersea | Judy's Battersea Market | Wandsworth | Battersea Arts Centre SW11 5TN | 14 Feb 10:30–15:30 | 1 | https://judysvintagefair.com/markets/judys-at-battersea-art-centre-2027-02-14-a8dac6ec |
| judys-chelsea | Judy's Chelsea Market | Kensington and Chelsea | Chelsea Town Hall | 21 Feb 11–16 | 1 | https://judysvintagefair.com/markets/judys-at-chelsea-town-hall-2027-02-21-743193db |
| venue28-wedding-fair | Venue 28 Boutique Wedding Fair | Bromley | 28 Beckenham Road BR3 4LS | 14 Mar 11–14; free admission | 1 | https://www.eventbrite.co.uk/e/wedding-fair-venue-28-beckenham-tickets-1993659286594 |
| crown-greyhound-wedding-fair | Crown & Greyhound Dulwich Boutique Wedding Fair | Southwark | 73 Dulwich Village SE21 7BJ | 21 Mar 11–14; admission price not established | 1 | https://www.eventbrite.co.uk/e/crown-greyhound-dulwich-boutique-wedding-fair-tickets-2004356945580 |

### Additional standing markets

- Oval Farmers' Market, St Mark's Church grounds, Kennington Park Road, Lambeth SE11 4PW: every Saturday 10–15, official operator https://www.weareccfm.com/our-markets/oval/. Distinct from other CCFM markets already counted.
- Netil Market, 13–23 Westgate Street, Hackney E8 3RL: operator https://eatworkart.com/netil-market gives Mon/Tue/Sun 09–18 and Wed–Sat 09–22, with individual trader variations. Standing public market identity, not a separately confirmed Saturday event. Operator page carries older publication metadata but current accessible hours; recheck before publication. This resolves the standing opening schedule question from sections 79 and 98, not any individual 2027 special market date.

### Source and identity decisions

- London Parade official indexed homepage explicitly states 1 January 2027 at 13:00; direct opening blocked by robots. Visit London independently corroborates January date, earlier section 9 contains prior evidence. Do not assume exact end time/route from previous years.
- City Hall current event directory https://www.london.gov.uk/events confirms St Patrick's, Vaisakhi, Eid and Black on the Square dates and hours. This supersedes earlier unconfirmed 15 March St Patrick's lead. Distinguish the official square event from other celebrations and religious calendar dates. City Hall's 7 July memorial is for survivors and bereaved families; do not treat as a public festival. Online-only ceremonies and undated June events excluded or held.
- Notting Hill Carnival's three-day programme includes separate ticketed Saturday Panorama, with free Sunday/Monday street programme; count one grouped festival series and three programme days, not three unrelated events.
- Judy's February Blackheath and Battersea dates additionally confirmed by organiser's 24 November announcement https://judysvintagefair.com/news/battersea-blackheath-bumper-vintage-market-weekend. Chelsea has its individual ticket listing. January venues counted previously are not repeated.
- Wedding fair ticket pages now accessible and explicitly identify LK Wedding Fayres as organiser; previous rate-limit blocker resolved. Dulwich ticket page mangles address fields but title and description establish venue; confirm exact postcode against venue site before publishing.
- LARTA (London Antique Rug & Textile Art Fair) https://larta.net/visitor-info/ confirms 19–24 Jan on the mezzanine of The Decorative Fair. Existing annual decorativeFair already covers all six days; record a missing named subprogramme/description enhancement, no extra independent identity/day counts.
- London Art Fair public dates 20–24 Jan already present in annual schedule under londonArtFair; earlier section 9 VIP preview excluded appropriately. Five additional existing date matches, not missing days.
- London Short Film Festival organiser https://www.shortfilms.org.uk/how-to-lsff confirms 22–31 Jan; retain in separate extended film/entertainment stream for now, not included in core count. Some programme pages index 2026 events under newer navigation, so individual screening dates not yet verified.
- LOANHOOD Barking 9 Jan still corroborated only by comparator/secondary pages and generic waste-authority partnership page https://www.eastlondonwaste.gov.uk/campaigns/clothesswaps; no organiser dated listing retrieved, remains held. 
- Source use: no further bulk acquisition from Stallday; Oval and Netil independently verified via operators.

### Counts

Added 15 dated identities and two standing identities; 30 published programme-day entries. Cumulative 181 missing identities (113 standing, 68 dated), 337 published programme-day entries. Includes programme envelopes, overlapping days and restricted admission; excludes extrapolated weekly days. Five London Art Fair existing dates and LARTA's six co-located days are not added to missing count. No production edits, tests or deployment; no source-month cells promoted to C. Next: independent operator-led checks of remaining Stallday leads, other dated fair calendars and structured readiness/implementation planning.

## 100. Independent operator market verification and admission-price evidence (1 December 2026)

Rechecked actual annual and catalogue blobs (unchanged section 91 baseline), all 19 LFM identities (section 26) and missing identity batches 91–99. The eleven following distinct market identities are absent from the annual schedule and prior counted ledger. Use independently retrieved organiser/council sources, not copied competitor directory data. Kew Village is a supplemental primary lead, not asserted as comparator membership. Standing schedules do not certify each future instance.

| Ledger key | Identity | Borough | Venue | Published standing schedule | Visitor admission evidence (checked 1 Dec 2026) | Primary |
|---|---|---|---|---|---|---|
| primrose-hill-food | Primrose Hill Food Market | Camden | Elsworthy Court NW3 3DS | Sat 09:30–14:30 | Unknown | https://www.primrosehillfoodmarket.co.uk/ |
| brook-green | Brook Green Farmers Market | Hammersmith and Fulham | Addison Primary School W14 0DT | Sat 09:30–15:00 | Unknown | https://www.brookgreenmarket.co.uk/ |
| camberwell-green | Camberwell Green Market | Southwark | Camberwell Green SE5 7AN | Sat 10–15 | Unknown | https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets/camberwell |
| rathbone | Rathbone Market | Newham | Off Barking Road, Canning Town | Tue/Thu/Fri/Sat 09–17 | Unknown | https://tudormarkets.com/markets/rathbone/ ; https://www.newham.gov.uk/community-parks-leisure/newham-markets/9 |
| urban-makers-spitalfields | Urban Makers at Old Spitalfields Market | Tower Hamlets | North side, Old Spitalfields Market | Wed 11–17 and last weekend monthly; weekend hours/date exceptions pending | Free entry explicitly stated for Wednesday programme; weekend unknown | https://urbanmakers.co.uk/info-for-visitors ; https://urbanmakers.co.uk/events/designer-maker-wednesdays |
| barnes-farmers | Barnes Farmers Market | Richmond upon Thames | Essex House Surgery, Station Road SW13 0LW | Sat 08:30–14 | Unknown | https://barnesfarmersmarket.co.uk/about-us/ |
| duck-pond-ruislip | Ruislip Duck Pond Market | Hillingdon | Great Barn, Manor Farm HA4 7QL | First/third Sun 10–15; January reopening year unresolved | Unknown; stallholder fees are not admission | https://duckpondmarket.com/ruislip |
| duck-pond-richmond | Richmond Duck Pond Market | Richmond upon Thames | Heron Square TW9 1EP | Sat/Sun year-round; recent sessions 10:30–16, 2027 hours pending | Unknown | https://duckpondmarket.com/richmond |
| venn-street | Venn Street Market | Lambeth | Venn Street, Clapham Common SW4 | Sat 10–15 | Unknown | https://www.vennstreetmarket.co.uk/ ; https://www.vennstreetmarket.co.uk/street-food/ |
| surbiton-farmers | Surbiton Farmers' Market | Kingston upon Thames | Maple Road, Surbiton | Third Sat 09–13; 2026 date graphic only | Unknown | https://www.surbitonfarmersmarket.co.uk/ |
| kew-village | Kew Village Market | Richmond upon Thames | Station Parade / Royal Parade | First Sun except Jan, 10–14 current hours; Feb 2027 vendor application visible, individual public dates pending | Unknown | https://kewvillagemarket.org/ ; https://kewvillagemarket.org/apply-for-a-stall/ |

### Exceptions, scope and price evidence

- The Ruislip operator page says reopening January 18th without a year; 18 Jan 2027 is Monday, inconsistent with its published Sunday rule. This likely refers to 2026. Do not treat it as a confirmed 2027 reopening date. Richmond's December 2026 individual cards corroborate the hours but are not individual 2027 dates. Gunnersbury's operator page describes a trial programme; no standing 2027 commitment established. Highgate, Harrow and Wandsworth New Acres editions still require direct future recurrence/date verification. Chiswick Duck Pond already scheduled; do not recount.
- Urban Makers' Wednesday and last-weekend guest programmes grouped as one identity with session-specific formats; distinct from Old Spitalfields Daily Market, Thursday antiques, Vinyl and Market Street Arts Market. The Wednesday organiser page explicitly says free entry; do not automatically inherit that admission status to weekend or seasonal sessions. Mile End Christmas programme is 2026 only.
- Surbiton is independent and not one of the 19 LFM markets; prior directory shorthand implying weekly Saturday is wrong. Kew excludes January; vendor application month is evidence of planning, not a confirmed dated public session. Barnes is at Essex House Surgery, opposite the pond, rather than on Barnes Green.
- North End Road is a further lead; council licensing documentation and trade directory support a Mon–Sat pattern, but visitor-facing hours not yet independently confirmed in this pass. Do not count permitted trading hours as exact public operating times. Other outstanding operator calendars and dated specialist fairs remain.
- New backlog requirements: #31 admission filtering, #42 research, #43 validation and #48 provenance now explicitly require visitor admission evidence. Record unknown where the inspected primary source does not explicitly establish price, including ordinary markets; no price inferred from absence of a ticket link. Parking and trader pitch costs are not visitor admission. Price metadata may later be independently verified as free or paid. #58 evaluates React migration; no framework change in this research PR.

Added 11 standing-schedule identities; cumulative 192 missing identities (124 standing, 68 dated), 337 published programme-day entries unchanged. No extrapolated recurrence days. No complete source-month reconciliation claimed. No production code, data, tests or deployment changes. Next: remaining independently verified specialist operator schedules and dates; continue price evidence capture and reconcile previous counted entries with new admission metadata before implementation.

## 101. Specialist vintage fairs, car boots and Camden council markets (1 December 2026)

Rechecked actual annual and catalogue blobs against section 91, unchanged. Compared each canonical identity against prior counted batches 91–100, including LFM section 26. Thirteen standing identities and five dated venue/organiser series are missing. Primary council/operator sources independently retrieved; Camden council directory is supplemental coverage beyond the previously extracted comparator cards. No further bulk extraction from Stallday. Admission evidence checked 1 Dec 2026.

| Ledger key | Identity | Borough | Venue | Standing pattern | Visitor admission | Evidence |
|---|---|---|---|---|---|---|
| chalton-street | Chalton Street Market | Camden | Chalton Street NW1 1JH | Wed–Fri, typically 10–16; Mon–Fri trial began 19 Oct 2026; 2027 continuation not established | Unknown | https://www.camden.gov.uk/markets-in-camden |
| earlham-street | Earlham Street Market | Camden | Earlham Street WC2H 9LN | Mon–Sat, typically 10–19 | Unknown | https://www.camden.gov.uk/markets-in-camden |
| goodge-place | Goodge Place Market | Camden | Goodge Place W1T 4LZ | Mon–Fri, typically 10–15 | Unknown | https://www.camden.gov.uk/markets-in-camden |
| inverness-street | Inverness Street Market | Camden | Inverness Street NW1 7HJ | Daily, typically 10–18 | Unknown | https://www.camden.gov.uk/markets-in-camden |
| leather-lane | Leather Lane Market | Camden | Leather Lane EC1N 7TJ | Mon–Fri, typically 10–16 | Unknown | https://www.camden.gov.uk/markets-in-camden |
| plender-street | Plender Street Market | Camden | Plender Street NW1 0JL | Mon–Sat, typically 10–16 | Unknown | https://www.camden.gov.uk/markets-in-camden |
| queens-crescent | Queen's Crescent Market | Camden | Queen's Crescent NW5 4ED | Thu/Sat, typically 10–16:30, summer until 19; closed Christmas and New Year's Day | Unknown | https://www.camden.gov.uk/markets-in-camden |
| swiss-cottage-general | Swiss Cottage Market | Camden | Eton Avenue NW3 3EP | Tue–Sat, typically 10–17 | Unknown | https://www.camden.gov.uk/markets-in-camden |
| capital-antique-pimlico | Capital Antique Market | Westminster | Pimlico Academy, Lupus Street SW1V 3AT; shared site with Capital Carboot, confirm Saturday entrance | First and third Sat 10–15; no dates shown in upcoming section | Free buyer entry | https://www.capitalantiquemarket.com/ |
| capital-carboot | Capital Carboot Sale | Westminster | Pimlico Academy, Chichester Street entrance SW1V 3AT | Sun 10–14:30; Easter, Christmas, New Year and late-August bank-holiday exceptions | £7 at 10:00 online/10:15–11:00 door; £5 11–11:30; £1 11:30–14:30; under 16 free | https://www.capitalcarboot.com/ |
| balham-carboot | Balham Car Boot | Lambeth | Henry Cavendish Primary School SW12 0JA | Alternate Sun 10–14, Feb–Dec; exact 2027 anchor pending | Paid staggered admission, exact price not available in primary text; general entry 11:00 | https://www.balhamcarboot.com/balhamcarboot ; https://www.balhamcarboot.com/buying |
| peckham-carboot | Peckham Car Boot | Southwark | Harris Academy Peckham SE15 5DZ | Alternate Sun 10–14, mid-Feb–Dec; exact 2027 anchor pending | Paid staggered admission; exact tariff not confirmed in primary text | https://www.peckhamcarboot.com/ ; https://www.peckhamcarboot.com/buying |
| north-end-road | North End Road Outdoor Market | Hammersmith and Fulham | North End Road SW6 1NW | Mon–Sat per trade directory; exact public hours pending | Unknown | https://www.nmtf.co.uk/market-near-me/north-end-road-outdoor-market |

| Ledger key | Identity | Borough | Venue | 2027 published dates | Programme days | Visitor admission | Evidence |
|---|---|---|---|---|---:|---|---|
| slc-new-cross | So Last Century Vintage Fair — New Cross | Lewisham | Goldsmiths SE14 6NW | 7 Mar | 1 | Unknown | https://www.solastcenturyfair.co.uk/traders |
| slc-mansion | So Last Century Vintage Market at the Mansion | Lewisham | Beckenham Place Mansion BR3 1SY | 29 Mar, 3 May, 31 May, 18 Jul, 30 Aug | 5 | Unknown for 2027; previous edition free, not transferable | https://www.solastcenturyfair.co.uk/traders |
| slc-dulwich | So Last Century Summer Vintage Market — Dulwich | Southwark | Dulwich Picture Gallery SE21 7AD | 20 Jun | 1 | Unknown | https://www.solastcenturyfair.co.uk/traders |
| slc-catford | So Last Century Vintage Fair — Catford | Lewisham | St Dunstan's College SE6 4TY | 16–17 Oct | 2 | Unknown | https://www.solastcenturyfair.co.uk/traders |
| card-market-london | Card Market London | Camden | Royal National Hotel WC1H 0DG | 21 Feb and 31 Oct, 10–16 | 2 | Both editions: £10 adult / £6 child / £27 family from 10:30; £13 early entry from 10:00; mandatory fees to verify | https://cardmarketevents.com/event/london-3/ ; https://cardmarketevents.com/event/london-4/ |

### Qualifications and matching decisions

- So Last Century trader calendar explicitly lists all nine days, including additional New Cross, Dulwich and Catford dates. Vendor application status does not determine public admission. Its public next-events page contains malformed cross-year entries. Venue indexed March/May 2027 instance URLs return a July 2026 event on opening (https://www.beckenhamplace.org/whatson/so-last-centurys-vintage-market-at-the-mansion-18/2027-03-29/ and /2027-05-03/). Do not propagate that 2026 free price or 10–17 hours as confirmed 2027 data; verify visitor-facing listings nearer dates. Dates remain organiser-announced planning dates.
- Card Market London February and October individual organiser pages confirm identical visitor ticket options and dates. Distinct from London Card Show XL in section 98; family ticket is a group price, child ticket is restricted eligibility, not the adult minimum. Ticketing fees not checked; do not imply all-in price. Exclude non-London Loughborough and Staines editions.
- Camden council provides typical active hours, not a guarantee that every stall trades all those hours. Chalton Mon–Fri trial is explicitly dated October 2026; retain baseline Wed–Fri, flag trial continuation. Swiss Cottage general market is distinct from LFM Wednesday farmers' market already counted. Inverness street market is not Camden Lock estate; Queen's Crescent is unrelated to Newham Queen's Market.
- Capital Antique Saturday series is free for buyers and distinct from the Sunday car boot with timed paid entry; do not use the operator's combined site footer to apply Sunday prices to Saturday antiques. Under-16 free admission must not cause Sunday car boot to match free adult entry. Upcoming Saturday dates absent; individual holiday closures pending. 
- Balham and Peckham alternate-week rules require confirmed anchor dates rather than automatic first/third Sunday assumptions; Balham operator explicitly announces return in February 2027 but no exact date. Operator price graphics do not expose the full tariff in retrieved text; mark paid/amount unknown until verified. Peckham Car Boot is not Peckham Salvage Yard; Balham Car Boot is not LFM at same school. 
- North End Road schedule corroborated by council licensing evidence and trade directory; public-facing hours still not established. Do not assert licensed trading hours as confirmed opening hours. Trash & Treasure Brentham Club operator currently only invites newsletter signup for future dates (https://www.tandtmarkets.com/ealingproject); hold rather than invent dates. 
- Continue capture of admission status, eligibility, timed entry, booking fee caveats and evidence per #31, #42, #43 and #48.

Batch: 13 standing identities and 5 dated series; 11 published programme days. Cumulative 210 missing identities (137 standing, 73 dated), 348 published programme-day entries. Includes planned date ranges and related events, not guaranteed public sessions; excludes extrapolated recurrences. No source-month cell promoted to C. No production changes, tests or deployment. Next: remaining independently verifiable operator leads (car boots, specialist furniture/vintage and craft fairs, community markets), admission evidence and unresolved source reconciliation.

## 102. Craft fairs, collectors' fairs and independently verified car boots (1 December 2026)

Rechecked unchanged actual schedule and catalogue blobs against section 91 and compared candidate identities against sections 91–101. Eight additional missing identities (five dated and three standing); primary sources checked 1 December 2026. No further bulk acquisition from Stallday.

| Ledger key | Identity | Borough | Venue | 2027 programme dates | Days | Admission evidence | Primary source |
|---|---|---|---|---|---:|---|---|
| handmade-highgate | Handmade in Highgate | Camden (venue borough to check) | Highgate Literary and Scientific Institution, 11 South Grove N6 6BS | 23–25 Apr, 19–21 Nov, 26–28 Nov; Fri 17–20, Sat 10–18, Sun 11–17 | 9 | Unknown for 2027 | https://hand-made-in-highgate.com/future-fairs-and-application-details/ |
| handmade-chelsea | Handmade Chelsea | Kensington and Chelsea | Chelsea Old Town Hall SW3 5EE | 11–13 Nov public; 10 Nov preview excluded pending eligibility | 3 | Unknown for 2027; hours pending | https://www.handmadeinbritain.co.uk/event/handmade-chelsea-the-contemporary-craft-and-design-fair/ |
| wembley-antiques | Wembley Park Antiques & Vintage Market | Brent | Canada Lane, off First Way HA9 0QA | 4 Apr, public from 10; early from 08; closing time pending | 1 | £5 general, £20 early, accompanied under-16s free; April ticket-specific price to recheck | https://wembleyantiquesmarket.com/ ; https://wembleyantiquesmarket.com/buy-tickets/ |
| richmond-may-craft | Richmond May Fair / Craft Fair | Richmond upon Thames | Richmond Green | 8 May; hours pending | 1 | Craft Fair free; optional activities/main fair charges separately verify | https://www.richmondcraftfair.co.uk/about ; https://www.richmondmayfair.co.uk/ |
| london-antique-textile | London Antique & Vintage Textile Fair | Kensington and Chelsea | Chelsea Old Town Hall SW3 5EE | 17 Oct, priority from 10, general from 11:30, closes 16:30 | 1 | Published £5–£15; exact ticket category mapping and fees pending | https://www.textilesociety.org.uk/event/london-antique-vintage-textile-fair-2 |

| Ledger key | Identity | Borough | Venue | Standing schedule | Admission evidence | Primary source |
|---|---|---|---|---|---|---|
| flea-hackney-bridge | Flea London at Hackney Bridge | Hackney (borough boundary check) | Hackney Bridge E15 2SJ | Sat/Sun 11–17; park calendar explicitly covers through 28 Mar 2027 | Unknown; pitch prices not visitor admission | https://hackneybridge.org/em_event/weekend-flea-market/ ; https://www.queenelizabetholympicpark.co.uk/whats-on/flea-london-hackney-bridge |
| princess-may-carboot | Princess May School Car Boot | Hackney | Princess May School N16 8DF | Sat/Sun 07:30–14 | £5 07:30–09; £1 09–14 | https://www.londoncarboot.com/shopping/princess-may-school/ |
| st-augustine-carboot | St Augustine's School Car Boot | Westminster | Kilburn Park Road NW6 5SN | Sat 07:30–14 | £5 07:30–10:30; £1 10:30–14 | https://www.londoncarboot.com/shopping/st-augustines-school/ |

### Verification qualifications and exclusions

- Handmade in Highgate: official indexed full future-fair page exposes all three dates and visitor hours; direct opening returned an access challenge. Corroborates section 72 research; admission and venue borough not resolved. Handmade Chelsea official visitor page explicitly separates Wednesday 10 November preview from public 11–13 November; no 2027 ticket tariff/hours in retrieved public text. Distinct from Frock Me!, CADA and Judy's at same venue. Do not count preview as general admission.
- Wembley Park: organiser homepage explicitly announces April 4 and current ticket shop publishes £5 public and £20 early access; estate promotional page headline refers to free entry for 29 November 2026 (https://wembleypark.com/whats-on/wembley-park-antiques-vintage-market/). Do not inherit that free headline into April or assume generic shop tariff is date-specific; recheck April tickets. Distinct from Giant London Flea and existing Kensington antiques. London Textile Society official indexed event page gives £5–£15 and timed access bands but not tariff per eligibility; direct page access challenge; use published range without asserting £5 unrestricted adult entry.
- Richmond Craft Fair is part of Richmond May Fair, both organisers confirm 8 May; grouped as one programme with craft sub-event, not two trips. Craft organiser explicitly confirms free public admission; do not label paid rides or optional activities free.
- Flea London venue confirms weekend hours, Olympic Park confirms a bounded programme ending 28 March 2027. This implies 26 weekend days from 2 Jan to 28 Mar (Jan 10, Feb 8, Mar 8), subject to exceptions; retain as bounded recurring rule, not individually announced sessions and not added to programme-day total. Do not infer closure after March or extend the range without evidence. Distinct operator from Hackney Flea Market Ltd and Hackney Bridge's separate Bottle Factory Flea.
- Princess May and St Augustine's operator publishes distinct early/general entry times and fees. Holiday closures pending, do not carry 28 November one-week closure forward. Admission filters must use time bands and avoid misclassifying £1 as the early-bird price.
- Salad Days Corner Corner 30–31 Jan 2027 is present in comparator and an indexed organiser result; opened organiser snapshot is eight months old and does not expose the January date. Hold pending current primary confirmation, do not confuse with Local Makers Market's different programme at Corner Corner.
- Tripes Farm homepage https://www.tripesfarm.co.uk/ announces return in 2027 but no dates retrieved; hold. Crafty Fox event listing https://www.craftyfoxmarket.co.uk/market-dates remains largely 2026, no independently verified 2027 dates obtained. Chelsea Art Market https://www.openartspaces.co.uk/chelsea-art-market announces spring 2027, no date; artwork price range is not admission. No counted additions from these leads.
- Existing Chiswick Car Boot operator https://chiswickcarbootsale.com/ confirms no sale January 2027; already excluded in annual recurring rule, no additional gap.

Batch: 5 dated series, 3 standing series, 15 published programme days. Cumulative 218 missing identities (140 standing, 78 dated), 363 published programme days. Bounded recurring weekends excluded from day total for consistency. No source-month cell promoted to C; no production edits, tests or deployment. Next: remaining community markets and independently verifiable car boot/craft programmes, then reconcile remaining unverified source leads and price evidence.

### 102.1 Follow-up — concurrent ledger reconciliation and additional admission checks (1 December 2026)

The audit file advanced between reads during this pass; retained the eight identities and fifteen published days already recorded in section 102 rather than overwrite or count them again. Actual annual and catalogue blobs remain unchanged. Six further identities are missing from the annual schedule and prior ledger, with independent organiser evidence:

| Ledger key | Identity | Borough | Venue | Standing pattern | Visitor admission evidence | Primary |
|---|---|---|---|---|---|---|
| brentham-street-food | Trash & Treasure Street Food Friday Night Market | Ealing | Brentham Club, 38A Meadvale Road W5 1NP | Second Fri 17–21; 2027 return explicitly announced, first month not confirmed | Unknown; £1 charity raffle is optional, not admission | https://www.tandtmarkets.com/ |
| leadenhall-lunch | Trash & Treasure Street Food Lunchtimes | City of London | Leadenhall Building | Tue/Wed/Thu 11:30–14:30; individual 2027 sessions not confirmed | Unknown | https://www.tandtmarkets.com/ |
| crystal-palace-carboot | Crystal Palace Car Boot Sale | Bromley | Crystal Palace Coach Park, off Anerley Hill SE19 2GA | Wed 07–12; buyer admission ends 11:45 | £6 dealer-only 07–07:30; £4 07:30–08; £2 08–10; £1 10–11:45; under 12 free with paying adult | https://www.crystalpalaceboot.co.uk/ ; https://www.crystalpalaceboot.co.uk/entry-prices |

| Ledger key | Identity | Borough | Venue | 2027 dates | Programme days | Visitor admission evidence | Primary |
|---|---|---|---|---|---|---:|---|
| salad-days-sample-sale | Salad Days Small Business Sample Sale | Southwark | Corner Corner, Canada Water SE16 7LL | 30–31 Jan, 11–16 | 2 | Free entry; purchases optional | https://saladdaysmarket.co.uk/events-salad-days-market-south-london |
| hugglets-bearfest | Hugglets Winter BearFest / BLYTHE & friends | Kensington and Chelsea | Kensington Town Hall W8 7NX | 28 Feb, public 11–16; members 10:30 | 1 | Paid public ticket; included in club membership; exact price pending | https://hugglets.com/festivals/wbf27-2/ |
| antique-doll-bear-toy | London International Antique Doll, Bear & Toy Fair | Kensington and Chelsea | Kensington Town Hall W8 7NX | 10 Oct, general 10:30–15; early options 08:30/09:30 | 1 | From £8; under 15 free with adult; exact tier prices pending | https://antiquedollbearandtoyfair.com/tickets/london-international-antique-doll-bear-and-toy-fair-2027/ |

- Salad Days: current indexed primary organiser page at the canonical domain explicitly confirms Jan 30–31, 11–16 and free entry, resolving stale snapshot issue above. Distinct from Local Makers Market.
- Handmade in Highgate's organiser about page https://hand-made-in-highgate.com/about-us/ explicitly confirms free entry as standing admission policy; apply provisionally subject to date-specific change. No new identity. Retain previously recorded Textile Society £5–£15 range as published per section 102; exact ticket categories not independently resolved in follow-up.
- Hugglets BLYTHE & friends shares ticket and day with BearFest, group as one identity; September TEDDIES is Birmingham, outside scope. Membership-included admission is not general free entry. Doll fair event metadata says 08–15 but visitor ticket tiers start 08:30; specific 2027 ticket page overrides old homepage.
- Brentham Friday night street-food programme is explicitly returning in 2027; vintage/artisan programme remains undated. Confirm season start and individual Friday dates. Leadenhall Building lunches are a standing operator rule, not individually announced 2027 dates.
- Crystal Palace boot is Wednesday only; dealer-only tier must not be treated as unrestricted general admission. The current operator tariff is not a promise of future pricing. Tripes Farm explicitly confirms return in 2027 and free buyer entry/parking (https://www.tripesfarm.co.uk/ ; https://www.tripesfarm.co.uk/car-boot-sales), but its 14 licensed annual sales do not establish exact dates or a sufficiently precise recurrence; hold as confirmed-return/date-TBC, uncounted. Clerkenwell 2027 dates not established. Toy Fair Olympia Jan 19–21 is trade-only, excluded from core public inventory.
- Rechecked existing Flea London, Princess May and St Augustine identities; already counted above. Do not count again. Maintain bounded weekend rule through March 28, no individually announced day count. No further bulk comparator extraction.

**Revised section 102 checkpoint:** 14 additional missing identities (six standing, eight dated) and 19 programme days compared with section 101. Cumulative 224 missing identities (143 standing, 81 dated), 367 published programme-day entries. Six additional identities/four days beyond the concurrent section 102 snapshot. No complete source-month cell promoted to C; production unchanged, no tests or deployment. Next: independent community-market and car boot verification, remaining operator-led dated art/craft fairs, admission evidence and structured staging readiness.

## 103. Community and outer-London operator markets (1 December 2026)

Started from revised section 102.1 checkpoint of 224 identities, 367 programme days; did not recount concurrent additions. Actual annual and catalogue blobs independently checked unchanged against section 91. Five additional missing standing identities; checked against prior ledger and LFM operator register. All schedules are standing evidence rather than independently announced 2027 sessions. Admission status unknown in inspected sources; do not use vendor prices as entry tariffs.

| Ledger key | Identity | Borough | Venue | Standing schedule | Admission | Primary |
|---|---|---|---|---|---|---|
| chingford-saturday | North Chingford Village / Chingford Saturday Market | Waltham Forest | Station Road E4 | Second Sat 09–17 | Unknown | https://walthamstowsundaysocial.com/ ; https://www.walthamforest.gov.uk/regeneration-and-growth/regeneration-projects-and-developments/regeneration-north-chingford/about-north-chingford |
| walthamstow-saturday-social | Walthamstow Saturday Social Food Market | Waltham Forest | Walthamstow Town Square | Sat 11–17 | Unknown | https://walthamstowsundaysocial.com/ |
| hounslow-west-market-boot | Hounslow West Market and Car Boot | Hounslow | Hounslow West Tube Station Car Park | Sat/Sun 06–15; operator postcode TW3 3DH to verify against station address | Unknown; £16/£11 are trader rates | https://www.braymarkets.co.uk/hounslow-west-market-and-car-boot |
| western-international-sunday | Western International Sunday Market | Hounslow (Southall postal locality; borough verify) | Hayes Road UB2 5XJ | Sun 08:30–15 | Unknown; free Sunday parking, £65 stall fee | https://www.braymarkets.co.uk/western-international-sunday-market |
| new-addington-market | New Addington Market | Croydon | Central Parade CR0 0JD | Tue/Fri 07–15 | Unknown; £40/£35 vendor pitch prices | https://www.braymarkets.co.uk/new-addington-market |

### Coverage checks, source integrity and held candidates

- Local Makers Market: organiser's current 2027 application list https://localmakers.uk/apply and visitor calendar https://localmakers.uk/markets corroborate all 11 London individual dates already in annual schedule: Abney Hall 6–7 Feb, 20–21 Nov; Corner Corner 3 Apr, 1 May, 5 Jun, 3 Jul, 7 Aug, 4 Sep; Wanstead Christchurch Hall 27 Nov. Exact existing date and venue match; no additional series or programme days counted. Non-London Cambridge/Norwich dates excluded. The prices in application form are seller fees, not visitor admission.
- Chingford operator and council agree monthly recurrence; retain alias North Chingford Village Market. Walthamstow Saturday Social distinct from Sunday Social and general street market; same square does not imply identical programme. Hounslow West operator explicitly combines general market and second-hand boot: group as one identity. Western International Sunday Market not the weekday wholesale market. Recheck exact postcode/borough and holiday operation before staging.
- Harrow Greenhill Place: Tudor operator page https://tudormarkets.com/markets/harrow/ advertises Thu–Sat 09–17 (same page separately says 08:30–17:30), kiosks daily. The domain contains extensive unrelated gambling spam, suggesting compromised content; hold from counted primary-verified ledger until independently corroborated by council/current operator. This source integrity concern also warrants rechecking Rathbone evidence in section 100 against Newham council. Do not publish suspect operator links without review.
- Church End/Willesden Market: Brent council project update https://brent.gov.uk/business/regeneration/growth-areas/church-end/church-road-development-update says Church Road Wed/Sat 08–16, but development relocation and completion dates in the notice are older; current permanent location/operation not resolved. https://www.brent.gov.uk/business/land-workspace-and-property/commercial-council-properties/commercial-property-to-let-or-buy/church-end identifies a new market square on Eric Road. Hold as unresolved relocation rather than count two markets or present outdated address as confirmed.
- Hounslow Heath Car Boot official site https://www.hounslowheathcarboot.co.uk/ returned 502. Secondary sources describe Thu/Sat/Sun plus bank holiday Mon and differing tariffs; hold pending primary confirmation. Bexley Country Market exact current organiser/venue recurrence not established. Crafty Fox 2027 dates still unconfirmed in inspected calendar (https://www.craftyfoxmarket.co.uk/market-dates); no 2026 dates rolled forward.
- No further bulk comparator extraction; operator/council-led verification only.

Batch: 5 standing identities; cumulative 229 missing identities (148 standing, 81 dated), 367 published programme-day entries unchanged. Eleven existing Local Makers dates verified, no missing-day increment. No source-month cell promoted C. No production edits, tests or deployment. Next: independently resolve held market sources and continue organiser calendars; prepare a structured deduplicated research-to-production staging ledger without modifying production until review.

## 104. Specialist collectors' fairs, source-integrity follow-up and price evidence (1 December 2026)

Annual and catalogue blobs checked unchanged against section 91. Compared the following nine identities against existing scheduled records and prior missing-series ledger 91–103. Independently retrieved organiser/co-organiser sources; these are supplemental discoveries, not assertions of direct Stallday card membership. No additional bulk comparator extraction.

| Ledger key | Identity | Borough | Venue | 2027 programme dates | Days | Admission evidence checked 1 Dec 2026 | Primary |
|---|---|---|---|---|---:|---|---|
| thamesmead-model-railway | Thamesmead Model Railway Exhibition | Bexley (verify academy boundary) | Harris Garrard Academy DA18 4DW | 30 Jan 10–17; 31 Jan 10–16 | 2 | Adult £10/£9 early bird; age 12–17 £5/£4.50 early bird; under 12 free with adult; fees pending | https://www.erithmrs.co.uk/view_exhibition.php?id=23 |
| hampstead-wedding-fair | Hampstead and Regent's Park Wedding Fair | Camden | London Marriott Hotel Regents Park | 31 Jan 11–15 | 1 | Free; registration terms to check | https://www.wedding-exhibitions-uk.co.uk/venues.asp ; https://www.eventbrite.co.uk/e/free-hampstead-and-regents-park-wedding-fair-sunday-31-january-2027-tickets-2003854922014 |
| london-coin-fair | London Coin & Banknote Fair | Hammersmith and Fulham | Novotel London West W6 8DR | 6 Feb, 3 Apr, 5 Jun, 4 Sep, 6 Nov; 10–15 | 5 | £5 on entry | https://www.coinfairs.co.uk/london-coin-fair/ |
| judys-regents-park | Judy's Regent's Park Market | Camden | Cecil Sharp House NW1 7AY | 6 Mar 10:30–15:30; general entry from 11:30 | 1 | £5 early/£3 general online, face value plus Eventbrite fees; under 16 free | https://judysvintagefair.com/markets/judys-at-regents-park-2027-03-06-ec3eda98 |
| london-festival-railway-modelling | London Festival of Railway Modelling | Haringey | Alexandra Palace | 20–21 Mar; hours pending | 2 | Unknown; organiser ticket page 403 | https://www.themodelrailwayclub.org/ ; https://www.world-of-railways.co.uk/information/all-shows |
| firsts-london | Firsts London Rare Book Fair | Kensington and Chelsea | Saatchi Gallery | 20 May 17–21; 21 May 11–20; 22 May 11–18; 23 May 11–17 | 4 | 20 May preview £60; 21 May £10; 22 May £5; 23 May free; tickets on sale early 2027 | https://www.firstslondon.com/about/general-information |
| pbfa-london-rare-book | London Rare & Antiquarian Book Fair | Hammersmith and Fulham | London Suite, Mercure London Earls Court SW6 1UD | 22 May 13–19; 23 May 10–16 | 2 | £2 | https://www.pbfa.org/fairs/london-rare-and-antiquarian-book-fair-may-2027 |
| stampex-international | Stampex International | Islington | Business Design Centre | 20–23 Oct; hours pending | 4 | Unknown for 2027; sponsorship prices not admission | https://www.stampexinternational.com/ ; https://www.stampexinternational.com/post/best-dressed-stand-stampex-2026 |
| chelsea-rare-book-fair | Chelsea Rare Book Fair | Kensington and Chelsea | Chelsea Old Town Hall; venue reconfirm before staging | 29–30 Oct; hours pending | 2 | Unknown for 2027; older edition details not inherited | https://www.chelseabookfair.com/ |

### Evidence, matching and price decisions

- Coin fair's specific 2027 list contains FIVE dates including extra April edition; generic description incorrectly says four annual editions. Use specific dates, not projected quarterly rules. Current venue is Novotel London West, not historic Holiday Inn Bloomsbury. PBFA Earls Court and Firsts Saatchi are independent fairs despite overlapping May dates; Chelsea October is a separate ABA edition.
- Firsts explicitly publishes day-level tariffs including publicly priced Thursday preview and Sunday free entry. Include all four days, with date-specific price overrides. Do not model whole fair as free or apply £60 as ordinary admission. Tickets not yet on sale. PBFA £2 is visitor admission, not optional annual supporter membership. 
- Thamesmead organiser confirms both days, despite header displaying only 30 Jan; paid age-specific tickets and free accompanied children. Kent postal locality does not place venue outside Greater London. Railway Modelling organiser's show index confirms 20–21 Mar and Model Railway Club homepage independently agrees; third-party trader gives 21–22 Mar, reject in favour of organiser. Direct ticket details access denied; no price guessed.
- Judy's Regent's Park is a new venue-specific series, not Hyde Park or Marylebone. Previous The Big Flea, Vintage Furniture & Flea and Botanical Market identities are being consolidated under Judy's according to organiser's own ticket profile https://www.eventbrite.co.uk/o/86908378743 ; treat old brand names as aliases, not automatic additional series. Do not extrapolate older Leadenhall, Kensington or other former-brand dates into 2027. 
- Chelsea Rare Book Fair headline confirms target dates; general-information copy still discusses 2026, so visitor hours/admission remain unknown. Stampex organiser's post specifically confirms 2027 dates and Business Design Centre; generic older shop prices relate to sponsorship/merchandise, not visitor tickets.
- Wedding Exhibitions UK's calendar confirms only the Hampstead/Regent's Park fair within London in retrieved list; exclude Elstree and other outside-London venues despite North London marketing labels. 
- Rathbone Market source-integrity correction: Newham council https://www.newham.gov.uk/community-parks-leisure/newham-markets/9 confirms market identity and private operator, but does NOT specify Rathbone trading days/hours (the Tue/Thu/Fri/Sat 09–18 text refers to Kelland Road). Keep already counted identity, mark previously recorded weekday/time rule provisional and withheld from implementation until clean independent corroboration. Do not link suspect operator site in visitor data. Greenhill Place Harrow and Church End remain held: no current independent operating schedule at resolved location established. Hounslow Heath and Willow Farm operator-confirmed dates not obtained. 
- London Book Fair 16–18 Mar is primarily industry-oriented; hold outside public core unless genuine public admission established. Online-only PBFA fairs excluded. 
- Pricing evidence supports #31, #42, #43, #48: record prices at occurrence/ticket level, age eligibility, fees and admission status separately, and preserve unknown.

Batch: 9 additional dated identities, 23 published programme days. Cumulative 238 missing identities (148 standing, 90 dated), 390 published programme-day entries. Standing count retains Rathbone as an established identity with provisional schedule (not implementation-ready). No extrapolated recurrences counted. No matrix cells promoted to C, no production edits/tests/deployment. Next: resolve remaining independent market and organiser leads, build a structured staging ledger with source and price evidence and explicit readiness flags, and reconcile outstanding comparator matrix cells.

## 105. Record fairs, open studios and public consumer exhibitions (1 December 2026)

Rechecked annual and catalogue blobs against section 91, unchanged. Compared eleven additional identities below with actual annual records and previous counted ledger 91–104; all absent. Independent operator sources retrieved on 1 Dec 2026. Supplementary organiser discoveries, not claims of complete comparator inventory membership. Group venue editions consistently with previous specialist market families; Baby Show remains one branded London series with two editions, and Adventure Travel/Bike Expo share admission and days.

| Ledger key | Identity | Borough | Venue | 2027 programme dates | Days | Visitor admission | Primary |
|---|---|---|---|---|---:|---|---|
| ealing-record-fair | Ealing Record Fair | Ealing | Christ the Saviour Parish Church W5 2XA | 13 Feb, 13 Mar, 24 Apr, 15 May, 12 Jun, 24 Jul, 21 Aug, 18 Sep, 30 Oct, 20 Nov, 11 Dec, 18 Dec; 10–17 | 12 | Free | https://ealingrecordfair.com/ |
| vip-record-victoria | VIP Record Fair Victoria | Westminster | Lindley Hall, Royal Horticultural Halls SW1P 2PE | 30 Jan, 10 Apr, 4 Sep, 27 Nov | 4 | Standing tariff £6 general/£12 early (10am); general time misprinted 12am; event-specific details pending | https://vip-24.com/events-diary/ ; https://vip-24.com/venues/london-victoria/ |
| vip-record-russell-square | VIP Record Fair Russell Square | Camden | Royal National Hotel WC1H 0DG | 14 Mar, 10 Oct; early 09:00, general 11:00 | 2 | Standing tariff £5 general, £10 early at door; verify event-specific fees | https://vip-24.com/events-diary/ ; https://vip-24.com/venues/londonrussellsquare/ |
| vip-record-wembley | VIP Record Fair Wembley | Brent | BOXPARK Wembley HA9 0JT | 18 Apr; hours pending | 1 | Unknown; venue page returned 401 | https://vip-24.com/events-diary/ |
| artists-at-home | Artists At Home Open Studios | Hounslow / Hammersmith and Fulham | Chiswick, Hammersmith and Shepherd's Bush; multiple studios | 18 Jun 18–21; 19–20 Jun 11–18 | 3 | Unknown for 2027; purchases optional | https://www.artistsathome.co.uk/p/124/the-event |
| crouch-end-open-studios | Crouch End Open Studios | Haringey | Multiple studios, trail details pending | 15–16 May | 2 | Previous edition free; 2027 visitor terms pending; £120 is artist fee | https://crouchendopenstudios.org.uk/apply-ceos-2027/ |
| second-floor-deptford | Second Floor Studios & Arts Deptford Open Studios | Lewisham (verify Foreshore boundary) | Deptford Foundry and Foreshore | 15–16 May; hours pending | 2 | Unknown | https://www.secondfloor.co.uk/open-studios |
| free-from-festival-london | Free From Festival London | Greenwich | Woolwich Works | 29–30 May; hours pending | 2 | Unknown; free-from refers to food ingredients, not price | https://www.freefromfestival.co.uk/ |
| adventure-travel-show | Adventure Travel Show / Gravel & Adventure Bike Expo | Islington | Business Design Centre N1 0QH | 9 Jan 09:30–17:30; 10 Jan 09:30–16 | 2 | Paid ticket includes both shows; current exact tariff not verified | https://www.adventureshow.com/whenandwhere ; https://www.adventureshow.com/ |
| destinations-travel-show | Destinations: Holiday & Travel Show | Hammersmith and Fulham | Olympia W14 8UX | 28–31 Jan 10–17:30 | 4 | £12 advance + £1.50 per basket; £16 door; under 16 free; carer eligibility separate | https://www.destinationsshow.com/london/visiting/plan-visit ; https://www.destinationsshow.com/london/welcome/ticket-information |
| baby-show-london | The Baby Show London | Newham / Hammersmith and Fulham | ExCeL March; Olympia October | 5–7 Mar, 22–24 Oct | 6 | Paid; 2027 tariffs unresolved due conflicting stale ticket pages | https://www.thebabyshow.co.uk/excel/visit/excel-faqs |

### Evidence and data decisions

- Ealing Record Fair publishes twelve specific dates, none in January, two in December; do not infer monthly fixed ordinal. Explicit free admission. VIP nationwide diary publishes seven London dates (four Victoria, two Russell Square, one Wembley), with no other London dates on inspected diary. Victoria generic venue page gives £6 general and £12 early, but misprints general entry as midnight; do not silently correct without event-specific evidence. Russell Square venue page explicitly publishes £5 general / £10 early; March ticket listing corroborates date (https://www.eventbrite.co.uk/e/big-new-record-fair-for-london-fast-track-tickets-tickets-1994794405766). Old news entry has 2017 typo, diary and ticket page control. Wembley detail page access denied; only diary date and venue confirmed. These are distinct from Old Spitalfields Vinyl Market.
- Artists At Home event page explicitly identifies dates and daily hours; older FAQ https://www.artistsathome.co.uk/p/125/faq establishes optional purchases but not target-year admission. Crouch End organiser application page confirms art trail; previous visitor page https://crouchendopenstudios.org.uk/whats-on/ says free for previous edition, not proof of 2027 policy. Do not treat free artist applications as free visitor entry or £120 participation fee as admission. Second Floor Deptford Foundry and Foreshore are grouped as one two-site open studios programme; exact venue coordinates/hours pending. Exclude Sevenoaks outside London and don't extrapolate Wembley dates from 2026 images. 
- Free From Festival London is 29–30 May, not March dates which belong to Bristol. No visitor ticket price yet; register interest only. Food dietary terminology is not evidence of free admission. 
- Adventure Travel Show and Gravel & Adventure Bike Expo use shared ticket; do not double-count programme days. Black Friday offer dates may expire; do not assume promotional rate as general price. Destinations advance £12 with £1.50 mandatory per basket fee (not per person) and £16 on door; under-16s free does not qualify the fair for unrestricted adult free filter. The Baby Show organiser FAQ confirms both London editions; current ticket pages include conflicting stale years and ticket-release text; avoid inheriting £15/£18 prices from old T&Cs. Exclude NEC Birmingham edition.
- Other leads held: Essex Gem & Mineral Show Romford 20 Feb secondary-only; current club primary date not established, other directory confuses duration. Knit + Stitch 7–10 Oct secondary date only; direct organiser 2027 date not retrieved. Taste of London official site announces return but no dates; Goldsmiths' Fair exhibitor applications open January, not event dates. PAD/Frieze provisional October dates not established by organiser. Tribal Art London co-located with Decorative Fair: record as subprogramme lead, not extra days without independent evidence.
- No further Stallday bulk extraction. These additional primary-verified discoveries advance missing-event ledger, not full source-month completeness. 

Batch: 11 new dated identities, 40 published programme-day entries. Cumulative 249 missing identities (148 standing, 101 dated), 430 published programme days. No extrapolated recurrence counted. No matrix cells promoted C; production unchanged, no tests or deployment. Next: remaining venue and organiser ledgers, admission evidence, and structured staging reconciliation.

## 106. Art fairs, open studios, plant fairs and Lunar New Year (1 December 2026)

Annual and catalogue blobs checked unchanged against section 91. Eight additional dated identities absent from actual scheduled records and previously counted ledger; independently retrieved primary sources except Garden Museum fair corroborated by a participating charity, not yet by host ticket page. These are supplemental discoveries or resolution of previous TBC leads, not complete comparator extraction.

| Ledger key | Identity | Borough | Venue | 2027 programme dates | Days | Admission evidence checked 1 Dec 2026 | Source |
|---|---|---|---|---|---:|---|---|
| fresh-art-fair | Fresh: Art Fair Alexandra Palace | Haringey | West Hall, Alexandra Palace N22 7AY | 29 Jan 11–19; 30 Jan 11–18; 31 Jan 11–17 | 3 | Adult prices TBC; under 16 free; preview 28 Jan 17:30–21 held pending eligibility | https://www.freshartfair.net/fairs/fresh-art-fair-alexandra-palace/ |
| other-art-fair | The Other Art Fair London | Tower Hamlets (provisional) | Truman Brewery E1 6QL per organiser headline; detailed venue confirmation pending | 11–14 Mar; opening night/public access split and hours pending | 4 | Unknown | https://www.theotherartfair.com/london/ ; https://www.theotherartfair.com/artists-apply/ |
| wimbledon-art-fair | Wimbledon Art Fair | Wandsworth (venue borough verify) | Wimbledon Art Studios, 10 Riverside Yard SW17 0BB | 13 May 14–21; 14–16 May 11–18; launch night within 13 May | 4 | Free; optional artwork purchases separate; free advance ticket available | https://www.wimbledonartfair.com/ |
| thames-side-woolwich | Thames-Side Studios Woolwich Open Studios | Greenwich | Harrington Way / Warspite Road SE18 5NR | 5–6 Jun 11–17 | 2 | Visitor entry unconfirmed; free workshops do not establish free admission | https://thames-sidestudios.co.uk/buildings/woolwich/annual-open-studios |
| garden-museum-plant-fair | Garden Museum Spring Plant Fair | Lambeth | Garden Museum, Lambeth Palace Road SE1 7LB | 11 Apr 10–16 | 1 | TBC; participating charity says normally £5, not confirmed 2027 tariff | https://www.plantheritage.org.uk/events/london/garden-museum-spring-plant-fair/ |
| highgate-plant-fair | Plant Heritage Highgate April Plant Fair | Haringey (venue borough verify) | St Michael's C of E Primary School N6 4BG | 24 Apr 09:30–14 | 1 | £2.50 general, free Plant Heritage members | https://www.plantheritage.org.uk/events/london/april-plant-fair-in-highgate-london/ |
| chinese-new-year-london | London Chinese New Year celebrations | Westminster (route pending) | Chinatown / central London; exact programme pending | 7 Feb; organiser homepage indexed date | 1 | 2027 detailed visitor terms pending; historic free format not independently confirmed for this edition | https://lccauk.com/gb/ ; https://www.visitlondon.com/things-to-do/event/4733685-chinese-new-year-in-london |
| nmm-lunar-new-year | National Maritime Museum Lunar New Year | Greenwich | National Maritime Museum | 13 Feb 10–16 | 1 | Free; capacity limits on individual activities | https://www.rmg.co.uk/whats-on/national-maritime-museum/lunar-new-year-2027 |

### Qualifications

- Fresh organiser publishes 29–31 January public dates, exact hours and private view 28 January. Preview admission eligibility/pricing not yet established; hold that day outside counted total. Adult prices explicitly pending. No extrapolation from older fair tickets.
- Other Art Fair current March headline names Truman Brewery, but details panel says venue coming soon and footer gives October (2026) hours. Retain March 11–14 programme envelope corroborated by artist application page; no October hours or preview eligibility inferred. Venue provisional until details published. Distinct from London Art Fair, Photo London and Affordable Art Fair.
- Wimbledon event page confirms free entry, dates and hours. £105 mini-masterpiece purchase is optional artwork, not admission. Thames-Side studio holder show, workshops and street food grouped with open studios; no additional dates or separate entry tariff assumed.
- Garden Museum date is explicitly published by participating Plant Heritage charity; host event page/tickets not yet found. Keep evidence classification as participant-announced, host reconfirmation required; normal £5 price explicitly TBC. Highgate is directly organiser-confirmed £2.50 or free to members, not a free general event. 
- London Chinatown Chinese Association official indexed homepage explicitly announces Sunday 7 February 2027; direct opening encountered access challenge, Visit London still says exact dates TBC. Prefer organiser's published announcement provisionally over outdated guide; route/times/admission to recheck. Distinct museum celebration 13 February explicitly free. Do not use 6 February lunar calendar date as London parade date. Woolwich Urban Garden Fair operator homepage advertises a 2027 edition but date not established in retrieved primary evidence, direct fetch timed out; venue page still 2026. Hold outside count. Myddelton House snowdrop sale 30 Jan secondary lead only; retrieved venue announcements refer to older years.
- No further Stallday bulk extraction. ExCeL venue calendar reviewed: many trade-only and professional listings remain excluded; previously counted consumer events not duplicated. Long-running Balloon Museum installation remains separate exhibition representation review, not added as hundreds of individual days.

Batch: 8 additional dated identities, 17 published programme-day entries (including provisional programme envelopes and participant-announced Garden Museum). Cumulative 257 missing identities (148 standing, 109 dated), 447 published programme-day entries. No extrapolated recurrence counted. No matrix cells promoted C; production unchanged; no tests/deployment. Next: structured staging ledger design and remaining independently verified organiser schedules, with explicit evidence/readiness flags.

## 107. Return to matrix-first reconciliation: January Antiques Fair Map and London Farmers' Markets (1 December 2026)

User requested return to systematic 13 × 12 source-month reconciliation. Section 27 and 90 matrix remains authoritative for discovery statuses (82 P, 24 R, 50 N, zero C); additionally track second-pass cell-level identity denominator, dispositions, date blockers and revisit trigger rather than conflate newly discovered identities with completion. Source snapshot date 1 Dec 2026. A cell can be C only when its complete accessible dated inventory and every relevant record are reconciled; unresolved dates, insufficient source inventory or evidence conflicts prevent C. An R cell with every directory identity mapped is valuable but not C. Existing research counts and production baseline unchanged.

### January — Antiques Fair Map

Reopened https://antiquesfairmap.co.uk/area/london/ : 10 listed series, all labelled not yet confirmed. Reconciled all 10 with sections 91 and 93 and LFM section 26; all absent from actual annual schedule, already counted as missing identities. The directory has no separate January exhaustive dated inventory.

| Comparator record | January disposition | Research ledger / evidence |
|---|---|---|
| Wimbledon Homes & Antiques Fair | Explicitly no January edition | Section 91; full organiser 2027 calendar https://sentry.sunburyantiques.com/wimbledon/ gives first date 4 Apr, £3 cash adult, under-16 free |
| Crook Log Antique & Collectors Fair | 10 Jan 10–16; early trade 09 | Section 91; https://www.haddonevents.co.uk/2027-dates.html; paid at door, exact fee not established by specific Crook Log entry |
| Hackney Flea Market | 9–10 Jan 10–17; comparator still lists 2026 | Section 91; https://hackneyfleamarket.com/?page=2 |
| Giant London Flea | 3 Jan 10–17 | Section 91; https://www.eventbrite.co.uk/e/the-giant-london-flea--tickets-2002795436063 corrects 5am typo |
| Big South London Flea | 16 Jan 10–17; £2 | Section 91; https://www.eventbrite.co.uk/e/the-big-south-london-flea-tickets-1984116401568 |
| Peckham Salvage Yard | 17 Jan 10–17; £2; comparator and organiser calendar incorrectly overlap 16 Jan | Section 91; linked organiser ticket https://www.eventbrite.co.uk/e/peckham-salvage-yard-tickets-1984116759639 confirms Sunday; Saturday already Big South, no extra entry |
| Walthamstow Flea Market | No January date announced; not proven absence of future addition | Section 91; organiser calendar has July/October |
| Marylebone Farmers' Market | Sundays 10–14; Jan 3/10/17/24/31 expected, holiday exceptions pending | Section 26 and 91; https://www.lfm.org.uk/markets/marylebone/ |
| Greenwich Market | 27 expected stall days, excluding Jan 4/11/18/25; explicitly closed on those Mondays | Section 93; https://greenwichmarket.london/visit-us/ confirms 10–17:30 including bank holidays, Monday restart 15 Feb |
| Old Spitalfields Thursday Antiques | Jan 7/14/21/28 expected 08–17, not comparator 08–18 | Section 91 and 93; https://oldspitalfieldsmarket.com/events/antiques-market ; https://oldspitalfieldsmarket.com/journal/our-christmas-2026-new-year-opening-times states normal hours resume after Jan 2 (body has incorrect year labels but heading and weekday sequence are 2026/27) |

Cell result: 10/10 directory identities mapped; six already-counted individual January flea/fair days (Crook 1 + Hackney 2 + Giant 1 + Big South 1 + Peckham 1), two no-January/undated dispositions, three recurring identities. One explicit no-January season (Wimbledon), Walthamstow date unannounced. Recurrence holiday exceptions remain pending for Marylebone. Do not count recurrence expansion in published-day total or claim all dates verified. Retain R; second-pass state identity-reconciled/date-blocked. Revisit on operator holiday announcement, and near January opening for newly announced dates. Pricing and time corrections do not increment ledger totals.

### January — London Farmers' Markets

Reopened current operator directory https://www.lfm.org.uk/markets-home/ : exactly 19 identities still present. Cross-match complete against section 26 and missing ledger section 91. The year-specific holiday notice returned by search (https://www.lfm.org.uk/news/market-opening-times-over-christmas-new-year/) refers to December 2025, confirmed by weekday/date combinations; do not apply it to 2026/27. Other December News refers to January 2025. No 2026/27 holiday programme located in current searches.

| Normal January rule | Matched identities | Candidate Jan dates (not individually confirmed) | Candidate occurrence count |
|---|---|---|---:|
| Saturday | Balham, Ealing, Notting Hill, Parliament Hill, Pimlico Road, South Kensington, Twickenham, West Hampstead, Wimbledon | 2, 9, 16, 23, 30 | 45 |
| Sunday | Blackheath, Highbury Fields, High Street Kensington, Islington, Marylebone, Queens Park, Walthamstow | 3, 10, 17, 24, 31 | 35 |
| Wednesday | Swiss Cottage, Bloomsbury Lunch | 6, 13, 20, 27 | 8 |
| Thursday | Westminster Bridge Lunch, Bloomsbury Lunch | 7, 14, 21, 28 | 8 |

19/19 identities mapped (Bloomsbury occurs in two weekday groups); 96 projected rule occurrences before holiday exclusions. These are arithmetic candidates only, not announced events or published-day additions. Ealing current main directory gives Leeland Road W13 9HH; some old producer-page navigation gives The Avenue, so use current operator market location and verify before staging. No price presumed from market category. Cell R retained, second-pass state identity-reconciled/date-blocked. Revisit when operator publishes festive reopening schedule. Do not recount Marylebone across both sources.

### Matrix-first tracking

| Cell | Discovery status | Second-pass source identity mapping | Blocker | Next |
|---|---|---|---|---|
| Antiques Fair Map Jan | R | 10/10 | Recurring holiday schedule, unannounced editions | Recheck holiday and newly announced dates |
| London Farmers' Markets Jan | R | 19/19 | 2026/27 holiday/reopening schedule not located | Recheck operator festive notice |

2/156 cells have explicit second-pass identity reconciliation records; 29 source identity references, 28 distinct identities after Marylebone overlap. 0/156 C. Continue January Roam LDN (112 distinct titles vs 124 headline, denominator discrepancy) and other January comparator cells, with source-specific denominators and explicit blocked states. No new identities or published days: cumulative 257 (148 standing,109 dated), 447 published programme days. No production changes, tests or deployment.

## 108. Matrix-first: Roam LDN January 2027 — explicit title reconciliation (1 December 2026)

Rechecked annual and catalogue blobs against section 91 (unchanged). Prior section 24 frozen sample: 112 distinct titles, 124 headline listings in 28 November English snapshot. Fresh public index searches of English/French/Spanish/German January pages expose four additional previously unlocated titles (all already in missing ledger): Ealing Farmers' Market, Swiss Cottage Farmers' Market, Columbia Road Flower Market and Kingston Christmas Market. Sources: https://roamldn.com/events/january/ ; https://roamldn.com/de/veranstaltungen/januar/ ; https://roamldn.com/fr/evenements/janvier/ ; https://roamldn.com/es/eventos/enero/ . Current German indexed snapshot reports 863 total events/125 markets; prior English snapshot reports 860/124; current English rendered headline also changed to 863 total. Do not conflate these snapshots as a stable source denominator. The January-filtered map URL https://roamldn.com/map/?checkin=2027-01-01&checkout=2027-01-31&etype=market&show=events returned inaccessible; static month pages expose headline and calendar but omit much indexed recurring content. Find calls for specific titles return no match in rendered view despite indexed event cards. No complete export or stable source-record IDs obtained.

### Row-level crosswalk

Numbers 1–113 retain historical extraction numbering, with #95 omitted as duplicate #47; #87–89 are the three earlier text-only additions, #114–117 the new title evidence. LFM- keys refer to named operator entries in sections 26/91; Greenwich and Old Spitalfields Antiques likewise reference section 91/93 rather than new keys. This table is a title-level mapping, not proof of all January occurrences. Existing missing ledger means already counted in sections 91–106, not present in production.

| Extraction # | Comparator title | Canonical research key / disposition | Status |
|---:|---|---|---|
| 1 | Acton Market | acton-general | Existing missing ledger |
| 2 | Alfies Antiques Market | alfies | Existing missing ledger |
| 3 | Barking Market | barking | Existing missing ledger |
| 4 | Beresford Square Market | beresford-square | Existing missing ledger |
| 5 | Bermondsey Antiques Market | bermondsey-antiques | Existing missing ledger |
| 6 | Berwick Street Market | berwick-street | Existing missing ledger |
| 7 | Borough Market | borough-market | Existing missing ledger |
| 8 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 9 | Broadway Market | broadway-hackney | Existing missing ledger |
| 10 | Brockley Market | brockley | Existing missing ledger |
| 11 | Camden Passage Market | camden-passage | Existing missing ledger |
| 12 | Church Street Market | church-street | Existing missing ledger |
| 13 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 14 | Deptford Market | deptford | Existing missing ledger |
| 15 | East Street Market | east-street | Existing missing ledger |
| 16 | Holcombe Market | HOLD | Held |
| 17 | Kelland Road Market | kelland-road | Existing missing ledger |
| 18 | Lewisham Market | lewisham | Existing missing ledger |
| 19 | Lower Marsh Market | lower-marsh | Existing missing ledger |
| 20 | Maida Hill Market | maida-hill | Existing missing ledger |
| 21 | Maltby Street Market | maltby-street | Existing missing ledger |
| 22 | Nag's Head Indoor Market | nags-head-indoor | Existing missing ledger |
| 23 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 24 | Queen's Square Market | queens-square | Existing missing ledger |
| 25 | Ridley Road Market | ridley-road | Existing missing ledger |
| 26 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 27 | Romford Market | romford | Existing missing ledger |
| 28 | Rupert Street Market | rupert-street | Existing missing ledger |
| 29 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 30 | Shepherd's Bush Market | shepherds-bush | Existing missing ledger |
| 31 | Southbank Centre Winter Market | southbank-winter | Existing missing ledger |
| 32 | Southbank Centre Winter Market 2026 | southbank-winter | Alias/subformat |
| 33 | Spitalfields Vinyl Market | spitalfields-vinyl | Existing missing ledger |
| 34 | Stratford Indoor Market | stratford-indoor | Existing missing ledger |
| 35 | Stratford Outdoor Market | stratford-outdoor | Existing missing ledger |
| 36 | Street Food Market at St James's Piccadilly | st-james-street-food | Existing missing ledger |
| 37 | Strutton Ground Market | strutton-ground | Existing missing ledger |
| 38 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 39 | Portobello Road Antiques Market | portobello-road | Alias/subformat |
| 40 | Roman Road Market | roman-road | Existing missing ledger |
| 41 | Spitalfields Thursday Antiques Market | spitalfields-antiques | Existing missing ledger |
| 42 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 43 | Petticoat Lane Street Food, Wentworth Street | petticoat-lane-food | Existing missing ledger |
| 44 | Pilgrim's Way Market | pilgrims-way | Existing missing ledger |
| 45 | Portobello Road Market | portobello-road | Existing missing ledger |
| 46 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 47 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 48 | Surrey Street Market | surrey-street | Existing missing ledger |
| 49 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 50 | The Blue Market | blue-market | Existing missing ledger |
| 51 | The Grove Market | the-grove | Existing missing ledger |
| 52 | The Mall Wood Green Market Hall | HOLD | Held |
| 53 | Watney Market | watney | Existing missing ledger |
| 54 | Walthamstow Market | walthamstow-traditional | Existing missing ledger |
| 55 | Lymington Avenue Market | HOLD | Held |
| 56 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 57 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 58 | South Kensington Farmers' Market | LFM-South-Kensington | Existing missing ledger |
| 59 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 60 | Stoke Newington Farmers' Market | stoke-newington-farmers | Existing missing ledger |
| 61 | Telegraph Hill Market | telegraph-hill | Existing missing ledger |
| 62 | Tufnell Park Market | tufnell-park | Existing missing ledger |
| 63 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 64 | West Green Market | west-green | Existing missing ledger |
| 65 | West Hampstead Farmers' Market | LFM-West-Hampstead | Existing missing ledger |
| 66 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 67 | Woodgrange Market | woodgrange | Existing missing ledger |
| 68 | The Latin American Market at Liverpool Grove | elephant-passage | Existing missing ledger |
| 69 | Bromley Charter Market | bromley-charter | Existing missing ledger |
| 70 | Camden Market | camden-market | Existing missing ledger |
| 71 | Catford Market | catford | Existing missing ledger |
| 72 | Enfield Market | enfield | Existing missing ledger |
| 73 | Exmouth Market | exmouth | Existing missing ledger |
| 74 | Greenwich Market | greenwich | Existing missing ledger |
| 75 | Marylebone Farmers' Market | LFM-Marylebone | Existing missing ledger |
| 76 | Myddleton Road Market | myddleton-road | Existing missing ledger |
| 77 | Petticoat Lane Market | petticoat-lane | Existing missing ledger |
| 78 | Queen's Sunday Market | queens-sunday | Existing missing ledger |
| 79 | Queens Park Farmers' Market | LFM-Queens-Park | Existing missing ledger |
| 80 | Ridley Road Sunday Collective | ridley-road-sunday | Existing missing ledger |
| 81 | Stroud Green Market | stroud-green | Existing missing ledger |
| 82 | Victoria Park Market | victoria-park | Existing missing ledger |
| 83 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |
| 84 | Walthamstow Sunday Market | walthamstow-sunday-social | Existing missing ledger |
| 85 | Wanstead Market | wanstead | Existing missing ledger |
| 86 | Westminster Bridge Lunch Farmers' Market | LFM-Westminster-Bridge-Lunch | Existing missing ledger |
| 87 | Alexandra Palace Farmers' Market | alexandra-palace-farmers | Existing missing ledger |
| 88 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 89 | Lower Stable Street Market | EXCLUDE | Exclude January |
| 90 | Whitechapel Market | whitechapel | Existing missing ledger |
| 91 | Wood Street Indoor Market | wood-street-indoor | Existing missing ledger |
| 92 | Whitecross Street Market | whitecross | Existing missing ledger |
| 93 | Hoxton Street Market | hoxton-street | Existing missing ledger |
| 94 | Fulham Farmers' Market | fulham-farmers | Existing missing ledger |
| 96 | Brick Lane Market | brick-lane-street | Existing missing ledger |
| 97 | Chatsworth Road Market | chatsworth-road | Existing missing ledger |
| 98 | High Street Kensington Farmers' Market | LFM-High-Street-Kensington | Existing missing ledger |
| 99 | Horniman Market | horniman | Existing missing ledger |
| 100 | Islington Farmers' Market | LFM-Islington | Existing missing ledger |
| 101 | Blackheath Farmers' Market | LFM-Blackheath | Existing missing ledger |
| 102 | Food and Farmers Market at Beckenham Place Park | beckenham-place | Existing missing ledger |
| 103 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 104 | Bloomsbury Lunch Farmers' Market | LFM-Bloomsbury-Lunch | Existing missing ledger |
| 105 | Canopy Market | canopy | Existing missing ledger |
| 106 | Chapel Market | chapel | Existing missing ledger |
| 107 | Archway Market | archway | Existing missing ledger |
| 108 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 109 | Lloyd Park Saturday Market | lloyd-park | Existing missing ledger |
| 110 | King's Cross Winter Market | kings-cross-winter | Existing missing ledger |
| 111 | Indoor and Outdoor Winter Market (Cygnet Square / Thamesmead) | HOLD | Held |
| 112 | South Woodford Market | south-woodford | Existing missing ledger |
| 113 | Kidbrooke Village Sunday Market | kidbrooke-village | Existing missing ledger |
| 114 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 115 | Swiss Cottage Farmers' Market | LFM-Swiss-Cottage | Existing missing ledger |
| 116 | Columbia Road Flower Market | columbia-road-flower | Existing missing ledger |
| 117 | Kingston Christmas Market | kingston-christmas | Existing missing ledger |

### Exceptions and source quality

- Holcombe, The Mall Wood Green Market Hall and Lymington Avenue remain held for current January operation. Wood Green BID https://woodgreenbid.com/events/wood-green-market/ confirms Saturday programme launched 18 April (2026 by weekday); trader form https://www.myddletonroadmarket.co.uk/trader-form supports current operation, but January 2027 restart remains unconfirmed. Cygnet Square target-year session still unresolved. Do not infer exact opening from secondary aggregator.
- Lower Stable Street January range excluded per sections 15–16/96. Southbank 2026-suffixed title aliases same winter market; use section 96 closure correction (2 Jan only, closed from 3 Jan). Portobello Road Antiques is a Saturday subformat of Portobello Road, not separate counted identity. Walthamstow Sunday Market mapped to Sunday Social, separate from LFM Walthamstow (section 92; retain as provisional alias until direct comparator card detail checked).
- Ealing comparator still advertises temporary The Avenue; LFM current official market location Leeland Road (section 91/107) controls. Kingston confirmed month-page indexed title, superseding earlier possible omission. Swiss Cottage and Columbia Road month-page multilingual indexed cards now found. Do not add any of these four again.
- No holiday-exception verification claimed for mapped recurring titles. Current snapshot headline 125 minus combined observed title strings 116 = 9 arithmetic difference (older 124 minus 116 = 8, but snapshot dates differ). These are not verified counts of missing source records. Source counting unit and inaccessible records remain blockers.

### Matrix progress

116/116 surfaced distinct title strings have dispositions: 109 mapped directly, 2 alias/subformat mappings (together 109 distinct already-counted identities), four held, one January exclusion. Historical duplicate #95 removed. January Roam cell P retained, second-pass title-crosswalk completed for accessible sample but source-denominator and date/session blocked. This is the market-category slice, not the full exhibitions/festivals inventory. No count change: 257 missing identities (148 standing, 109 dated), 447 published programme days.

| Cell | Discovery status | Second-pass mapping | Blocker |
|---|---|---|---|
| Antiques Fair Map Jan | R | 10/10 directory identities | Holiday/announcements |
| London Farmers' Markets Jan | R | 19/19 directory identities | Holiday schedule |
| Roam LDN Jan | P | 116/116 observed market title strings dispositioned | Headline 124/125 varies; full source inventory unavailable, four held titles, dates/exhibitions/festivals incomplete |

3/156 cells with explicit second-pass records, 0/156 C; 82 P, 24 R, 50 N unchanged. Next January comparator cell: London Travel Geek (enumerate dated core events and separate extended stream), then other January sites. Revisit Roam when a reproducible complete inventory or new snapshot is available; do not repeat identical failed retrieval. No production changes, tests or deployment.

## 109. Matrix-first: London Travel Geek January 2027 (1 December 2026)

Annual and catalogue baseline unchanged. Comparator surfaces inspected 1 Dec: https://www.londontravelgeek.co.uk/whats-on/big-events/ (updated 30 Nov); https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-january/ (one-evening-pick panel dated 26 Nov); https://www.londontravelgeek.co.uk/articles/exhibitions-conventions-london/ ; https://www.londontravelgeek.co.uk/articles/london-exhibitions-2027/ (updated 25 Nov); https://www.londontravelgeek.co.uk/whats-on/ . The main What's On rolling view did not expose a complete January-filtered inventory in accessible text. Distinguish exact denominators for bounded editorial sections from a full-site inventory.

### Major-events calendar: complete January-heading crosswalk (18/18)

| Title | Published January date / venue | Disposition |
|---|---|---|
| London New Year's Day Parade | 1 Jan, central London | Missing already counted, london-parade |
| Johnstone's Paint Masters Snooker | 10–17 Jan, Alexandra Palace | Extended sport, section 9 primary verified |
| Romeo & Juliet | 14 Jan, London Coliseum | Extended ballet, opening date only |
| Three and a Bit | 14 Jan, Almeida | Extended theatre |
| The Seagull | 15 Jan, Sam Wanamaker Playhouse | Extended theatre |
| aespa LIVE TOUR | 16 Jan, O2 | Extended concert |
| Purpose | 16 Jan, Royal Court | Extended theatre |
| August: Osage County | 18 Jan, Noël Coward | Extended theatre |
| The Guilty | 18 Jan, Harold Pinter | Extended theatre |
| Winter Lights | 19–30 Jan, Canary Wharf | Missing already counted, canary-wharf-winter-lights |
| London Art Fair | 20–24 Jan, Business Design Centre | Existing annual londonArtFair, five public dates |
| Five Finger Death Punch | 23 Jan, O2 | Extended concert |
| MegaCon Live London | 23–24 Jan, ExCeL | Missing already counted, megacon-live |
| Henry V | 26 Jan, Old Vic | Extended theatre |
| A Boogie Wit Da Hoodie | 27 Jan, O2 | Extended concert |
| Two Door Cinema Club | 28 Jan, O2 | Extended concert |
| Friday Night Is Music Night | From 29 Jan, Alexandra Palace, 3 dates advertised | Extended concert series, individual dates not checked |
| Jack Whitehall: Bad Influence | 30 Jan, O2 | Extended comedy |

18 rows: 4 core (3 already counted missing, 1 existing date match), 14 extended leads, not individually primary-verified except previously verified Masters. Do not equate an opening date with a full performance schedule. The convention guide's January heading has exactly two records: MegaCon (above) and Destinations Holiday & Travel Show, Olympia 28–31 Jan (already counted section 105, destinations-travel-show). Both mapped. No additional counts from these bounded sections.

### January editorial guide — seasonal/festival sections

| Listing | January disposition |
|---|---|
| New Year's Day Parade | Same as major calendar |
| Winter Wonderland | New missing seasonal festival; organiser confirms 1–3 Jan, see below |
| Southbank Centre Winter Market | Already counted; 2 Jan only, closed 1 Jan; comparator now agrees |
| Christmas at Kew | Until 3 Jan, extended seasonal light-trail lead; session calendar pending |
| Hampton Court Palace rink / Winter Palace | Until 3 Jan, linked seasonal experiences; separate admission and session check pending, extended |
| Christmas at the Tower | Until 3 Jan, included seasonal attraction; extended lead |
| Glide Battersea | Until 3 Jan, extended skating |
| Leicester Square / St Martin's Lane lights | Through 6 Jan; passive display, separate from switch-on event; hold scope |
| King's Cross Winter Market | Already counted 2–3 Jan; closed 1 Jan; free entry comparator claim |
| Alexandra Palace Festive Skate | Until 4 Jan, extended skating |
| Skate Somerset House | Until 10 Jan, extended skating |
| Winter Lights | Same as major calendar |
| London Art Fair | Same as major calendar, preview correction below |
| MimeLondon | Extended performing arts festival 9 Jan–6 Feb; January listings TOUT/RIEN 12–16, FOOD 13–17, KIN 20–23, COLLABORATOR 19–23, ABSENCE AND PRESENCE 19–23, INHALE DELIRIUM EXHALE 23–24, The General 31; organiser https://mimelondon.com/ to verify individually |
| Irish Film Festival London | 27–31 Jan, extended film; 1 Feb awards separate; primary check pending |
| Destinations | Same as convention guide |
| Leicester Square Christmas Market (major guide On now) | Comparator 1–3 Jan tail; local BID https://leicestersquare.london/updates/londons-west-end-is-set-to-sparkle-as-christmas-lights-switch-on-this-november confirms festive markets associated with Skate Leicester Square and rink through 3 Jan, not separately enumerated stall dates/entry. Hold market until operator confirms exact dates, avoid duplicate ice rink identity. |

London Art Fair: comparator January editorial guide distinguishes a public paid preview evening 19 Jan 17–21 (£42.75 advance including fee / £47 door) from VIP preview earlier in day. BDC https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/ labels 19 Jan VIP; ticket partner indexed https://londonartfair.seetickets.com/content/ticket-options identifies VIP separately, but direct ticket page and https://www.londonartfair.co.uk/tickets/ return 403. Existing five public dates remain correct; hold potential missing 19 Jan public preview until full primary ticket option verified, no day count added.

| Ledger key | Identity | Borough | Venue | 2027 programme dates | Days | Admission evidence | Primary |
|---|---|---|---|---|---:|---|---|
| hyde-park-winter-wonderland | Hyde Park Winter Wonderland 2026/27 | Westminster | Hyde Park | 1 Jan 11–22; 2–3 Jan 10–22 | 3 | Mandatory timed entry; season tariff displays £1 off-peak (copy says free, conflicting), £5.50 standard, £8.25 peak, fees inclusive; date/session price unknown; £25 advance transaction unlocks free admission conditionally | https://hydeparkwinterwonderland.com/tickets-guide/ ; https://www.royalparks.org.uk/whats-on/hyde-park-winter-wonderland-0 |

This core event is a new missing identity (previously described in section 82 but not counted). Do not apply 2026/27 dates to winter 2027/28. No price filter classification without date-level ticket evidence.

### Long-running exhibitions — bounded guide crosswalk, representation pending

The specialist annual guide has 16 entries already open and running into 2027; all intersect January and are absent as scheduled exhibition identities in the baseline. Record as candidate missing run records rather than expanding into hundreds of programme days. Comparator dates below are closing dates; full primary opening dates, holidays, availability, admission and identity verification still required unless stated.

| Exhibition | Venue | Ends 2027 | Status |
|---|---|---|---|
| Renoir and Love | National Gallery | 31 Jan | Run candidate |
| Korea | British Museum | 31 Jan | Run candidate |
| Robert Ryman: The Real Thing | Barbican | 28 Feb | Run candidate |
| Nan Goldin: You Never Did Anything Wrong | Hayward | 14 Mar | Run candidate |
| Peggy Guggenheim in London | Royal Academy | 14 Mar | Run candidate |
| Es Devlin: Other Worlds | Design Museum | 4 Apr | Run candidate |
| Van Eyck: The Portraits | National Gallery | 11 Apr | Run candidate |
| Vanessa Bell & Duncan Grant: Inside Bloomsbury | Tate Britain | 11 Apr | Run candidate |
| Tarek Atoui: Hold | Tate Modern | 11 Apr | Run candidate |
| Queen Elizabeth II: Her Life in Style | King's Gallery | 18 Apr | Run candidate |
| Becoming America | Science Museum | 25 Apr | Run candidate |
| Julio Le Parc: Light. Colour. Action. | Tate Modern | 3 May | Run candidate |
| Constantinople to Istanbul | V&A | 9 May | Run candidate |
| Wildlife Photographer of the Year | Natural History Museum | 11 Jul | Run candidate |
| Bayeux Tapestry | British Museum | 11 Jul | Run candidate; comparator reports public tickets sold out through 31 Mar, primary https://www.britishmuseum.org/exhibitions/bayeux-tapestry returned 403 |
| The Nue Black Aesthetic | Design Museum | 8 Aug | Run candidate |

Additional January editorial exhibition section titles (excluding overlaps above): Frida: The Making of an Icon (3 Jan); Windrush Food Culture (3 Jan); The Music is Black (10 Jan); Rising Voices (10 Jan); LAIKA Wildwood (10 Jan); Justin Caguiat Change Ringing (10 Jan); Salman Toor Someone Like You (10 Jan); Ana Mendieta (17 Jan); Zineb Sedira (17 Jan); Freddie Mercury Splendid Things (17 Jan); Painting the French Riviera (31 Jan); Amar Kanwar (31 Jan); PLATFORM Simone Brewster (24 Jan); Yinka Shonibare and Thomas Gainsborough (7 Feb). Fourteen additional distinct candidates, one directly verified: Royal Museums Greenwich https://www.rmg.co.uk/whats-on?ev_type=67448&loc=72928 states Windrush Food Culture daily until 3 Jan, free at National Maritime Museum. Keep in long-running run ledger (30 unique candidate runs across these two sections; not added to core 257-series/day count pending consistent run representation and other primary checks). The main major guide's separate On now section and rolling feed have further exhibition leads, not exhaustively reconciled here.

### Extended and non-event rows from January editorial guide

Additional theatre opening Dirty Dancing 19 Jan; closing runs Nutcracker (Royal Ballet 13 Jan, ENB 10 Jan), Matthew Bourne Cinderella 17 Jan, A Christmas Carol Goes Wrong 23 Jan, Palladium Cinderella 10 Jan, Cirque Alice 3 Jan, Into the Woods 9 Jan, Jesus Christ Superstar 9 Jan, Beetlejuice 2 Jan. Extended leads only; no daily session assumptions. Darts championship through 3 Jan and FA Cup third round 9 Jan (draw pending) extended sport; Premier League table has 15 match references, not independently checked. New Year ticket sale and Glorious Madness ticket release are sales dates, not January performances. Observatory closure, transport strikes and routine attraction opening not events.

January guide's one-pick-per-day panel has 20 rows (1–20 Jan only): annual souvenir programme (1, merchandise/non-event); Cheap Street (2); Sherlock Holmes and the 12 Days of Christmas (3); Ballet Introduction taster (4); Max Olesker (5); Brandee Younger (6); Bring The Laughter (7); Fleetwood Mac Rumours (8); Absolute Bowie (9); Sophie's Surprise Christmas Party (10); Touch Tour (11, accessibility session not gig); Dainis Rijkuris (12); Yarn Play (13); Transitions And Transgressions (14); Dave Hause & The Mermaid (15); Junior Department 100 (16); Cirque du Soleil Kurios (17); January Blues Festival Band of Friends (18); The King's Ransom (19); BSL Tour of Robert Ryman (20, linked exhibition access session not gig). All except the non-event, linked accessibility sessions and Yarn Play are extended leads; primary session validation outstanding. Firepit's current primary https://www.firepit.art/whats-on/ does not list 13 Jan Yarn Play; next published date 10 Feb; second-Wednesday rule alone not proof of January session. Hold stale January claim, no count.

### Matrix checkpoint

London Travel Geek January P retained: 18/18 major-calendar heading, 2/2 convention-guide heading, 16/16 annual exhibition carryover section, 20/20 editorial one-pick panel classified; supplementary seasonal/festival and exhibition sections mapped above. These are overlapping bounded inventories, not summed site-wide unique records. Full rolling January inventory, remaining On now entries, detailed primary extended/exhibition verification remain blockers. Fourth cell has explicit second-pass record (4/156); zero C; initial 82 P/24 R/50 N unchanged. New core addition 1 series/3 days: cumulative 258 missing identities (148 standing,110 dated), 450 published programme days. Separate 30 candidate exhibition runs not added to those totals. No production changes, tests or deployment. Next: Visit London January, then remaining January source cells; revisit full London Travel Geek inventory when accessible rather than assume editorial selection equals complete parity.

## 110. Matrix-first: Visit London January 2027 (1 December 2026)

Source: https://www.visitlondon.com/things-to-do/london-by-month/january (editorial update 27 November 2026). Reconciled all 20 numbered editorial recommendations, excluding the separately labelled advertisement. This is a bounded guide, not a complete site-wide event inventory.

| Guide row | Identity or topic | Disposition |
|---|---|---|
| 1 | London New Year's Day Parade | Already counted london-parade, 1 Jan |
| 2 | Canary Wharf Winter Lights | Already counted canary-wharf-winter-lights, 19–30 Jan |
| 3 | London Short Film Festival | Already counted, 22–31 Jan |
| 4 | London Art Fair | Existing baseline, 20–24 Jan; preview remains held per section 109 |
| 5 | Burns Night | General cultural occasion, not one event; five discrete organiser-backed events below; individual restaurant claims held |
| 6 | Cirque du Soleil KURIOS | Extended run, now primary-confirmed 13 Jan–28 Feb; session inventory not enumerated |
| 7 | The Guilty | Extended theatre run 18 Jan–3 Apr, overlaps section 109 |
| 8 | Phantom of the Opera | Extended ongoing theatrical run |
| 9 | Bill Bailey: Vaudevillian | Extended comedy run, comparator opening 13 Jan; primary session validation pending |
| 10 | Queen Elizabeth II: Her Life in Style | Existing exhibition run candidate section 109; associated tour not a second exhibition |
| 11 | Dirty Dancing | Extended theatrical run, opening 19 Jan, overlaps section 109 |
| 12 | Lightroom | Three distinct exhibition/immersive runs, primary date corrections below |
| 13 | Christmas lights bus tour | Extended seasonal commercial tour through 3 Jan; no confirmed session inventory |
| 14 | Total London Experience | Routine commercial sightseeing, exclude core |
| 15 | Afternoon tea bus tour | Routine commercial sightseeing, exclude core |
| 16 | Warner Bros Studio Tour seasonal features | Leavesden, Hertfordshire, outside Greater London |
| 17 | Paris day trip | Destination outside Greater London, exclude |
| 18 | Family attractions | Routine attractions; no specific dated programme identified in row |
| 19 | Veganuary restaurant recommendations | General theme, not a dated public event; retain specific public events only if discovered |
| 20 | Parks and winter walks | Routine open space/sightseeing, exclude core |

Supplementary Visit London light festival guide https://www.visitlondon.com/things-to-do/whats-on/special-events/best-light-festivals identifies Southbank Winter Light as separate from the already counted Southbank Winter Market and Canary Wharf festival. Primary operator page below confirms free access and end date; its rolling start display varies by crawl (24/25 November to 1 December), so do not store that dynamic start as the season's original opening. Target-year range 1–10 January retained; individual installations have different dates.

### New core missing ledger additions

Exact-title and related-key checks across the audit and benchmark found no existing Burns Night, ceilidh, Porchester Hall, Grand Junction, St Columba or Southbank Winter Light series; existing Canary Wharf and Southbank market entries are not duplicates. Distinct organisers and separate family session are retained. Borough is assigned by physical venue. Programme days are event-date pairs, not unique calendar dates.

| Ledger key | Identity | Borough | Venue | 2027 programme dates | Days | Admission evidence | Primary |
|---|---|---|---|---|---:|---|---|
| southbank-winter-light | Southbank Centre Winter Light | Lambeth | Riverside Terrace, SE1 8XX | 1–10 Jan; best after dark, individual artwork dates vary | 10 | Free, no ticket | https://www.southbankcentre.co.uk/whats-on/winter-light/ |
| ceilidh-club-burns-porchester | Ceilidh Club Burns Night | Westminster | Porchester Hall, Bayswater | 22, 23 Jan; 22 Jan doors 19:00, dancing 20:00–23:00 | 2 | 22 Jan standard £66, concession £56; concessions shown sold out at capture; 23 Jan tariff to verify separately | https://ceilidhclub.com/burns-night-london-2027/ ; https://ceilidhclub.com/event/ceilidh-club-burns-night-london-22-1-27-porchester-hall/ |
| nest-burns-ceilidh | Nest Collective Burns Night Ceilidh | Westminster | Grand Junction, W2 5TF | 28, 29, 30 Jan 18:30–22:30 | 3 | Standard from £20, concession £18, door surcharge £1; food extra | https://thenestcollective.co.uk/events/burns-night-ceilidh ; https://grandjunction.org.uk/events/nest-collective-burns-night-ceilidh/ |
| nest-burns-family-ceilidh | Nest Collective Family Burns Ceilidh | Westminster | Grand Junction, W2 5TF | 30 Jan 15:00–17:00 | 1 | Separate family session; price not established | https://thenestcollective.co.uk/events/burns-family-ceilidh |
| reel-thing-burns-ceilidh | Reel Thing Events Burns Night Ceilidh | Kensington and Chelsea | St Columba's Church Lower Hall, SW1X 0BD | 28 Jan 19:00–22:00 | 1 | £18 standard, £15 each for groups of four or more; advance only | https://events.reeling.com/events/reelthingeventsltd/2550415 |
| rscds-burns-ceilidh | RSCDS London Burns Ceilidh and Supper | Kensington and Chelsea | St Columba's Church Hall, SW1X 0BD | 16 Jan 19:00–22:30 | 1 | Non-member £30, member £25, student/spectator £15; ticket only | https://www.rscdslondon.org.uk/burns-ceilidh |

Do not generate a fictitious citywide 25 January event or copy 2026 venue dinners to 2027. Langan's, Wolseley City and Sussex Bistro remain secondary leads until individual primary dates and access terms verified. Standard, concession and group tariffs must be separately represented for the future price filter; unknown is not free.

### Extended programme and exhibition-run reconciliation

- KURIOS: official promoter https://www.cirquedusoleil.com/shows?city=london&country=united-kingdom&sf51744398=1 confirms Royal Albert Hall 13 Jan–28 Feb; authorised ticket inventory https://www.ticketmaster.co.uk/cirque-du-soleil-kurios-tickets/artist/1953504?venueId=254432 confirms an opening-day session. Supersedes section 9 secondary-only status; no daily performances inferred or core count added.
- Lightroom, 12 Lewis Cubitt Square, Camden: https://lightroom.uk/whats-on/ currently confirms Larger Than Life (Aardman) through 21 Feb (Visit London says 4 Jan), David Bowie: You're Not Alone through 10 Apr, and Matisse: Joy opening 27 Jan. Individual Matisse page https://lightroom.uk/whats-on/matisse-joy/ shows booking through 9 May, one day later than comparator, adult from £25, student/under-18 from £15, selected under-3 slots free, £2 order fee. Use booking period not daily opening. Three candidate extended immersive runs retained separately pending cross-run schema and complete session matching; no core programme days inflated.
- Lightroom's separate Bowie Lates birthday special is primary-confirmed 8 Jan https://lightroom.uk/bowie-lates/ ; retain as linked extended special session, exact time and ticket price not verified.
- Bayeux Tapestry remains existing run candidate; January ticket availability reported sold out by Visit London, primary status pending. Generic attraction and tour recommendations excluded, not falsely treated as missing calendar entries.

### Matrix checkpoint

Visit London January P retained; 20/20 editorial recommendations dispositioned, plus light-festival guide follow-up. Full rolling listings, other linked category guides, individual Burns Night venue claims and extended session matching still outstanding. Fifth cell with explicit second-pass record (5/156); 0 C, 82 P, 24 R, 50 N unchanged. Six newly counted core identities, 18 programme days: cumulative 264 missing identities (148 standing, 116 dated), 468 published programme days. Separate exhibition/extended runs not included. Next: remaining January comparators (Time Out and other generalist/directories without explicit second-pass crosswalks); preserve full-source blockers rather than treating editorial pages as complete. Documentation only, no production changes, tests or deployment.

## 111. Matrix-first: Time Out London January 2027 (1 December 2026)

The dedicated month page https://www.timeout.com/london/london-events-in-january is dated 14 January 2026 and explicitly covers January 2026. It even contains a residual 2025 Lunar New Year reference. No target-year event date can be copied from this guide. Condo London is a monitoring lead only: https://www.condocomplex.org/london/ still publishes 17 January–14 February 2026. The rolling Today/Week pages are December snapshots, not a complete January 2027 inventory. Instead, reconcile bounded current editorial guides carrying target-year evidence.

### Christmas market guide (27/27 numbered recommendations)

Source https://www.timeout.com/london/shopping/christmas-markets-and-fairs-in-london (retrieved 1 December). Dates below refer to 2026 except explicitly labelled January 2027. The guide is not a complete London market directory.

| No. | Listing | January 2027 disposition |
|---|---|---|
| 1 | Christmas Independent Ceramics Market | 13 Dec only; monitor future edition |
| 2 | DIY Christmas Art Market | 12 Dec only |
| 3 | Greenwich Market at Christmas | Standing Greenwich identity already counted; festive start 18 Nov, no separate January event confirmed |
| 4 | Christmas at Leadenhall Market | Decoration/card end 5 Jan; separate craft markets 14 Nov and 12 Dec only; no January craft edition established |
| 5 | Southbank Centre Winter Market | Existing southbank-winter; retain primary 2 Jan only, not comparator's 3 Jan end |
| 6 | North London Makers' Market | 21–22 Nov and 12–13 Dec; no January edition evidenced |
| 7 | Finnish Church Christmas Fair | 27–29 Nov and 4–6 Dec |
| 8 | Covent Garden Christmas | Card ends 1 Jan, body says 5 Jan; conflicting seasonal dates; ordinary markets not separate Christmas market |
| 9 | Satanic Flea Market Anti Christmas Fayre | 13 Dec only |
| 10 | Old Spitalfields Market | Christmas programming 12 Nov–24 Dec; existing ordinary market identities separate |
| 11 | King's Cross at Christmas | Existing kings-cross-winter 2–3 Jan; no inference for other constituent markets |
| 12 | Leicester Square Christmas Market | New verified core ledger addition below |
| 13 | Christmas at Borough Market | 1–31 Dec; ordinary Borough Market separate |
| 14 | Choose Love Winter Shop | 4 Nov–24 Dec; commercial/charity pop-up, no January date |
| 15 | Hawk's Nest Christmas Market | 13 Dec only |
| 16 | Kingston Christmas Market | Already counted kingston-christmas; through 3 Jan |
| 17 | Wick Wonderland at Barge East | 5–20 Dec only |
| 18 | Hyde Park Winter Wonderland | Already counted hyde-park-winter-wonderland; market component not duplicate identity |
| 19 | Monocle Christmas Market | 12–13 Dec only |
| 20 | Yokimono Japanese Christmas Market | 5–6 Dec only |
| 21 | Urban Makers Christmas Market | December only; comparator card/body date inconsistency, no January claim |
| 22 | Turning Earth Winter Ceramics Market | 5–6 Dec only |
| 23 | Black Culture Market Christmas Market | 5–6 Dec only |
| 24 | Evening of Cheese | 9 Dec only |
| 25 | Cafe OTO Winter Fair | 6 Dec only |
| 26 | Third Man Xmas Fair | 6 Dec only |
| 27 | Rio Cinema Winter Fayre | 6 Dec only |

Covent Garden primary estate programme https://www.coventgarden.london/experience/christmas-in-covent-garden describes seasonal decorations, separately dated pop-ups and activities. Do not count the entire decorated retail district as a newly confirmed distinct market; its Wallace & Gromit toastie shop until 3 Jan is a commercial pop-up, not a new market. Leadenhall and Greenwich likewise distinguish ordinary trading from dated special programmes. All 27 rows dispositioned; December 2026 rows are monitoring leads only for a possible later 2027 edition.

### New core ledger addition and resolved hold

| Ledger key | Identity | Borough | Venue | 2027 programme dates | Days | Admission evidence | Primary |
|---|---|---|---|---|---:|---|---|
| leicester-square-christmas-market | Leicester Square Christmas Market / Skate Leicester Square festive market | Westminster | Leicester Square, WC2H 7LU | 1–3 Jan | 3 | Visit London identifies market as free; paid skating separate; stall-level hours not published | https://skateleicestersquare.co.uk/ ; https://holba.london/news/underbelly-announces-skate-leicester-square ; https://www.visitlondon.com/things-to-do/whats-on/christmas/best-christmas-markets-in-london |

Underbelly's current official site confirms the combined seasonal operation 31 Oct 2026–3 Jan 2027, including gift/food stalls; the BID describes the pop-up market as part of the same programme. This resolves section 109's held market identity; neither the benchmark nor audit previously counted it. The organiser states site/rink hours 12:00–22:00 on 1 Jan and 10:00–22:00 on 2–3 Jan; do not assert each stall follows those hours. BID announcement notes necessary approvals; current operating-season operator page supports published programme dates. Comparator's separate ice rink page gives 4 Jan; prefer organiser's 3 Jan closure. Count the market/combined festive programme once, not each skate session or a second identity for the same complex. Market admission free per secondary tourism source; price evidence provenance retained.

### Top ten art exhibitions (10/10 crosswalk)

Source https://www.timeout.com/london/art/top-10-art-exhibitions-in-london (current snapshot, not comprehensive gallery calendar).

| No. | Exhibition | Comparator end | Disposition |
|---|---|---|---|
| 1 | Bayeux Tapestry | 31 Jul 2027 | Existing run candidate; section 109 says 11 Jul, primary end/date access unresolved, do not silently overwrite |
| 2 | Van Eyck: The Portraits | 11 Apr 2027 | Existing run candidate |
| 3 | Salman Toor: Someone Like You | 10 Jan 2027 | Existing run candidate |
| 4 | Ana Mendieta | 17 Jan 2027 | Existing run candidate |
| 5 | William Eggleston: All That Goes Unnoticed | 21 Feb 2027 | New exhibition-run candidate, primary dates confirmed |
| 6 | Robert Ryman: The Real Thing | 28 Feb 2027 | Existing run candidate |
| 7 | Beyond the Streets | 5 May 2027 | New exhibition-run candidate, primary dates confirmed |
| 8 | Peggy Guggenheim in London | 14 Mar 2027 | Existing run candidate |
| 9 | Frida: The Making of an Icon | 3 Jan 2027 | Existing run candidate |
| 10 | Art Deco: The Golden Age of Poster Design | 1 Mar 2027 | New exhibition-run candidate; exact closing date held, secondary spring 2027 and May claims conflict |

- The Photographers' Gallery, Westminster: https://thephotographersgallery.org.uk/whats-on/william-eggleston-all-goes-unnoticed confirms 14 Oct 2026–21 Feb 2027; online £12 and in-person £14 including £2 donation, concessions separate, day ticket covers all exhibitions. First-Friday free-after-17:00 policy exists but only December next session explicitly advertised at retrieval; do not infer a New Year's Day free session. Separate February 4 and 11 exhibition tours (the latter BSL) listed at 18:30; retain as linked extended-session leads, not additional core series.
- Saatchi Gallery, Kensington and Chelsea: https://www.saatchigallery.com/exhibition/beyond-the-streets confirms 11 Nov 2026–5 May 2027, paid with concessions/family tickets and members free. Do not assume free general entry or daily session availability. Distinguish from 2023 edition.
- London Transport Museum, Westminster: https://www.visitlondon.com/blog/london-transport-poster-exhibition states opening 21 Nov 2025 and spring 2027 end; Time Out says 1 Mar 2027, https://find.london/museums/london-transport-museum/art-deco-the-golden-age-of-poster-design/ reports 31 May. Museum's booking page https://bookings.ltmuseum.co.uk/events/01a0c87e-266b-891b-8c8f-6c623ef9017d concerns a curator talk, not full exhibition closing evidence. Hold exact end date until direct exhibition source confirmed.

Three new distinct exhibition-run candidates, two with verified primary date ranges, are tracked separately from core event identities and programme-day counts (section 109 run representation policy). The seven overlaps are not new gaps. No fabricated daily exhibition sessions.

### Matrix checkpoint

Time Out January remains P. Dedicated January guide stale, 27/27 Christmas market guide rows and 10/10 current art guide rows dispositioned; full rolling inventory, other editorial categories and full primary extended/exhibition matching outstanding. Sixth explicit second-pass record (6/156); 0 C, 82 P, 24 R, 50 N unchanged. One new counted core identity / three days: cumulative 265 missing identities (148 standing, 117 dated), 471 published programme days. Separate exhibition-run candidates not added to core totals. Next January comparator: Stallday, or another remaining January cell with an accessible bounded inventory. No production calendar edits, tests or deployment.

## 112. Matrix-first: Stallday January 2027 — targeted reconciliation (1 December 2026)

Reused previously enumerated annual directory (441 rows across 230 areas, sections 69–76). No further bulk acquisition, API use or reproduction of the directory. Independently researched selected previously held or incomplete identities and two individually accessible comparator claims. The annual directory denominator is not a January session denominator. Production baseline checked unchanged: annual blob 53537f658d4518c32e303b178018358bdf6f0e7e and catalogue f64a4cbb62917984936c2e5a95540100c288a1fd. Neither contains the new identities below; prior missing ledger also checked.

### January-focused dispositions

| Identity | January disposition | Evidence and caveat |
|---|---|---|
| Ham Parade Market | Exclude 2 Jan; new standing annual series, January exception | Comparator https://stallday.co.uk/markets/ham-parade-market/on/2027-01-02 displays traders for 2 Jan, but organiser https://www.hamparademarket.org/term-and-conditions explicitly excludes January; https://www.hamparademarket.org/find-us confirms location and normal hours. No special exception verified. |
| Surbiton Farmers' Market | Existing missing standing identity; now dated 16 Jan, 09–13, free | https://surbitonpartnership.co.uk/event/surbiton-farmers-market-3/ explicitly identifies first 2027 market at Maple Road KT6 4AW, with organiser attribution. Add one published missing day, not another identity. |
| Islington Square Saturday Market | New missing standing series; exact January dates not individually published | Current venue https://www.islingtonsquare.com/market-in-islington and https://www.islingtonsquare.com/all-events/saturday-market confirm Saturdays 11–17, free entry. Current December Christmas programme separate; do not assume 2 Jan operation. |
| Myddleton Road Market | Existing missing identity and five dated instances already counted | https://www.myddletonroadmarket.co.uk/markets confirms Saturday 2 Jan 11–16, then Sundays 7 Feb, 7 Mar, 4 Apr, 2 May. Do not count again or replace Saturday exception with Sunday 3 Jan. |
| Wood Green Saturday Market, Lymington Avenue | Hold January return | Same operator lists bounded 2026 autumn and Christmas programmes; 2 Jan event above is Myddleton Road, not Wood Green. Trader application alone insufficient. |
| Forty Hall Farmers' Market | Hold January; venue closure evidence | https://www.fortyhallfarm.org.uk/ announces public farm closure 13 Dec to 27–28 Mar 2027; farm shop reopens 6 Jan, not proof of market. https://foodgatherer.com/new-events describes monthly rule but no dated January market found. Do not infer 10 Jan from rule; obtain market-specific clarification before asserting cancellation. |
| East Sheen Saturday Garden Market | Hold 2027 return | https://www.richmond.gov.uk/news/news_april_2026/east_sheen_community_market describes summer 2026 programme; no January 2027 date established. |
| Bexley Mum2mum Nearly New Market | Hold dated edition; venue identity confirmed | https://www.mum2mummarket.co.uk/m2mmbexley.html confirms Falconwood Community Centre DA16 2PG; embedded booking calendar does not expose 2027 dates in retrieved text. https://www.bexley.gov.uk/events/bexley-mum2mum-nearly-new-market-7-nov is 2026 only. Do not assign a date from ambiguous multi-event agenda snippets. |
| Camberwell Green Market | Existing standing identity; normal Saturday hours reconfirmed | https://www.urban-farmers-market.co.uk/ states 10–15 Saturday, consistent with council. No independently dated January sessions. |
| Decorative Fair Winter Fair | Existing annual decorativeFair; enrich conditional admission | https://decorativefair.com/plan-your-visit/ confirms 19 Jan 12–20 (£20), 20–21 Jan 11–20 (£10), 22–23 Jan 11–19 (£10), 24 Jan 11–18 (£10); entry free after 16:00 each day. LARTA remains related subprogramme, no duplicate identity or day count. |
| Bermondsey Antique Market | Existing standing identity; January holiday exception remains to reconcile | https://www.southwark.gov.uk/southwark-presents/bermondsey-antique-market lists 1 Jan as a dated instance; prior audit already identified council January dates. https://bermondseyantiquemarket.co.uk/book-a-stall/ says Fri 07–14; earlier ledger 06–14, retain hours conflict and confirm bank-holiday opening with operator. No extra days counted in this pass. |
| Keston Village Hall Antiques Fair | Supplemental lead, not confirmed Stallday membership | https://www.antiques-atlas.com/antique_fair/keston_village_hall_antiques_vintage_and_collectables_fair/af3413 lists 3 Jan; separate organiser profile https://www.antiques-atlas.com/antique_fair/ridgeon_turner_ltd/or3028 corroborates within same directory. Independent venue/organiser confirmation still required; no count. |

### New missing standing identities

| Ledger key | Identity | Borough | Venue and rule | Admission | Primary |
|---|---|---|---|---|---|
| islington-square-saturday | Islington Square Saturday Market (Urban Food Fest) | Islington | Boulevard, 116 Upper Street N1 1QP; Sat 11–17; January exceptions unknown | Free | https://www.islingtonsquare.com/market-in-islington ; https://www.islingtonsquare.com/all-events/saturday-market |
| ham-parade-market | Ham Parade Market | Richmond upon Thames (border area; verify physical stall boundary) | Ham Parade KT2 5PU; first Saturday 10–14, excluding January | Unknown | https://www.hamparademarket.org/term-and-conditions ; https://www.hamparademarket.org/find-us ; https://www.visitrichmond.co.uk/events/ham-parade-market-p1600281 |

Ham Parade is an annual gap discovered by correcting January exclusion, not a January event. Do not use a postcode's postal town as proof of physical borough.

### Supplemental confirmed dated event (not proven Stallday membership)

| Ledger key | Identity | Borough | Venue | Published 2027 date | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| little-childrens-market-enfield | The Little Children's Market — Enfield Nearly New Sale | Enfield | Enfield Grammar (Upper) School | 23 Jan, starts 10:30; end time pending | 1 | Unknown, do not use seller booking fee | https://www.thelittlechildrensmarket.co.uk/events-in/london ; https://www.thelittlechildrensmarket.co.uk/ |

Discovered via independent nearly-new-market organiser research, distinct from Mum2mum Bexley. Operator London-region listing also contains Harpenden, outside Greater London; excluded. Record event dates, not assumed monthly recurrence.

### Matrix checkpoint

Stallday January remains P; 12 targeted dispositions plus one supplemental dated event. Existing directory 441/441 rows enumerated in initial pass, not a completed identity/session crosswalk. No claim of January denominator or full second-pass parity. Seventh explicit second-pass cell (7/156); 0 C, 82 P, 24 R, 50 N unchanged. Three new core identities (two standing, one dated), two additional published missing programme days (Surbiton existing series plus Enfield new series): cumulative 268 missing identities (150 standing, 118 dated), 473 published programme days. No extrapolated recurring dates added. Ham Parade excluded from January; conditional free admission at Decorative Fair recorded rather than labelling the entire event free. Next: What's Going On January or another outstanding January comparator. Continue independent primary verification, respecting Stallday access/licensing constraints. Documentation only; no application changes, tests or deployment.

## 113. Matrix-first: What's Going On January 2027 (1 December 2026)

Inspected the rolling https://whatsgoingon.london/browse/events/markets and targeted category, borough and individual event pages. The all-London snapshot reports 192 events, heavily weighted toward December, including repeated cards and incorrectly classified events; this is not a January denominator. The January heading could not be located in a subsequent rolling-page fetch. Reconcile targeted observed January records rather than claim complete extraction. Production annual/catalogue blobs unchanged from section 91; canonical additions below checked against prior missing ledger.

### New dated core identities

| Ledger key | Identity | Borough | Venue | 2027 dates and times | Days | Admission evidence | Primary |
|---|---|---|---|---|---:|---|---|
| loanhood-barking | LOANHOOD Barking & Dagenham Clothes Swap | Barking and Dagenham | Barking Learning Centre, 2 Town Square IG11 7NB | 9 Jan 11:30–15:30; swapping from 12:00, last drop 15:00 | 1 | Free per comparator; token exchange requires bringing qualifying items, up to five; ticket availability pending | https://www.eventbrite.co.uk/e/loanhood-barking-dagenham-clothes-swap-tickets-2005135255526 |
| old-marylebone-wedding-showcase | New Year Wedding Showcase | Westminster | Old Marylebone Town Hall | 16 Jan 11–15 | 1 | Free per comparator; organiser ticket price not independently exposed | https://www.eventbrite.co.uk/e/new-year-wedding-showcase-2027-the-old-marylebone-town-hall-tickets-2003706745815 |
| asiana-bridal-show-london | Tilda Asiana Bridal Show London | Westminster | The Savoy | 31 Jan 10–19 | 1 | Free registration confirmed by organiser | https://asiana.tv/asiana-events/ ; https://asianabridalshow.co.uk/ |
| myddelton-house-snowdrop-sale | Ultimate Snowdrop Sale | Enfield | Myddelton House Gardens | 30 Jan 10:30; end time pending | 1 | £6.50 | https://www.visitleevalley.org.uk/post/love-winter26 ; https://www.visitleevalley.org.uk/event-listings/ultimate-snowdrop-sale |

LOANHOOD organiser ticket link now successfully retrieved, resolving repeated hold in sections 99/100; date header is explicit 2027 despite recycled Halloween body wording. Preserve date caveat for final release check. Correct comparator Town Quay address to organiser Town Square. New Year Wedding Showcase organiser-owned ticket index confirms date/time, though direct ticket fetch disabled; free classification remains secondary-only. Asiana primary programme opened and confirms free registration, date and hours; separate organiser venue search result identifies Savoy, direct domain timed out. Snowdrop sale hold in section 105 resolved by newly published late-November winter programme: £6.50, starts 10:30, distinct from Myddleton Road Market. No assumed annual recurrence.

### Other January records and dispositions

| Identity | Disposition | Evidence |
|---|---|---|
| Go East Vintage & Creatives Market | Existing missing identity, no duplicate | https://whatsgoingon.london/events/s/8895c96c 23 Jan 14–19, free, section 97 |
| Calthorpe's Flea Market | Existing missing standing identity; 17 Jan comparator date not primary-confirmed | https://whatsgoingon.london/events/s/0654f0f2 ; £15 is seller pitch, not visitor price |
| LARTA | Already covered parent decorativeFair; named child enhancement | https://whatsgoingon.london/events/s/54caa0aa ; 19–24 Jan, no duplicate days |
| Walthamstow Farmers' Market | Existing LFM identity; comparator 3 Jan date not independently checked | https://whatsgoingon.london/events/s/0de1e8d8 |
| Twickenham Farmers' Market | Existing LFM identity; comparator 2,9,16,23,30 Jan, no new primary-confirmed dates | https://whatsgoingon.london/events/s/6201f9b6 |
| Islington Farmers' Market | Existing LFM identity; comparator venue is Islington Townhouse but description says Chapel Market; prefer primary market site | https://whatsgoingon.london/events/s/6c300d36 |
| Clothes Swap, University of Greenwich | Hold access and primary date; comparator marks sold out | https://whatsgoingon.london/browse/events/flea-market/greenwich ; 5 Jan 11:00; university public eligibility unresolved |
| St Mark's Unwanted Christmas Presents Sale and Cake Sale | Hold; church date not independently verified | https://whatsgoingon.london/events/s/673a6153 ; 14 Jan, South Norwood |
| Loraine Estate Farmers' Market | Resident-restricted according to comparator; exclude general public pending primary eligibility | https://whatsgoingon.london/events/s/d8c0897b ; 28 Jan; free does not imply public |
| Creative Gifts Shop | Routine retail lead; no separate January event established | https://whatsgoingon.london/events/s/48e42516 |
| Seed Swap & Garden Volunteers' Day | Hold primary venue and participation eligibility | https://whatsgoingon.london/events/s/02c81f9c ; 26 Jan 13:00 |
| Toy Fair | Exclude trade-only, despite comparator free craft-market label | https://www.toyfair.co.uk/visit/ ; 19–21 Jan explicitly not public |
| AEPC Buyer Seller Meet | Trade lead, exclude unless public eligibility established | https://whatsgoingon.london/events/s/e8880c5d ; 25–26 Jan |
| Brewery Market Burns Night | Extended food/poetry programme, two distinct sessions primary verified | https://brewerymarket.co.uk/ confirms 23 Jan 19:00 tasting/supper and 25 Jan 19–21 poetry open mic. Comparator duplicate 23 Jan cards are one session; retain separate from ceilidhs, not new core days pending extended-stream policy. |

Current flea-market category exposes two January cards (Greenwich and Barking), but separately indexed Calthorpe is absent from the category snapshot; this is a visibility/rolling-index limitation, not a contradiction in event existence. Westminster craft-market page has two January cards, both wedding fairs reconciled above; Croydon page has one January card, held pending primary confirmation. Separate LFM series and search results mean these bounded counts cannot be summed into a site-wide denominator.

### Matrix checkpoint

What's Going On January remains P; 18 targeted identities dispositioned, including four new core dated identities and four published programme days. Cumulative 272 missing identities (150 standing, 122 dated), 477 published programme days. Eighth cell with explicit second-pass record (8/156); 0 C, 82 P, 24 R, 50 N unchanged. Full rolling January inventory, unverified community leads and extended-stream session reconciliation remain outstanding. No production changes, tests or deployment. Next: The LDN Directory January.

## 114. Matrix-first: The LDN Directory January 2027 (1 December 2026)

Direct current snapshot https://theldndirectory.com/ reports 74 events, 33 administrative areas and zero free this month, but shows a loading featured event and no individual event cards in accessible text. Search-index snapshot (page header Sunday 22 November, crawl labelled last week) reports 61 live events, 47 free this month and exposes ten named cards, including five market identities. Repeated indexed featured/map/card titles are not separate events. No new 2027-only inventory exposed by site-restricted January searches. All ten distinct visible titles dispositioned below; neither 61 nor 74 is a January denominator. Interactive filters were not executed. Do not treat inaccessible records or zero displayed free events as evidence of an empty January calendar.

### Five market identities — independent primary-source crosswalk

| Comparator title | Comparator schedule | Primary / current corroboration | Ledger disposition |
|---|---|---|---|
| Crystal Palace Food Market | Sat 10–15, free | https://www.crystalpalacefoodmarket.co.uk/getting-there/ confirms normal weekly hours and Haynes Lane / Bedwardine Road SE19 3AP | Already counted crystal-palace-food; no individual January opening checked |
| Brockley Market | Sat 10–14, free | https://lewisham.gov.uk/inmyarea/markets/catford-markets (published 4 Nov 2026) identifies market operator, Lewisham College car park, SE4 1UT and hours; https://www.visitlondon.com/things-to-do/place/38017566-brockley-market corroborates. Operator homepage https://www.brockleymarket.com/ retrieved but hours not exposed in text | Already counted brockley; no individually confirmed January date |
| Walthamstow Market | Mon–Sat 08–17, free | https://www.walthamforest.gov.uk/libraries-arts-parks-and-leisure/local-markets/walthamstow-market last updated 17 Nov 2026 explicitly gives Tue–Fri 08–17, Sat 08–17:30; closed Mon and Sun | Already counted walthamstow-traditional; reject Monday and correct Saturday closing time; distinct Sunday programmes |
| Herne Hill Market | Sun 10–14, free | https://www.weareccfm.com/our-markets/herne-hill/ gives Sunday 10–16; https://www.lambeth.gov.uk/business-rates-services-licensing/markets-street-trading lists Sunday market | Already counted section 99; retain Railton Road and physical boundary caveat; vendor schedule below not date confirmation |
| Netil Market | Sat 11–18, free | https://eatworkart.com/netil-market gives Mon/Tue/Sun 09–18, Wed–Sat 09–22, trader hours vary; 13–23 Westgate Street E8 3RL | Already counted section 100; reject Saturday-only venue schedule; no separate Saturday pop-up confirmed |

All five market identities are existing missing-series findings, not covered production events. The three corrected schedules corroborate prior evidence, not three new discoveries. The comparator's free classification is not independently verified by all five operator pages; preserve price provenance instead of asserting every trader or session is free.

Herne Hill trader https://wildco.co.uk/collection-points/venue/herne-hill-market/ displays 3, 10, 17, 24 and 31 Jan 2027, but also every Sunday through 2030, including Boxing Day in multiple years. This is a recurrence-generated supplier listing, not independently verified operator holiday openings; do not increment published programme-day count. Confirm exceptions with CCFM nearer January.

### Remaining five visible comparator titles

| Comparator title | Disposition | Independent evidence |
|---|---|---|
| Brentford Art Trail | Undated weekend card; no January edition established | https://www.creativemile.org/ explicitly confirms free LOVE Art Trail 13–14 Feb 2027, 11–17, already counted creative-mile-love; do not assume the undated card is this edition |
| Bush Theatre Sunday Matinee | Generic extended theatre card; no named recurring January programme verified | https://www.bushtheatre.co.uk/whats-on/ lists named productions instead; retain distinct runs below, do not generate Sunday sessions from card |
| Hackney Empire Comedy Night | Generic extended comedy card; no first-Friday January recurrence verified | https://www.hackneyempire.co.uk/events/empire-nights-with-lou-sanders confirms named 29 Jan event instead; not proven same series |
| Life Drawing: Drop-In, Brixton | Hold identity, dates and venue | https://brixtonlifedrawing.com/ and organiser ticket profile https://www.eventbrite.co.uk/o/brixton-life-drawing-28906910783 describe classes, but generic comparator title/time/price not uniquely matched |
| Screenprint Workshop, Peckham | Hold identity, dates and venue | Targeted search returned various paid printing classes, none established as the stated first-Saturday £55 session |

### Independently confirmed related extended programme leads

| Identity | Published run or date | Primary evidence / admission |
|---|---|---|
| Global Majority | Through 16 Jan, Bush Theatre main space | https://www.bushtheatre.co.uk/event/global-majority/ ; run not a daily session schedule |
| Ripples | 21 Jan–27 Feb, Bush Theatre studio | https://www.bushtheatre.co.uk/event/ripples/ ; individual sessions to reconcile |
| Empire Nights with Lou Sanders | 29 Jan 20:00, Hackney Empire | https://www.hackneyempire.co.uk/events/empire-nights-with-lou-sanders ; £17.50–30 base, £1.50 booking fee online/phone and £2 restoration levy; 16+ guidance |

These three venue-confirmed extended leads are not proven matches to the generic comparator cards and are not added to the core market/fair ledger or programme-day total. No assumed monthly comedy or weekly theatre schedule.

### Matrix checkpoint

The LDN Directory January remains P. All ten distinct visible indexed titles dispositioned (5 existing missing standing market identities, 1 undated art trail with already-counted February lead, 2 generic extended venue leads, 2 unresolved workshop leads); three separately named extended venue programmes tracked. Full dynamic card inventory and date/borough filter results remain inaccessible in this retrieval. No January denominator, no new counted core identities or days. Ninth explicit second-pass cell (9/156), January 9/13; 0 C, 82 P, 24 R, 50 N unchanged. Cumulative 272 missing core identities (150 standing, 122 dated), 477 published programme days. No production changes, tests or deployment. Next: On In London January.

## 115. Matrix-first: On In London January 2027 (1 December 2026)

### Source identity and snapshot correction

The matrix comparator originally specified https://www.oninlondon.com/events (aggregator). The similarly named https://onin.london/ is a separate domain and editorial article archive. No shared ownership or common event inventory established by this audit; prior sections 82–83 used the editorial domain as supplemental evidence, not proof of aggregator parity. Keep the original 13-site matrix denominator and track editorial discoveries separately until source relationship is verified. The aggregator's https://www.oninlondon.com/about describes automated ingestion from 30+ sources (operator claim). Its current category overview reports 5,232 events across 18 categories, including 19 Markets, but this is not a January denominator. Category snapshots vary by crawl.

### Markets category: complete current visible card identity crosswalk

https://www.oninlondon.com/events/markets now exposes 19 upcoming cards dated 2–6 December 2026; a separate retrieval of the same URL still returned the older 18-card May snapshot. Current 19/19 mapped below to previously counted LFM identities; all are missing from the production baseline, none is newly missing. Primary directory https://www.lfm.org.uk/markets-home/ independently lists the same 19 markets. This is a bounded category snapshot, not the January inventory.

| Card group | Normal operating day(s) per LFM | Existing ledger identities |
|---|---|---|
| Swiss Cottage | Wednesday | LFM-Swiss-Cottage |
| Bloomsbury Lunch | Wednesday and Thursday | LFM-Bloomsbury-Lunch |
| Westminster Bridge Lunch | Thursday | LFM-Westminster-Bridge-Lunch |
| Twickenham | Saturday | LFM-Twickenham |
| West Hampstead | Saturday | LFM-West-Hampstead |
| Wimbledon | Saturday | LFM-Wimbledon |
| Ealing | Saturday | LFM-Ealing |
| Balham | Saturday | LFM-Balham |
| Parliament Hill | Saturday | LFM-Parliament-Hill |
| Notting Hill | Saturday | LFM-Notting-Hill |
| Pimlico Road | Saturday | LFM-Pimlico-Road |
| South Kensington | Saturday | LFM-South-Kensington |
| Queens Park | Sunday | LFM-Queens-Park |
| Walthamstow | Sunday | LFM-Walthamstow |
| Marylebone | Sunday | LFM-Marylebone |
| Islington | Sunday | LFM-Islington |
| Blackheath | Sunday | LFM-Blackheath |
| High Street Kensington | Sunday | LFM-High-Street-Kensington |
| Highbury Fields | Sunday | LFM-Highbury-Fields |

Highbury Fields is the additional identity relative to the May snapshot; primary https://www.lfm.org.uk/markets/highbury-fields/ confirms Sunday opening since 26 July 2026. Bloomsbury's Wednesday-only comparator card underrepresents its Wed/Thu operator schedule. LFM states 51 trading weeks and Christmas/New Year closure, but no current 2026/27 dated holiday notice was retrieved; indexed notices refer to prior years. Do not generate 2/3 January as independently confirmed sessions, or assume a missed Thursday is a separate market identity.

### Other aggregator surfaces

- https://www.oninlondon.com/events/festivals accessible snapshot 18 cards, mainly October/November 2026, one April lead; no January card in this snapshot, not evidence of no January festivals. Category overview separately reports 15.
- https://www.oninlondon.com/events/art-and-exhibitions accessible snapshot capped at 60, mostly October 2026; includes health clinics and exercise classes misclassified as exhibitions. Current overview reports 131, so do not equate capped snapshot with complete inventory.
- https://www.oninlondon.com/events/seasonal accessible snapshot capped at 60 and stale; 178 in current overview. No January denominator.
- https://www.oninlondon.com/events/family current indexed snapshot has six January cards: Newham early-years conference (4 Jan), IncludEd school conference (16 Jan), Shakespeare's Globe teaching workshop (19 Jan), Sidcup parent pub quiz (20 Jan), Battersea/Clapham parent pub quiz (25 Jan), HEP Inclusion/SEND conference (28 Jan). Professional conferences/workshop are out of core public-market scope; two parent social events are extended leads, primary dates not verified.
- https://www.oninlondon.com/events/sport indexed January cards: Masters Snooker 17 Jan (already tracked extended programme), Padel Play Dates 29 Jan (extended lead, not primary verified). No full session extraction.

### Supplemental editorial-domain January follow-up (not direct aggregator matches)

| Identity | Target-year evidence | Disposition and source |
|---|---|---|
| Hyde Park Winter Wonderland | Through 3 Jan | Already counted section 109; editorial https://onin.london/hyde-park-winter-wonderland-opens-registration-for-winter-wishes-2026-a-free-accessible-low-sensory-experience-for-all/ |
| LUMINISCENCE | Christmas version through 2 Jan, regular run reported through 30 Jan vs Visit London 6 Feb | Extended immersive performance; https://luminiscence.com/london/ confirms festive end; https://westminstercathedral.org.uk/volunteers-needed/ says late January, https://westminstercathedral.org.uk/luminiscence-availability/ lists 2 Jan; final regular end and full performance schedule held |
| Nikon Comedy Wildlife Awards immersive exhibition | Through 8 Feb | Newly verified exhibition-run lead; current venue https://frameless.com/exhibitions/comedy-wildlife-awards/ supersedes editorial January-only end https://onin.london/comedy-wildlife-photography-awards-opens-immersive-residency-at-frameless/; included with paid FRAMELESS ticket, not free |
| The Hallelujah House: Inside Handel's HQ | 17 Sep 2026–14 Mar 2027 | Primary https://handelhendrix.org/events/the-hallelujah-house-inside-handels-hq confirms exhibition included with general admission; Wed–Sun 10–17, last entry 16, holidays separate |
| Christmas at the Paddington Bear Experience | 10 Nov 2026–4 Jan 2027 | Primary https://paddingtonbearexperience.com/christmas/ confirms seasonal overlay, not a separate market; extended family attraction |
| Monopoly Lifesized | Closing 3 Jan | Editorial and secondary Time Out corroborate closure; primary end not located; routine attraction/extended closing notice, no new core days |
| Brick Lane Music Hall adult pantomime | 21 Jan–6 Mar | Previously verified extended theatre run section 82, no duplicate |
| Line of Duty: Operation Echo | Advertised booking dates from 26 Jan | Extended immersive lead, primary session inventory outstanding; duplicate editorial articles https://onin.london/66066-2/ and https://onin.london/line-of-duty-operation-echo/ |
| Speculations | Through 3 Jan per editorial | Theatre run candidate, primary production page https://www.marylebonetheatre.com/productions/speculations located, exact closing date not independently exposed in retrieved result |
| Homo Alone 2 | Through 3 Jan per editorial | Extended theatre candidate, primary date not checked |
| Hogwarts in the Snow | Through 17 Jan | Leavesden, Hertfordshire, outside Greater London; exclude |
| Kuchisabi residency | Opens 8 Jan | Restaurant opening, not a public market; individual future community events to monitor only |
| Market Halls festive menu | Through 3 Jan | Routine restaurant seasonal offer, no separate market identity |

Two primary-confirmed exhibition runs (Nikon and Handel) and one primary-confirmed seasonal attraction overlay (Paddington) are retained in separate run/extended records; no daily session inflation. Existing editorial references do not establish direct aggregator membership.

### Matrix checkpoint

On In London January remains P: 19/19 current market cards mapped, but these are December standing-series cards, not January dated inventory. Six family and two sport January cards assessed at scope level; other categories are stale/capped. Full January snapshot not established. Tenth explicit second-pass cell (10/156), January 10/13; 0 C, 82 P, 24 R, 50 N unchanged. No newly counted core identities or days: cumulative 272 missing core identities (150 standing, 122 dated), 477 published programme days. Editorial source identity correction retained for future audit. No production changes, tests or deployment. Next: AskGreaterLondon January.

## 116. Matrix-first: AskGreaterLondon January 2027 (1 December 2026)

Fresh direct https://www.askgreaterlondon.co.uk/events now shows a 422-page rolling feed, 10,083 further-out entries and a footer claiming 18,159 upcoming events. These are different displayed counting units, not January denominators. The first page contains 24 cards, ten classified Markets & Fairs, all labelled today (1 December 2026). The previously stale snapshot has refreshed, but January filtering is not established. The public category link https://www.askgreaterlondon.co.uk/events?category=Markets+%26+Fairs&town= still returns 429, linked https://www.askgreaterlondon.co.uk/markets returns 404, and advertised public API documentation https://api.askgreaterlondon.co.uk/docs returns 502. No undocumented endpoints or rate-limit circumvention attempted; revisit documented public API when available.

### Ten visible market cards: identity-level disposition

| Identity | Disposition | Independent evidence and caveat |
|---|---|---|
| Smithfield Market | Wholesale, public buying permitted; separate scope review | Tenants' Association https://smithfieldmarket.com/vistiting-buying/ explicitly permits public purchases and visits; City https://www.cityoflondon.gov.uk/supporting-businesses/wholesale-markets/smithfield-market/how-to-find-smithfield-market describes trade hours. Correct prior blanket trade-only description; retain distinct wholesale classification, no new core count. |
| Apple Market, Covent Garden | New standing identity | Estate https://www.coventgarden.london/Shop/Markets confirms Mon antiques, Tue–Sun handmade goods; exact market hours not stated there. Distinct from Jubilee Market. Comparator Tuesday 05:00 start unverified. |
| Jubilee Market | Existing jubilee-covent-garden | Same estate source confirms Mon antiques 05–17, Tue–Fri general 10:30–19:30, weekends arts and crafts 10–18. Comparator Tue 05:00 is incorrect. |
| South Harrow Indoor Market | New standing identity, schedule provisional | NMTF https://www.nmtf.co.uk/market-near-me/south-harrow-indoor-market confirms Mon–Sat; council-partner accessibility guide https://www.accessable.co.uk/london-borough-of-harrow/harrow-council/access-guides/south-harrow-market gives 07:30–19:30, Sun closed. Operator site inaccessible; confirm hours before release. |
| Holcombe Market | Hold dated operation and classification | Council engagement https://engage.zencity.io/london-borough-of-haringey/en-GB/projects/yourbrucegrove/updates/help-shape-the-future-of-bruce-grove identifies market expansion plans; https://www.minutes.haringey.gov.uk/mgAi.aspx?ID=74929 describes retail-unit classification. No current visitor schedule independently established. |
| Rye Lane Traders (Peckham Street Market) | Hold as umbrella, not a single scheduled event | Council https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/southwark-council-run-markets/peckham-trading identifies five satellite pitches, not one unified timed market. Separate indoor market below. |
| Golborne Road Market | Existing Portobello/Golborne grouping; retain segment metadata | https://visitportobello.com/where confirms joint management; https://consult.rbkc.gov.uk/communities/sunday-trading-26/ identifies distinct streets and consultation on Sunday operation, not proof of new implemented Sunday rule. No extra identity counted. |
| Berwick Street Market | Existing berwick-street | Council schedule already recorded section 93. No individual January session inferred. |
| Bethnal Green Market | Existing bethnal-green | Council schedule already recorded section 92. No individual January session inferred. |
| Nag's Head Indoor Market | Existing nags-head-indoor | Council schedule recorded section 93; separate from open-air and Sunday boot sale. |

First page has ten market cards (links 32–34, 37, 39, 41–45). All ten dispositioned. No calendar days added for generated weekday cards. The remaining 14 cards are today-only entertainment, community, business, health, education or nightlife leads, outside the January target window. One is in Chafford Hundred, outside Greater London. No category-wide January enumeration claimed.

### New standing ledger additions

| Ledger key | Identity | Borough | Venue and schedule | Admission | Evidence |
|---|---|---|---|---|---|
| apple-market-covent-garden | Apple Market | Westminster | Market Building, Covent Garden; Mon antiques, Tue–Sun crafts; hours pending | Unknown | https://www.coventgarden.london/Shop/Markets |
| south-harrow-indoor | South Harrow Indoor Market | Harrow | Northolt Road HA2 0EU; Mon–Sat 07:30–19:30 per accessibility guide, confirm with operator | Unknown | https://www.nmtf.co.uk/market-near-me/south-harrow-indoor-market ; https://www.accessable.co.uk/london-borough-of-harrow/harrow-council/access-guides/south-harrow-market |
| rye-lane-indoor | Rye Lane Market (indoor) | Southwark | 48 Rye Lane SE15 5BY; Mon–Sat 09:30–20:00, Sun 11–17 | Unknown | https://ryelanemarket.com/visit |

Rye Lane indoor market is a supplemental operator-confirmed discovery, not proven same identity as comparator's council street-trading umbrella. Operator confirms separate indoor venue and trader hours; do not merge council satellite pitches with it. All three absent from production baseline and previous counted identities. Annual/catalogue blobs unchanged from section 91. No exact January openings inferred.

### January indexed search exclusions

Targeted January 2027 searches yielded Prague Christmas trip (https://www.askgreaterlondon.co.uk/events/858926; Nov/Dec 2026 trip overseas), Tunbridge Wells employment law seminar (https://askgreaterlondon.co.uk/events/633614; October 2026, January 2027 mentioned as legislation date), Northfleet school open day (https://askgreaterlondon.co.uk/events/612004; Jan 7 session outside London), Northfleet leadership course (https://askgreaterlondon.co.uk/events/901519; Jan 15 session outside London). All excluded. No genuine January core dated records recovered in this targeted pass.

### Matrix checkpoint

AskGreaterLondon January remains P, with explicit second-pass source limitations; 10/10 visible market cards dispositioned (December standing-series sample), four indexed January false positives excluded. No January denominator and no full category extraction. Three new missing standing identities, zero additional confirmed programme days: cumulative 275 missing core identities (153 standing, 122 dated), 477 published programme days. Eleventh explicit second-pass cell (11/156), January 11/13; 0 C, 82 P, 24 R, 50 N unchanged. Public API documentation outage and category rate limit remain blockers. No production edits, tests or deployment. Next: OnToday Greater London January.

## 117. Matrix-first: OnToday Greater London January 2027 (1 December 2026)

Opened https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and followed its public Next Page link to https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 (final page has Previous Page only). Page-one summary showed 16 today and 33 upcoming; page-two summary 8 today and 34 upcoming, indicating live snapshot drift. These counts mix attractions, dated cards and repeated exhibition sessions, not a January denominator. No explicit month filter established. Reached end of visible category pagination; one explicitly dated January card located, plus a February wedding showcase and two exhibition runs extending into January. Targeted indexed searches of other categories yielded supplementary leads below. Regional feed summary 432 today and 3,401 upcoming is not a 2027 count.

### New dated core identity

| Ledger key | Identity | Borough | Venue | Published 2027 date | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| hampstead-regents-wedding-fair | Hampstead and Regents Park Wedding Fair | Camden | London Marriott Hotel Regents Park, 128 King Henry's Road NW3 3ST | 31 Jan 11–15 | 1 | Free admission and parking; one free ticket covers bridal party | https://www.eventbrite.co.uk/e/free-hampstead-and-regents-park-wedding-fair-sunday-31-january-2027-tickets-2003854922014 |

Organiser Wedding Exhibitions UK explicitly confirms date, hours, location and admission. Distinct from Judy's Hampstead vintage market and the Asiana bridal show at the Savoy on the same date. Annual schedule and catalogue blob SHAs unchanged from section 91; no matching wedding-fair identity in prior ledger. February lead Tudor Barn Wedding Showcase Evening, Greenwich, 24 Feb 18:00, appears on page two and in What's Going On; official venue https://www.tudorbarneltham.com/viewings links to https://www.skiddle.com/whats-on/London/Tudor-Barn-Eltham/ for showcases. Indexed ticket listing gives 24 Feb, but directly opened ticket venue page does not expose the individual card; retain for February confirmation, do not count yet.

### Standing market and category-quality crosswalk

| Visible market or programme | Ledger disposition / evidence |
|---|---|
| Camden Lock Market | Existing camden-market umbrella; retain physical submarket metadata, not additional date |
| Netil Market | Existing section 100, standing venue |
| Kingston Christmas Market | Existing kingston-christmas; dated January tail already counted, comparator standing description omits January |
| Walthamstow Market | Existing walthamstow-traditional |
| Tooting Market | Existing standing identity, distinct from Broadway Market |
| New Covent Garden Market | Wholesale/access-restricted scope review; operator https://newcoventgardenmarket.com/visit-the-market/ confirms flower market Mon–Fri 04–10, Sat 04–09, Sun closed, and fruit/vegetable sector has separate overnight delivery/customer hours; under-16s and dogs (except assistance dogs) not permitted. Public visitor eligibility nuanced: https://newcoventgardenmarket.com/contact-us/ welcomes prospective buyers; do not treat as unrestricted family retail market or count as core. |
| Acton Market | Existing acton-general; https://www.actonmarket.co.uk/market-closures-and-bad-weather says closes after last pre-Christmas trading day and reopens in third week of January, homepage says late January; exact 2027 first day pending. No early January recurrence generated. |
| Romford Market | Existing romford; December next-open card not 2027 confirmation |
| Ealing Farmers' Market | Existing LFM-Ealing; comparator W13 8PH temporary address stale, use Leeland Road W13 9HH per https://www.lfm.org.uk/markets/ealing/ |
| Surbiton Farmers' Market | Existing surbiton-farmers; comparator next open 5 Dec conflicts with its own third-Saturday rule; confirmed 16 Jan date already counted in section 112. https://surbitonpartnership.co.uk/event/surbiton-farmers-market-3/ |
| Brockley Market | Existing brockley |
| Queen's Park Farmers' Market | Existing LFM-Queens-Park |
| Mega Mega: Romford's Suburban Sound Revolution | Exhibition, not market; ends 20 Dec 2026 per https://haveringlondon.com/mega-mega-faq/, exclude January |
| Retro Show Trading Card and Collectibles Show | 19 Dec 2026 only in observed card; future edition monitoring lead, not confirmed 2027 |
| Hampton Court Festive Fayre | Observed card 4–6 Dec 2026, distinct from already-counted 2027 December dates in section 96 |
| Hogwarts in the Snow | Leavesden, Hertfordshire, exclude; routine commercial sightseeing/quest ads not core events |

### Separate extended and exhibition programme records

| Identity | Target-year timing | Primary evidence and disposition |
|---|---|---|
| Private Lives (Alison Jackson) | 25 Nov 2026–30 Jan 2027 | https://criscontinicontemporary.com/exhibitions/85-private-lives-alison-jackson/ confirms run; not a market despite comparator category; admission not verified from primary page |
| History in the Making | 12 Nov 2026–17 Jan 2027 advertised run | https://www.almasartfoundation.org/ confirms free entry, Mon–Sat 11–18 except bank holidays. Closing date 17 Jan is Sunday; secondary/booking partner advertises 16 Jan. Record run end and normal opening rule separately; verify exceptional Sunday opening, do not assume. |
| The Crimes of Pete | 4–9 Jan | https://riversidestudios.co.uk/whats-on/u4v-the-crimes-of-pete/ confirms run at Riverside Studios; extended theatre, no inferred daily sessions |
| Intuitive Activations with Laura Day | 29 Jan 14:30–17:30, £60 | https://homewellness.uk/book-workshop-and-courses/ confirms venue-local times; guest's own calendar labels EST incorrectly for London, prefer venue. Workshop lead, not market. |
| Mitchell the Bear Holiday Trail | 2–3 Jan target-year opening days | https://www.rafmuseum.org.uk/london/whats-going-on/mitchell-the-bear-holiday-trail/ confirms free family trail 5 Dec–3 Jan; https://www.rafmuseum.org.uk/london/plan-your-day/opening-times/ confirms closure 1 Jan. Supplemental family activity discovered through closure card, not a direct comparator dated trail listing. Retain in separate seasonal attraction/activity stream pending consistent scope policy. |
| Museum Closed New Year's Day | 1 Jan | https://www.rafmuseum.org.uk/london/whats-going-on/museum-closed-new-years-day/ is closure, not event; store exception, never a public event |
| Outer Limits Q&A with Steven Atkinson | 26 Jan comparator | Primary event identity/date not located; extended talk held |

### Matrix checkpoint

OnToday January remains P. Followed both pages of currently accessible Shopping & Markets category; one January-dated fair verified, recurring and exhibition identities dispositioned, plus targeted cross-category leads. Not a stable full January all-category inventory. One new missing core dated identity, one published programme day: cumulative 276 missing core identities (153 standing, 123 dated), 478 published programme days. Separate extended/exhibition records not included in core counts. Twelfth explicit second-pass cell (12/156), January 12/13; 0 C, 82 P, 24 R, 50 N unchanged. No production edits, tests or deployment. Next: In London Today January, final January second-pass cell.

## 118. Matrix-first: In London Today January 2027 (1 December 2026)

The older snapshot of https://www.inlondontoday.com/christmas/new-years-day contains 11 distinct listings (section 89). Today's newer indexed/open snapshot contains 14 distinct listings, including Trafalgar Square Christmas Market, Winter by the River and London Parade. Both snapshots inspected; all 14 latest visible titles dispositioned below. This is a New Year's Day guide, not a January-wide inventory. The separate https://www.inlondontoday.com/christmas/markets category includes December markets, exhibitions, light trails, skating and shows; targeted January carryover search performed, not a claim of complete category extraction. Annual and catalogue production blob SHAs checked unchanged from section 91; neither new market identity present in production or previous counted ledger.

### New core dated identities

| Ledger key | Identity | Borough | Venue | 2027 programme dates | Days | Admission evidence | Primary |
|---|---|---|---|---|---:|---|---|
| trafalgar-square-christmas | Christmas in Trafalgar Square | Westminster | Trafalgar Square WC2N 5DS | 1–3 Jan season tail; daily holiday hours pending | 3 | Free according to comparator; operator page does not explicitly specify price | https://underbelly.co.uk/events/christmas-in-trafalgar-square/ |
| winter-by-the-river | Winter by the River | Southwark | London Bridge City, Queen's Walk SE1 2DB | 1–2 Jan 11–22; 3 Jan 11–17 | 3 | Market entry price not explicitly stated in retrieved operator page; curling and other activities separate | https://www.londonbridgecity.co.uk/events/2026/november/winter-by-the-river-2026 |

Underbelly confirms 6 Nov 2026–3 Jan 2027 season with market stalls; page uses retrospective prose despite current season date, so recheck daily operation before publishing. Three target-year programme-range days are counted, not three individually verified sessions. London Bridge City explicitly publishes daily hours and closure exceptions, including 3 Jan early finish. Distinct from Southbank Centre Winter Market. Do not use 2026/27 dates for 2027/28 Christmas. Both already appear as uncounted historical discovery leads in the benchmark or prior directory extracts, not in the counted missing ledger. 

### New Year's Day latest guide: 14/14 crosswalk

| Title | Disposition |
|---|---|
| Queen's House Ice Rink | Extended skating; https://www.rmg.co.uk/queens-house/attractions/queens-house-ice-rink confirms run through 3 Jan, 10–21; holiday-specific booking availability not checked |
| Winter Palace: Christmas Beast Ball | Extended family attraction; https://www.hrp.org.uk/hampton-court-palace/whats-on/winter-palace/winter-palace-faqs/ confirms through 3 Jan, included palace experience; separate from ice rink; not future winter 2027/28 |
| Kingston Christmas Market | Existing kingston-christmas; local BID https://www.kingstonfirst.co.uk/christmas-in-kingston-2026-everyones-coming-to-ours/ confirms season through 3 Jan; local secondary https://richmondtwickenhamfamilyhub.com/event/kingston-christmas-market/2027-01-01/ explicitly lists 1 Jan but 10–18 conflicts with comparator 10–20; keep Jan 1 daily schedule held and no additional counted day pending primary holiday hours |
| Trafalgar Square Christmas Market | New core identity above |
| Festive Lights at Young V&A | Free display through 4 Jan confirmed https://www.vam.ac.uk/event/p1O2wn5Vn1e/festive-lights-at-young-v-a-nov-2026-jan-2027 ; https://www.vam.ac.uk/young/visit confirms general daily opening, no separately verified bank-holiday exception; separate exhibition/display stream |
| Hampton Court Palace Ice Rink | Extended skating; venue https://www.hrp.org.uk/hampton-court-palace/whats-on/hampton-court-palace-ice-rink/ confirms 20 Nov–3 Jan excluding Christmas Day; no additional core count |
| Save the Sleigh Trail | Extended family activity; https://www.nationaltrust.org.uk/visit/london/morden-hall-park/events/5630136f-0e87-427a-8f16-3ee98cd1432a explicitly lists 1–3 Jan 10–16, £3 including gift; however https://www.nationaltrust.org.uk/visit/london/morden-hall-park/index states Garden Centre closed 1 Jan, conflicting with required trail pickup/gift location. Hold Jan 1 operational detail; no assumption of trail cancellation. |
| Skate at Somerset House | Extended skating; https://www.somersethouse.org.uk/skate-times-tickets-faqs explicitly states Jan 1 first session 12:00, last starts 22:00, contrary to comparator 11:00–21:45 headline; through 10 Jan |
| Southbank Centre Winter Market | Existing southbank-winter; retain primary operator closure on 1 Jan and from 3 Jan, 2 Jan only per section 96; comparator still uses conflicting alternative tourism source |
| Winter by the River | New core identity above |
| Skate Leicester Square | Existing leicester-square-christmas-market combined market programme, skating separate ticket/session; no duplicate |
| London New Year's Day Parade | Existing london-parade; official indexed https://londonparade.com/ states 13:00 start, comparator 12:00 not authoritative |
| Hyde Park Winter Wonderland | Existing hyde-park-winter-wonderland; no duplicate market component or day count |
| Christmas at Kew | Extended light trail; https://www.kew.org/kew-gardens/whats-on/christmas/everything-you-need-to-know confirms season through 3 Jan with selected closure dates; ticket availability not independently checked |

Christmas market guide also lists The Jolly Postman exhibition and a seasonal challenge through 10 Jan, but the museum's event page https://www.postalmuseum.org/event/the-jolly-postman/ was not retrieved in this pass; retain as extended exhibition lead with dates pending primary check. Ealing Christmas Food Market ends 24 Dec 2026 according to comparator; no January programme inferred. No blanket promotion of Christmas guide entries to 2027/28.

### January second-pass milestone

In London Today January remains P. Latest New Year's Day guide 14/14 dispositioned (3 additional visible titles versus older 11-title snapshot). Two newly counted core identities, six published programme-range days: cumulative 278 missing core identities (153 standing, 125 dated), 484 published programme days. No new counts for previously tracked parade or other existing market tails. Separate extended programmes retained without inflating core totals.

All 13 January comparator cells now have explicit second-pass records (sections 107–118); 13/13 January, 13/156 overall. This is completion of a second-pass investigation milestone, not complete source reconciliation. Matrix remains 82 P, 24 R, 50 N, 0 C. January has 11 P and 2 R. Outstanding January blockers include Roam denominator/sessions, Stallday identity/date mapping and licensing restrictions, dynamic or stale source inventories, holiday exceptions, and extended/exhibition session-level representation. No production edits, tests or deployment. Next: February second pass, starting with Antiques Fair Map and London Farmers' Markets, then remaining comparators. Revisit January blockers when new evidence becomes available.

## 119. Matrix-first: February Antiques Fair Map and London Farmers' Markets (1 December 2026)

### Antiques Fair Map — February

Reopened https://antiquesfairmap.co.uk/area/london/ (10/10 identities, all labelled not yet confirmed), with direct organiser and individual ticket checks. All ten identities are already in missing ledger sections 91/93. No new source identity. Comparator status label is not equivalent to absence of a confirmed organiser date.

| Series | February 2027 disposition | Primary evidence |
|---|---|---|
| Wimbledon Homes & Antiques Fair | No February edition in published 2027 programme | https://sentry.sunburyantiques.com/wimbledon/ ; starts April |
| Crook Log Antique & Collectors Fair | No February edition in published four-date programme | https://www.haddonevents.co.uk/2027-dates.html ; January then March |
| Hackney Flea Market | 13–14 Feb, 10–17, free entry | https://hackneyfleamarket.com/ ; https://www.eventbrite.co.uk/e/hackney-flea-market-tickets-1998899978645 confirms Abney Public Hall, 73A Stoke Newington Church St N16 0AS; comparator still gives 2026 dates |
| Giant London Flea | 7 Feb, 10–17, £2, under-16 free | https://www.eventbrite.co.uk/e/the-giant-london-flea-market-tickets-2002796056920 confirms 3 Lesney Avenue E15 2GZ, next to Here East; cash/contactless accepted at entry, wheelchair accessible, dog friendly; organiser explicitly describes Hackney, retain borough as organiser-reported pending spatial check |
| Big South London Flea | No February date published in current programme | https://hackneyfleamarket.com/ ; January then April |
| Peckham Salvage Yard | No February date published in current programme | Same operator; January then April |
| Walthamstow Flea Market | No February date announced | Same operator; July and October |
| Marylebone Farmers' Market | Sundays 7, 14, 21, 28 Feb expected, 10–14 | https://www.lfm.org.uk/markets/marylebone/ ; rule expansion, not individually dated sessions |
| Greenwich Market | Stalls closed 1 and 8 Feb; reopen Mondays from 15 Feb; 26 expected stall days | https://greenwichmarket.london/visit-us/ ; 10–17:30 normal hours; surrounding businesses remain open on closed stall days |
| Old Spitalfields Thursday Antiques | Thursdays 4, 11, 18, 25 Feb expected 08–17 | https://oldspitalfieldsmarket.com/events/antiques-market and https://oldspitalfieldsmarket.com/events ; comparator 18 closing time conflicts with operator |

Two dated series, three already-counted programme days. Five selected-date series without an announced February edition; three standing series, with Greenwich explicitly dated Monday exceptions. No new dated days counted. March Giant London Flea still has malformed range 7 Mar–7 Feb on organiser homepage; do not create a continuous range or duplicate February event. February's ticket link is independently valid. Greenwich separate Cutty Sark Street Food Market page gives end 29 Nov 2026; no 2027 restart date published. Do not infer February trading or add another Greenwich stall identity.

### London Farmers' Markets — February

Current primary directory https://www.lfm.org.uk/markets-home/ still exposes 19/19 identities, all already counted missing in section 91. Normal weekday grouping retained. February 2027 is exactly four weeks, so rule expansion yields 80 expected market occurrences:

| Normal weekday | Identities | February dates (projected) | Occurrences |
|---|---|---|---:|
| Saturday | Balham, Ealing, Notting Hill, Parliament Hill, Pimlico Road, South Kensington, Twickenham, West Hampstead, Wimbledon | 6, 13, 20, 27 | 36 |
| Sunday | Blackheath, Highbury Fields, High Street Kensington, Islington, Marylebone, Queens Park, Walthamstow | 7, 14, 21, 28 | 28 |
| Wednesday | Swiss Cottage, Bloomsbury Lunch | 3, 10, 17, 24 | 8 |
| Thursday | Westminster Bridge Lunch, Bloomsbury Lunch | 4, 11, 18, 25 | 8 |

Bloomsbury is one identity with two trading days, not two markets. Ealing Leeland Road W13 9HH reconfirmed https://www.lfm.org.uk/markets/ealing/ ; Highbury Fields Sunday 10–14 at Highbury Crescent https://www.lfm.org.uk/markets/highbury-fields/ . Marylebone overlaps Antiques Fair Map. No separately published February exceptions located in targeted operator news search. Historic producer news https://www.lfm.org.uk/producer-farmer-news/ contains mixed-year notices, including 2025 festive closures; do not import them as 2027 exceptions. Eighty rule-derived occurrences are not individually confirmed dates; no ledger programme-day increment.

### Matrix checkpoint

Both February cells retain R, with complete identity crosswalk of their current directories (29 source references / 28 distinct identities), but recurrence exceptions and further announced editions still need confirmation. February 2/13 explicit second-pass cells; overall 15/156, January 13/13. 82 P, 24 R, 50 N, zero C unchanged. No new missing core identities or programme days; cumulative 278 identities (153 standing, 125 dated), 484 published programme days. No production edits, tests or deployment. Next: Roam LDN February, reuse prior extraction and reconcile title-to-ledger identities before revisiting unresolved source denominator.

## 120. Matrix-first: Roam LDN February 2027 — market title crosswalk (1 December 2026)

Current English and French rendered month pages https://roamldn.com/events/february/ and https://roamldn.com/fr/evenements/fevrier/ both report 668 total events / 112 markets, snapshot dated 28 November. Older English indexed snapshot dated 25 November reports 526 total / 112 markets. Headline market count stable between these snapshots, but not a verified unique-title denominator. Rendered month pages still hide many recurring cards. Recomputed the prior 91 distinct titles directly from sections 28–32 using apostrophe/case normalization. Current English indexed month text additionally names Swiss Cottage Farmers' Market and Westminster Bridge Lunch Farmers' Market. Age Exchange Monthly Book Sale appeared as a February candidate in section 30; its classification as a market is now independently confirmed in Roam's current market directory https://roamldn.com/events/markets/ and French equivalent https://roamldn.com/fr/evenements/brocantes-vide-greniers/ . This resolves the category hold; the charity directly confirms February date. Total 94 distinct observed title strings across source snapshots, not an exhaustive single snapshot.

### Explicit title crosswalk

Reused canonical mappings in section 108 for identical recurring titles, not assumed February instance verification. Queen's Market and Farmers Market at Hall Place matched directly to existing ledger entries in sections 94–95. Production annual and catalogue blobs unchanged from section 91. Entries mapped as existing missing ledger are absent from production, not covered on the website. 

| # | Comparator title | Canonical research key / disposition | Status |
|---:|---|---|---|
| 1 | Alfies Antiques Market | alfies | Existing missing ledger |
| 2 | Borough Market | borough-market | Existing missing ledger |
| 3 | Chapel Market | chapel | Existing missing ledger |
| 4 | East Street Market | east-street | Existing missing ledger |
| 5 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 6 | Broadway Market | broadway-hackney | Existing missing ledger |
| 7 | Brockley Market | brockley | Existing missing ledger |
| 8 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 9 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 10 | Telegraph Hill Market | telegraph-hill | Existing missing ledger |
| 11 | Tufnell Park Market | tufnell-park | Existing missing ledger |
| 12 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 13 | West Green Market | west-green | Existing missing ledger |
| 14 | West Hampstead Farmers' Market | LFM-West-Hampstead | Existing missing ledger |
| 15 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 16 | Woodgrange Market | woodgrange | Existing missing ledger |
| 17 | Marylebone Farmers' Market | LFM-Marylebone | Existing missing ledger |
| 18 | Myddleton Road Market | myddleton-road | Existing missing ledger |
| 19 | Petticoat Lane Market | petticoat-lane | Existing missing ledger |
| 20 | Queen’s Sunday Market | queens-sunday | Existing missing ledger |
| 21 | Queens Park Farmers' Market | LFM-Queens-Park | Existing missing ledger |
| 22 | Ridley Road Sunday Collective | ridley-road-sunday | Existing missing ledger |
| 23 | Victoria Park Market | victoria-park | Existing missing ledger |
| 24 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |
| 25 | Walthamstow Sunday Market | walthamstow-sunday-social | Existing missing ledger |
| 26 | Wanstead Market | wanstead | Existing missing ledger |
| 27 | Barking Market | barking | Existing missing ledger |
| 28 | Beresford Square Market | beresford-square | Existing missing ledger |
| 29 | Berwick Street Market | berwick-street | Existing missing ledger |
| 30 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 31 | Exmouth Market | exmouth | Existing missing ledger |
| 32 | Greenwich Market | greenwich | Existing missing ledger |
| 33 | Holcombe Market | HOLD | Held |
| 34 | Petticoat Lane Street Food, Wentworth Street | petticoat-lane-food | Existing missing ledger |
| 35 | Pilgrim’s Way Market | pilgrims-way | Existing missing ledger |
| 36 | Portobello Road Market | portobello-road | Existing missing ledger |
| 37 | Ridley Road Market | ridley-road | Existing missing ledger |
| 38 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 39 | Rupert Street Market | rupert-street | Existing missing ledger |
| 40 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 41 | Shepherd's Bush Market | shepherds-bush | Existing missing ledger |
| 42 | Watney Market | watney | Existing missing ledger |
| 43 | Whitechapel Market | whitechapel | Existing missing ledger |
| 44 | Whitecross Street Market | whitecross | Existing missing ledger |
| 45 | The Grove Market | the-grove | Existing missing ledger |
| 46 | Acton Market | acton-general | Existing missing ledger |
| 47 | Bloomsbury Lunch Farmers' Market | LFM-Bloomsbury-Lunch | Existing missing ledger |
| 48 | Camden Passage Market | camden-passage | Existing missing ledger |
| 49 | Romford Market | romford | Existing missing ledger |
| 50 | Portobello Road Antiques Market | portobello-road | Alias/subformat |
| 51 | South Kensington Farmers' Market | LFM-South-Kensington | Existing missing ledger |
| 52 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 53 | Stoke Newington Farmers' Market | stoke-newington-farmers | Existing missing ledger |
| 54 | Alexandra Palace Farmers’ Market | alexandra-palace-farmers | Existing missing ledger |
| 55 | Blackheath Farmers' Market | LFM-Blackheath | Existing missing ledger |
| 56 | Brick Lane Market | brick-lane-street | Existing missing ledger |
| 57 | Chatsworth Road Market | chatsworth-road | Existing missing ledger |
| 58 | South Woodford Market | south-woodford | Existing missing ledger |
| 59 | Camden Market | camden-market | Existing missing ledger |
| 60 | Catford Market | catford | Existing missing ledger |
| 61 | Stratford Indoor Market | stratford-indoor | Existing missing ledger |
| 62 | Street Food Market at St James's Piccadilly | st-james-street-food | Existing missing ledger |
| 63 | Strutton Ground Market | strutton-ground | Existing missing ledger |
| 64 | Surrey Street Market | surrey-street | Existing missing ledger |
| 65 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 66 | Archway Market | archway | Existing missing ledger |
| 67 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 68 | Lymington Avenue Market | HOLD | Held |
| 69 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 70 | Queen's Market | queens-market | Existing missing ledger |
| 71 | Queen's Square Market | queens-square | Existing missing ledger |
| 72 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 73 | Columbia Road Flower Market | columbia-road-flower | Existing missing ledger |
| 74 | Farmers Market at Hall Place | hall-place-farmers | Existing missing ledger |
| 75 | Food and Farmers Market at Beckenham Place Park | beckenham-place | Existing missing ledger |
| 76 | Horniman Market | horniman | Existing missing ledger |
| 77 | Islington Farmers' Market | LFM-Islington | Existing missing ledger |
| 78 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 79 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 80 | Church Street Market | church-street | Existing missing ledger |
| 81 | Lower Marsh Market | lower-marsh | Existing missing ledger |
| 82 | Nag's Head Indoor Market | nags-head-indoor | Existing missing ledger |
| 83 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 84 | The Blue Market | blue-market | Existing missing ledger |
| 85 | The Mall Wood Green Market Hall | HOLD | Held |
| 86 | Maltby Street Market | maltby-street | Existing missing ledger |
| 87 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 88 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 89 | The Latin American Market at Liverpool Grove | elephant-passage | Existing missing ledger |
| 90 | High Street Kensington Farmers' Market | LFM-High-Street-Kensington | Existing missing ledger |
| 91 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 92 | Swiss Cottage Farmers' Market | LFM-Swiss-Cottage | Existing missing ledger |
| 93 | Westminster Bridge Lunch Farmers' Market | LFM-Westminster-Bridge-Lunch | Existing missing ledger |
| 94 | Age Exchange Monthly Book Sale | age-exchange-book-sale | New dated identity |

94/94 title strings dispositioned: 89 direct existing-ledger matches, 1 alias/subformat, 3 held, one new dated identity. Portobello Road Antiques Market shares its parent with Portobello Road Market; do not duplicate. Three held identities: Holcombe, Lymington Avenue and The Mall Wood Green Market Hall. Arithmetic headline difference 18, not verified missing unique records. Existing Swiss Cottage LFM and Westminster Bridge Lunch identities are newly located February titles, not new annual gaps. Westminster Bridge Lunch is physically at St Thomas' Hospital, Lambeth, despite comparator Westminster neighbourhood tag. Targeted indexed searches for Lloyd Park and Fulham yielded other months, not February evidence; do not add to this source-month count. 

### Newly counted core dated series

| Ledger key | Identity | Borough | Venue | 2027 dates / times | Days | Admission evidence | Primary |
|---|---|---|---|---|---:|---|---|
| age-exchange-book-sale | Age Exchange Monthly Book Sale | Blackheath (Greenwich/Lewisham boundary; venue borough to verify) | The Bakehouse, 11 Blackheath Village SE3 9LA | 9 Jan, 6 Feb; hours not stated | 2 | Unknown | https://www.age-exchange.org.uk/hub-cafe/book-sales/ |
| welcome-to-whisky | Welcome to Whisky 2027 | Southwark | Glaziers Hall, 9 Montague Close SE1 9DD | 26 Feb 17:30–21:30; 27 Feb 12–17 | 2 | 18+; early bird Fri £46.80, Sat £62.40, combined £87.55 | https://www.thewhiskyexchange.com/about/events ; https://www.designmynight.com/london/whats-on/drinks-tasting/welcome-to-whisky |

Age Exchange confirmed two target-year dates; section 33 already recorded evidence but never added to counted ledger. No further recurrence inferred. Both Greenwich and Lewisham council directories mention the charity; local authority boundary requires physical venue verification rather than assuming borough from comparator neighbourhood. Welcome to Whisky is independently confirmed public ticketed specialist food/drink exhibitor show (Roam February food category, not a market title); inclusion consistent with other public specialist fairs and food/drink festivals. The official show FAQ still includes 2026 dates, so use current organiser event listing and 2027 ticket schedule instead. Trade-only sessions excluded. No conflation with October Whisky Show. Further specialist drinks shows listed by the same organiser are leads for later monthly passes; not counted here.

### Reconfirmation and remaining scope

Hall Place confirms 7 Feb 10–14 at https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-02-07/ and Myddleton Road confirms 7 Feb at https://www.myddletonroadmarket.co.uk/markets ; both already counted. Conflicting generic Hall Place Saturday recurrence remains unresolved; use explicit event dates. Roam's broader 69 exhibition, one festival, one food and other extended categories require distinct reconciliation; this pass covers observed market titles plus one independently verified food show, not all 668 listings. 

### Matrix checkpoint

Roam February remains P: 94/94 observed market title strings dispositioned, 18 arithmetic headline difference and three held identities. Two newly counted core dated identities, four published missing programme days (one January backfill plus three February days). Cumulative 280 missing identities (153 standing, 127 dated), 488 published programme days. February 3/13 explicit second-pass cells; overall 16/156, January 13/13. Matrix 82 P, 24 R, 50 N, zero C unchanged. No production edits, tests or deployment. Next: London Travel Geek February, reconcile dated core programme and extended runs.

## 121. Matrix-first: London Travel Geek February 2027 (1 December 2026)

Inspected the major events guide (updated 30 Nov) https://www.londontravelgeek.co.uk/whats-on/big-events/ ; monthly editorial https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-february/ ; conventions https://www.londontravelgeek.co.uk/articles/exhibitions-conventions-london/ ; annual exhibition guide https://www.londontravelgeek.co.uk/articles/london-exhibitions-2027/ . These are bounded editorial lists, not a full rolling What's On denominator. Annual/catalogue baseline unchanged from section 91.

### Major-events February heading: 36/36 scope dispositions

| Date | Comparator title | Disposition |
|---|---|---|
| 2 Feb | A Boogie Wit Da Hoodie | Extended concert |
| 2 Feb | John Proctor is the Villain | Extended theatre |
| 2 Feb | The Legend of Georgia McBride | Extended theatre |
| 4 Feb | Samira | Extended theatre |
| 5 Feb | Nothing But Thieves | Extended concert |
| 6–20 Feb | Chinese New Year in London | Existing chinese-new-year-london, 7 Feb organiser-announced celebration; wider seasonal dates not daily public programme |
| 6 Feb | Nerdy Prudes Must Die | Extended theatre |
| 8 Feb | Rowan Live | Extended theatre |
| 8 Feb | The Felix Foundation Charity Stand-Up Gala | Extended comedy |
| 12 Feb | Billy Elliot – The Musical | Extended theatre |
| 12 Feb | Phantom Peak | Extended immersive attraction |
| 13 Feb | No Man's Land | Extended theatre |
| 13 Feb | Scouting for Girls | Extended concert |
| 14 Feb | England v France | Extended sport |
| 15–16 Feb | Disney Descendants, ZOMBIES & Camp Rock: Worlds Collide | Extended concert |
| 15 Feb | Little Dancer | Extended theatre |
| 16 Feb | Blue Man Group | Extended performance |
| 16 Feb–25 Apr | Secret Cinema Presents Pirates of the Caribbean | Existing extended run lead; comparator dates, individual sessions not verified |
| 18–22 Feb | London Fashion Week | Organiser dates confirmed, public programme held |
| 18 Feb | We're Gonna Kill Billy | Extended theatre |
| 19–20 Feb | Charli xcx | Extended concert |
| 19 Feb | Suddenly Last Summer | Extended theatre |
| 20 Feb | England v Italy | Extended sport |
| 20 Feb | King John | Extended theatre |
| 23 Feb | The Popinjay Cavalier | Extended theatre |
| 24 Feb | Kenshi Yonezu | Extended concert |
| 24 Feb | Role Model | Extended concert |
| 25 Feb | Masego & Friends | Extended concert |
| 25 Feb–27 Jun | Monet: Painting Time | Existing exhibition candidate; primary full dates unresolved |
| 25 Feb | Mr Loverman | Extended theatre |
| 26 Feb | Bullet for My Valentine / Pendulum / Dark Divine | Extended concert |
| 26 Feb | Kacey Musgraves | Extended concert |
| 27 Feb | Jamie Bower | Extended concert |
| 27 Feb | Morgan Jay | Extended comedy |
| 28 Feb | Clair Obscur: Expedition 33 | Extended concert |
| 28 Feb | What's Love Got To Do With It | Extended concert |

Opening dates and comparator concert dates retained as leads, not primary-confirmed individual performances. Neither extended entertainment nor exhibitions increment core totals.

### New core event ledger additions

| Ledger key | Identity | Borough | Venue | Published 2027 programme | Days | Admission evidence | Primary |
|---|---|---|---|---|---:|---|---|
| guildhall-pancake-races | 23rd Shrove Tuesday Inter-Livery Pancake Races | City of London | Guildhall Yard | 9 Feb; Livery Committee calendar 10–17, spectator races at noon per comparator | 1 | Free spectators per comparator; final public access and race time to verify | https://liverycommittee.org/event/23rd-shrove-tuesday-inter-livery-pancake-races/ |
| imagine-southbank | Imagine family festival | Lambeth | Southbank Centre | 10–20 Feb | 11 | Mixed free and paid sessions; individual tariffs and times require matching | https://www.southbankcentre.co.uk/events/imagine/ |

Guildhall date and venue confirmed by Livery Committee; organiser Worshipful Company of Poulters. Committee's separate older domain returned 502 when opened, indexed result confirms the date. Do not substitute broad calendar envelope for spectator race times. Lamb Tavern Leadenhall race is a separate lead, exact 2027 organiser confirmation not retrieved; don't infer from Shrove Tuesday alone. Imagine venue currently publishes programme including free The Many: Family Trail 13–19 Feb, Double You 12–14 Feb, Kolofu 13–15 Feb, A Morning with Draw with Rob 13 Feb and Who Let the Gods Out? 16–20 Feb. These are linked sessions within one festival programme, not additional core identities/day counts. Long-running SideWays sensory playscape (23 Jan–6 Jun) separate extended run lead. Eleven Imagine programme days are a published festival envelope, not 11 independently verified daily sessions.

### Monthly editorial and specialist lists

Monthly guide themes: Lunar New Year (existing), Pancake Day (new Guildhall; Leadenhall held), Valentine's Day (calendar theme, not event), Six Nations (extended), half term (school holiday not event; Imagine new), Fashion Week and awards (restricted/extended), exhibitions (below), ice skating (routine indoor venues), trade shows (existing), transport and practical information (not event inventory). BFC https://www.britishfashioncouncil.co.uk/Global-Platforms/LFW-Designer-Applications explicitly confirms 18–22 Feb, superseding Visit London's 19–23 Feb claim in section 86. Designer schedule and LFW Lates applications are not evidence of publicly accessible dated pop-ups. Track actual public schedule once announced, no new core day count. BAFTA guide uses 2026 example; no 2027 date inferred. WhatsOnStage Awards 28 Feb extended lead; BRIT Awards Manchester excluded.

Conventions February 2/2: Motorsport Expo 26–28 Feb and Car Culture UK 27–28 Feb already counted section 99, overlapping ticket relationship retained; no new identity or dates.

Evening-pick panel 20/20 visible cards (1–20 Feb only, no 21–28 panel entries): CORPSE; A Boogie Wit Da Hoodie; Academy Jazz Festival; CYD dance taster; Ion Maiden; Junior Department 100 Singers Concert; KURIOS; Felix Foundation gala; Choir! Choir! Choir!; Brixton Calling; Noises Off Supporters' Night; Baboo the Unusual Bee; Bishopsaxz Love Experience; Basketmouth; Oscar Lindsey; Blue Man Group; Ana Lua Caiano; Basement; As Everything Unfolds; Bury Tomorrow. All extended performance/workshop leads; overlapping A Boogie, Felix gala and Blue Man Group not duplicate core identities. Individual tickets not independently verified.

### Exhibition openings: 5/5

| Exhibition | Published run | Disposition / primary |
|---|---|---|
| Jacqueline Marval: When in Paris | 2 Feb–9 May | New run candidate; https://www.dulwichpicturegallery.org.uk/about-us/press/dulwich-picture-gallery-announces-2027-exhibition-programme/ confirms dates |
| Pierre Alechinsky: In Paperland | 11 Feb–18 Apr | New run candidate; https://www.serpentinegalleries.org/about/press/exhibition-pierre-alechinsky-in-paperland/ confirms dates; free per comparator |
| Peter Blake: Pop Art Life | 11 Feb–23 May | New run candidate; https://www.npg.org.uk/about/press/national-portrait-gallery-reveals-its-programme-of-major-exhibitions-for-2027 confirms dates |
| Sahara Longe | 16 Feb–13 Jun | New run candidate; https://www.dulwichpicturegallery.org.uk/whats-on/sahara-longe/ confirms dates |
| Monet: Painting Time | 25 Feb–27 Jun | Already recorded section 84; primary full run not verified; Tate shop book release not proof of exhibition dates |

Four new primary-confirmed exhibition runs retained separately from core market/festival totals. Monthly guide also repeats ongoing exhibition runs; full annual carryover and session/admission reconciliation remains open. No fabricated daily opening dates.

### Matrix checkpoint

London Travel Geek February remains P. Major-events heading 36/36, conventions 2/2, exhibition openings 5/5, evening picks 20/20 scope-dispositioned; no complete all-site February inventory or independently verified extended performance inventory. Two newly counted core dated identities, 12 published programme days. Cumulative 282 missing core identities (153 standing, 129 dated), 500 published programme days. January 13/13 and February 4/13 explicit second-pass cells; overall 17/156; 82 P, 24 R, 50 N, zero C unchanged. No production edits, application tests or deployment. Next: Visit London February.

## 122. Matrix-first: Visit London February 2027 (1 December 2026)

Reviewed https://www.visitlondon.com/things-to-do/london-by-month/february (updated 13 November 2026). All 21 numbered recommendations dispositioned. Followed relevant leads from https://www.visitlondon.com/things-to-do/event/45089111-february-half-term-in-london and sampled https://www.visitlondon.com/things-to-do/event/7576330-valentine-s-day-in-london ; no claim of complete linked-guide or all-site inventory. Production annual and catalogue blobs unchanged from section 91.

### Main editorial guide: 21/21

| Row | Topic | Disposition |
|---:|---|---|
| 1 | Lunar New Year | Existing chinese-new-year-london, 7 Feb; separate Docklands festival below |
| 2 | Kew Orchid Festival | Existing 6 Feb–14 Mar; editorial heading typo Orchard |
| 3 | February half term | School holiday, not a single event; Imagine and NMM Lunar New Year already counted, additional festivals below |
| 4 | Warner Bros Studio Tour | Leavesden, Hertfordshire, excluded |
| 5 | Hop-on hop-off bus tour | Routine attraction |
| 6 | LGBTQ+ History Month | Month-long theme, not 28 independently dated events; Out at Sea below |
| 7 | Valentine's Day | Theme, not standalone event; individual dated public programmes only |
| 8 | Hidden London Underground tours | Extended tours, individual sessions not reconciled |
| 9 | Stonehenge and Bath | Outside Greater London |
| 10 | ABBA Voyage | Extended ongoing performance |
| 11 | Billy Elliot | Extended theatre 12 Feb–31 Jul per comparator |
| 12 | KURIOS | Existing extended run through 28 Feb |
| 13 | London Eye | Routine attraction |
| 14 | Thames lunch cruise | Routine commercial tour |
| 15 | John Proctor is the Villain | Existing extended theatre lead; comparator 2 Feb–24 Apr |
| 16 | London Fashion Week | Corrected to 18–22 Feb in section 121; public programme pending |
| 17 | Parks and green spaces | Routine open spaces |
| 18 | Paradox Museum | Routine attraction |
| 19 | Matilda | Extended ongoing theatre |
| 20 | Bustronome | Routine commercial dining tour |
| 21 | FRAMELESS | Routine immersive gallery; separate Nikon temporary run already recorded section 115 |

Guide FAQ repeats 2026 wording and gives conflicting half-term dates 16–20 Feb; main guide and dedicated half-term page give 15–19 Feb. Do not publish school holidays as one event. Lunar New Year parade date already counted separately from lunar calendar date. Linked half-term guide still marks confirmed Kew and Imagine dates TBC; primary evidence controls. No 2026 restaurant offers or routinely open attractions promoted to dated events.

### New core programme identities

| Ledger key | Identity | Borough | Venue | Dates | Days | Admission / caveat | Primary |
|---|---|---|---|---|---:|---|---|
| docklands-lunar-new-year | London Museum Docklands Lunar New Year festival | Tower Hamlets | No.1 Warehouse West India Quay E14 4AL | 6–7 Feb | 2 | Free; some activities advance booking, others drop-in | https://www.londonmuseum.org.uk/whats-on/lucky-charms-craft-activity/ ; https://www.londonmuseum.org.uk/whats-on/ribbon-dance/ |
| nmm-out-at-sea | Out at Sea family festival | Greenwich | National Maritime Museum | 20 Feb | 1 | Free; detailed programme and times pending | https://www.rmg.co.uk/whats-on/national-maritime-museum/out-sea |
| london-bookshop-crawl | London Bookshop Crawl | Multiple boroughs | Participating bookshops and venues, including Kew, Chiswick, Peckham and central London | 12–14 Feb | 3 | Mixed prices, individual guided routes and sessions separately ticketed | https://www.bookshopcrawl.co.uk/lbsc ; https://www.bookshopcrawl.co.uk/london2026 |

Docklands parent festival page https://www.londonmuseum.org.uk/whats-on/lunar-new-year/ still displays 2026 in retrieved snapshot. Explicit 2027 child programme pages establish both dates and shared festival identity; four activities include lucky charms, ribbon dance, animal masks and Nian storytelling. Group under one festival, not four new identities or eight days. Ribbon dance free advance tickets release 29 Jan at 10:00; other drop-ins subject to capacity. Exact overall hours remain pending. Distinct from NMM Lunar New Year on 13 Feb and central London celebration on 7 Feb, both counted section 106.

Out at Sea date and free admission confirmed by museum; linked discovery through half-term and History Month theme, not an individually named recommendation in the main 21-item guide. Bookshop Crawl is supplemental discovery from targeted February thematic research, not proven Visit London membership. Its current 2027 programme confirms three-day public festival with book swaps, quizzes, and guided routes; Saturday 13 Feb Kew and Chiswick route 13:00–16:30, £18 general / £15 member, and Feminist Library book swap 13:30–15:30 pay-as-you-feel from £1. Retain as child sessions, not separate core identity/day increments. Do not assign entire multi-borough festival to one borough. Legacy URL london2026 currently explicitly displays 2027 dates.

### Follow-up scope and holds

National Maritime Museum Lunar New Year 13 Feb reconfirmed https://www.rmg.co.uk/whats-on/national-maritime-museum/lunar-new-year-2027 ; already counted. Imagine 10–20 Feb reconfirmed https://www.southbankcentre.co.uk/events/imagine/ ; already counted. Hampton Court half-term and Cutty Sark activity leads require actual dates before inclusion. Leadenhall, Borough and Greenwich pancake races mentioned in general annual guide but no exact 2027 organiser programme obtained; retain holds rather than copy Shrove Tuesday date. Guildhall already counted. Valentine's guide includes routine dining, tours, theatre, shops and parks; no full 64-item reconciliation claimed. Additional linked pages and extended session inventory remain open.

### Matrix checkpoint

Visit London February P retained; 21/21 main editorial recommendations dispositioned; additional targeted thematic leads assessed, not full linked-guide inventory. Three new core identities, six published programme days (two Docklands, one Out at Sea, three Bookshop Crawl). Cumulative 285 missing identities (153 standing, 132 dated), 506 published programme days. Initial discovery remains 156/156 investigated (82 P, 24 R, 50 N); explicit second-pass records 18/156, January 13/13 and February 5/13. Zero C; full parity not established. First-pass and second-pass progress are separate views of the same underlying 156-cell matrix; neither resets earlier findings. No production edits, application tests or deployment. Next: Time Out London February.

## 123. Matrix-first: Time Out London February 2027 (1 December 2026)

The dedicated https://www.timeout.com/london/london-events-in-february explicitly remains a February 2026 guide; do not roll any of its dates into 2027. Reviewed the current 12-item general market editorial (7 Oct 2026) https://www.timeout.com/london/shopping/best-london-markets and targeted individual dated February 2027 announcements. These are bounded source slices, not the complete February event inventory.

### General market guide: 12/12 identity dispositions

| Comparator title | Canonical existing ledger identity | Reconciliation |
|---|---|---|
| Borough Market | borough-market | Normal Monday closure; festive December Mondays are exceptions |
| Covent Garden Market | apple-market-covent-garden | Antiques/craft formats within Apple Market; comparator appears to mix Jubilee opening hours; keep Jubilee separate |
| Brick Lane Market | brick-lane-street | Sunday street market distinct from indoor Truman Brewery operations; comparator weekday hours not evidence of street stalls |
| Greenwich Market | greenwich | Existing operator February Monday exceptions (1 and 8 Feb), not uninterrupted daily trading |
| Alfies Antique Market | alfies | Existing standing identity |
| Brixton Village and Market Row | brixton-village-market-row | Existing grouped indoor market; individual trader hours vary |
| Columbia Road Flower Market | columbia-road-flower | Existing Sunday series |
| Maltby Street Market | maltby-street | Friday evenings summer only; not a February recurrence |
| Broadway Market | broadway-hackney | Existing identity; use existing council schedule rather than infer session dates |
| Portobello Road Market | portobello-road | Comparator address incorrectly copied from Columbia Road E2; retain actual Kensington and Chelsea venue and day-specific formats |
| Old Spitalfields Market | old-spitalfields-daily | Existing identity; Thursday antiques separate existing subprogramme, no new identity |
| Camden Market | camden-market | Existing estate umbrella, multiple constituent sites; no duplicate identities created |

All twelve already counted missing, not production coverage. Rechecked Borough Market primary FAQ https://boroughmarket.org.uk/frequently-asked-questions/ (normally closed Mondays) and holiday schedule https://boroughmarket.org.uk/events/bank-holiday-opening-times/ (festive seven-day opening). Maltby operator https://www.maltbystreetmarket.co.uk/welcome expressly qualifies Friday 17:30–21:00 as summer-only. Greenwich exception established in section 119; use existing primary schedule. Other market mappings use prior verified ledger; individual February opening exceptions not all rechecked. No projected recurrence days counted.

### Dated February 2027 exhibition and extended-event leads

| Identity | Published dates | Disposition and source |
|---|---|---|
| Origins by Luxmuralis | 19–27 Feb 18:30–21:30 | New separate immersive installation candidate; https://www.stpauls.co.uk/origins confirms dates, adult £20, child £11.50, gallery add-on admission £30 adult/£21.50 child; flashing lights/loud sound warning. Comparator https://www.timeout.com/london/news/dazzling-immersive-light-show-st-pauls-cathedral-2027-101426 |
| Paula Rego: Dog Woman | 5 Feb–23 May | New primary-confirmed run https://courtauld.ac.uk/whats-on/exh-paula-rego-dog-woman/ ; comparator https://www.timeout.com/london/art/paula-rego-dog-woman |
| Paula Rego: Pendle Witches | 5 Feb–23 May | Accompanying named display in Project Space, https://courtauld.ac.uk/whats-on/exh-paula-rego-pendle-witches/ ; link to Dog Woman, do not duplicate parent ticket or visit |
| WONDER: Why We Believe in Magic | 4 Feb–18 Apr | New primary-confirmed run https://www.somersethouse.org.uk/whats-on/wonder ; old comparator title Abracadabra! Magical Thinking in an Unmagical World at https://www.timeout.com/london/things-to-do/abracadabra-magical-thinking-in-an-unmagical-world is same venue/dates/concept, retain alias rather than duplicate |
| Audrey Amiss: The Surviving Exhibitions | 10 Jul 2026–7 Feb 2027 | New primary-confirmed carryover run https://wellcomecollection.org/audrey-amiss-the-surviving-exhibitions-press-release ; comparator https://www.timeout.com/london/art/audrey-amiss-the-surviving-exhibitions |
| Tim Walker's Fairyland: Love and Legends | 9 Oct 2026–7 Feb 2027 | New primary-confirmed carryover run https://www.npg.org.uk/whatson/exhibitions/2026/tim-walkers-fairyland-love-and-legends ; Time Out card start 1 Dec differs from official opening, use primary date |
| The 90s: Art and Fashion | 8 Oct 2026–14 Feb 2027 | New carryover run supported by Tate's own shop exhibition-related edition description https://shop.tate.org.uk/abigail-lane-arse-over-tate-1992-972026/ed1168.html ; comparator https://www.timeout.com/london/art/the-90s ; verify visitor booking calendar separately |
| Monet: Painting Time | 25 Feb–27 Jun | Existing run lead, repeated by Time Out; full primary exhibition dates remain pending |
| Caesar | 23 Feb–21 Mar comparator | Extended immersive theatre lead https://www.timeout.com/london/theatre/caesar ; primary session check outstanding |

Six named exhibition/display records (including the associated Pendle Witches display) and one immersive installation have venue or institutional date evidence. Retain separately from core event count under existing exhibition/extended representation policy; Origins is treated consistently with other ticketed immersive installations such as LUMINISCENCE, not as nine new market or festival days. Individual admission and daily opening/session schedules not fully reconciled. No full exhibition or theatre-category denominator established. The top-ten art guide still overlaps January section 111; no duplicate counts. Linked flea-market and car-boot guides surfaced in searches but have not been fully crosswalked in this pass.

### Matrix checkpoint

Time Out February remains P. General market guide 12/12 standing identities dispositioned, targeted dated announcements assessed. Dedicated February guide stale; no complete target-year inventory established. Initial discovery 156/156 (82 P, 24 R, 50 N), second-pass investigation 19/156 (January 13/13, February 6/13). Zero fully reconciled cells. No newly counted core identities or programme days; cumulative 285 missing core identities (153 standing, 132 dated), 506 published programme days. Separate exhibition and immersive records enriched. No production edits, application tests or deployment. Next: Stallday February; reuse previously recorded leads and independent primary-source research within licensing limits.

### Pass 123 supplemental verification (1 December 2026)

A concurrent branch update had already added the main February Time Out reconciliation. Retain its classifications and counts; do not overwrite that work or treat this supplemental check as a further matrix cell. The following 2 additional distinct carryover exhibitions were found in targeted Time Out searches and verified against institutional sources:

| Exhibition | Venue | Published run | Primary evidence |
|---|---|---|---|
| Childhood in War | IWM London, Lambeth | 31 Jul 2026–28 Feb 2027 | Free; official museum exhibition description https://shop.iwm.org.uk/products/childhood-in-war-1 ; comparator https://www.timeout.com/london/things-to-do/childhood-in-war |
| Tenderness and Rage | Wellcome Collection, Camden | 29 May 2026–30 May 2027 | Official institutional announcement https://wellcomecollection.org/tenderness-and-rage-press-release ; comparator https://www.timeout.com/london/museums/wellcome-collection ; verify daily access separately |

The Wellcome Collection venue listing also includes The Coming of Age, which ended 29 Nov 2026 per Time Out; exclude from February 2027 without an announced extension. Its Audrey Amiss display is already recorded above. Monet dates corroborated by https://www.theartnewspaper.com/2026/09/17/tate-modern-to-stage-its-first-monet-exhibition-next-year but canonical Tate event page remains unverified; do not treat Tate-branded noncanonical mirrors as independently verified primary evidence. Origins by Luxmuralis remains in the separate immersive programme stream per the main pass, not double-counted as nine new core event-days. 

Checkpoint unchanged: 156/156 initial investigations, 19/156 second-pass records (January 13/13, February 6/13), zero fully reconciled cells; 285 missing core identities (153 standing, 132 dated), 506 published core programme days. Separate exhibition ledger enriched by 2 additional runs. No production edits or tests. Next: Stallday February.

## 124. Matrix-first: Stallday February 2027 (1 December 2026)

The branch already contained the completed Pass 123 and its supplemental verification at start of this turn. Continued from that checkpoint rather than repeating the cell. Reused initial directory research (441 source rows, not a monthly denominator) and the access/licensing limitations in sections 76 and 112. Targeted public search snippets supplied individual leads; no further bulk extraction, API calls, trader-roster copying or directory import. Primary venue/organiser facts below are independently verified. Annual and catalogue blobs remain unchanged from section 91.

### Selected February identity and date reconciliation

| Identity | Disposition | Evidence |
|---|---|---|
| Adams Antiques Fair | Existing production adamsAntiques; 28 Feb and all eleven 2027 dates match schedule | https://www.adamsantiquesfairs.com/fair-dates ; normal 10–16:30. No August edition. Current ticket tariff is attached to December 2026; don't assume 2027 tariff. Comparator individual 28 Feb card has no listed traders, but organiser confirms fair. |
| Frock Me! Chelsea | Existing missing frock-me-chelsea, 7 Feb | https://www.frockmevintagefashion.com/fair-dates ; April and May previously recorded, no extra count |
| Judy's Blackheath, Battersea and Chelsea | Three existing missing venue identities, 13, 14, 21 Feb | https://judysvintagefair.com/calendar?filter_location=London ; primary organiser reconfirmation, not new Stallday source membership |
| So Last Century Catford | Existing slc-catford, February lead held | https://www.solastcenturyfair.co.uk/traders lists October 16–17 but no February edition. Trader website advertises 13–14 Feb 2027 at St Dunstan's, described as Deptford; operator's public archive contains earlier February editions. https://vintageharbour66.co.uk/events/ ; do not add two dates until organiser confirms. |
| Spitalfields Arts Market | Existing missing series; no February date in previously verified operator programme | Section 76; first 2027 edition March |
| Cygnet Square winter market | Held, 6 Feb comparator date | https://stallday.co.uk/markets/indoor-and-outdoor-winter-market ; https://www.thamesmeadnow.org.uk/whats-on/community/cygnet-square-market-1-february/ confirms historical first-Saturday format, but Saturday 1 February is 2025, not 2027. No current 2027 primary notice retrieved. Do not extrapolate first-Saturday recurrence or count Jan/Feb as confirmed. |
| Hampstead Community Market | New standing identity | Operator confirms daily outdoor market; individual stall hours vary. Comparator Sunday 11–16 is not a site-wide rule. |
| Grays Antique Market | New standing identity | Operator confirms weekday schedule plus specific winter closure/reopening. |

### New missing standing identities

| Key | Identity | Borough | Venue and schedule | Admission | Primary |
|---|---|---|---|---|---|
| hampstead-community-outdoor | Hampstead Community Market | Camden | 78 Hampstead High Street NW3 1RE; daily outdoor market, individual trader hours vary | Unknown | https://www.hampsteadcommunitycentre.co.uk/hampstead-community-market |
| hampstead-saturday-indoor | Hampstead Saturday Indoor Market | Camden | Same address, indoor hall; Saturdays 10–17 | Unknown | https://www.hampsteadcommunitycentre.co.uk/saturday-market |
| grays-antiques | Grays Antique Market | Westminster | 58 Davies Street W1K 5LP; Mon–Fri 10–18, closed weekends and bank holidays except announced specials | Unknown | https://www.graysantiques.com/contact |

The indoor Saturday programme is independently discovered from the community centre's own navigation, not proven separate Stallday membership. Its dedicated hall and weekly rotating stall programme are distinct from the outdoor daily traders. Group visits by shared venue; do not conflate with Judy's Hampstead at St Jude's or the separate council-listed Sunday artisan market (held pending current operator confirmation). Grays explicitly states reopening 4 Jan 10:00 after festive closure; preserve holiday exception, not a separate market identity or individually dated event. No rule-generated days counted. All three absent from the annual schedule/catalogue and prior counted ledger; comparator title discovery alone does not establish an identity or date.

### Matrix checkpoint

Stallday February remains P. Targeted identity and date checks completed, not full monthly source extraction; annual 441-row inventory is not a February denominator. Three new standing identities, no additional published programme days. Cumulative 288 missing core identities (156 standing, 132 dated), 506 published missing programme days. First-pass investigations 156/156 (82 P, 24 R, 50 N); explicit second-pass records 20/156 (January 13/13, February 7/13); zero fully reconciled cells. Licensing and incomplete monthly identity/session evidence remain blockers. No production changes, application tests or deployment. Next: What's Going On February.

## 125. Matrix-first: What's Going On February 2027 (1 December 2026)

Newly located public month-specific route https://whatsgoingon.london/browse/events/february reports 3,217 events across 65 pages, with first page mixing recurring shows, tours, activities, talks and market misclassifications. This resolves the earlier absence of a month route, not a full extraction. Counts are snapshot-specific source listings, not distinct event identities. The all-date markets category https://whatsgoingon.london/browse/events/markets now reports 180 events (previously 192), and still exposes only short-range date controls and a rolling December-heavy sample. Do not conflate those two denominators. Targeted indexed category and individual event searches completed; direct search of event path encountered robots restriction. No bypass attempted.

### Targeted identity crosswalk

| Comparator title | February disposition | Evidence |
|---|---|---|
| Listed Property Show | Existing listed-property, 5–6 Feb | Section 78/97, venue https://www.olympia.co.uk/events/the-listed-property-show |
| Groundwork Flower Market | Existing groundwork-flower, 13–14 Feb | Organiser https://www.eventbrite.co.uk/e/groundwork-flower-market-tickets-2003593425872 ; comparator https://whatsgoingon.london/events/s/ea554aa0 |
| Calthorpe's Flea Market | Existing standing series, 21 Feb comparator date | https://www.calthorpecommunitygarden.org.uk/calendar-1/calthorpes-flea-market confirms third Sunday rule; specific date not independently published in retrieved primary text; £15 is seller pitch, not entry |
| Islington Farmers' Market | Existing LFM identity | https://whatsgoingon.london/events/s/6c300d36 ; previous venue discrepancy retained |
| Walthamstow Farmers' Market | Existing LFM identity | https://whatsgoingon.london/events/s/0de1e8d8 |
| Twickenham Farmers' Market | Existing LFM identity | https://whatsgoingon.london/events/s/6201f9b6 |
| Bloomsbury Lunch Market | Existing LFM identity | https://whatsgoingon.london/events/s/366bdfcf ; two weekday formats, no duplicate identity |
| Loraine Estate Farmers' Market | Resident-restricted; excluded from general-public scope | https://whatsgoingon.london/events/s/d8c0897b |
| Aspen Winter Village | Seasonal hotel dining offer, not independently evidenced public market | https://whatsgoingon.london/events/s/9dc05cb6 ; ends 15 Feb per comparator |
| Wedding Fayre | Extended musical, not market | https://whatsgoingon.london/events/s/ee25152d ; actual Hornchurch run per section 76 |
| Aakash Mehta: The Wedding Show | Extended comedy, not wedding fair | https://whatsgoingon.london/events/s/525e748d ; 19 Feb comparator |
| Staines Card Market | Outside Greater London | https://whatsgoingon.london/events/s/6f3daa41 ; Eclipse Leisure Centre, Staines, Surrey |
| Bridal Trunk Show | Outside Greater London | https://whatsgoingon.london/events/s/07bb6bda ; Fairmont Windsor Park |
| The Big Bet: Prediction Markets and the Future of Democracy | Talk, not craft market | February month page, 1 Feb |
| Tudor Barn Wedding Showcase Evening | Newly counted dated core identity, 24 Feb | https://whatsgoingon.london/events/s/6c9d8e97 ; venue directs visitors to Skiddle, indexed primary ticket listing now corroborates date and times |
| London Anime & Gaming Con | Newly counted annual specialist convention identity | https://whatsgoingon.london/events/s/e238803e ; organiser dates below |

Greenwich craft-market borough page https://whatsgoingon.london/browse/events/craft-market/greenwich currently exposes three entries, two December and one February (Tudor Barn); all three dispositioned for February. This is a bounded snapshot, not citywide category coverage. The older indexed Royal Blackheath Golf Club wedding fair is absent in current snapshot; no February date inferred.

### New core dated ledger identities

| Ledger key | Identity | Borough | Venue | 2027 dates | Days | Admission evidence | Primary |
|---|---|---|---|---|---:|---|---|
| tudor-barn-eltham-showcase | Tudor Barn Wedding Showcase Evening | Greenwich | Tudor Barn Eltham, Well Hall Road SE9 6SZ | 24 Feb 18–21 | 1 | 18+; comparator 10p differs from secondary £1.10 including fee; exact all-in ticket price held | https://www.tudorbarneltham.com/viewings ; https://www.skiddle.com/exhibitions/London/ |
| london-anime-gaming-con | London Anime & Gaming Con | Hammersmith and Fulham | Novotel London West, Shortlands W6 8DR | 19–21 Feb and 27–29 Aug | 6 | Winter Friday/Sunday from £20, Saturday £27, three-day £45; early entry +£6, VIP +£15; accompanied under-16s; child free-entry boundary conflicting on ticket page, confirm age eight eligibility | https://winter.londonanimecon.com/tickets ; https://summer.londonanimecon.com/tickets ; https://www.animeleague.com/our-events/ |

Tudor Barn's official website links to Skiddle as ticket partner; indexed Skiddle exhibitions page explicitly publishes 24 February 2027, 18–21, with venue and suppliers. Direct ticket venue page still omits individual card; retain indexed primary ticket provenance and final ticket-price check. Distinct from similarly named venues outside London. London Anime & Gaming Con is consistent with existing public consumer convention scope (MegaCon, MCM). Same organiser and same venue, two seasonal editions of one annual identity. August dates independently verified as a supplemental annual gap, not proof of February comparator membership for August. Winter standard entry 12:30 Friday, 11:30 Sat/Sun per ticket-type detail; summary's 11:30PM is inconsistent, do not copy. Exact daily closing times and summer tariff need session check. Nearby WestSide Card Con at Hazelwood Centre, Sunbury-on-Thames, 6 Feb is outside Greater London (https://www.eventbrite.com/e/westside-card-con-6th-february-2027-tickets-2004703280477); exclude. 

### Checkpoint

What's Going On February remains P: 16 targeted identities dispositioned; newly discovered month page with 3,217 listings provides future pagination lead, not verified inventory. Two new core dated identities, seven published programme days (four February and three August). Cumulative 290 missing identities (156 standing, 134 dated), 513 published missing programme days. First pass 156/156 (82 P, 24 R, 50 N), explicit second-pass records 21/156 (Jan 13/13, Feb 8/13). Zero fully reconciled cells. No production edits, tests or deployment. Next: The LDN Directory February.

## 126. Matrix-first: The LDN Directory February 2027 (1 December 2026)

Pass 125 was already present at turn start; retained its counts. Direct https://theldndirectory.com/ still reports 74 live events and 0 free this month, but accessible page text shows loading and no individual cards. Indexed snapshot repeats the 61-event view and previously observed generic recurring cards. Site-restricted February 2027 searches yielded no dated target-month directory. The 74 and 61 totals are site-wide snapshots, not February denominators. No interactive filter execution or complete export. Reuse section 114's ten-title identity crosswalk rather than double-count it.

| Previously observed title | February disposition |
|---|---|
| Crystal Palace Food Market | Existing missing standing identity; no individual February schedule established in this pass |
| Brockley Market | Existing missing standing identity |
| Walthamstow Market | Existing missing standing identity; retain council Tue–Sat schedule over comparator Mon–Sat |
| Herne Hill Market | Existing missing standing identity; retain primary Sunday 10–16 |
| Netil Market | Existing missing standing identity; retain seven-day estate schedule, trader hours vary |
| Brentford Art Trail | Existing creative-mile-love; 13–14 Feb 11–17 explicitly reconfirmed https://www.creativemile.org/ ; generic comparator card remains undated, exact edition link unproven |
| Bush Theatre Sunday Matinee | Generic card not a verified recurring programme; named Ripples run below |
| Hackney Empire Comedy Night | Generic first-Friday card not a verified recurring programme; named venue shows below |
| Life Drawing: Drop-In, Brixton | Identity/time/price unresolved; https://www.eventbrite.co.uk/o/brixton-life-drawing-28906910783 has Tuesday 19:30 listings rather than directory 19:00; no unique February match |
| Screenprint Workshop, Peckham | No exact first-Saturday £55 class matched; retain hold |

### Primary-confirmed supplemental exhibition and extended programmes

| Programme | Date / run | Evidence and scope |
|---|---|---|
| Art on Your Doorstep, Brentford | 4 Sep 2026–14 Feb 2027 | https://bostonmanorhouse.org/event/art-on-your-doorstep/ and https://www.creativemile.org/art-on-your-doorstep confirm free outdoor display of 25 National Gallery reproductions. Distinct from the two-day LOVE festival; record separate exhibition run, no core day inflation. |
| Hounslow Seniors Trust Art On Your Doorstep walk | 13 Feb 11–13 | Same Creative Mile programme page and https://www.eventbrite.co.uk/e/hounslow-seniors-trust-art-on-your-doorstep-walk-tickets-2005051315459 confirm free walk from Musical Museum; associated activity, not separate market. |
| Art On Your Doorstep Dog Walk | 3 Jan 11–12 | Same organiser page explicitly gives Sunday 3 Jan; free, linked exhibition activity. January back-reference only; not additional core identity. |
| Ripples, Bush Theatre | 21 Jan–27 Feb | https://www.bushtheatre.co.uk/event/ripples/ reconfirms previously recorded run, £15–25, age guidance 14+; no daily performances inferred. |
| The Crown Prince of Reggae Musical | 5–6 Feb | https://www.hackneyempire.co.uk/whats-on?calendar-date=2019-08-20&genre=comedy%2Cdance%2Cmusic%2Cyouth-projects%2Cfamily ; named venue programme; individual sessions/admission pending. |
| The Witch of Konotop | 10 Feb 20:00 | https://www.hackneyempire.co.uk/events/the-witch-of-konotop ; Ukrainian-language theatre, 14+, £65–145 plus stated fees. |
| Alter Ego 2027 | 12 Feb 19:00 | https://www.hackneyempire.co.uk/events/alter-ego-2027 ; youth talent showcase, £5 advance or £8 door, venue/council partnership. Extended performance, not a market. |
| Abi Clarke: Just tell me when it's over | 27 Feb 20:00 | https://www.hackneyempire.co.uk/events/abi-clarke-just-tell-me-when-its-over ; £20–26 plus stated fees, 14+, under-16 accompanied. |

These are independent venue/organiser discoveries, not demonstrated matches to generic directory cards. The outdoor exhibition and associated walks are linked to Creative Mile but not assumed to be part of the two-day festival ticket or schedule. No new market identities or core programme days. No additional February recurrence dates inferred.

### Matrix checkpoint

The LDN Directory February remains P. Ten previously observed titles reassessed at identity/scope level; source-month inventory inaccessible. One new exhibition run, related activities and four named Hackney Empire extended programmes recorded separately; existing Ripples enriched. First pass 156/156 (82 P, 24 R, 50 N), second-pass records 22/156 (January 13/13, February 9/13), zero fully reconciled cells. Cumulative 290 missing core identities (156 standing, 134 dated), 513 published missing programme days. No production edits, application tests or deployment. Next: On In London February.

## 127. Matrix-first: On In London February 2027 (1 December 2026)

Retain the source distinction established in section 115: the matrix source is https://www.oninlondon.com/events, not the separate editorial archive https://onin.london/. Current category overview reports 5,043 events across 18 categories (previously 5,232). The Markets page still shows the identical 19 LFM cards dated 2–6 December 2026, all mapped in section 115. No February market-card denominator or newly missing standing identity found. No inference of February dates from December cards.

### Direct aggregator category snapshots and February leads

| Surface | Visible snapshot / disposition |
|---|---|
| Markets | 19/19 standing identities already mapped; December cards only |
| Festivals | 15 visible cards, none dated February; December and March–May cards; includes misclassified December markets |
| Art and exhibitions | 57 displayed versus 112 on category overview; no February text retrieved |
| Seasonal | 60 displayed versus 178 on overview; no February text retrieved |
| Community | 60 displayed; stale snapshot, no February text retrieved |
| Food and drink | 60 displayed versus 111 overview; December–January only |
| Family | 58 displayed; three February cards assessed below |
| Networking | 14 displayed; Data Centre Expo Global 3 Feb and Business Revival Series 23 Feb, both trade/professional scope, not public consumer fairs |
| Sport | 56 indexed cards; West Ham–Millwall 20 Feb extended sports fixture lead, not independently verified here; Ignite Wrestling at Furzefield Leisure Centre, Potters Bar, outside Greater London |

Category pages are rolling/capped and counts vary by snapshot. Sources: https://www.oninlondon.com/events/markets ; https://www.oninlondon.com/events/festivals ; https://www.oninlondon.com/events/art-and-exhibitions ; https://www.oninlondon.com/events/seasonal ; https://www.oninlondon.com/events/community ; https://www.oninlondon.com/events/food-and-drink ; https://www.oninlondon.com/events/family ; https://www.oninlondon.com/events/networking ; https://www.oninlondon.com/events/sport .

Family cards: Coram PACEY childcare conference (6 Feb) professional; Hunterian Museum school workshop (9 Feb) school-group scope; Time Travel Tots sensory storytelling (12 Feb 10:15–11:00, National Archives, Kew) public family workshop lead. Individual comparator card https://www.oninlondon.com/event/7cf028e6-c3f9-49bd-8852-efb4554b7b4d corroborated by https://www.ianvisits.co.uk/calendar/time-travel-tots-sensory-storytelling-0-2s-12-436990/ ; organiser https://www.nationalarchives.gov.uk/whats-on/events/time-travel-tots-sensory/ confirms programme and two age-specific sessions, but exact February second-session availability and date not independently exposed in retrieved primary text. Hold as extended family activity, not a newly counted core identity.

### Supplemental editorial-domain verification

| Programme | Disposition / primary evidence |
|---|---|
| Ronnie Wood: The Jimi Hendrix Portraits | Existing exhibition lead enriched: through 11 Apr 2027, included in general admission, Wed–Sun 10–17 last entry 16. Museum event page states 29 Sep 2026 opening but press release states public opening 30 Sep; retain conflict, no inferred Tuesday access. https://handelhendrix.org/events/ronnie-wood-the-jimi-hendrix-portraits ; https://handelhendrix.org/press-release/press-release-ronnie-wood |
| Hallelujah House | Existing exhibition, through 14 Mar; reconfirmed https://handelhendrix.org/whats-on |
| Hendrix in London | Museum permanent exhibition, not separate dated core event; https://handelhendrix.org/discover/explore-the-museum |
| Pirates of the Caribbean immersive adventure | Existing extended programme, official Disney booking confirms 16 Feb opening; Visit Greenwich lists 18 Feb–25 Apr, and prior section 83 verified extension through 6 Jun. Do not replace extended run with stale shorter tourism listing or infer daily sessions. https://www.disneytickets.co.uk/secret-cinema-pirates-of-the-caribbean-tickets/group-enquiry ; https://www.visitgreenwich.org.uk/whats-on/secret-cinema-presents-disneys-pirates-of-the-caribbean-the-immersive-adventure-p2655181 |
| Line of Duty: Operation Echo | Existing extended experience; official https://lineofdutyexperience.com/ confirms seven-day self-guided format, 2–8 players, 2–3 hours, minimum 16, step-free and dog-friendly options. Start location withheld; exact first available dates not exposed. Comparator dates from 26 Jan presale / 2 Feb general booking not independently session-verified. |
| Comedy vs AI: Garrett Millerick's I, Robot | Existing lead; comparator 27 Feb 19:00, venue https://www.rigb.org/whats-on/comedy-vs-ai-garrett-millericks-i-robot confirms identity but not independently retrieved exact February date |
| Coal Drops Inn | Temporary hospitality venue through mid-February, not independently evidenced market or standalone dated festival. https://onin.london/coal-drops-inn/ |
| Love and Other Terrors | 9 Feb performance in Brighton; exclude outside Greater London. https://onin.london/66009-2/ |
| Liquid Dreams Beer Festival and Eat Club Hackney | Retrieved February 2026 articles, no 2027 confirmation; do not project recurrence. https://onin.london/liquid-dreams-beer-festival-returns-to-the-mall-tavern-for-2026-featuring-over-100-beers-from-50-independent-breweries-across-the-uk-and-the-world/ ; https://onin.london/eat-club-hackney-food-festival/ |

Editorial discoveries are not proven direct aggregator memberships. No new core identities or published core programme days; exhibition and extended evidence enriched, not double-counted.

### Matrix checkpoint

On In London February remains P. Nine category snapshots inspected, seven visible February cards dispositioned across family/networking/sport; 19 standing market cards already mapped. No complete target-month denominator or session inventory. First pass 156/156 (82 P, 24 R, 50 N); explicit second-pass records 23/156 (January 13/13, February 10/13); zero fully reconciled cells. Cumulative 290 missing core identities (156 standing, 134 dated), 513 published missing programme days. No production edits, application tests or deployment. Next: AskGreaterLondon February.

## 128. Matrix-first: AskGreaterLondon February 2027 (1 December 2026)

### Access and geographic-quality checkpoint

The fresh www event feed https://www.askgreaterlondon.co.uk/events now returns an empty result without a selected filter; earlier section 116 showed 422 pages. This is a retrieval/snapshot failure, not proof of zero events. The older non-www snapshot https://askgreaterlondon.co.uk/events shows 167 pages, 3,976 further-out cards and 10,070 footer upcoming events, dominated by November 2026 listings and locations outside Greater London (Rochester, Uckfield, Folkestone, Sevenoaks etc.). Neither snapshot supplies a February denominator. The public Markets & Fairs category remains inaccessible; /markets returns 404, sitemap retrieval times out, and /about returns 404. No bypass attempted.

The newly inspected publisher's https://www.askgreaterlondon.co.uk/llms.txt explicitly advertises reuse with credit and documents https://api.askgreaterlondon.co.uk/openapi.json , https://api.askgreaterlondon.co.uk/docs and https://api.askgreaterlondon.co.uk/api/v1/stats . All three documented API resources were inaccessible in this retrieval. The publisher text itself lists Canterbury, Margate, Sandwich and Folkestone as example Greater London town hubs and several Kent cinema venues. Treat region label as untrusted; validate physical venue and administrative borough independently. Reuse permission claim does not establish rights to every underlying third-party event description or image; retain independently sourced facts and provenance.

| Indexed February result | Disposition |
|---|---|
| Forest School Training Level 3, Gillham Wood | 23–25 Feb module in Bexhill-on-Sea, East Sussex TN39; professional training, outside scope and London. https://www.askgreaterlondon.co.uk/events/1639 |
| Meditation & Qigong, Penenden Heath | 1, 8, 15, 22 Feb described in a November card; Maidstone ME14, Kent, outside Greater London. https://askgreaterlondon.co.uk/events/1367955 |

Targeted searches for February 2027 market, fair, festival, convention and exhibition terms found no new in-scope dated comparator identities. Two distinct indexed results above excluded, not a complete source inventory.

### Supplemental primary-source follow-up of January market leads

| Identity | Disposition |
|---|---|
| Apple Market | Existing apple-market-covent-garden: estate reconfirms Monday antiques and Tue–Sun crafts; https://www.visitlondon.com/things-to-do/place/2000235-covent-garden-market attributes supplied venue description and publishes 10–18 general opening. Keep as general visitor-hours evidence, not guaranteed individual stall hours. |
| East Colonnade Market | Previously recorded title-level lead, now counted independently as standing identity below. Estate explicitly separates it from Apple and Jubilee markets. |
| Jubilee Market | Existing jubilee-covent-garden: estate reconfirms separate Mon antiques, Tue–Fri general and weekend craft formats; no extra identity. |
| South Harrow Indoor Market | Existing south-harrow-indoor: trader https://rincsroadside.com/rincs-roadside-new-unit-at-south-harrow-market-now-open-at-unit-2/ confirms current market presence, but its own 11–21 Mon–Sat and 11–20 Sun service hours differ from accessibility guide site hours and Sunday closure. Footer retains old unit 10 while article states move to unit 2. Do not transfer individual trader hours to entire market; market-wide visitor timetable remains provisional. |
| Holcombe Market | Retain hold on market-wide current schedule and classification. https://www.thompsonsseafood.co.uk/contact provides current local business evidence; council design contract https://www.minutes.haringey.gov.uk/ieDecisionDetails.aspx?Id=3087 records expansion, and licensing minutes https://www.minutes.haringey.gov.uk/mgAi.aspx?ID=74929 classify it as retail units. Indexed comparator Tuesday card https://www.askgreaterlondon.co.uk/events/642004 timed out on direct retrieval. Individual shop evidence and regeneration plans do not establish 2027 whole-market hours. |

### New missing standing identity

| Ledger key | Identity | Borough | Venue / rule | Admission | Primary |
|---|---|---|---|---|---|
| east-colonnade-covent-garden | East Colonnade Market | Westminster | Market Building towards East Piazza, Covent Garden WC2E; open daily, individual hours pending | Public space free to enter per estate FAQ; trader goods separately charged | https://www.coventgarden.london/Shop/Markets ; https://www.coventgarden.london/about/faqs |

This is a supplemental estate-led verification of an earlier title-level lead, not proven February AskGreaterLondon membership. Distinct physical area and published programme from Apple and Jubilee; no recurring dates generated. Rechecked annual schedule and shared catalogue blobs: unchanged from section 91; neither contains a matching East Colonnade identity. No prior counted East Colonnade ledger key. 

### Matrix checkpoint

AskGreaterLondon February remains P: source access degraded; two indexed false positives excluded; earlier standing-market leads enriched, one supplemental new standing identity counted. No new dated core identities or published programme days. First pass 156/156 (82 P, 24 R, 50 N), explicit second-pass records 24/156 (January 13/13, February 11/13), zero fully reconciled cells. Cumulative 291 missing core identities (157 standing, 134 dated), 513 published missing programme days. No production edits, application tests or deployment. Next: OnToday Greater London February.

## 129. Matrix-first: OnToday Greater London February 2027 (1 December 2026)

### Direct category reconciliation

Reopened https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and its final page https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 . Page one reports 15 today and 34 upcoming; page two reports 8 today and 34 upcoming. Neither is a February denominator. Page one has no February date text; final page has precisely one explicitly February-dated fair, Tudor Barn Wedding Showcase Evening (24 Feb, 18:00, SE9 6SZ), already counted in section 125. January Hampstead and Regents Park Wedding Fair remains a prior counted identity. Other visible December market, exhibition and attraction cards reuse section 117 crosswalk. No additional February core date found. Do not equate advertisements or routine attraction cards with new event series.

Inspected initial Community & Family, Food & Drink and Arts & Entertainment pages; the first two yielded no February date text, while Arts & Entertainment has a dated carryover exhibition described below. These are bounded first-page checks, not completed category pagination. Indexed Education & Learning snapshot https://greater-london.ontoday.uk/?booking=Check+If+Booking+Required&category=Education+%26+Learning provides three February event cards plus a materially incorrect festival date range. Site-restricted targeted February market/fair searches did not yield further dated core listings.

### Primary-source verification and date correction

| Comparator title | February disposition and evidence |
|---|---|
| From Barnet with Love Festival | Exclude from 2027 core events. Education snapshot gives 21 Nov 2026–21 Nov 2027; museum explicitly confirms a single day on 21 Nov 2026, 10–15:30, free. https://www.rafmuseum.org.uk/london/whats-going-on/from-barnet-with-love-festival/ |
| From Barnet with Love Exhibition | Distinct carryover exhibition, free, all ages, Hangar 2, RAF Museum London NW9 5LL, Barnet; 30 Oct 2026–22 Feb 2027 confirmed by https://www.rafmuseum.org.uk/london/whats-going-on/from-barnet-with-love-exhibition/ . Do not apply festival hours to exhibition. |
| Psychology of Serial Killers | Extended educational talk; 2 Feb 19:30, Queen's Theatre Hornchurch, Havering. £26.70 including stated fee, 110 min, guidance 14+. https://queens-theatre.co.uk/shows-items/psychology-of-serial-killers/ |
| The Story of Nuwa: From Earth to Sky | Extended family storytelling; 7 Feb at artsdepot Studio Theatre, North Finchley N12 0GA, Barnet. £9.50, 45 min, recommended 4–11. Comparator 11:00 start not independently confirmed in retrieved venue text; individual sessions pending. https://www.artsdepot.co.uk/event/the-story-of-nuwa-from-earth-to-sky/ |
| Natural History Museum Presents: Dinosaurs Live | Extended family show; 7 Feb at Queen's Theatre Hornchurch, sessions 12:30 and 15:30 (comparator only shows first). Adult/access £16.70, child £14.70, stated fee included, 60 min, age guidance 3+. https://queens-theatre.co.uk/shows-items/natural-history-museum-presents-dinosaurs-live-2/ |
| Winter Arts & Crafts Showcase 2026 | January back-reference from Arts & Entertainment: artsdepot confirms free, 26 Nov 2026–7 Jan 2027, works by local makers displayed and sold in foyer during building hours. https://www.artsdepot.co.uk/exhibition/winter-arts-crafts-showcase-2026/ . Record as selling exhibition, not a stall-based fair; retain separate run record and no inferred holiday opening or core day count. |

The six titles were absent as exact strings from the preceding parity audit; distinct festival/exhibition identities must not share the erroneous year-long duration. Three February performance/talk records and two exhibition records are supplemental to the core ledger, not five new market identities. The January selling exhibition is deliberately retained separately rather than inflating the core programme-day count. No February target-year recurrence dates generated.

### Matrix checkpoint

OnToday Greater London February remains P. Both visible shopping/markets pages checked; one already-counted February wedding fair, one corrected false-duration festival, three verified extended February programmes, one February carryover exhibition and a January selling exhibition. Three other category first pages and an indexed education snapshot assessed, but full all-category February inventory not established. First pass 156/156 (82 P, 24 R, 50 N), explicit second-pass records 25/156 (January 13/13, February 12/13), zero fully reconciled cells. Cumulative 291 missing core identities (157 standing, 134 dated), 513 published missing programme days. No production edits, application tests or deployment. Next: In London Today February, final February second-pass cell.

## 130. Matrix-first: In London Today February 2027 (1 December 2026)

Fresh https://www.inlondontoday.com/ is a 1 December daily snapshot; public navigation exposes Today, Tomorrow, Next Weekend and Christmas guides, not a February-wide date inventory in retrieved text. Indexed February 2027 queries now return carryover exhibitions and rolling map snapshots, unlike the earlier initial-discovery N outcome in section 89. Three visible standing market cards (Portobello, Old Spitalfields and Borough) match existing identities. December-only market entries do not prove individual February sessions. The indexed Westminster area result includes V&A South Kensington and Southwark venues; physical venue and borough must override page tag. https://inlondontoday.com/areas/westminster . No citywide February denominator.

### Primary-source exhibition crosswalk

| Identity | Published dates and admission | Evidence / disposition |
|---|---|---|
| Through Our Eyes: Sámi Art and Culture | 6 Nov 2026–7 Feb 2027, free | New separate run; Somerset House, Westminster. https://www.somersethouse.org.uk/whats-on/through-our-eyes ; Sun–Wed 10–18, Thu–Fri 12–20, Sat 10–20. Venue holiday labels have weekday/date conflicts; do not inherit them without checking. |
| Charlie Mackesy: The Boy, the Mole, the Fox, the Horse...and You | 3 Nov 2026–7 Feb 2027; included with gallery admission | New separate run; Dulwich Picture Gallery, Southwark. https://www.dulwichpicturegallery.org.uk/whats-on/charlie-mackesy-the-boy-the-fox-the-mole-the-horse-and-you/ ; normal Tue–Sun 09:30–17, named January extended openings separate. |
| Yinka Shonibare and Thomas Gainsborough: A Conversation | Until 7 Feb 2027, free | Existing candidate now primary-verified; National Gallery Room 1, Westminster. https://www.nationalgallery.org.uk/exhibitions/yinka-shonibare-and-thomas-gainsborough-a-conversation ; October 2026 opening month, exact start not exposed. |
| Becoming America: How Science Shaped a Nation | Until 25 Apr 2027; free ticket required | Existing candidate now verified; Science Museum, Kensington and Chelsea. https://www.sciencemuseum.org.uk/see-and-do/becoming-america ; recommended 11+, general daily 10–18; second-Wednesday curator tours 15:15 are separate recurring activities, not dated sessions independently confirmed. |
| Nan Goldin: You Never Did Anything Wrong | 24 Nov 2026–14 Mar 2027, £19, members free | Existing candidate now verified; Hayward Gallery, Lambeth. https://www.southbankcentre.co.uk/whats-on/nan-goldin-you-never-did-anything-wrong/ ; Tue–Fri/Sun 10–18, Sat 10–20, Mon closed; 12+ guidance. |
| WONDER: Why We Believe in Magic | 4 Feb–18 Apr 2027 | Existing section 123 exhibition alias; https://www.somersethouse.org.uk/whats-on/wonder confirms £19.50 adult, under-16 free, Monday closures except 15 Feb and 29 Mar. Independent linked venue follow-up, not proof of comparator membership. |
| Peggy Guggenheim in London | 21 Nov 2026–14 Mar 2027 per comparator | Existing candidate; Royal Academy direct page restricted in this retrieval. Keep dates provisional, no primary confirmation claimed. |
| Julio Le Parc, Robert Ryman, Van Eyck, Tarek Atoui, Constantinople to Istanbul | Previously identified extended exhibition candidates | Current comparator titles/ranges support follow-up, no further primary verification in this pass. |

Two new exhibition identities and three previously provisional exhibition records now have primary date evidence; existing WONDER enriched. None counted as core programme days.

### Supplemental new core cultural event

| Ledger key | Identity | Borough | Venue | 2027 date | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| somerset-house-sami-national-day | Sámi National Day | Westminster | Somerset House, Strand WC2R 1LA | 6 Feb 12–18:30 | 1 | Mixed individual activity booking; overall admission not stated | https://www.somersethouse.org.uk/whats-on/sami-national-day |

Official venue publishes a named one-day cultural celebration with craft workshops, curator tour and film screenings. Count one public cultural programme, not separate events for each workshop/session. This supplemental primary discovery arises from the comparator's Through Our Eyes exhibition link; direct comparator membership not demonstrated. Distinct dated programme from exhibition run. No previous matching ledger key; annual/calendar and shared catalogue blobs unchanged from section 91 and neither contains matching identity. Retain mixed admission until individual activity tariffs checked.

### February second-pass milestone

In London Today February advances N to P on verified carryover evidence (not full inventory). All 13 February and 13 January comparator cells now have explicit second-pass investigations. First pass 156/156 (83 P, 24 R, 49 N, 0 C); second-pass records 26/156 (16.7%), remaining 130. One additional dated core identity and one programme day: cumulative 292 missing core identities (157 standing, 135 dated), 514 published missing programme days. Zero fully reconciled cells. Outstanding source denominators, scope/session representation, dynamic inventories, access/licensing limitations and date conflicts remain. No production edits, application tests or deployment. Next: March second pass starting with Antiques Fair Map and London Farmers' Markets.

## 131. Matrix-first: March Antiques Fair Map and London Farmers' Markets (1 December 2026)

### Antiques Fair Map — March

Current https://antiquesfairmap.co.uk/area/london/ still lists ten identities, all with the generic not-yet-confirmed status. All ten already mapped in section 119; compare primary schedules, not the generic status.

| Series | March 2027 disposition | Primary / source evidence |
|---|---|---|
| Wimbledon Homes & Antiques Fair | Explicitly no March edition | https://sentry.sunburyantiques.com/wimbledon/ shows blank March, first date 4 Apr |
| Crook Log Antique & Collectors Fair | 7 Mar, already counted | https://www.haddonevents.co.uk/20262027-dates.html indexed primary confirms date and venue. Previously working /2027-dates.html inaccessible today; use current indexed source. March-specific hours not stated, January hours not automatically confirmed. |
| Hackney Flea Market | 13–14 Mar 10–17, already counted | https://hackneyfleamarket.com/ ; linked ticket https://www.eventbrite.co.uk/e/hackney-flea-market-tickets-1998900597496 returns 429; organiser calendar sufficient for date, not ticket terms |
| Giant London Flea | 7 Mar candidate held | Organiser calendar still has reversed range 7 Mar–7 Feb; March ticket https://www.eventbrite.co.uk/e/the-giant-london-flea-market-tickets-2002796460126 returns 404; comparator https://antiquesfairmap.co.uk/sale/the-giant-london-flea/ and https://happeningnext.com/event/the-giant-london-flea-eid3a0e3bnuko support candidate but do not resolve primary conflict |
| Big South London Flea | No March edition published | https://hackneyfleamarket.com/ ; Jan then 10 Apr |
| Peckham Salvage Yard | No March edition published | Same organiser; Jan then 11 Apr |
| Walthamstow Flea Market | No March edition published | Same organiser; July/October previously recorded |
| Marylebone Farmers' Market | Sundays 7, 14, 21, 28 Mar expected | https://www.lfm.org.uk/markets-home/ ; 10–14; rule-derived, holiday exceptions pending |
| Greenwich Market | Daily expected, 31 days | https://greenwichmarket.london/visit-us/ confirms Monday stalls resumed 15 Feb; 10–17:30 normal hours, special hours pending; Cutty Sark separate 2026 season not projected |
| Old Spitalfields Thursday Antiques | 4, 11, 18, 25 Mar expected | https://oldspitalfieldsmarket.com/events/antiques-market confirms Thursdays 08–17 |

Three previously counted dated programme days reconfirmed; Giant London Flea March remains held. No new day counted from recurring rules. Separate Flea London at Hackney Bridge operator/park source https://www.queenelizabetholympicpark.co.uk/whats-on/flea-london-hackney-bridge confirms winter season until 28 March; not Giant London Flea.

### London Farmers' Markets — March

The operator directory https://www.lfm.org.uk/markets-home/ retains 19 identities. March weekday expansion is as follows, subject to holiday and venue exceptions.

| Weekday | Identities | March projected dates | Occurrences |
|---|---:|---|---:|
| Saturday | 9 | 6, 13, 20, 27 | 36 |
| Sunday | 7 | 7, 14, 21, 28 | 28 |
| Wednesday | 2 | 3, 10, 17, 24, 31 | 10 |
| Thursday | 2 | 4, 11, 18, 25 | 8 |

82 projected occurrences, not individually verified dates. Bloomsbury is one two-day series. Easter weekend exceptions not independently located. Operator producer news https://www.lfm.org.uk/producer-farmer-news/ contains mixed-year entries, including Marylebone temporary works and old reopening forecasts; avoid treating undated or historic notes as March 2027 changes. Three legacy indexed operator pages explicitly say their markets are closed: https://www.lfm.org.uk/markets/pinner/ ; https://www.lfm.org.uk/markets/broadgate/ ; https://www.lfm.org.uk/markets/riverside-market-se1/ . Exclude these from active LFM count; historical schedules do not imply operation.

### Supplemental operator discovery — Good Apples

Indexed organiser page https://www.goodapples.london/markets publishes visitor-facing dates and times through July; direct rendered extraction has no readable lines, so retain indexed primary provenance and recheck before release. Two distinct venue programmes, neither in the unchanged production annual/catalogue blobs or prior counted ledger. Distinguish Brentford Project at Bradshaw Yard/Workhouse Dock from the previously held Brentford Voice Market Place licensing lead. Boston Manor Walled Garden is in Hounslow, corroborated by https://www.hounslow.gov.uk/BostonManorPark and https://www.goodapples.london/about-the-walled-garden .

| Ledger key | Identity | Borough / venue | Published 2027 dates | Days | Hours / admission |
|---|---|---|---|---:|---|
| boston-manor-farmers | Boston Manor Farmers Market | Hounslow, Walled Garden Boston Manor Park TW8 9JX | 6 Mar, 3 Apr, 1 May, 5 Jun, 3 Jul | 5 | 09:30–14:30; admission not stated |
| brentford-project-market | The Brentford Project Market | Hounslow, Bradshaw Yard and Workhouse Dock, Brentford | 27 Feb; 13, 27 Mar; 10, 24 Apr; 8, 22 May; 12, 26 Jun; 10, 24 Jul | 11 | 09:30–15:00; admission not stated |

Both are counted in the dated-programme identity category for consistency with other organiser-published selected-date programmes; no duplicate standing identity counted. Operator states second/fourth Saturday for Brentford Project, but February only fourth Saturday explicitly published and no August onward dates published; do not extrapolate. Boston Manor Arts & Crafts programme announced without dates; hold separate series until dates are published. December 2026 Christmas editions not counted for 2027. Independent discovery from targeted farmer-market searches, not proven membership of either comparator. Of 16 new published dates, three are in March, one is a February back-reference and 12 are April–July.

### Matrix checkpoint

March Antiques Fair Map and LFM retain R; 29 source references, 28 distinct identities mapped. No fully reconciled cells. First pass 156/156 (83 P, 24 R, 49 N); second-pass investigations 28/156 (Jan 13/13, Feb 13/13, Mar 2/13). New supplemental dated identities +2 and published programme days +16; cumulative 294 missing core identities (157 standing, 137 dated), 530 published missing programme days. No production changes, tests or deployment. Next: Roam LDN March title crosswalk and denominator reconciliation.

## 132. Matrix-first: Roam LDN March 2027 — explicit market crosswalk (1 December 2026)

The live English page https://roamldn.com/events/march/ reports 591 events, 108 markets, snapshot 28 November. Older indexed English snapshot reports 413 total, Spanish 414, both 108 markets. The headline is a listing count, not demonstrably a count of unique series. The live rendered page still omits recurring cards from its accessible day list. Recomputed 95 distinct market title strings in sections 35–41, then located three additional title strings in month-specific indexed English/Spanish excerpts (not merely rolling directory): Food and Farmers Market at Beckenham Place Park (Spanish March), Bromley Charter Market and Enfield Market (English March). All three already in counted missing ledger. Targeted Hall Place, Queen's Market, Roman Road Market and Wood Street searches returned adjacent months/rolling results rather than unambiguous March card evidence. No increment for these.

### Title-level crosswalk (98 observed titles)

Canonical mappings reused from sections 108 and 120. These are existing research identities, not production coverage. Apostrophe and case normalised. All 98/98 mapped at identity or explicit hold level; no new market identity count.

| # | Comparator title | Canonical key | Disposition |
|---:|---|---|---|
| 1 | Barking Market | barking | Existing missing ledger |
| 2 | Beresford Square Market | beresford-square | Existing missing ledger |
| 3 | Berwick Street Market | berwick-street | Existing missing ledger |
| 4 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 5 | Camden Market | camden-market | Existing missing ledger |
| 6 | Catford Market | catford | Existing missing ledger |
| 7 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 8 | Church Street Market | church-street | Existing missing ledger |
| 9 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 10 | Exmouth Market | exmouth | Existing missing ledger |
| 11 | Greenwich Market | greenwich | Existing missing ledger |
| 12 | Portobello Road Market | portobello-road | Existing missing ledger |
| 13 | Ridley Road Market | ridley-road | Existing missing ledger |
| 14 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 15 | Rupert Street Market | rupert-street | Existing missing ledger |
| 16 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 17 | Shepherd's Bush Market | shepherds-bush | Existing missing ledger |
| 18 | Stratford Indoor Market | stratford-indoor | Existing missing ledger |
| 19 | Street Food Market at St James's Piccadilly | st-james-street-food | Existing missing ledger |
| 20 | Strutton Ground Market | strutton-ground | Existing missing ledger |
| 21 | Surrey Street Market | surrey-street | Existing missing ledger |
| 22 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 23 | The Blue Market | blue-market | Existing missing ledger |
| 24 | The Mall Wood Green Market Hall | HOLD | Held |
| 25 | Watney Market | watney | Existing missing ledger |
| 26 | Whitechapel Market | whitechapel | Existing missing ledger |
| 27 | Whitecross Street Market | whitecross | Existing missing ledger |
| 28 | Alfies Antiques Market | alfies | Existing missing ledger |
| 29 | Borough Market | borough-market | Existing missing ledger |
| 30 | Chapel Market | chapel | Existing missing ledger |
| 31 | East Street Market | east-street | Existing missing ledger |
| 32 | Lloyd Park Saturday Market | lloyd-park | Existing missing ledger |
| 33 | Lymington Avenue Market | HOLD | Held |
| 34 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 35 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 36 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 37 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 38 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 39 | Portobello Road Antiques Market | portobello-road | Alias/subformat |
| 40 | Marylebone Farmers' Market | LFM-Marylebone | Existing missing ledger |
| 41 | Myddleton Road Market | myddleton-road | Existing missing ledger |
| 42 | Petticoat Lane Market | petticoat-lane | Existing missing ledger |
| 43 | Queen's Sunday Market | queens-sunday | Existing missing ledger |
| 44 | Queens Park Farmers' Market | LFM-Queens-Park | Existing missing ledger |
| 45 | Holcombe Market | HOLD | Held |
| 46 | Lewisham Market | lewisham | Existing missing ledger |
| 47 | Lower Marsh Market | lower-marsh | Existing missing ledger |
| 48 | Nag's Head Indoor Market | nags-head-indoor | Existing missing ledger |
| 49 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 50 | Pilgrim’s Way Market | pilgrims-way | Existing missing ledger |
| 51 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 52 | Victoria Park Market | victoria-park | Existing missing ledger |
| 53 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |
| 54 | Walthamstow Sunday Market | walthamstow-sunday-social | Existing missing ledger |
| 55 | Wanstead Market | wanstead | Existing missing ledger |
| 56 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 57 | Acton Market | acton-general | Existing missing ledger |
| 58 | Brockley Market | brockley | Existing missing ledger |
| 59 | Romford Market | romford | Existing missing ledger |
| 60 | Columbia Road Flower Market | columbia-road-flower | Existing missing ledger |
| 61 | Archway Market | archway | Existing missing ledger |
| 62 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 63 | Broadway Market | broadway-hackney | Existing missing ledger |
| 64 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 65 | West Green Market | west-green | Existing missing ledger |
| 66 | West Hampstead Farmers' Market | LFM-West-Hampstead | Existing missing ledger |
| 67 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 68 | Woodgrange Market | woodgrange | Existing missing ledger |
| 69 | Blackheath Farmers' Market | LFM-Blackheath | Existing missing ledger |
| 70 | Fulham Farmers' Market | fulham-farmers | Existing missing ledger |
| 71 | South Kensington Farmers' Market | LFM-South-Kensington | Existing missing ledger |
| 72 | Stoke Newington Farmers' Market | stoke-newington-farmers | Existing missing ledger |
| 73 | Telegraph Hill Market | telegraph-hill | Existing missing ledger |
| 74 | Tufnell Park Market | tufnell-park | Existing missing ledger |
| 75 | High Street Kensington Farmers' Market | LFM-High-Street-Kensington | Existing missing ledger |
| 76 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 77 | Horniman Market | horniman | Existing missing ledger |
| 78 | Islington Farmers' Market | LFM-Islington | Existing missing ledger |
| 79 | Bloomsbury Lunch Farmers' Market | LFM-Bloomsbury-Lunch | Existing missing ledger |
| 80 | Camden Passage Market | camden-passage | Existing missing ledger |
| 81 | Brick Lane Market | brick-lane-street | Existing missing ledger |
| 82 | Swiss Cottage Farmers' Market | LFM-Swiss-Cottage | Existing missing ledger |
| 83 | Maida Hill Market | maida-hill | Existing missing ledger |
| 84 | South Woodford Market | south-woodford | Existing missing ledger |
| 85 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 86 | Maltby Street Market | maltby-street | Existing missing ledger |
| 87 | Chatsworth Road Market | chatsworth-road | Existing missing ledger |
| 88 | Westminster Bridge Lunch Farmers' Market | LFM-Westminster-Bridge-Lunch | Existing missing ledger |
| 89 | Ridley Road Sunday Collective | ridley-road-sunday | Existing missing ledger |
| 90 | Petticoat Lane Street Food, Wentworth Street | petticoat-lane-food | Existing missing ledger |
| 91 | The Grove Market | the-grove | Existing missing ledger |
| 92 | Queen's Square Market | queens-square | Existing missing ledger |
| 93 | Bermondsey Antiques Market | bermondsey-antiques | Existing missing ledger |
| 94 | Spitalfields Thursday Antiques Market | spitalfields-antiques | Existing missing ledger |
| 95 | Spitalfields Vinyl Market | spitalfields-vinyl | Existing missing ledger |
| 96 | Food and Farmers Market at Beckenham Place Park | beckenham-place | Existing missing ledger |
| 97 | Bromley Charter Market | bromley-charter | Existing missing ledger |
| 98 | Enfield Market | enfield | Existing missing ledger |

Counts: 94 direct existing missing identities, 1 alias/subformat, 3 held. Difference against headline 108 is 10, not verified missing distinct identities. Keep Holcombe, Lymington Avenue and The Mall Wood Green Market Hall on hold for current operation. No full monthly denominator established.

### Fresh primary checks and festival follow-up

- Beckenham Place Park https://www.beckenhamplacepark.com/events/food-and-farmers-market confirms weekly Sunday food/farmers market at BR3 1SY in Lewisham, operated by The Food Market Company. The page's 2022–2028 date span represents a recurring programme rather than continuous daily opening. Easter Sunday 28 March exception not confirmed.
- Bromley Council https://www.bromley.gov.uk/markets/bromley-charter-market now explicitly gives regular Thu–Sat 09–17; supersedes earlier exact-hours hold. December 2026 festive extension does not apply to March. Good Friday exception unknown.
- Enfield https://enfieldmarket.co.uk/visit/ confirms Thu–Sat 09–16, Church Street EN2 6LN. No individual March dates independently confirmed. Retain prior Easter exception candidates from sections 39 and 41.
- Roam's two festival titles are St Patrick's (already counted) and NAYA (19–20 Mar; https://roamldn.com/events/naya-music-radio-arts-culture-fest-london/). The prior section 34 primary evidence is retained, but organiser https://nayaglobalfest.com/uk could not be retrieved on this pass. Keep NAYA and associated Sunday Gospel programme as held dated leads until primary evidence is refreshed; no new count.
- Supplemental discovery from festival searches: Southbank Centre's Unlimited Festival, official announcement published 24 November 2026, confirmed below. Not established as a Roam March member.

| Ledger key | Identity | Borough | Venue | Published 2027 dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| southbank-unlimited | Unlimited Festival | Lambeth | Southbank Centre, Belvedere Road SE1 8XX | 17–21 Mar | 5 | Mixed free/ticketed programme, individual tariffs pending | https://www.southbankcentre.co.uk/events/unlimited/ ; https://www.southbankcentre.co.uk/press/the-southbank-centre-announces-unlimited-festival-2027-highlights/ |

Festival showcases disabled artists across performance and visual arts; count one cultural festival with five programme days, not each individual show. Venue publishes day-by-day programme, individual session pricing/access details not exhaustively reconciled. Neither production annual/calendar nor catalogue contains Unlimited; both blob SHAs unchanged from section 91, and no prior Unlimited Festival ledger match.

### Matrix checkpoint

Roam March remains P, 98 distinct observed market titles / 108 headline listings, arithmetic gap 10. First pass 156/156 (83 P, 24 R, 49 N); second-pass investigations 29/156 (Jan 13/13, Feb 13/13, Mar 3/13), zero fully reconciled cells. New supplemental dated identity +1, programme days +5: cumulative 295 missing core identities (157 standing, 138 dated), 535 published missing programme days. No production changes, application tests or deployment. Next: London Travel Geek March.

## 133. Matrix-first: London Travel Geek March 2027 (1 December 2026)

Checked https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-march/ , https://www.londontravelgeek.co.uk/whats-on/big-events/ , https://www.londontravelgeek.co.uk/articles/exhibitions-conventions-london/ and https://www.londontravelgeek.co.uk/articles/london-exhibitions-2027/ . Bounded editorial guides, not an all-site monthly denominator.

### Major-events and monthly guide scope

The March major-events heading (33 cards, 1–31 March) consists entirely of extended concerts, theatre, comedy, sport and family entertainment. All 33 scoped by the published categories; no individual performance verification or new core identities. Link titles 199–231 in the retrieved snapshot form the complete heading. The monthly guide repeats ten of these cards and includes an evening-pick panel; the latter was sampled, not fully reconciled in this pass. Do not double-count recurring performances or opening/press dates. England v Wales is away, not a London fixture. Head of the River Race (20 March per comparator) is an extended sporting lead; primary date not verified in this pass. Mother's Day and Easter are calendar themes, not events. Wintershall's retrieved Passion of Jesus page concerns 2026; no 2027 performance independently confirmed. St Patrick's Festival on 14 March is already counted; City Hall https://www.london.gov.uk/events/st-patricks-day reconfirms.

### Conventions and fairs

| Identity | Disposition / evidence |
|---|---|
| MOVE IT | Existing move-it, 19–21 Mar at ExCeL; three already-counted days, comparator price from £34.65 not independently verified here |
| Affordable Art Fair Battersea Spring | Production already covers 3–7 Mar; organiser https://affordableartfair.com/fairs/london-battersea-spring/ confirms, superseding comparator's 2026 example |
| Agentic Expo | 23–24 Mar at Olympia confirmed https://www.olympia.co.uk/events/agentic-expo ; https://www.agenticexpo.ai/ and https://agenticexpo.ai/faq explicitly identify B2B trade scope, exclude from core consumer fairs despite paid open registration |
| Collect | February back-reference: existing collect-fair, 26–28 Feb, previews 24–25 Feb held; https://www.craftscouncil.org.uk/collect-fair/book-tickets confirms public schedule. Collect Open is part of the fair, not a separate count. |
| London Comic Con Spring | Comparator gives 2026 edition only; no new 2027 date verified |

### Exhibition openings

| Exhibition | Dates / primary evidence |
|---|---|
| Catharina van Hemessen: Signature Works | 4 Mar–30 May, free, National Gallery https://www.nationalgallery.org.uk/exhibitions/catharina-van-hemessen |
| Mary Cassatt: Radical Impressionist | 11 Mar–13 Jun, National Portrait Gallery https://www.npg.org.uk/members/ ; https://www.npg.org.uk/whatson/exhibitions/2027/mary-cassatt-radical-impressionist ; members preview 10 Mar separate |
| Punk to Pop | Existing candidate, V&A https://www.vam.ac.uk/exhibitions/punk-to-pop confirms 13 Mar public opening; member previews 11–12 Mar separate; closing 2 Jan 2028 retained as prior candidate, not reconfirmed here |
| Matt Copson | 16 Mar–22 Aug, free, Serpentine North https://www.serpentinegalleries.org/whats-on/matt-copson/ |
| German Expressionism: Modern Painting 1900–1918 | National Gallery current listings https://www.nationalgallery.org.uk/exhibitions confirm 18 Mar–1 Aug; older membership/press pages say 20 Mar. Prefer current listing but recheck public ticket dates before publication. |
| Sonia Boyce | Comparator 26 Mar–22 Aug; earlier Tate press release syndicated at https://www.webwire.com/ViewPressRel.asp?aId=352053 says 24 Mar–22 Aug. Canonical https://www.tate.org.uk/whats-on/tate-britain/sonia-boyce returned 403. Retain conflicting start and hold final primary confirmation. Do not treat noncanonical Tate-branded mirror as verified primary. |

Four newly recorded institution-confirmed exhibition identities, one existing opening reconfirmed, one provisional run. No core count increment.

### Supplemental Easter and spring fair discovery — provisional programme

Irvin Leisure https://irvinleisure.co.uk/upcoming-funfairs/?entry=207 explicitly labels its schedule proposed and subject to change. Seven target-year spring leads recorded separately, no confirmed core count or days pending operational verification. Individual pages for Shepherd's Bush and Church Street provide detailed times; retain advertised rather than unconditional confirmation.

| Event | Proposed 2027 range | Notes |
|---|---|---|
| Hampton Court Palace Green Funfair | 25–30 Mar | KT8 9BW; physical borough to check, not assume from postal address |
| Shepherd's Bush Green Easter Family Funfair | 26 Mar–11 Apr | W12 8AA, Hammersmith and Fulham; https://irvinleisure.co.uk/upcoming-funfairs/shepherds-bush-green-easter-family-funfair-2027/ lists all 17 days 13–21; entrance charge amount not stated, ride tokens separate |
| Crystal Palace Park Funfair | 2–18 Apr | SE19 1UA; venue/permission and daily opening pending |
| Clapham Common Spring Funfair | 16–25 Apr | SW4 9AN; separate spring edition, venue/permission pending |
| Roundwood Park Funfair | 23 Apr–9 May | NW10 3SH; daily opening pending |
| Mile End Park Funfair | 30 Apr–10 May | E3 4TU; daily opening pending |
| Church Street Fair | 9 May | Westminster NW8 8EP; https://irvinleisure.co.uk/upcoming-funfairs/the-church-street-fair-2027-free-entry/ publishes 11–20, free entry, food stalls and community activities; separate from daily Church Street Market |

Clapham Common winter funfair through 3 Jan also appears in proposed schedule; hold for January back-reference and separate seasonal-attraction scope. Do not count 2026 Primrose Hill Street Fair. These are supplemental primary leads, not demonstrated London Travel Geek memberships. Explicit proposed status and future permissions/changes require recheck. No bulk copying of descriptions or assets.

### Matrix checkpoint

London Travel Geek March remains P. Major-events heading 33/33 scope-classified, monthly guide themes and conventions checked, six exhibition openings dispositioned; evening-pick panel sampled only, not complete. Seven proposed spring fair leads retained; no new confirmed core identities or programme days. First pass 156/156 (83 P, 24 R, 49 N); second-pass investigations 30/156 (Jan 13/13, Feb 13/13, Mar 4/13); zero fully reconciled cells. Cumulative 295 missing core identities (157 standing, 138 dated), 535 published missing programme days. No production edits, application tests or deployment. Next: Visit London March.

## 134. Matrix-first: Visit London March 2027 (1 December 2026)

Reviewed the 14 main recommendations of https://www.visitlondon.com/things-to-do/london-by-month/march (dated 29 October 2026), the special-events calendar and targeted Easter follow-up. This is a bounded editorial guide, not an all-site March denominator.

| # | Recommendation | Disposition |
|---:|---|---|
| 1 | The Notebook | Extended theatre, comparator run 10 Mar–11 Dec; individual performances unverified |
| 2 | Mother's Day afternoon tea bus | Routine commercial tour; Mother's Day is a calendar theme |
| 3 | Pirates of the Caribbean | Existing extended programme; comparator 11 Mar–25 Apr stale relative to primary evidence in section 127 |
| 4 | Easter weekend | Calendar theme; 26–29 Mar inclusive, not 26–28 Mar as the guide's introductory bullet claims. Individual programme below |
| 5 | Legally Blonde | Extended theatre, comparator 22 Mar–22 May; individual performances unverified |
| 6 | Kew Gardens and Orchid Festival | Routine garden visit separate from existing orchid festival through 14 Mar |
| 7 | St Patrick's Day | Existing festival identity, 14 Mar; distinguish from actual calendar holiday 17 Mar |
| 8 | Stonehenge | Outside Greater London |
| 9 | Hop-on hop-off bus | Routine tour |
| 10 | International Women's Day | Calendar theme; WOW festival newly counted below |
| 11 | Affordable Art Fair Battersea | Existing production 3–7 Mar; guide still says TBC, organiser evidence in section 133 supersedes it |
| 12 | BFI Flare | Newly counted festival; guide says dates TBC, primary confirms below |
| 13 | Parks and green spaces | Routine attractions; individual dated programmes separate |
| 14 | Alexandra Palace roof walk | Routine ticketed attraction |

Three additional suggestions (Paddington Bear Experience, FRAMELESS and London Transport Museum) are routine attractions rather than new dated core identities. Head of the River Race date now verified by https://www.horr.co.uk/wordpress/ : Saturday 20 Mar 2027 at 14:45; separate extended sporting event, not a core festival/market count. Do not import the invitation-only December 2026 centenary race information as March details.

### New core dated identities

| Ledger key | Identity | Borough | Venue | Published dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| wow-london-festival | WOW London Festival (Women of the World) | Lambeth | Southbank Centre, Belvedere Road SE1 8XX | 5–7 Mar | 3 | Mixed free and ticketed; individual tariffs pending | https://www.southbankcentre.co.uk/events/wow-london-festival/ ; https://thewowfoundation.com/press/further-line-up-announced-for-2027-london-festival/ |
| bfi-flare | BFI Flare: London LGBTQIA+ Film Festival | Lambeth | BFI Southbank, Belvedere Road | 17–28 Mar | 12 | Ticketed screenings, 2027 ticket prices and detailed programme pending | https://www.bfi.org.uk/bfi-festivals ; https://whatson.bfi.org.uk/flare/Online/ |

Both direct comparator leads, absent from the counted ledger and unchanged 2027 annual schedule/catalogue blobs (section 91). WOW venue currently lists day passes starting 10:00 each day, individual talks and workshops, and a free Friday evening performance; count one festival and three days, not separate child event identities. BFI's newer official festival page and booking page body explicitly confirm 2027 dates despite old 2026 page title and older submissions announcement saying TBC; do not import 2026 screenings, ticket tariffs or eligibility as 2027 programme. Count published festival envelope rather than independently verified individual screenings.

### Supplemental Easter family programme

Capel Manor Gardens Easter Egg-Stravaganza, Enfield EN1 4RQ, independently located through targeted Easter research: venue https://www.capelmanorgardens.co.uk/event/easter-egg-stravaganza-2/ confirms 26–29 Mar 2027, 10–16 daily, last admission 14:00, seasonal trail and family activities. Tickets coming soon, price and full activity schedule pending. Retain as separate extended seasonal attraction/activity record for consistency with previous attraction trails; not a new core festival count and not established as named Visit London membership. The linked Easter guide has a stale 2026 headline alongside 2027 holiday dates; no assumption that each historical hunt or attraction offer recurs. Full linked guide and individual Easter programmes not reconciled.

### Matrix checkpoint

Visit London March remains P. Main editorial recommendations 14/14 dispositioned; three further routine suggestions scoped; targeted Easter and primary festival checks completed, not full linked-guide inventory. Two new dated core identities, 15 published programme days, plus separate seasonal and sporting records. First pass 156/156 (83 P, 24 R, 49 N); explicit second-pass investigations 31/156 (Jan 13/13, Feb 13/13, Mar 5/13); zero fully reconciled cells. Cumulative 297 missing core identities (157 standing, 140 dated), 550 published missing programme days. No production edits, application tests or deployment. Next: Time Out London March.

## 135. Matrix-first: Time Out London March 2027 (1 December 2026)

The dedicated https://www.timeout.com/london/london-events-in-march still explicitly covers March 2026. No date extrapolation. Targeted indexed 2027 announcements, current art guide and previously unresolved car-boot guide checked; no all-site March denominator. Reuse the 12-title standing market crosswalk in section 123; not a fresh complete March session audit.

### Seven-entry car-boot guide crosswalk

https://www.timeout.com/london/shopping/londons-best-car-boot-sales is dated 28 February 2024; current operator evidence controls.

| Identity | Disposition |
|---|---|
| Princess May Car Boot | Existing princess-may-carboot; https://www.londoncarboot.com/ retains weekend 07:30–14; holiday dates not individually confirmed |
| Battersea Car Boot | Hold reopening; https://www.findcarboot.co.uk/battersea-car-boot-sale/ reports building work and https://carbootsalesnearme.com/greater-london/london reports temporarily closed without confirmed reopening. No March schedule inferred from 2024 guide. |
| Denham Giant Car Boot | Exclude: Denham Roundabout, UB9 5PG, Buckinghamshire, outside Greater London. https://giantcarboot.co.uk/ announces March 2027 seasonal return, not exact dates; https://giantcarboot.co.uk/contact-us/ gives location. |
| Capital Carboot | Existing capital-carboot. https://www.capitalcarboot.com/ gives first two Saturdays, but https://www.capitalcarboot.com/about gives first and third Saturdays. Retain conflict, no Saturday projection; Easter exception applies to Sunday rule, verify 28 Mar before publishing. |
| Peckham Car Boot | Existing peckham-carboot. https://www.peckhamcarboot.com/event-list currently exposes historical 2026 events only; no confirmed 2027 anchor. Do not generate alternate Sundays. |
| Classic Car Boot Sale | Newly verified April edition below; no March date published. |
| St Augustine's Car Boot | Existing st-augustine-carboot. https://www.londoncarboot.com/venues/st-augustines-school/ supports Saturday operation; individual March dates not confirmed. |

All seven comparator titles dispositioned; no projected occurrences added. Time Out's later Leyton article https://www.timeout.com/london/news/peckham-car-boot-sale-leyton-081926 remains a 2026 trial lead (section 112), not 2027 evidence.

### New dated core identity — April back-reference

| Ledger key | Identity | Borough | Venue | Dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| classic-car-boot-kings-cross | Classic Car Boot Sale | Camden (King's Cross estate; exact edition footprint pending) | King's Cross | 24–25 Apr 2027 | 2 | Current ticket price and hours pending | https://www.classiccarbootsale.co.uk/about/ ; https://www.classiccarbootsale.co.uk/trader-applications/ |

Organiser explicitly names the next King's Cross edition and both dates; no assumption of three London editions, no import of historical ticket tariff or hours. Granary Square/Coal Drops Yard are comparator's historical footprint; final edition layout pending. Core market identity absent from preceding counted ledger and unchanged production schedule/catalogue blobs (section 91). One new identity and two published days, April back-reference not March membership.

### March exhibition and entertainment verification

| Identity | Disposition |
|---|---|
| WOW London | Already counted section 134; Time Out announcement https://www.timeout.com/london/news/women-of-the-world-festival-has-announced-that-it-is-returning-to-london-in-2027-031126 supports 5–7 Mar |
| Nan Goldin | Time Out rolling guide lists 7 Mar end, official https://www.southbankcentre.co.uk/whats-on/nan-goldin-you-never-did-anything-wrong/ explicitly confirms 14 Mar, superseding comparator. £19 standard, Mondays closed. Existing section 130 run. |
| Beyond the Streets | Existing candidate now reconfirmed by Saatchi https://www.saatchigallery.com/exhibition/beyond-the-streets : 11 Nov 2026–5 May 2027. Not a core market. |
| Art Deco: The Golden Age of Poster Design | Existing candidate, Time Out gives 1 Mar end https://www.timeout.com/london/art/art-deco-the-golden-age-of-poster-design ; other sources give spring or May. Exact primary closing date not obtained; hold. |
| Peggy Guggenheim | Existing exhibition candidate, comparator 14 Mar end https://www.timeout.com/london/art/peggy-guggenheim-in-london ; no new primary verification. |
| Punk to Pop | Existing exhibition; V&A https://www.vam.ac.uk/exhibitions/punk-to-pop and https://www.vam.ac.uk/articles/about-the-punk-to-pop-exhibition confirm public opening 13 Mar; closing date not independently resolved here. |
| Caesar | Existing extended run now venue-confirmed https://www.hoxtonhall.co.uk/home : 23 Feb–21 Mar 2027; individual sessions not reconciled. |
| Sonia Boyce | Time Out https://www.timeout.com/london/art/sonia-boyce supports 24 Mar–22 Aug; conflict with London Travel Geek 26 Mar persists pending canonical Tate confirmation. |
| Monet | Existing candidate, comparator https://www.timeout.com/london/art/monet-painting-time repeats dates; no new canonical primary verification. |

Targeted checks, not full ten-title art guide or full performance inventory. Exhibition and immersive records kept separate from core counts.

### Matrix checkpoint

Time Out March remains P. Seven car-boot titles dispositioned, targeted March announcements checked; old March guide is not a 2027 inventory. One new dated identity and two published April programme days. First pass 156/156 (83 P, 24 R, 49 N); second-pass records 32/156 (Jan 13/13, Feb 13/13, Mar 6/13), zero fully reconciled cells. Cumulative 298 missing core identities (157 standing, 141 dated), 552 published missing programme days. No production edits, application tests or deployment. Next: Stallday March.

## 136. Matrix-first: Stallday March 2027 (1 December 2026) — parallel batch

Seven remaining March source cells investigated as a batched targeted second pass (sections 136–142). Searches/retrievals grouped in parallel, findings consolidated in one sequential file update to avoid conflicting writes. Depth varies by accessible source; no independent autonomous agents or full monthly crawl claimed.

Stallday's indexed March dated cards for Borough Market (6 and 7 Mar), Greenwich (7 Mar), Hawley Wharf (7 Mar), Camden Market (23 Mar) and Seven Dials (27 Mar) located by targeted search. Sources include https://stallday.co.uk/markets/borough-market/on/2027-03-07 ; https://stallday.co.uk/markets/greenwich-market/on/2027-03-07 ; https://stallday.co.uk/markets/hawley-wharf/on/2027-03-07 ; https://stallday.co.uk/markets/camden-market/on/2027-03-23 ; https://stallday.co.uk/markets/seven-dials-market/on/2027-03-27 . Five named venues, no new standalone identity asserted. Hawley Wharf stays grouped with Camden estate; Seven Dials food hall retains scope distinction. Generated trader/session cards do not independently confirm dated openings. No trader data copied.

Current vintage directory https://stallday.co.uk/vintage-markets surfaces Chiswick Car Boot 7 Mar, Adams 2027 annual dates and standing antique markets, all previously investigated. Chiswick's existing schedule and prior organiser evidence retained; no new counted dates. No exhaustive vintage category extraction or March denominator. Existing licensing/access cautions from sections 76/112/124 apply. P retained; no increment.

## 137. Matrix-first: What's Going On March 2027 (1 December 2026)

Direct month route https://whatsgoingon.london/browse/events/march shows 2,256 events and category counts including 10 Markets. This is a March-specific displayed count, not deduplicated identities. Followed public Markets category link /browse/events/march?category=markets but retrieval was restricted. No bypass. Global markets category and Southwark craft subset checked; stale indexed flea category does not reliably establish March membership.

| Identity | Disposition / evidence |
|---|---|
| Crown & Greyhound Dulwich Boutique Wedding Fair | 21 Mar 11–14, 73 Dulwich Village SE21 7BJ; already counted crown-greyhound-wedding-fair. https://whatsgoingon.london/browse/events/craft-market/southwark ; organiser LK Wedding Fayres https://www.eventbrite.co.uk/e/crown-greyhound-dulwich-boutique-wedding-fair-tickets-2004356945580 confirms date and hours. Comparator says free; exact booking tariff remains to check. |
| Venue 28 Boutique Wedding Fair | 14 Mar 11–14, Beckenham; existing venue28-wedding-fair. https://whatsgoingon.london/browse/events/markets/bromley ; https://www.eventbrite.co.uk/e/wedding-fair-venue-28-beckenham-tickets-1993659286594 confirms date and times; venue https://www.venue28.com/ corroborates location. |
| Walthamstow, Islington, Twickenham and Bloomsbury Lunch | Four existing LFM identities; indexed individual cards mention March as related heading, not proof of exact March membership. Reuse prior primary rules. |
| Loraine Estate Farmers' Market | Resident-restricted, excluded as before. |
| Calthorpe's Flea Market | Existing standing identity; indexed January card has March heading, not individually verified March date. |

Two directly located March fair titles already counted; six other targeted identity leads dispositioned. Not a 10/10 March inventory; category restriction remains. P retained, no new counts.

## 138. Matrix-first: The LDN Directory March 2027 (1 December 2026)

Direct https://theldndirectory.com/ shows 74 live events and zero free this month; featured event remains loading in retrieved text. These are site-wide counts, not March counts. Targeted domain-restricted March searches did not return a month-specific inventory. Prior ten-title crosswalk in sections 114/126 retained, no March dates extrapolated. Dynamic filter results not accessible; N retained. Explicit targeted second-pass investigation, not complete extraction; no new count.

## 139. Matrix-first: On In London March 2027 (1 December 2026)

Direct aggregator https://www.oninlondon.com/events/markets lists 19 upcoming cards dated 2–6 December, all already mapped in section 115. https://www.oninlondon.com/events/festivals shows 15 cards, one dated March (Wine Tribe), and https://www.oninlondon.com/events/family shows 58 cards, one dated March (Independent Schools Show). Other cards not a March denominator; no claim of all-category pagination. Separate editorial domain https://onin.london/ indexed Handel Hallelujah House and Brick Lane Music Hall pantomime already tracked. Distinguish editorial and aggregator provenance.

| Ledger key | New core identity | Borough | Venue | Date / time | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| independent-schools-show-spring | Independent Schools Show Spring | Westminster | RHS Lindley Hall, Elverton Street SW1P 2QW | 4 Mar 09:15–15:30 | 1 | Free registration advertised by organiser; verify ticket tiers | https://schoolsshow.co.uk/ ; https://www.eventbrite.co.uk/e/independent-schools-show-spring-2027-tickets-1991777179160 |
| wine-tribe-africa-centre | Wine Tribe Festival: African Wine Exhibition | Southwark | The Africa Centre, 66 Great Suffolk Street SE1 0BL | 27 Mar 12–18 | 1 | Ticketed; price and age conditions not independently verified | https://www.eventbrite.co.uk/e/wine-tribe-festival-african-wine-exhibition-palm-wine-by-manya-etc-tickets-1993791254313 |

Independent Schools Show is explicitly a public parent-facing consumer exhibition, not a professional education conference. Organiser site gives Lindley Hall; ticket listing uses combined Royal Horticultural Halls venue name and Vincent Square address, check entrance before release. Wine Tribe organiser Manya confirms date, times, venue and public exhibition; linked Hall Party and wine tastings are related sessions, not additional core identities/days. Both absent from prior counted ledger and unchanged annual/catalogue blobs in section 91. Two new core dated identities and two programme days. P retained.

## 140. Matrix-first: AskGreaterLondon March 2027 (1 December 2026)

Direct https://www.askgreaterlondon.co.uk/events timed out. Targeted domain-restricted March searches returned no reliable in-scope dated March cards. Prior section 128's geographic classification and API access issues remain; not re-tested all API endpoints in this batch. No March denominator, no assertion of zero events. N retained; no new count.

## 141. Matrix-first: OnToday Greater London March 2027 (1 December 2026)

Reopened https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 . Page one exposes Next Page; searched both retrieved texts for March 2027, no matching date text. Targeted domain searches likewise did not expose an unambiguous March event in this batch. Prior standing-series and January/February identity dispositions in sections 117/129 retained. No all-category inventory, no inference from other months; N retained. No new count.

## 142. Matrix-first: In London Today March 2027 (1 December 2026) — milestone

Direct homepage https://www.inlondontoday.com/ remains a 1 December daily snapshot with Christmas/New Year links. Targeted indexed March results expose carryover exhibitions; not a March-wide event calendar.

| Exhibition | Dates / disposition |
|---|---|
| Multiplied Wonders: Italian Renaissance Woodcuts | 8 Oct 2026–21 Mar 2027, British Museum, Camden. Comparator https://www.inlondontoday.com/event/8F2ECA/multiplied-wonders-italian-renaissance-woodcuts-the-british-museum ; research partner https://www.cini.it/en/eventi/multiplied-wonders-italian-renaissance-woodcuts/ confirms run. Free per comparator, individual museum access pending. |
| Earthly Paradise: Radical Living in the UK | William Morris Gallery, Waltham Forest, through 28 Mar 2027 confirmed https://wmgallery.org.uk/event/earthly-paradise/ ; borough newsletter https://content.govdelivery.com/accounts/UKWALTHAM/bulletins/411d746 gives 3 Oct 2026 start. Comparator https://www.inlondontoday.com/event/D2D695/earthly-paradise-radical-living-in-the-uk-william-morris-gallery . |
| Nan Goldin | Existing primary-confirmed run to 14 Mar, no duplicate. |
| Peggy Guggenheim | Existing comparator candidate to 14 Mar, primary date not newly verified. |

Two separately tracked exhibition runs enriched; no core count. March N advances to P on dated carryover evidence.

### March parallel-batch checkpoint

All seven remaining March cells now have explicit targeted second-pass investigation records. January 13/13, February 13/13, March 13/13; 39/156 (25%) second-pass investigations, 117 remaining. First-pass 156/156, cumulative status 84 P, 24 R, 48 N, 0 C (In London Today March N to P; other statuses retained). Two newly counted dated core identities and two published programme days; cumulative 300 missing core identities (157 standing, 143 dated), 554 published missing programme days. Both wedding fairs already counted, not additions. These seven batched targeted investigations are not seven exhaustive reconciliations; Stallday restricted inventory, What's Going On category restriction, LDN dynamic cards, AskGreaterLondon timeout, OnToday rolling inventory and extended-session evidence remain explicit blockers. No production edits, application tests or deployment. Next: April second pass, starting with Antiques Fair Map and London Farmers' Markets; batch independent source investigations where feasible.

## 143–144. Matrix-first: April Antiques Fair Map and London Farmers' Markets (1 December 2026)

Batched targeted second pass across all 13 sources (sections 143–155); depth varies by source access. No exhaustive monthly crawl or autonomous agents claimed. The current Antiques Fair Map https://antiquesfairmap.co.uk/area/london/ lists the same ten identities; generic unconfirmed status retained. Current LFM https://www.lfm.org.uk/markets-home/ confirms 19 active identities. Reuse prior identity mappings in sections 119/131; 29 references, 28 unique identities.

| Antiques Fair Map series | April disposition |
|---|---|
| Wimbledon Homes & Antiques Fair | 4 Apr, 09:30–14:00, already counted; https://sentry.sunburyantiques.com/wimbledon/ |
| Crook Log Antique & Collectors Fair | No April in published four-date schedule |
| Hackney Flea Market | 3–4 Apr, existing; current Visit London corroborates organiser programme, https://hackneyfleamarket.com/ |
| Giant London Flea | No April edition established from earlier published Jan–Mar schedule |
| Big South London Flea | 10 Apr, existing prior organiser programme; session/admission refresh pending |
| Peckham Salvage Yard | 11 Apr, existing prior organiser programme; session/admission refresh pending |
| Walthamstow Flea Market | No April in previously recorded July/October schedule |
| Marylebone Farmers' Market | Sundays 4, 11, 18, 25 projected |
| Greenwich Market | 30 projected daily openings, normal 10–17:30; exceptions not independently checked |
| Old Spitalfields Thursday Antiques | Thursdays 1, 8, 15, 22, 29 projected, 08–17 |

LFM April projections: Saturday 3,10,17,24 (9 series, 36); Sunday 4,11,18,25 (7 series, 28); Wednesday 7,14,21,28 (2 series, 8); Thursday 1,8,15,22,29 (2 series, 10): 82 expected occurrences, not individually published dates. Both cells retain R, no new count.

## 145. Matrix-first: Roam LDN April 2027

English older snapshot https://roamldn.com/events/april/ reports 385 total; Spanish page https://roamldn.com/es/eventos/abril/ dated 1 Dec reports 535 total / 110 markets, versus prior 534/110. Recomputed 97 title strings from sections 42–45; Spanish and English indexed monthly excerpts additionally name Victoria Park Market and Walthamstow Farmers' Market. Both already missing-ledger identities. No other new title assumed from rolling directory.

| # | Comparator title | Canonical key | Disposition |
|---:|---|---|---|
| 1 | Acton Market | acton-general | Existing missing ledger |
| 2 | Alfies Antiques Market | alfies | Existing missing ledger |
| 3 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 4 | East Street Market | east-street | Existing missing ledger |
| 5 | Enfield Market | enfield | Existing missing ledger |
| 6 | Exmouth Market | exmouth | Existing missing ledger |
| 7 | Greenwich Market | greenwich | Existing missing ledger |
| 8 | Pilgrim’s Way Market | pilgrims-way | Existing missing ledger |
| 9 | Portobello Road Market | portobello-road | Existing missing ledger |
| 10 | Queen’s Market | queens-market | Existing missing ledger |
| 11 | Queen’s Square Market | queens-square | Existing missing ledger |
| 12 | Rupert Street Market | rupert-street | Existing missing ledger |
| 13 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 14 | Shepherd's Bush Market | shepherds-bush | Existing missing ledger |
| 15 | Westminster Bridge Lunch Farmers' Market | LFM-Westminster-Bridge-Lunch | Existing missing ledger |
| 16 | Whitechapel Market | whitechapel | Existing missing ledger |
| 17 | Whitecross Street Market | whitecross | Existing missing ledger |
| 18 | Wood Street Indoor Market | wood-street-indoor | Existing missing ledger |
| 19 | Marylebone Farmers' Market | LFM-Marylebone | Existing missing ledger |
| 20 | Myddleton Road Market | myddleton-road | Existing missing ledger |
| 21 | Petticoat Lane Market | petticoat-lane | Existing missing ledger |
| 22 | Queen’s Sunday Market | queens-sunday | Existing missing ledger |
| 23 | Queens Park Farmers' Market | LFM-Queens-Park | Existing missing ledger |
| 24 | Bromley Charter Market | bromley-charter | Existing missing ledger |
| 25 | Grand Designs Live | grand-designs-live | Existing consumer exhibition; market category mismatch |
| 26 | Beresford Square Market | beresford-square | Existing missing ledger |
| 27 | Berwick Street Market | berwick-street | Existing missing ledger |
| 28 | Bloomsbury Lunch Farmers' Market | LFM-Bloomsbury-Lunch | Existing missing ledger |
| 29 | Borough Market | borough-market | Existing missing ledger |
| 30 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 31 | Camden Market | camden-market | Existing missing ledger |
| 32 | Catford Market | catford | Existing missing ledger |
| 33 | Chapel Market | chapel | Existing missing ledger |
| 34 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 35 | Nag’s Head Indoor Market | nags-head-indoor | Existing missing ledger |
| 36 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 37 | Petticoat Lane Street Food, Wentworth Street | petticoat-lane-food | Existing missing ledger |
| 38 | Ridley Road Market | ridley-road | Existing missing ledger |
| 39 | Roman Road Market | roman-road | Existing missing ledger |
| 40 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 41 | Spitalfields Thursday Antiques Market | spitalfields-antiques | Existing missing ledger |
| 42 | Stratford Indoor Market | stratford-indoor | Existing missing ledger |
| 43 | Stratford Outdoor Market | stratford-outdoor | Existing missing ledger |
| 44 | Street Food Market at St James’s Piccadilly | st-james-street-food | Existing missing ledger |
| 45 | Strutton Ground Market | strutton-ground | Existing missing ledger |
| 46 | Surrey Street Market | surrey-street | Existing missing ledger |
| 47 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 48 | The Blue Market | blue-market | Existing missing ledger |
| 49 | The Grove Market | the-grove | Existing missing ledger |
| 50 | The Mall Wood Green Market Hall | HOLD | Held |
| 51 | Walthamstow Market | walthamstow-traditional | Existing missing ledger |
| 52 | Maida Hill Market | maida-hill | Existing missing ledger |
| 53 | Maltby Street Market | maltby-street | Existing missing ledger |
| 54 | Archway Market | archway | Existing missing ledger |
| 55 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 56 | Broadway Market | broadway-hackney | Existing missing ledger |
| 57 | Brockley Market | brockley | Existing missing ledger |
| 58 | Camden Passage Market | camden-passage | Existing missing ledger |
| 59 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 60 | Lloyd Park Saturday Market | lloyd-park | Existing missing ledger |
| 61 | Lymington Avenue Market | HOLD | Held |
| 62 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 63 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 64 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 65 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 66 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 67 | Tufnell Park Market | tufnell-park | Existing missing ledger |
| 68 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 69 | West Green Market | west-green | Existing missing ledger |
| 70 | West Hampstead Farmers' Market | LFM-West-Hampstead | Existing missing ledger |
| 71 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 72 | Woodgrange Market | woodgrange | Existing missing ledger |
| 73 | Alexandra Palace Farmers’ Market | alexandra-palace-farmers | Existing missing ledger |
| 74 | Blackheath Farmers' Market | LFM-Blackheath | Existing missing ledger |
| 75 | Brick Lane Market | brick-lane-street | Existing missing ledger |
| 76 | Chatsworth Road Market | chatsworth-road | Existing missing ledger |
| 77 | Columbia Road Flower Market | columbia-road-flower | Existing missing ledger |
| 78 | Ridley Road Sunday Collective | ridley-road-sunday | Existing missing ledger |
| 79 | Stroud Green Market | stroud-green | Existing missing ledger |
| 80 | Barking Market | barking | Existing missing ledger |
| 81 | Church Street Market | church-street | Existing missing ledger |
| 82 | Holcombe Market | HOLD | Held |
| 83 | Watney Market | watney | Existing missing ledger |
| 84 | Portobello Road Antiques Market | portobello-road | Alias/subformat |
| 85 | South Kensington Farmers' Market | LFM-South-Kensington | Existing missing ledger |
| 86 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 87 | Stoke Newington Farmers' Market | stoke-newington-farmers | Existing missing ledger |
| 88 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 89 | Horniman Market | horniman | Existing missing ledger |
| 90 | Islington Farmers' Market | LFM-Islington | Existing missing ledger |
| 91 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 92 | Telegraph Hill Market | telegraph-hill | Existing missing ledger |
| 93 | Lewisham Market | lewisham | Existing missing ledger |
| 94 | Lower Marsh Market | lower-marsh | Existing missing ledger |
| 95 | Fulham Farmers' Market | fulham-farmers | Existing missing ledger |
| 96 | Hoxton Street Market | hoxton-street | Existing missing ledger |
| 97 | Food and Farmers Market at Beckenham Place Park | beckenham-place | Existing missing ledger |
| 98 | Victoria Park Market | victoria-park | Existing missing ledger |
| 99 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |

Counts: {"Existing missing ledger":94,"Existing consumer exhibition; market category mismatch":1,"Held":3,"Alias/subformat":1}. All 99 mapped to existing identity, existing alias/subformat, hold or existing consumer exhibition. 11 arithmetic difference vs 110 headline, not eleven proven missing unique markets. No new core count; P retained. Vaisakhi already counted 17 Apr; Grand Designs Live 30 Apr–3 May one cross-month identity.

## 146. Matrix-first: London Travel Geek April 2027

https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-april/ eight main guide sections examined at scope level. Easter school holiday theme, Boat Race 11 Apr, Marathon 24–25 Apr and FA Cup semi-finals are not new core markets (sports retained separately; comparator timings not independently reverified). Vaisakhi 17 Apr, Ideal Home Show 2–11 Apr and Grand Designs Live 30 Apr–3 May already in ledger or production. O2 concert programme extended, individual performances not reconciled. Exhibition leads: Rembrandt 9 Apr–19 Sep (Royal Academy, comparator-only dates), Characters of Fashion 15 Apr–29 Aug (already venue-confirmed section 84), Ink 22 Apr–30 Aug (Tate primary dates not independently verified this pass). No full evening-pick or major-events crosswalk; P retained.

## 147. Matrix-first: Visit London April 2027

https://www.visitlondon.com/things-to-do/london-by-month/april dated 27 Oct. Targeted review of main highlights and 11-item guide, not every linked programme. Hackney Flea 3–4 Apr already counted. Boat Race and Marathon separate sporting scope; Amadeus, Death Note, Monet and seasonal rooftop cinema extended leads; Warner Bros studio outside London. Brick Lane Jazz Festival 22–25 Apr reconfirmed by https://www.bricklanejazzfestival.com/ and venue https://www.trumanbrewery.com/web/upcoming-events.pl?wtID=2681 ; existing extended music lead, no core increment. Roundhouse Three Sixty still TBC; older Roundhouse programme not evidence for 2027. Tulip Festival date discrepancy remains held (section 86). River Walk Market dates TBC in guide; operator https://www.kmpresents.co.uk/the-riverwalk-market confirms summer Sunday format, but no 2027 restart verified. Do not project April Sundays. P retained.

## 148. Matrix-first: Time Out April 2027

Dedicated April guide https://www.timeout.com/london/london-events-in-april inaccessible in retrieval. Targeted indexed 2027 results include Olivia Rodrigo O2 dates (extended concerts) and Candlelight Club ticket offer on 24 Apr (routine recurring nightlife, not core fair); no new core identity. Existing standing markets and car-boot crosswalks in sections 123/135 retained, including already-counted Classic Car Boot 24–25 Apr. No full April source inventory; P retained.

## 149. Matrix-first: Stallday April 2027

Targeted search exposed Camden Market 24 Apr card https://stallday.co.uk/markets/camden-market/on/2027-04-24 ; existing Camden estate, generated session not independent primary date evidence. Vintage directory https://stallday.co.uk/vintage-markets exposes Wembley Park Antiques & Vintage Market 4 Apr, already counted; independently reconfirmed https://wembleyantiquesmarket.com/ and estate https://wembleypark.com/whats-on/wembley-park-antiques-vintage-market/ . River Walk seasonal lead https://stallday.co.uk/markets/river-walk-market held as above. No bulk trader data copied, no full monthly extraction. P retained.

## 150. Matrix-first: What's Going On April 2027

Current month route https://whatsgoingon.london/browse/events/april reports two Markets category listings in retrieved snapshot; clicking public filtered link https://whatsgoingon.london/browse/events/april?category=markets restricted. Targeted individual results: National Wedding Show 10 Apr card https://whatsgoingon.london/events/s/83305691 already counted 10–11 Apr, franchise shows professional scope, Host Planet Roadshow professional, recurring Bloomsbury and Walthamstow related-month headings not confirmed individual April sessions. Direct London Gaming Market dated card https://whatsgoingon.london/events/s/1d57cbfa leads to one new verified core identity:

| Ledger key | Identity | Borough | Venue | Published date | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| london-gaming-market | London Gaming Market | Camden | Royal National Hotel, Bloomsbury | 18 Apr 10:30–16:30 | 1 | £9 advance entry 10:30; £7 at 12:00 or 13:30; £5 at 15:00, fees apply online; under 16 free after 15:00 when accompanied, under 5 free any time | https://www.londongamingmarket.com/faqs/ ; https://www.londongamingmarket.com/news/the-london-gaming-market-return-on-18th-april-2027/ |

Distinct from existing London Games Festival 12–19 Apr (parent multi-venue programme); no affiliation assumed. Independent Replay Events market, public specialist consumer fair. No prior matching title/ledger key. Before release recheck annual/catalogue baseline and physical venue details. One new identity/day. P retained.

## 151. Matrix-first: The LDN Directory April 2027

https://theldndirectory.com/ still displays 74 live events and loading featured event. Targeted April domain search no dated inventory. No dynamic filter extraction; retain N and previous crosswalk, no new count.

## 152. Matrix-first: On In London April 2027

https://www.oninlondon.com/events/festivals current list contains one visible April-dated festival-labelled card, Star Wars Weekender starting 29 Apr. Official ticket partner https://www.disneytickets.co.uk/star-wars-weekender-concert-tickets and orchestra https://www.lso.co.uk/whats-on/?location=royal-albert-hall confirm 29 Apr–2 May at Royal Albert Hall, six film-with-orchestra screenings. Separate extended entertainment programme, not consumer market, no core count. Other listed festivals December/March/May. No all-category April inventory; P retained.

## 153. Matrix-first: AskGreaterLondon April 2027

https://www.askgreaterlondon.co.uk/events timed out. Indexed https://askgreaterlondon.co.uk/events/901519 describes 23 Apr professional leadership course in Northfleet, Kent; out of geographic and public scope, weekday/date discrepancies in other sessions not imported. No in-scope month inventory, API not re-tested, N retained.

## 154. Matrix-first: OnToday Greater London April 2027

Retrieved both pages https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 ; neither text exposes April 2027 date. Targeted search did not yield reliable dated core lead. Prior recurring identity crosswalk retained, no claim of full all-category April inventory. N retained.

## 155. Matrix-first: In London Today April 2027

Homepage https://www.inlondontoday.com/ is daily 1 Dec snapshot. Indexed map results contain carryover exhibitions, not complete April inventory. https://www.inlondontoday.com/?event=M8PHH2 and https://inlondontoday.com/?event=FAF30F lead to Queen Elizabeth II: Her Life in Style, existing run now verified 10 Apr 2026–18 Apr 2027 via https://www.rct.uk/queen-elizabeth-ii-centenary . https://inlondontoday.com/?event=66FEAB references Where We Grow: nature, nurture & childhood, new separate exhibition 17 Nov 2026–18 Apr 2027 verified https://foundlingmuseum.org.uk/event/where-we-grow/ . Light and Magic photography exhibition is not assumed an April carryover: Tate shop exhibition poster gives end 21 Feb 2027 https://shop.tate.org.uk/light-and-magic-the-birth-of-art-photography-exhibition-poster/353063.html . No core increment. N advances to P on verified exhibition evidence.

### April parallel-batch checkpoint

All 13 April cells have targeted second-pass records, not exhaustive reconciliations. January–April 13/13 each, 52/156 (33.3%), remaining 104. Initial discovery 156/156; cumulative 85 P, 24 R, 47 N, 0 C (In London Today April advances N to P). One new dated core identity, one published programme day: 301 missing core identities (157 standing, 144 dated), 555 published missing programme days, subject to production baseline recheck. Roam 99/110 observed titles, 11 arithmetic difference; restricted/dynamic inventories, unverified market dates, linked guides and extended session data remain. No production edits or application tests. Next: May batch, all 13 sources.

## 156–157. Matrix-first: May Antiques Fair Map and London Farmers' Markets (1 December 2026)

Targeted batch, not exhaustive monthly extraction. Reopened https://antiquesfairmap.co.uk/area/london/ (10 entries) and https://www.lfm.org.uk/markets-home/ (19 entries). Reuse 28 distinct identity crosswalk (one shared Marylebone identity). No changed directory identity observed.

| Antiques Fair Map identity | May disposition using prior published programme |
|---|---|
| Wimbledon Homes & Antiques Fair | 2 May, existing ledger; see earlier organiser checks |
| Crook Log Antique & Collectors Fair | 9 May, existing ledger |
| Hackney Flea Market | Recheck detailed May programme; no new date counted |
| Giant London Flea | No May edition established in reviewed evidence |
| Big South London Flea | No May edition established in reviewed evidence |
| Peckham Salvage Yard | No May edition established in reviewed evidence |
| Walthamstow Flea Market | Previously recorded July/October editions; May not independently established |
| Marylebone Farmers' Market | Projected Sundays 2,9,16,23,30 |
| Greenwich Market | 31 projected daily openings; exceptions not checked |
| Old Spitalfields Thursday Antiques | Projected Thursdays 6,13,20,27 |

LFM rule projections: 5 Saturdays × 9 identities = 45; 5 Sundays × 7 = 35; 4 Wednesdays × 2 = 8; 4 Thursdays × 2 = 8; total 96 projected occurrences, not published individually confirmed sessions. Bank-holiday and other exceptions pending. Both R retained; no new counts.

## 158. Matrix-first: Roam LDN May 2027

Spanish rendered page https://roamldn.com/es/eventos/mayo/ gives 481 total / 109 markets, updated 28 November; prior English index 353/108. Recomputed 81 titles from sections 46–48; indexed May excerpts explicitly add Woodgrange Market and Wood Street Indoor Market, both known identities. Rendered page lacks recurring cards, so indexed title evidence is distinct from live inventory. No other addition inferred from the rolling market directory.

| # | Comparator title | Canonical key | Disposition |
|---:|---|---|---|
| 1 | Acton Market | acton-general | Existing missing ledger |
| 2 | Berwick Street Market | berwick-street | Existing missing ledger |
| 3 | Borough Market | borough-market | Existing missing ledger |
| 4 | Grand Designs Live | grand-designs-live | Existing consumer exhibition; market category mismatch |
| 5 | Victoria Park Market | victoria-park | Existing missing ledger |
| 6 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |
| 7 | Swiss Cottage Farmers' Market | LFM-Swiss-Cottage | Existing missing ledger |
| 8 | Brockley Market | brockley | Existing missing ledger |
| 9 | Beresford Square Market | beresford-square | Existing missing ledger |
| 10 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 11 | Broadway Market | broadway-hackney | Existing missing ledger |
| 12 | Bromley Charter Market | bromley-charter | Existing missing ledger |
| 13 | Camden Market | camden-market | Existing missing ledger |
| 14 | Camden Passage Market | camden-passage | Existing missing ledger |
| 15 | Catford Market | catford | Existing missing ledger |
| 16 | Chapel Market | chapel | Existing missing ledger |
| 17 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 18 | Church Street Market | church-street | Existing missing ledger |
| 19 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 20 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 21 | Deptford Market | deptford | Existing missing ledger |
| 22 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 23 | East Street Market | east-street | Existing missing ledger |
| 24 | Enfield Market | enfield | Existing missing ledger |
| 25 | Fulham Farmers' Market | fulham-farmers | Existing missing ledger |
| 26 | Lloyd Park Saturday Market | lloyd-park | Existing missing ledger |
| 27 | Lymington Avenue Market | HOLD | Held |
| 28 | Maida Hill Market | maida-hill | Existing missing ledger |
| 29 | Maltby Street Market | maltby-street | Existing missing ledger |
| 30 | Nag's Head Indoor Market | nags-head-indoor | Existing missing ledger |
| 31 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 32 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 33 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 34 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 35 | Pilgrim's Way Market | pilgrims-way | Existing missing ledger |
| 36 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 37 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 38 | Portobello Road Antiques Market | portobello-road | Alias/subformat |
| 39 | Portobello Road Market | portobello-road | Existing missing ledger |
| 40 | Queen's Market | queens-market | Existing missing ledger |
| 41 | Queen's Square Market | queens-square | Existing missing ledger |
| 42 | Ridley Road Market | ridley-road | Existing missing ledger |
| 43 | Roman Road Market | roman-road | Existing missing ledger |
| 44 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 45 | Romford Market | romford | Existing missing ledger |
| 46 | Rupert Street Market | rupert-street | Existing missing ledger |
| 47 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 48 | Shepherd's Bush Market | shepherds-bush | Existing missing ledger |
| 49 | South Kensington Farmers' Market | LFM-South-Kensington | Existing missing ledger |
| 50 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 51 | Stoke Newington Farmers' Market | stoke-newington-farmers | Existing missing ledger |
| 52 | Stratford Indoor Market | stratford-indoor | Existing missing ledger |
| 53 | Stratford Outdoor Market | stratford-outdoor | Existing missing ledger |
| 54 | Surrey Street Market | surrey-street | Existing missing ledger |
| 55 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 56 | Telegraph Hill Market | telegraph-hill | Existing missing ledger |
| 57 | The Blue Market | blue-market | Existing missing ledger |
| 58 | The Grove Market | the-grove | Existing missing ledger |
| 59 | The Mall Wood Green Market Hall | HOLD | Held |
| 60 | Tufnell Park Market | tufnell-park | Existing missing ledger |
| 61 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 62 | Walthamstow Market | walthamstow-traditional | Existing missing ledger |
| 63 | Watney Market | watney | Existing missing ledger |
| 64 | High Street Kensington Farmers' Market | LFM-High-Street-Kensington | Existing missing ledger |
| 65 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 66 | Horniman Market | horniman | Existing missing ledger |
| 67 | Marylebone Farmers' Market | LFM-Marylebone | Existing missing ledger |
| 68 | Myddleton Road Market | myddleton-road | Existing missing ledger |
| 69 | Petticoat Lane Market | petticoat-lane | Existing missing ledger |
| 70 | Queen's Sunday Market | queens-sunday | Existing missing ledger |
| 71 | Queens Park Farmers' Market | LFM-Queens-Park | Existing missing ledger |
| 72 | Ridley Road Sunday Collective | ridley-road-sunday | Existing missing ledger |
| 73 | Stroud Green Market | stroud-green | Existing missing ledger |
| 74 | Alfies Antiques Market | alfies | Existing missing ledger |
| 75 | Archway Market | archway | Existing missing ledger |
| 76 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 77 | Barking Market | barking | Existing missing ledger |
| 78 | Kelland Road Market | kelland-road | Existing missing ledger |
| 79 | Whitechapel Market | whitechapel | Existing missing ledger |
| 80 | West Green Market | west-green | Existing missing ledger |
| 81 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 82 | Woodgrange Market | woodgrange | Existing missing ledger |
| 83 | Wood Street Indoor Market | wood-street-indoor | Existing missing ledger |

83 observed title strings, 26 arithmetic difference against 109 headline listings. Not a verified unique-identity denominator. All 83 crosswalked, including aliases and existing holds. P retained. Grand Designs Live and Eid on the Square already counted. Dulwich Festival is a previously recorded lead, now promoted into counted missing ledger after refreshed primary evidence. Organiser's homepage still refers to 2026; use specifically updated Artists' Open House page.

| Ledger key | Identity | Borough | Venue | Published dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| dulwich-festival | Dulwich Festival | Southwark and surrounding locations; exact venue list pending | Multi-venue | 7–16 May 2027 | 10 | Individual event prices pending | https://dulwichfestival.co.uk/artists-open-house/ |

Organiser explicitly identifies four open-house dates, 8–9 and 15–16 May, 11–18. These are child programme days within the ten-day festival envelope, not four additional days. Full venue and fair listings pending. Comparator https://roamldn.com/events/dulwich-festival/ corroborates. London Craft Week 10–16 May appears in Visit London but organiser's homepage https://londoncraftweek.com/ does not establish dates in retrieved evidence; keep provisional. Future Icons Selects already counted separately.

## 159. Matrix-first: London Travel Geek May 2027

Dedicated https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-may/ inaccessible. Alternative https://www.londontravelgeek.co.uk/articles/london-music-festivals-2027/ identifies GALA 28–30 May, Field Day 29 May, Cross the Tracks 30 May and City Splash 31 May; extended music stream, no core increments or individual ticket verification. Conventions guide https://www.londontravelgeek.co.uk/articles/exhibitions-conventions-london/ identifies Ceramic Art London 6–9 May, existing counted entry (public vs preview distinction retained). No full May headline or evening panel extraction. P retained.

## 160. Matrix-first: Visit London May 2027

https://www.visitlondon.com/things-to-do/london-by-month/may dated 6 November. Targeted review of main recommendations and bank holiday themes, not a full linked-guide inventory. Chelsea Flower Show, Affordable Art Fair Hampstead, Grand Designs Live and Firsts rare book fair previously counted or present in production. Firsts organiser https://www.firstslondon.com/about/general-information reconfirms 20–23 May. London Craft Week held as above; Lord Mayor's balloon regatta and Open Air Theatre TBC in guide. Warner Bros tour outside Greater London; Traitors extended theatre, GALA and Cross the Tracks extended music. Half-term 31 May–4 June calendar theme rather than standalone event.

Supplemental community fair search reconfirmed Richmond May Fair 8 May https://www.richmondmayfair.co.uk/ (already counted with craft fair), Wimbledon Art Fair 13–16 May https://www.wimbledonartfair.com/ (already counted), and uncovered a previously uncounted benchmark lead:

| Ledger key | Identity | Borough | Venue | Published date | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| danish-fair-st-katharines | Danish Fair | Camden | Danish Church, 4 St Katharine's Precinct NW1 4HH | 22 May 2027 | 1 | Price and general opening hours pending | https://www.danskekirke.org/en/cultural-house/danish-fair |

Organiser confirms date, public market stalls, handicrafts, antiques, food and family activities. Raffle draw at 16:30 does not establish general closing time. Historic England https://historicengland.org.uk/listing/the-list/list-entry/1245872 confirms borough. Supplemental primary discovery, not demonstrated direct Visit London membership. Previously in broader benchmark, not counted parity ledger. P retained.

## 161. Matrix-first: Time Out London May 2027

Dedicated https://www.timeout.com/london/london-events-in-may inaccessible. Targeted current articles https://www.timeout.com/london/news/field-day-2027-headliners-fakemink-overmono-tickets-prices-112426 and https://www.timeout.com/london/news/loyle-carner-cross-the-tracks-2027-tickets-prices-guide-112426 confirm comparator leads 29 and 30 May; extended music, not newly counted core events. Reuse previously recorded standing market identities, no fresh complete market-session crosswalk. P retained.

## 162. Matrix-first: Stallday May 2027

https://stallday.co.uk/vintage-markets retrieved; targeted May records include Decorative Antiques & Textiles Fair 11–16 May (already scheduled in production) and Adams annual schedule (existing). Recurring market cards not independently verified dated occurrences. No full May denominator, no roster copied. P retained.

## 163. Matrix-first: What's Going On May 2027

https://whatsgoingon.london/browse/events/may returned old crawl with all category counts zero. Snapshot is not proof no May events exist. Targeted domain-restricted fair searches did not expose new reliably dated entries. Prior crosswalk reused, no invented session dates. P retained from first pass; current evidence limitation recorded.

## 164. Matrix-first: The LDN Directory May 2027

https://theldndirectory.com/ shows 74 site-wide events, zero free this month and loading featured event. No month-specific card inventory extracted. No new dates from targeted query. N retained.

## 165. Matrix-first: On In London May 2027

https://www.oninlondon.com/events/festivals exposes Incineration Festival 8 May, organiser https://incinerationfest.com/faq and venue https://www.roundhouse.org.uk/whats-on/incineration-festival-2027/ independently confirm five Camden venues, one wristband, one-day music festival. Separate extended programme, not core market; exact ticket tariff pending. Other category and editorial inventories not exhaustively reviewed. P retained.

## 166. Matrix-first: AskGreaterLondon May 2027

Indexed https://www.askgreaterlondon.co.uk/events shows December current-day cards, including previously crosswalked Smithfield, Apple Market, Jubilee Market and South Harrow. Direct retrieval times out. No reliable May-specific inventory surfaced. Prior geographic and API limitations retained; API not re-tested. N retained.

## 167. Matrix-first: OnToday Greater London May 2027

Both https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 retrieved and searched for May 2027; no matching date text. No all-category monthly inventory. N retained.

## 168. Matrix-first: In London Today May 2027

Homepage https://www.inlondontoday.com/ remains December daily guide, but several exhibition records explicitly extend into May. Two primary checks:
- Arcadia by John Akomfrah, Natural History Museum, free, until 3 May 2027, https://www.nhm.ac.uk/visit/exhibitions/arcadia.html . Start date not verified here.
- Constantinople to Istanbul: One City, Two Empires, V&A South Kensington, existing candidate now primary-confirmed closing 9 May; weekday £25 / weekend £27, https://www.vam.ac.uk/exhibitions/constantinople-to-istanbul-one-city-two-empires . Opening date remains comparator-reported.
Julio Le Parc through 3 May and Beyond the Streets through 5 May existing comparator leads; no new primary check. Exhibition stream only; N advances to P based on primary carryover evidence.

### May batch checkpoint

65/156 second-pass investigations recorded (41.7%), January–May all 13 each; 91 remaining. Initial discovery 156/156, cumulative 86 P, 24 R, 46 N, 0 C. Two newly counted core dated identities, 11 published programme days: 303 missing core identities (157 standing, 146 dated), 566 published missing programme days. Rechecked production annual and catalogue blob SHAs 53537f658d4518c32e303b178018358bdf6f0e7e and f64a4cbb62917984936c2e5a95540100c288a1fd; neither includes Dulwich Festival, Danish Fair or previous batch's London Gaming Market. No production edits, application tests or deployment. Batch depth varies; no claim of full reconciliation or autonomous parallel agents. Roam 83/109 observed titles; source denominator gap remains. Next: June, all 13 comparators.

## 169–170. Matrix-first: June Antiques Fair Map and London Farmers' Markets (1 December 2026)

Targeted batch across 13 sources, not exhaustive source-month reconciliation. https://antiquesfairmap.co.uk/area/london/ and https://www.lfm.org.uk/markets-home/ retain ten and nineteen entries respectively, 28 distinct identities after Marylebone overlap. Reuse identity crosswalks from sections 119/131/143.

| Identity | June disposition |
|---|---|
| Wimbledon Homes & Antiques Fair | 20 Jun 09:30–14, existing annual programme |
| Crook Log | No June in four-date programme |
| Hackney Flea Market | 12–13 Jun 10–17, reconfirmed https://hackneyfleamarket.com/ |
| Giant London Flea | No June date established |
| Big South London Flea | No June date established in previously recorded programme |
| Peckham Salvage Yard | No June date established in previously recorded programme |
| Walthamstow Flea | Previously recorded July/October; no June date established |
| Marylebone Farmers' Market | Sundays 6,13,20,27 projected |
| Greenwich Market | 30 projected daily openings, exceptions pending |
| Old Spitalfields Thursday Antiques | 3,10,17,24 projected; operator hours 08–17 |

Same operator also reconfirms Drumsheds Spring Flea 6 Jun 10–16 and Under The Flyover Flea 19 Jun 10–17, both previously counted section 91. No duplicate days. LFM June projections: 4 Saturdays × 9 = 36; 4 Sundays × 7 = 28; 5 Wednesdays × 2 = 10; 4 Thursdays × 2 = 8, total 82 projected occurrences; not individually published dates. Both R retained.

## 171. Matrix-first: Roam LDN June 2027

English https://roamldn.com/events/june/ indexed snapshot retains 291 total and 108 markets. Recomputed 95 titles in sections 49–52 and added two month-specific indexed titles: Bermondsey Antiques Market from https://roamldn.com/fr/evenements/juin/ and Bromley Charter Market from https://roamldn.com/es/eventos/junio/ . Other searches yielded rolling or adjacent-month pages, not additional June membership evidence. Both added titles already counted.

| # | Comparator title | Canonical key | Disposition |
|---:|---|---|---|
| 1 | Borough Market | borough-market | Existing missing ledger |
| 2 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 3 | Camden Market | camden-market | Existing missing ledger |
| 4 | Catford Market | catford | Existing missing ledger |
| 5 | Chapel Market | chapel | Existing missing ledger |
| 6 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 7 | Church Street Market | church-street | Existing missing ledger |
| 8 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 9 | East Street Market | east-street | Existing missing ledger |
| 10 | Exmouth Market | exmouth | Existing missing ledger |
| 11 | Greenwich Market | greenwich | Existing missing ledger |
| 12 | Holcombe Market | HOLD | Held |
| 13 | Kelland Road Market | kelland-road | Existing missing ledger |
| 14 | Queen’s Sunday Market | queens-sunday | Existing missing ledger |
| 15 | Queens Park Farmers' Market | LFM-Queens-Park | Existing missing ledger |
| 16 | Ridley Road Sunday Collective | ridley-road-sunday | Existing missing ledger |
| 17 | Stroud Green Market | stroud-green | Existing missing ledger |
| 18 | Alfies Antiques Market | alfies | Existing missing ledger |
| 19 | Barking Market | barking | Existing missing ledger |
| 20 | Beresford Square Market | beresford-square | Existing missing ledger |
| 21 | Berwick Street Market | berwick-street | Existing missing ledger |
| 22 | Ridley Road Market | ridley-road | Existing missing ledger |
| 23 | Roman Road Market | roman-road | Existing missing ledger |
| 24 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 25 | Rupert Street Market | rupert-street | Existing missing ledger |
| 26 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 27 | Shepherd's Bush Market | shepherds-bush | Existing missing ledger |
| 28 | Stratford Indoor Market | stratford-indoor | Existing missing ledger |
| 29 | Stratford Outdoor Market | stratford-outdoor | Existing missing ledger |
| 30 | Street Food Market at St James’s Piccadilly | st-james-street-food | Existing missing ledger |
| 31 | Strutton Ground Market | strutton-ground | Existing missing ledger |
| 32 | Surrey Street Market | surrey-street | Existing missing ledger |
| 33 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 34 | The Blue Market | blue-market | Existing missing ledger |
| 35 | The Grove Market | the-grove | Existing missing ledger |
| 36 | The Mall Wood Green Market Hall | HOLD | Held |
| 37 | Lloyd Park Saturday Market | lloyd-park | Existing missing ledger |
| 38 | Lymington Avenue Market | HOLD | Held |
| 39 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 40 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 41 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 42 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 43 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 44 | Portobello Road Antiques Market | portobello-road | Alias/subformat |
| 45 | High Street Kensington Farmers' Market | LFM-High-Street-Kensington | Existing missing ledger |
| 46 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 47 | Horniman Market | horniman | Existing missing ledger |
| 48 | Islington Farmers' Market | LFM-Islington | Existing missing ledger |
| 49 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 50 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 51 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 52 | Lewisham Market | lewisham | Existing missing ledger |
| 53 | Lower Marsh Market | lower-marsh | Existing missing ledger |
| 54 | Walthamstow Market | walthamstow-traditional | Existing missing ledger |
| 55 | Watney Market | watney | Existing missing ledger |
| 56 | Whitechapel Market | whitechapel | Existing missing ledger |
| 57 | Romford Market | romford | Existing missing ledger |
| 58 | Swiss Cottage Farmers' Market | LFM-Swiss-Cottage | Existing missing ledger |
| 59 | Maida Hill Market | maida-hill | Existing missing ledger |
| 60 | Maltby Street Market | maltby-street | Existing missing ledger |
| 61 | Brockley Market | brockley | Existing missing ledger |
| 62 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 63 | South Kensington Farmers' Market | LFM-South-Kensington | Existing missing ledger |
| 64 | Stoke Newington Farmers' Market | stoke-newington-farmers | Existing missing ledger |
| 65 | Telegraph Hill Market | telegraph-hill | Existing missing ledger |
| 66 | West Green Market | west-green | Existing missing ledger |
| 67 | West Hampstead Farmers' Market | LFM-West-Hampstead | Existing missing ledger |
| 68 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 69 | Woodgrange Market | woodgrange | Existing missing ledger |
| 70 | Marylebone Farmers' Market | LFM-Marylebone | Existing missing ledger |
| 71 | Myddleton Road Market | myddleton-road | Existing missing ledger |
| 72 | Petticoat Lane Market | petticoat-lane | Existing missing ledger |
| 73 | South Woodford Market | south-woodford | Existing missing ledger |
| 74 | Acton Market | acton-general | Existing missing ledger |
| 75 | Camden Passage Market | camden-passage | Existing missing ledger |
| 76 | Fulham Farmers' Market | fulham-farmers | Existing missing ledger |
| 77 | Victoria Park Market | victoria-park | Existing missing ledger |
| 78 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 79 | Pilgrim’s Way Market | pilgrims-way | Existing missing ledger |
| 80 | Portobello Road Market | portobello-road | Existing missing ledger |
| 81 | Queen’s Market | queens-market | Existing missing ledger |
| 82 | Queen’s Square Market | queens-square | Existing missing ledger |
| 83 | Tufnell Park Market | tufnell-park | Existing missing ledger |
| 84 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 85 | Whitecross Street Market | whitecross | Existing missing ledger |
| 86 | Wood Street Indoor Market | wood-street-indoor | Existing missing ledger |
| 87 | Alexandra Palace Farmers’ Market | alexandra-palace-farmers | Existing missing ledger |
| 88 | Blackheath Farmers' Market | LFM-Blackheath | Existing missing ledger |
| 89 | Brick Lane Market | brick-lane-street | Existing missing ledger |
| 90 | Chatsworth Road Market | chatsworth-road | Existing missing ledger |
| 91 | Columbia Road Flower Market | columbia-road-flower | Existing missing ledger |
| 92 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |
| 93 | Walthamstow Sunday Market | walthamstow-sunday-social | Existing missing ledger |
| 94 | Wanstead Market | wanstead | Existing missing ledger |
| 95 | Spitalfields Vinyl Market | spitalfields-vinyl | Existing missing ledger |
| 96 | Bermondsey Antiques Market | bermondsey-antiques | Existing missing ledger |
| 97 | Bromley Charter Market | bromley-charter | Existing missing ledger |

97/108 title strings versus headline listings, arithmetic difference 11, not verified missing unique identities. All observed titles mapped to existing research ledger or holds; no individual June recurring instances confirmed. P retained. London Concours is a comparator sporting-category lead, but an independently ticketed public automotive exhibition, consistent with other consumer exhibitions in core ledger.

| Ledger key | Identity | Borough | Venue | Published dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| london-concours | London Concours | City of London | Honourable Artillery Company, Armoury House, City Road | 8–10 Jun | 3 | Adult day £72; afternoon from 14:00 £51, evening from 16:00 £41; student £51, child 5–16 £41; afternoon/evening ends 20:00 | https://londonconcours.co.uk/tickets/ |

Prior provisional lead section 50 now independently supported by dated ticket prices; no assumption about unlisted full-day opening time or under-five tariff. No extra count for hospitality or optional sessions.

## 172. Matrix-first: London Travel Geek June 2027

Dedicated https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-june/ not retrievable. Alternative https://www.londontravelgeek.co.uk/articles/london-music-festivals-2027/ lists Mighty Hoopla 5–6 Jun, Meltdown 10–20 Jun, Hampton Court Palace Festival 15–27 Jun. Extended music leads, no individual ticket verification or core increments. https://www.londontravelgeek.co.uk/articles/london-food-festivals-2027/ explicitly says Taste of London 2027 dates not announced, consistent with Visit London. Do not carry 2026 dates or prices forward. P retained; no complete June major-event or evening panel extraction.

## 173. Matrix-first: Visit London June 2027

https://www.visitlondon.com/things-to-do/london-by-month/june dated 28 October 2026 has 20 numbered recommendations. Targeted review, not full linked-guide or individual session reconciliation. Taste of London, West End Live and RA Summer Exhibition TBC; Pride Month and Father's Day themes not standalone daily events. Wimbledon separate sports; Charlie and the Chocolate Factory 4 Jun–18 Sep and Singin' in the Rain 2 Jun–3 Jul extended theatre; out-of-London day trips excluded. Zoo Nights date range/Friday weekday mismatch (5 Jun 2027 is Saturday) not independently resolved. Meltdown and BST music retained separately. Three newly counted dated cultural programmes:

| Ledger key | Identity | Borough | Venue | Published dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| london-gallery-weekend | London Gallery Weekend | Multiple | Participating London galleries | 4–6 Jun | 3 | Free; Fri/Sat 11–18, Sun 12–17 | https://londongalleryweekend.art/about/ |
| london-open-gardens | London Open Gardens | Multiple | Participating gardens across 12 boroughs | 5–6 Jun | 2 | Ticketed fundraiser; comparator £26.15, primary tariff not independently verified | https://londongardenstrust.org/events/london-open-gardens/ |
| trooping-colour | Trooping the Colour | Westminster | Horse Guards Parade and surrounding public viewing areas | 12 Jun | 1 | Free public viewing per comparator; seated ticket details pending | https://www.army.mod.uk/events/trooping-the-colour/ |

Gallery organiser explicitly publishes 2027 daily public opening hours; no old 2026 gallery exhibition cards copied. Gardens organiser says participating list due early 2027; individual garden hours/access ballot pending. Trooping date confirmed by Army; public ceremonial parade included consistently with other public parades, not an assertion of seated ticket availability. P retained.

## 174. Matrix-first: Time Out London June 2027

Dedicated https://www.timeout.com/london/london-events-in-june not retrievable. Targeted current announcements https://www.timeout.com/london/news/great-exhibition-road-south-asia-arts-festival-june-2027-102126 and https://www.timeout.com/london/music/fka-twigs-meltdown confirm previously recorded leads. Great Exhibition Road 19–20 Jun primary https://www.greatexhibitionroadfestival.co.uk/ reconfirmed; Serendipity 19–27 Jun already counted, no duplicate increments. Meltdown separate extended programme. P retained.

## 175. Matrix-first: Stallday June 2027

https://stallday.co.uk/vintage-markets snapshot 28 Nov reports 84 vintage/antiques/flea markets and 42 in next seven days; neither a June denominator. Targeted June search did not establish new independently confirmed dated membership. Prior directory and licensing caveats retained, no trader roster copied. P retained; no fresh full session crosswalk.

## 176. Matrix-first: What's Going On June 2027

https://whatsgoingon.london/browse/events/june now shows 577 events, including one Markets category listing. Public filter link https://whatsgoingon.london/browse/events/june?category=markets restricted. Individual domain search blocked by robots; no bypass, no attribution of an unidentified market. P retained; no new counts.

## 177. Matrix-first: The LDN Directory June 2027

https://theldndirectory.com/ still shows 74 site-wide live events and loading featured card; targeted search no reliable June date. N retained, not a zero-events finding.

## 178. Matrix-first: On In London June 2027

https://www.oninlondon.com/events/festivals retrieved, no Jun date text on visible page. Targeted domain search no reliable new June core title. Prior partial status P retained; no exhaustive category or editorial inventory.

## 179. Matrix-first: AskGreaterLondon June 2027

Indexed https://www.askgreaterlondon.co.uk/events gives current December cards, not June 2027; direct page timed out. API not re-tested, geographic cautions remain. N retained.

## 180. Matrix-first: OnToday Greater London June 2027

https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 both retrieved; no Jun 2027 date text. No month filter/denominator or all-category extraction established. N retained.

## 181. Matrix-first: In London Today June 2027

https://www.inlondontoday.com/ remains December daily snapshot; June 2027 text search and targeted domain-restricted search did not surface unambiguous June membership. Do not infer comparator membership from previously recorded long-running exhibitions alone. N retained. 

### Supplemental primary June discoveries

Independent targeted research, not established comparator membership; one previously recorded film fair lead promoted and expanded to all five explicit organiser dates.

| Ledger key | Identity | Borough | Venue | Published dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| ham-fair | Ham Fair | Richmond upon Thames | Ham Common, Upper Ham Road TW10 7JU | 12 Jun | 1 | Visitor price and hours pending | https://hamandpetersham.com/ham-fair-homepage/ |
| wandsworth-arts-fringe | Wandsworth Arts Fringe | Wandsworth | Multiple venues | 9–13 Jun | 5 | Individual event tariffs pending | https://welcometowandsworth.com/get-involved/run-an-event/wandsworth-arts-fringe/ |
| london-festival-architecture | London Festival of Architecture | Multiple | London-wide venues | 1–30 Jun | 30 | Individual session tariffs pending | https://www.londonfestivalofarchitecture.org/2027-festival/ |
| london-film-fair | London Film Fair | Camden | Royal National Hotel, 38–51 Bedford Way | 24 Jan, 4 Apr, 6 Jun, 5 Sep, 7 Nov | 5 | Published event envelope 08–16; general adult entry from 10:00 per prior June individual event, exact tariffs/early admission pending | https://londonfilmconvention.co.uk/event/ |

Ham Fair organiser publishes 12 Jun and stall programme; distinct from standing Ham Parade Market. Wandsworth Council confirms five-day revised festival. LFA is a thirty-day published festival envelope, not 30 separately confirmed public sessions; do not materialise daily event instances without actual programme. Film Fair dates explicitly listed by organiser, not projected quarterly recurrence; one series, five independently published dates, four outside June. June individual event retrieval timed out on reopen but annual programme and ticket index corroborate. 

### June batch checkpoint

All 13 targeted June investigation records appended; Jan–Jun each 13/13, 78/156 (50%) second-pass records, 78 remaining. First pass 156/156; status unchanged 86 P, 24 R, 46 N, 0 C. Eight new counted dated identities and 50 published programme-range/date days (3 Concours + 3 Gallery + 2 Gardens + 1 Trooping + 1 Ham + 5 WAF + 30 LFA + 5 Film). Of these 46 fall in June, four outside June. LFA alone contributes 30 range days; this measure is not verified individual public sessions. Cumulative 311 missing core identities (157 standing, 154 dated), 616 published missing programme days. Production baseline checked: annual/calendar and catalogue SHAs unchanged from section 91, no matching titles for these eight. Roam 97/108 observed titles; unresolved denominators, restricted inventories and individual sessions remain. No production edits, application tests or deployment. Next: July, all 13 comparators.

## 182–183. Matrix-first: July Antiques Fair Map and London Farmers' Markets (1 December 2026)

Targeted July batch across 13 sources, not exhaustive monthly reconciliation. https://antiquesfairmap.co.uk/area/london/ retains 10 entries, and https://www.lfm.org.uk/markets-home/ directly lists 19, 28 distinct identities after Marylebone overlap. Previous crosswalk retained.

| Identity | July disposition |
|---|---|
| Wimbledon Homes & Antiques Fair | 18 Jul, 09:30–14, existing annual schedule |
| Crook Log | No July in published four-date programme |
| Hackney Flea Market | 10–11 Jul 10–17, reconfirmed https://hackneyfleamarket.com/ |
| Giant London Flea | No July date established |
| Big South London Flea | No July date established in reviewed evidence |
| Peckham Salvage Yard | July programme not independently checked this pass; no date increment |
| Walthamstow Flea Market | 18 Jul 11–17, Big Penny Social, reconfirmed by operator; existing annual ledger |
| Marylebone Farmers' Market | Sundays 4,11,18,25 projected |
| Greenwich Market | 31 daily openings projected; exceptions pending |
| Old Spitalfields Thursday Antiques | Thursdays 1,8,15,22,29 projected |

LFM projections: 5 Saturdays × 9 = 45; 4 Sundays × 7 = 28; 4 Wednesdays × 2 = 8; 5 Thursdays × 2 = 10; total 91 projected occurrences, not individually published dates. Both R retained; no core increments.

## 184. Matrix-first: Roam LDN July 2027

https://roamldn.com/events/july/ indexed page reports 280 total events / 108 markets. Recomputed 83 title strings in sections 53–56. Current indexed result explicitly names Swiss Cottage Farmers' Market, previously not located in July. Existing identity; no other new card assumed from rolling directory.

| # | Comparator title | Canonical key | Disposition |
|---:|---|---|---|
| 1 | Acton Market | acton-general | Existing missing ledger |
| 2 | Alfies Antiques Market | alfies | Existing missing ledger |
| 3 | Barking Market | barking | Existing missing ledger |
| 4 | Beresford Square Market | beresford-square | Existing missing ledger |
| 5 | Archway Market | archway | Existing missing ledger |
| 6 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 7 | Broadway Market | broadway-hackney | Existing missing ledger |
| 8 | Brockley Market | brockley | Existing missing ledger |
| 9 | Camden Passage Market | camden-passage | Existing missing ledger |
| 10 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 11 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 12 | Fulham Farmers' Market | fulham-farmers | Existing missing ledger |
| 13 | Berwick Street Market | berwick-street | Existing missing ledger |
| 14 | Bloomsbury Lunch Farmers' Market | LFM-Bloomsbury-Lunch | Existing missing ledger |
| 15 | Borough Market | borough-market | Existing missing ledger |
| 16 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 17 | Bromley Charter Market | bromley-charter | Existing missing ledger |
| 18 | Camden Market | camden-market | Existing missing ledger |
| 19 | Catford Market | catford | Existing missing ledger |
| 20 | Chapel Market | chapel | Existing missing ledger |
| 21 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 22 | Church Street Market | church-street | Existing missing ledger |
| 23 | Queen’s Market | queens-market | Existing missing ledger |
| 24 | Queen’s Square Market | queens-square | Existing missing ledger |
| 25 | Ridley Road Market | ridley-road | Existing missing ledger |
| 26 | Roman Road Market | roman-road | Existing missing ledger |
| 27 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 28 | Rupert Street Market | rupert-street | Existing missing ledger |
| 29 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 30 | Shepherd's Bush Market | shepherds-bush | Existing missing ledger |
| 31 | Street Food Market at St James’s Piccadilly | st-james-street-food | Existing missing ledger |
| 32 | Strutton Ground Market | strutton-ground | Existing missing ledger |
| 33 | Surrey Street Market | surrey-street | Existing missing ledger |
| 34 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 35 | The Blue Market | blue-market | Existing missing ledger |
| 36 | Lloyd Park Saturday Market | lloyd-park | Existing missing ledger |
| 37 | Lymington Avenue Market | HOLD | Held |
| 38 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 39 | Walthamstow Market | walthamstow-traditional | Existing missing ledger |
| 40 | Watney Market | watney | Existing missing ledger |
| 41 | Westminster Bridge Lunch Farmers' Market | LFM-Westminster-Bridge-Lunch | Existing missing ledger |
| 42 | Whitechapel Market | whitechapel | Existing missing ledger |
| 43 | Whitecross Street Market | whitecross | Existing missing ledger |
| 44 | Wood Street Indoor Market | wood-street-indoor | Existing missing ledger |
| 45 | Queen’s Sunday Market | queens-sunday | Existing missing ledger |
| 46 | Queens Park Farmers' Market | LFM-Queens-Park | Existing missing ledger |
| 47 | Ridley Road Sunday Collective | ridley-road-sunday | Existing missing ledger |
| 48 | Stroud Green Market | stroud-green | Existing missing ledger |
| 49 | Victoria Park Market | victoria-park | Existing missing ledger |
| 50 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |
| 51 | Walthamstow Sunday Market | walthamstow-sunday-social | Existing missing ledger |
| 52 | Wanstead Market | wanstead | Existing missing ledger |
| 53 | Columbia Road Flower Market | columbia-road-flower | Existing missing ledger |
| 54 | Food and Farmers Market at Beckenham Place Park | beckenham-place | Existing missing ledger |
| 55 | High Street Kensington Farmers' Market | LFM-High-Street-Kensington | Existing missing ledger |
| 56 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 57 | Horniman Market | horniman | Existing missing ledger |
| 58 | Islington Farmers' Market | LFM-Islington | Existing missing ledger |
| 59 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 60 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 61 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 62 | East Street Market | east-street | Existing missing ledger |
| 63 | Enfield Market | enfield | Existing missing ledger |
| 64 | Exmouth Market | exmouth | Existing missing ledger |
| 65 | Greenwich Market | greenwich | Existing missing ledger |
| 66 | Pilgrim’s Way Market | pilgrims-way | Existing missing ledger |
| 67 | Portobello Road Market | portobello-road | Existing missing ledger |
| 68 | Petticoat Lane Street Food, Wentworth Street | petticoat-lane-food | Existing missing ledger |
| 69 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 70 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 71 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 72 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 73 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 74 | West Green Market | west-green | Existing missing ledger |
| 75 | West Hampstead Farmers' Market | LFM-West-Hampstead | Existing missing ledger |
| 76 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 77 | Woodgrange Market | woodgrange | Existing missing ledger |
| 78 | Lewisham Market | lewisham | Existing missing ledger |
| 79 | Lower Marsh Market | lower-marsh | Existing missing ledger |
| 80 | Maida Hill Market | maida-hill | Existing missing ledger |
| 81 | Maltby Street Market | maltby-street | Existing missing ledger |
| 82 | Holcombe Market | HOLD | Held |
| 83 | Romford Market | romford | Existing missing ledger |
| 84 | Swiss Cottage Farmers' Market | LFM-Swiss-Cottage | Existing missing ledger |

84 observed titles against 108 headline records, arithmetic gap 24, not a verified count of missing distinct identities. All observed titles mapped; session-level checks incomplete. P retained. Pride 3 Jul already counted, no duplicate. BST and other concerts separate extended stream.

## 185. Matrix-first: London Travel Geek July 2027

Dedicated https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-july/ inaccessible. Alternative music guide https://www.londontravelgeek.co.uk/articles/london-music-festivals-2027/ lists Embrace LDN 2–4 Jul, Kaleidoscope 10 Jul, Rock N Roll Circus 22–25 Jul; separate extended music, individual tickets not independently verified. https://www.londontravelgeek.co.uk/articles/hyper-japan-london/ expressly says 2027 dates not announced, confirmed by https://hyperjapan.co.uk/festival/ (old 2026 date must not be imported).

Specialist beer guide https://www.londontravelgeek.co.uk/articles/london-beer-festivals-2027/ exposes two additional food/drink event leads. London Craft Beer Festival 16–17 Jul, Southwark Park, is advertised by https://londoncraftbeerfestival.co.uk/ but explicitly subject to permissions and licence. Hold provisional, no confirmed day increment. Ealing Beer Festival has no 2027 dates in reviewed evidence. The May back-reference is primary-confirmed and counted:

| Ledger key | Identity | Borough | Venue | Published dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| dulwich-beer-cider-festival | Dulwich Beer & Cider Festival | Southwark | Dulwich Hamlet FC, Champion Hill Stadium SE22 8BD | 27–29 May | 3 | £5 non-member including glass, £2 obligatory glass for CAMRA members; free return with 2027 glass; drinks extra | https://camra.org.uk/event/4th-dulwich-beer-cider-festival-84284 ; https://www.sel.camra.org.uk/ |

Daily 12–22:30, possible early Saturday close if stock runs out. Distinct public food/drink festival from Dulwich Festival 7–16 May. No individual drink product promotions or roster copied. P retained.

## 186. Matrix-first: Visit London July 2027

https://www.visitlondon.com/things-to-do/london-by-month/july is titled July 2027 but body explicitly references 2026. Targeted review only: Pride already counted 3 Jul (summer editorial https://www.visitlondon.com/things-to-do/things-to-do-this-summer-in-london incorrectly says 4 Jul; specific event listing and prior organiser evidence take precedence); Wimbledon, cricket and London Athletics Meet separate sport; Buckingham Palace opening 8 Jul–26 Sep comparator seasonal attraction, primary admission schedule not rechecked; theatre/cinema extended; RA Summer Exhibition no independently verified July session dates. BBC Proms 16 Jul–11 Sep in summer guide, extended music, not core. No 2026 or TBC date extrapolated. P retained.

## 187. Matrix-first: Time Out July 2027

Dedicated https://www.timeout.com/london/london-events-in-july inaccessible. Targeted https://www.timeout.com/london/music/labryinth-on-the-thames lists BICEP 31 Jul, already recorded as part of multi-date extended Labyrinth programme. No new core dates from retrieved evidence. Reuse standing-market crosswalk, not a July session audit. P retained.

## 188. Matrix-first: Stallday July 2027

https://stallday.co.uk/vintage-markets snapshot dated 28 Nov lists 84 vintage/antiques/flea markets and 42 in next seven days. Not July denominator. Targeted July search no new independently verified dated card. Prior licensing and access cautions remain; no trader data copied. P retained.

## 189. Matrix-first: What's Going On July 2027

https://whatsgoingon.london/browse/events/july retrieved; current category counts include Markets 0, Food & Drink 4, Arts & Culture 19, Community 14, among others. Earlier snapshot differs. Zero Markets in snapshot is not proof of zero July markets. No complete cross-category event extraction or new dated core card located by targeted search. P retained.

## 190. Matrix-first: The LDN Directory July 2027

https://theldndirectory.com/ displays 74 live site-wide events, featured card loading. No July-specific results from targeted search; no complete dynamic inventory retrieved. N retained.

## 191. Matrix-first: On In London July 2027

https://www.oninlondon.com/events/festivals retrieved and searched for Jul; no match. Targeted domain search no reliable July dated core event. No complete all-category inventory; P retained from previous discovery.

## 192. Matrix-first: AskGreaterLondon July 2027

https://www.askgreaterlondon.co.uk/events direct retrieval timed out. Targeted domain search no reliable July dated evidence. API endpoints not retested. N retained.

## 193. Matrix-first: OnToday Greater London July 2027

Both https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 retrieved, searched for Jul 2027, no match. No all-category monthly inventory. N retained.

## 194. Matrix-first: In London Today July 2027

https://www.inlondontoday.com/ December daily snapshot; searched for July 2027 without match. Targeted domain query no unambiguous July evidence. No inferred comparator membership from separate exhibition ledger. N retained.

### Supplemental primary discovery

| Ledger key | Identity | Borough | Venue | Published date | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| barnes-fair | Barnes Fair | Richmond upon Thames | Barnes Green and Church Road | 10 Jul | 1 | 2027 visitor price and hours not stated in current organiser announcement | https://www.barnes-ca.org/barnes-fair-stallholder-applications |

Barnes Community Association publishes 2027 date and describes approximately 300 exhibitors plus community entertainment and family attractions. Separate organiser event page https://www.barnes-ca.org/bca-events/barnesfair refers to Saturday 11 July 2026; do not transfer its hours into 2027 without confirmation. This is an independent targeted discovery, not proven comparator membership. No new date established for other Barnes/Ealing summer programmes in this pass.

### July batch checkpoint

All 13 July targeted second-pass records appended, January–July 13/13 each; 91/156 (58.3%) second-pass records, 65 remaining. First pass 156/156; cumulative status unchanged 86 P, 24 R, 46 N, 0 C. Two new dated identities and four published programme days (one July, three May); 313 missing core identities (157 standing, 156 dated), 620 published missing programme days. One additional provisional two-day July festival recorded without increment. Rechecked production annual/calendar and catalogue blobs unchanged (section 91); neither new identity present and no prior counted ledger title. Roam 84/108 observed titles, remaining gap and other source restrictions explicit. No production changes, application tests or deployment. Next: August, all 13 comparators.

## 195–196. Matrix-first: August Antiques Fair Map and London Farmers' Markets (1 December 2026)

Targeted batch across 13 sources; not exhaustive monthly reconciliation. https://antiquesfairmap.co.uk/area/london/ and https://www.lfm.org.uk/markets-home/ retain ten and nineteen listed identities, respectively (28 distinct after Marylebone overlap). Reuse prior crosswalk.

| Identity | August disposition |
|---|---|
| Wimbledon Homes & Antiques Fair | 15 Aug, 09:30–14, already-counted annual programme |
| Crook Log | No August in four-date programme |
| Hackney Flea Market | 28–29 Aug 10–17, reconfirmed https://hackneyfleamarket.com/ |
| Giant London Flea | No August date established |
| Big South London Flea | No August in retrieved operator programme |
| Peckham Salvage Yard | No August in retrieved operator programme |
| Walthamstow Flea Market | July and October editions, no August listed |
| Marylebone Farmers' Market | Sundays 1,8,15,22,29 projected |
| Greenwich Market | 31 daily openings projected; exceptions not independently verified |
| Old Spitalfields Thursday Antiques | Thursdays 5,12,19,26 projected |

Under The Flyover Flea 7 Aug 10–17 reconfirmed, already counted. LFM projections: four Saturdays × 9 = 36; five Sundays × 7 = 35; four Wednesdays × 2 = 8; four Thursdays × 2 = 8; total 87 projected occurrences. Holiday exceptions remain pending; not independently published dates. Both R retained.

## 197. Matrix-first: Roam LDN August 2027

Recomputed 75 titles from sections 57–60. Indexed https://roamldn.com/events/august/ (278 events, 108 markets) explicitly exposes Watney Market and Swiss Cottage Farmers' Market, previously unverified for August. Spanish https://roamldn.com/es/eventos/agosto/ also exposes Watney. Both known identities. No other title extrapolated.

| # | Comparator title | Canonical key | Disposition |
|---:|---|---|---|
| 1 | Romford Market | romford | Existing missing ledger |
| 2 | Nag’s Head Indoor Market | nags-head-indoor | Existing missing ledger |
| 3 | Acton Market | acton-general | Existing missing ledger |
| 4 | Barking Market | barking | Existing missing ledger |
| 5 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 6 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 7 | High Street Kensington Farmers' Market | LFM-High-Street-Kensington | Existing missing ledger |
| 8 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 9 | Horniman Market | horniman | Existing missing ledger |
| 10 | Islington Farmers' Market | LFM-Islington | Existing missing ledger |
| 11 | Lewisham Market | lewisham | Existing missing ledger |
| 12 | Maltby Street Market | maltby-street | Existing missing ledger |
| 13 | Marylebone Farmers' Market | LFM-Marylebone | Existing missing ledger |
| 14 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 15 | Queen’s Square Market | queens-square | Existing missing ledger |
| 16 | Queen’s Sunday Market | queens-sunday | Existing missing ledger |
| 17 | Queens Park Farmers' Market | LFM-Queens-Park | Existing missing ledger |
| 18 | Tufnell Park Market | tufnell-park | Existing missing ledger |
| 19 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 20 | West Green Market | west-green | Existing missing ledger |
| 21 | Borough Market | borough-market | Existing missing ledger |
| 22 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |
| 23 | Woodgrange Market | woodgrange | Existing missing ledger |
| 24 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 25 | Petticoat Lane Market | petticoat-lane | Existing missing ledger |
| 26 | Pilgrim’s Way Market | pilgrims-way | Existing missing ledger |
| 27 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 28 | Street Food Market at St James’s Piccadilly | st-james-street-food | Existing missing ledger |
| 29 | Strutton Ground Market | strutton-ground | Existing missing ledger |
| 30 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 31 | The Blue Market | blue-market | Existing missing ledger |
| 32 | Alexandra Palace Farmers’ Market | alexandra-palace-farmers | Existing missing ledger |
| 33 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 34 | Broadway Market | broadway-hackney | Existing missing ledger |
| 35 | Camden Market | camden-market | Existing missing ledger |
| 36 | Berwick Street Market | berwick-street | Existing missing ledger |
| 37 | Archway Market | archway | Existing missing ledger |
| 38 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 39 | Brockley Market | brockley | Existing missing ledger |
| 40 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 41 | Fulham Farmers' Market | fulham-farmers | Existing missing ledger |
| 42 | Hoxton Street Market | hoxton-street | Existing missing ledger |
| 43 | Lloyd Park Saturday Market | lloyd-park | Existing missing ledger |
| 44 | Columbia Road Flower Market | columbia-road-flower | Existing missing ledger |
| 45 | East Street Market | east-street | Existing missing ledger |
| 46 | Food and Farmers Market at Beckenham Place Park | beckenham-place | Existing missing ledger |
| 47 | Beresford Square Market | beresford-square | Existing missing ledger |
| 48 | Blackheath Farmers' Market | LFM-Blackheath | Existing missing ledger |
| 49 | Brick Lane Market | brick-lane-street | Existing missing ledger |
| 50 | Chapel Market | chapel | Existing missing ledger |
| 51 | Chatsworth Road Market | chatsworth-road | Existing missing ledger |
| 52 | Greenwich Market | greenwich | Existing missing ledger |
| 53 | Myddleton Road Market | myddleton-road | Existing missing ledger |
| 54 | Ridley Road Sunday Collective | ridley-road-sunday | Existing missing ledger |
| 55 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 56 | Church Street Market | church-street | Existing missing ledger |
| 57 | Exmouth Market | exmouth | Existing missing ledger |
| 58 | Holcombe Market | HOLD | Held |
| 59 | Ridley Road Market | ridley-road | Existing missing ledger |
| 60 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 61 | Rupert Street Market | rupert-street | Existing missing ledger |
| 62 | Shepherd's Bush Market | shepherds-bush | Existing missing ledger |
| 63 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 64 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 65 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 66 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 67 | Portobello Road Antiques Market | portobello-road | Alias/subformat |
| 68 | South Kensington Farmers' Market | LFM-South-Kensington | Existing missing ledger |
| 69 | West Hampstead Farmers' Market | LFM-West-Hampstead | Existing missing ledger |
| 70 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 71 | Catford Market | catford | Existing missing ledger |
| 72 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 73 | Whitechapel Market | whitechapel | Existing missing ledger |
| 74 | Surrey Street Market | surrey-street | Existing missing ledger |
| 75 | Spitalfields Vinyl Market | spitalfields-vinyl | Existing missing ledger |
| 76 | Swiss Cottage Farmers' Market | LFM-Swiss-Cottage | Existing missing ledger |
| 77 | Watney Market | watney | Existing missing ledger |

77/108 observed titles, arithmetic gap 31, not verified missing unique identities. All observed titles crosswalked, individual dates not verified. Carnival's three-day programme already counted as one grouped identity; https://nhcarnival.org/carnival-info reconfirms ticket-only Panorama 28 Aug and free public carnival 29–30 Aug. No increment. Greenwich+Docklands International Festival provisional: https://festival.org/gdif-2026/ confirms intended 2027 return but not dates; URL /gdif-2027/ carries explicitly 2025 text, not reliable target-year schedule. Camden Fringe's 2026 range must not be extrapolated. P retained.

## 198. Matrix-first: London Travel Geek August 2027

Dedicated https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-august/ inaccessible. Alternatives https://www.londontravelgeek.co.uk/articles/london-music-festivals-2027/ and https://www.londontravelgeek.co.uk/articles/london-food-festivals-2027/ checked via current index. Reading, Boomtown and other out-of-London festivals excluded. Food guide reports London Vegan Fayre 4 Dec; primary https://www.vegfest.co.uk/about-2/our-events/ marks it TBC. Retain provisional December lead. No confirmed increment from that guide. P retained; no complete August major-event or evening panel extraction.

## 199. Matrix-first: Visit London August 2027

https://www.visitlondon.com/things-to-do/london-by-month/august target-year editorial, targeted highlights review, not full linked inventory. Carnival dates 28–30 Aug correct but blanket free admission incorrect for Saturday Panorama; primary schedule controls. All Points East extended music, Royal Academy exhibition and summer theatre separate extended records; Buckingham Palace seasonal attraction and routine tours not core dates. Hampton Court Palace Food Festival target-year header at https://www.hrpfestivals.com/hampton-court-palace/ confirms planned August return, describes bank holiday weekend but contains stale 2026 body text; exact days TBC in Visit London. Hold, no daily dates inferred. P retained.

## 200. Matrix-first: Time Out August 2027

Dedicated https://www.timeout.com/london/london-events-in-august inaccessible. Fresh announcements https://www.timeout.com/london/news/chemical-brothers-all-points-east-festival-tickets-prices-guide-113026 and https://www.timeout.com/london/music/all-points-east : All Points East confirmed headline dates 20 and 27 Aug via https://www.allpointseastfestival.com/events/the-chemical-brothers-fri-20-aug/ and https://www.allpointseastfestival.com/events/phoebe-bridgers-fri-27-aug/ ; don't assume uninterrupted eight-day programme. RALLY 28 Aug confirmed via https://rallyrallyrally.co.uk/page/information ; associated Body Movements 29 Aug at https://rallyrallyrally.co.uk/page/community . Both separate extended music programmes, no core increment. P retained.

## 201. Matrix-first: Stallday August 2027

https://stallday.co.uk/vintage-markets retrieved; no complete target-month denominator. Targeted search did not expose new reliable August dated core membership. Existing So Last Century and annual organiser dates retained, no fresh independent session confirmation claimed. No trader data copied. P retained.

## 202. Matrix-first: What's Going On August 2027

https://whatsgoingon.london/browse/events/august displays Markets 0, Food & Drink 2, Community 5, Arts & Culture 13, and other categories. Zero in current snapshot not proof of no August markets. No additional dated core membership established from targeted search; no all-category crosswalk. P retained.

## 203. Matrix-first: The LDN Directory August 2027

https://theldndirectory.com/ current 74 live events site-wide, featured event loading. No August inventory returned by targeted domain search; N retained.

## 204. Matrix-first: On In London August 2027

https://www.oninlondon.com/events/festivals retrieved, no Aug text match. No reliable new August title from targeted domain query. N retained (no August inventory in first pass); not a claim of no events.

## 205. Matrix-first: AskGreaterLondon August 2027

https://www.askgreaterlondon.co.uk/events timed out; indexed page live event feed not month-specific. No reliable August inventory located, API not re-tested. N retained.

## 206. Matrix-first: OnToday Greater London August 2027

Both https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 retrieved, neither matches Aug 2027. No complete all-category inventory. N retained.

## 207. Matrix-first: In London Today August 2027

https://www.inlondontoday.com/ 1 Dec daily snapshot, no August 2027 text match; targeted domain query did not identify reliable month-specific membership. N retained. No inferred exhibition membership.

### Supplemental primary discoveries

Independent targeted research, not proven comparator membership. Four new dated core ledger identities, eleven published dates. Two vegan festivals previously identified as supplemental leads in initial directory research, now promoted after primary recheck; no matching counted ledger keys or title in production.

| Ledger key | Identity | Borough | Venue | Dates / hours | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| london-comic-mart | London Comic Mart | Camden | Royal National Hotel, 38–51 Bedford Way | 31 Jan, 21 Mar, 9 May, 20 Jun, 8 Aug, 24 Oct, 5 Dec; 11–16 | 7 | Exact visitor tariffs pending | https://londoncomicmart.co.uk/events/ |
| london-film-comic-con | London Film & Comic Con | Hammersmith and Fulham | Olympia London | 14 Aug 09–19; 15 Aug 09–18 | 2 | Ticketed, price pending | https://londonfilmandcomiccon.com/ |
| vegan-festival-walthamstow | London Vegan Festival Walthamstow | Waltham Forest | Big Penny Social, 1 Priestley Way E17 6AL | 4 Apr 12–18 | 1 | £6.50 standard, under 16 free, £17 VIP | https://www.veganeventsuk.co.uk/cus-events/london-vegan-festival-walthemstow |
| vegan-festival-kingston | London Vegan Festival Kingston | Kingston upon Thames | Tolworth Recreation Centre, Fullers Way N KT6 7LQ | 18 Sep 10:30–16:30 | 1 | £5.50 standard, under 16 free, £16 VIP | https://www.veganeventsuk.co.uk/cus-events/london-vegan-festival-kingston |

Comic Mart separate from London Gaming Market and London Film Fair despite venue overlap. Film & Comic Con separate from MCM and Anime & Gaming Con. Vegan Events UK editions independently ticketed at two distinct locations; separate from Vegan Market Co and provisional London Vegan Fayre. Both vegan venue pages say indoor, disabled access, service dogs only. Walthamstow uses organiser visitor hours over prior conflicting secondary listing.

TRIBE Festival of Hope provisional: https://tribefestival.org/ current homepage and /faq both announce 7–8 Aug 2027; older indexed FAQ/homepage said 6–8 Aug. https://www.proudevents.co.uk/tribe-festival-consultation describes proposed Tulse Hill site, community programme, stalls, workshops, two-day festival and licensing application. Current licence outcome not established; retain provisional dates 7–8 Aug, not 6 Aug, no confirmed increment. No inference of venue permission from consultation.

### August batch checkpoint

All 13 targeted August investigations recorded. Jan–Aug 13/13 each, 104/156 (66.7%) second-pass records, 52 remaining. First pass 156/156; cumulative 86 P, 24 R, 46 N, 0 C unchanged. Four additional dated core identities, eleven published dates (three in August and eight outside August). Cumulative 317 missing core identities (157 standing, 160 dated), 631 published missing programme days. Production annual and catalogue baseline SHAs 53537f658d4518c32e303b178018358bdf6f0e7e and f64a4cbb62917984936c2e5a95540100c288a1fd unchanged and no matching titles for new counted records. No production changes, application tests or deployment. Roam 77/108 observed titles; restricted inventories, provisional events and session-level checks remain. Next: September, all 13 comparators.

## 208–209. Matrix-first: September Antiques Fair Map and London Farmers' Markets (1 December 2026)

Targeted September batch across all 13 comparators. Current https://antiquesfairmap.co.uk/area/london/ lists the same ten series, and https://www.lfm.org.uk/markets-home/ lists 19; 28 distinct after Marylebone overlap. Reuse established crosswalk.

| Identity | September disposition |
|---|---|
| Wimbledon Homes & Antiques Fair | 5 Sep 09:30–14, previously counted annual programme |
| Crook Log | No September in published four-date programme |
| Hackney Flea Market | 11–12 Sep 10–17, reconfirmed https://hackneyfleamarket.com/ |
| Giant London Flea | No September date established |
| Big South London Flea | September schedule not newly confirmed |
| Peckham Salvage Yard | September schedule not newly confirmed |
| Walthamstow Flea | July and October editions, no September date established |
| Marylebone Farmers' Market | Sundays 5,12,19,26 projected |
| Greenwich Market | 30 daily openings projected, exceptions unverified |
| Old Spitalfields Thursday Antiques | 2,9,16,23,30 projected |

Operator reconfirms Under The Flyover Flea 18 Sep 10–17 and Drumsheds Summer Flea 26 Sep 10–16; already counted. LFM projections: four Saturdays × 9 = 36; four Sundays × 7 = 28; five Wednesdays × 2 = 10; five Thursdays × 2 = 10; 84 projected occurrences, not independently published session dates. Both R retained.

## 210. Matrix-first: Roam LDN September 2027

Recomputed 72 prior titles from sections 61–63 and 65, excluding section 64's October list. Indexed https://roamldn.com/events/september/ explicitly exposes Old Spitalfields, Barking, Lower Marsh and Marylebone Farmers' Market; Spanish https://roamldn.com/es/eventos/septiembre/ corroborates Lower Marsh. Older English snapshot 275 total / 108 markets; prior newer Spanish/French 328 total / 108 markets. Four newly exposed titles are existing ledger identities.

| # | Comparator title | Canonical key | Disposition |
|---:|---|---|---|
| 1 | Acton Market | acton-general | Existing missing ledger |
| 2 | Alfies Antiques Market | alfies | Existing missing ledger |
| 3 | Beresford Square Market | beresford-square | Existing missing ledger |
| 4 | Berwick Street Market | berwick-street | Existing missing ledger |
| 5 | Bloomsbury Lunch Farmers' Market | LFM-Bloomsbury-Lunch | Existing missing ledger |
| 6 | Borough Market | borough-market | Existing missing ledger |
| 7 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 8 | Camden Market | camden-market | Existing missing ledger |
| 9 | Camden Passage Market | camden-passage | Existing missing ledger |
| 10 | Ridley Road Market | ridley-road | Existing missing ledger |
| 11 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 12 | Romford Market | romford | Existing missing ledger |
| 13 | Rupert Street Market | rupert-street | Existing missing ledger |
| 14 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 15 | Archway Market | archway | Existing missing ledger |
| 16 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 17 | Broadway Market | broadway-hackney | Existing missing ledger |
| 18 | Brockley Market | brockley | Existing missing ledger |
| 19 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 20 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 21 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 22 | Surrey Street Market | surrey-street | Existing missing ledger |
| 23 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 24 | Spitalfields Vinyl Market | spitalfields-vinyl | Existing missing ledger |
| 25 | Catford Market | catford | Existing missing ledger |
| 26 | Maida Hill Market | maida-hill | Existing missing ledger |
| 27 | Maltby Street Market | maltby-street | Existing missing ledger |
| 28 | Myddleton Road Market | myddleton-road | Existing missing ledger |
| 29 | Petticoat Lane Market | petticoat-lane | Existing missing ledger |
| 30 | Queen’s Sunday Market | queens-sunday | Existing missing ledger |
| 31 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 32 | Church Street Market | church-street | Existing missing ledger |
| 33 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 34 | Deptford Market | deptford | Existing missing ledger |
| 35 | East Street Market | east-street | Existing missing ledger |
| 36 | Exmouth Market | exmouth | Existing missing ledger |
| 37 | Swiss Cottage Farmers' Market | LFM-Swiss-Cottage | Existing missing ledger |
| 38 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 39 | Fulham Farmers' Market | fulham-farmers | Existing missing ledger |
| 40 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 41 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 42 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 43 | Woodgrange Market | woodgrange | Existing missing ledger |
| 44 | High Street Kensington Farmers' Market | LFM-High-Street-Kensington | Existing missing ledger |
| 45 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 46 | Horniman Market | horniman | Existing missing ledger |
| 47 | Islington Farmers' Market | LFM-Islington | Existing missing ledger |
| 48 | Victoria Park Market | victoria-park | Existing missing ledger |
| 49 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |
| 50 | Walthamstow Sunday Market | walthamstow-sunday-social | Existing missing ledger |
| 51 | Wanstead Market | wanstead | Existing missing ledger |
| 52 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 53 | Walthamstow Market | walthamstow-traditional | Existing missing ledger |
| 54 | Watney Market | watney | Existing missing ledger |
| 55 | Whitechapel Market | whitechapel | Existing missing ledger |
| 56 | Whitecross Street Market | whitecross | Existing missing ledger |
| 57 | Wood Street Indoor Market | wood-street-indoor | Existing missing ledger |
| 58 | Greenwich Market | greenwich | Existing missing ledger |
| 59 | Holcombe Market | HOLD | Held |
| 60 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 61 | Portobello Road Antiques Market | portobello-road | Alias/subformat |
| 62 | South Kensington Farmers' Market | LFM-South-Kensington | Existing missing ledger |
| 63 | Brick Lane Market | brick-lane-street | Existing missing ledger |
| 64 | Columbia Road Flower Market | columbia-road-flower | Existing missing ledger |
| 65 | Alexandra Palace Farmers’ Market | alexandra-palace-farmers | Existing missing ledger |
| 66 | Blackheath Farmers' Market | LFM-Blackheath | Existing missing ledger |
| 67 | Tufnell Park Market | tufnell-park | Existing missing ledger |
| 68 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 69 | West Green Market | west-green | Existing missing ledger |
| 70 | West Hampstead Farmers' Market | LFM-West-Hampstead | Existing missing ledger |
| 71 | The Blue Market | blue-market | Existing missing ledger |
| 72 | Bermondsey Antiques Market | bermondsey-antiques | Existing missing ledger |
| 73 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 74 | Barking Market | barking | Existing missing ledger |
| 75 | Lower Marsh Market | lower-marsh | Existing missing ledger |
| 76 | Marylebone Farmers' Market | LFM-Marylebone | Existing missing ledger |

76/108 observed titles, arithmetic difference 32, not a verified missing-record count. P retained. London Design Festival 18–26 Sep reconfirmed https://londondesignfestival.com/ ; Black on the Square previously counted. D&D Fan Expo remains separate extended entertainment. Open House provisional date superseded by primary evidence below; Totally Thames exact event dates remain unannounced. 

## 211. Matrix-first: London Travel Geek September 2027

https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-september/ indexed current snippet identifies Heritage Open Days 10–19 Sep, Great River Race 18 Sep and London Design Festival 18–26 Sep; opened snapshot still has 2026 title and text. Do not import previous year's programme. Great River Race organiser https://greatriverrace.org.uk/ explicitly confirms 18 Sep 2027; separate sporting event, no core increment. National Heritage Open Days https://www.heritageopendays.org.uk/ confirms 10–19 Sep national programme; specific Greater London venues/dates not yet established in this pass, no blanket ten-day London programme count. Specialist food guide https://www.londontravelgeek.co.uk/articles/london-food-festivals-2027/ says Meatopia 2027 dates unannounced; no September dates inferred. P retained; no complete month inventory.

## 212. Matrix-first: Visit London September 2027

https://www.visitlondon.com/things-to-do/london-by-month/september dated 4 November 2026. Targeted highlights and key dates review, not full linked programme. Black on the Square and LDF already counted. Great River Race now primary-confirmed as above; sporting stream. Totally Thames advertised 1–30 September but organiser https://thamesfestivaltrust.org/artistic-programme/totally-thames/ confirms annual September season and 2027 return without dated sessions; keep provisional exact range. Open House marked TBC by comparator, now confirmed by organiser:

| Ledger key | Identity | Borough | Venue | Dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| open-house-festival | Open House Festival | All 33 London boroughs | Participating buildings and sites | 11–19 Sep 2027 | 9 | Free public programme, some activities require advance booking | https://open-city.org.uk/open-house-festival |

Organiser explicitly confirms dates, programme release early summer and bookings mid-July. One festival identity and nine published envelope days, not nine independently verified sessions or 33 borough-level festival duplicates. Roam's earlier 12–20 Sep provisional window superseded. P retained.

## 213. Matrix-first: Time Out London September 2027

Dedicated https://www.timeout.com/london/london-events-in-september inaccessible. Targeted domain query returned other-month Labyrinth coverage rather than reliable new September core membership. Existing standing and car-boot crosswalks retained. No complete monthly or session inventory. P retained.

## 214. Matrix-first: Stallday September 2027

https://stallday.co.uk/vintage-markets snapshot dated 28 November lists 84 vintage/antiques/flea markets and 42 within the next seven days; not September denominator. Indexed https://stallday.co.uk/london-markets lists Spitalfields Arts Market dates extending to Dec 2027, existing programme; no fresh independent September session verification. No trader data copied. P retained.

## 215. Matrix-first: What's Going On September 2027

https://whatsgoingon.london/browse/events/september displays 282 total records including Markets 1, Community 6, Arts & Culture 17 and Food & Drink 5. Public category filter /browse/events/september?category=markets restricted. No attempt to bypass. Open House prior card https://whatsgoingon.london/events/s/e9c5dab4 still shows last 2026 edition and no announced date, despite new primary schedule. Do not identify it as the single market listing. P retained; no duplicate increment.

## 216. Matrix-first: The LDN Directory September 2027

https://theldndirectory.com/ still displays 74 site-wide live events and loading featured card. Targeted domain search did not return target-month inventory. N retained, not zero events.

## 217. Matrix-first: On In London September 2027

https://www.oninlondon.com/events/festivals retrieved; no Sep text match. Targeted search did not establish a dated September core listing. N retained, no exhaustive all-category search claimed.

## 218. Matrix-first: AskGreaterLondon September 2027

https://www.askgreaterlondon.co.uk/events direct retrieval timed out; indexed result shows current-day December live feed. No September-specific evidence, API not retested. N retained.

## 219. Matrix-first: OnToday Greater London September 2027

Both https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 retrieved, no Sep 2027 text match. No full month or all-category inventory. N retained.

## 220. Matrix-first: In London Today September 2027

https://www.inlondontoday.com/ December daily snapshot; find September 2027 returns no match. Targeted domain search did not establish September membership. N retained; do not infer from unrelated exhibition sources.

### Supplemental primary checks

Chelsea Arts Festival https://chelseaartsfestival.com/ confirms September 2027 return but no specific dates; hold, no day increment. Decorative Fair https://decorativefair.com/autumn-fair/ reconfirms 28 Sep–3 Oct, already production-covered; Tribal Art London co-located and individual 2027 access not independently verified, no extra count. London Card Show XL https://londoncardshow.co.uk/lcs-xl-info/ and ExCeL confirm 16–18 Apr, already counted section 98; no increment.

### September batch checkpoint

All 13 targeted September second-pass records appended. Jan–Sep 13/13 each; 117/156 (75%) second-pass records, 39 remaining. First pass 156/156; cumulative 86 P, 24 R, 46 N, 0 C unchanged. One additional dated core identity and nine published programme-envelope days: 318 missing core identities (157 standing, 161 dated), 640 published missing programme days. Annual/calendar and catalogue baseline SHAs unchanged from section 91 and neither contains Open House Festival; previous provisional lead not counted. Roam 76/108 observed titles, source restrictions, unannounced programmes and independently confirmed sessions remain outstanding. No production changes, application tests or deployment. Next: October, all 13 comparators.

## 221–222. Matrix-first: October Antiques Fair Map and London Farmers' Markets (1 December 2026)

Targeted batch across all thirteen comparator sites. Direct https://antiquesfairmap.co.uk/area/london/ retains ten entries and https://www.lfm.org.uk/markets-home/ lists nineteen; 28 distinct identities after overlap. Existing identity crosswalk reused.

| Identity | October disposition |
|---|---|
| Wimbledon Homes & Antiques Fair | No October date in published six-date programme |
| Crook Log | 3 Oct, previously counted |
| Hackney Flea Market | 16–17 Oct 10–17, reconfirmed |
| Giant London Flea | No October date established |
| Big South London Flea | 23 Oct 10–17, reconfirmed |
| Peckham Salvage Yard | 24 Oct 10–17, reconfirmed |
| Walthamstow Flea | 3 Oct 11–17, reconfirmed |
| Marylebone Farmers' Market | Sundays 3,10,17,24,31 projected |
| Greenwich Market | 31 daily openings projected, exceptions pending |
| Old Spitalfields Thursday Antiques | 7,14,21,28 projected |

Operator https://hackneyfleamarket.com/ explicitly confirms five October days across the four flea identities, already counted. LFM projection checked against all nineteen current operator entries: five Saturdays × 9 =45, five Sundays × 7 =35, four Wednesdays × 2 =8, four Thursdays × 2 =8, total 96 projected occurrences (Bloomsbury operates both Wed and Thu); not separately published dates. Both R retained.

## 223. Matrix-first: Roam LDN October 2027

Recomputed 95 titles from October list in section 64 and sections 66–68, excluding September section 65. Targeted indexed searches exposed Swiss Cottage, Ealing and Fulham Farmers' Markets, Holcombe Market and The Grove Market directly in target October pages https://roamldn.com/events/october/ ; https://roamldn.com/es/eventos/octubre/ ; https://roamldn.com/fr/evenements/octobre/ . All existing identities or aliases. English headline remains 332 events / 108 markets, Spanish older 268/108.

| # | Comparator title | Canonical key | Disposition |
|---:|---|---|---|
| 1 | Acton Market | acton-general | Existing missing ledger |
| 2 | Alfies Antiques Market | alfies | Existing missing ledger |
| 3 | Barking Market | barking | Existing missing ledger |
| 4 | Beresford Square Market | beresford-square | Existing missing ledger |
| 5 | Bermondsey Antiques Market | bermondsey-antiques | Existing missing ledger |
| 6 | Berwick Street Market | berwick-street | Existing missing ledger |
| 7 | Borough Market | borough-market | Existing missing ledger |
| 8 | Brixton Village | brixton-village-market-row | Existing missing ledger |
| 9 | Bromley Charter Market | bromley-charter | Existing missing ledger |
| 10 | Lewisham Market | lewisham | Existing missing ledger |
| 11 | Lower Marsh Market | lower-marsh | Existing missing ledger |
| 12 | Maida Hill Market | maida-hill | Existing missing ledger |
| 13 | Maltby Street Market | maltby-street | Existing missing ledger |
| 14 | Nag’s Head Indoor Market | nags-head-indoor | Existing missing ledger |
| 15 | Old Spitalfields Market | old-spitalfields-daily | Existing missing ledger |
| 16 | Deal Porter Square Market | deal-porter-square | Existing missing ledger |
| 17 | Deptford Market | deptford | Existing missing ledger |
| 18 | East Street Market | east-street | Existing missing ledger |
| 19 | Roman Road Square Market | roman-road-square | Existing missing ledger |
| 20 | Romford Market | romford | Existing missing ledger |
| 21 | Rupert Street Market | rupert-street | Existing missing ledger |
| 22 | Seven Sisters Market | seven-sisters | Existing missing ledger |
| 23 | Shepherd's Bush Market | shepherds-bush | Existing missing ledger |
| 24 | Stratford Indoor Market | stratford-indoor | Existing missing ledger |
| 25 | Tufnell Park Market | tufnell-park | Existing missing ledger |
| 26 | Twickenham Farmers' Market | LFM-Twickenham | Existing missing ledger |
| 27 | Camden Market | camden-market | Existing missing ledger |
| 28 | Catford Market | catford | Existing missing ledger |
| 29 | Petticoat Lane Street Food, Wentworth Street | petticoat-lane-food | Existing missing ledger |
| 30 | Pilgrim’s Way Market | pilgrims-way | Existing missing ledger |
| 31 | Queen’s Square Market | queens-square | Existing missing ledger |
| 32 | Ridley Road Market | ridley-road | Existing missing ledger |
| 33 | Archway Market | archway | Existing missing ledger |
| 34 | Balham Farmers' Market | LFM-Balham | Existing missing ledger |
| 35 | Broadway Market | broadway-hackney | Existing missing ledger |
| 36 | Brockley Market | brockley | Existing missing ledger |
| 37 | Camden Passage Market | camden-passage | Existing missing ledger |
| 38 | West Green Market | west-green | Existing missing ledger |
| 39 | West Hampstead Farmers' Market | LFM-West-Hampstead | Existing missing ledger |
| 40 | Wimbledon Farmers' Market | LFM-Wimbledon | Existing missing ledger |
| 41 | Woodgrange Market | woodgrange | Existing missing ledger |
| 42 | Alexandra Palace Farmers’ Market | alexandra-palace-farmers | Existing missing ledger |
| 43 | Blackheath Farmers' Market | LFM-Blackheath | Existing missing ledger |
| 44 | Brick Lane Market | brick-lane-street | Existing missing ledger |
| 45 | Chatsworth Road Market | chatsworth-road | Existing missing ledger |
| 46 | Columbia Road Flower Market | columbia-road-flower | Existing missing ledger |
| 47 | Food and Farmers Market at Beckenham Place Park | beckenham-place | Existing missing ledger |
| 48 | High Street Kensington Farmers' Market | LFM-High-Street-Kensington | Existing missing ledger |
| 49 | Highbury Fields Farmers' Market | LFM-Highbury-Fields | Existing missing ledger |
| 50 | Horniman Market | horniman | Existing missing ledger |
| 51 | Islington Farmers' Market | LFM-Islington | Existing missing ledger |
| 52 | Marylebone Farmers' Market | LFM-Marylebone | Existing missing ledger |
| 53 | Myddleton Road Market | myddleton-road | Existing missing ledger |
| 54 | Petticoat Lane Market | petticoat-lane | Existing missing ledger |
| 55 | Queen’s Sunday Market | queens-sunday | Existing missing ledger |
| 56 | Queens Park Farmers' Market | LFM-Queens-Park | Existing missing ledger |
| 57 | Ridley Road Sunday Collective | ridley-road-sunday | Existing missing ledger |
| 58 | Victoria Park Market | victoria-park | Existing missing ledger |
| 59 | Walthamstow Farmers' Market | LFM-Walthamstow | Existing missing ledger |
| 60 | Walthamstow Sunday Market | walthamstow-sunday-social | Existing missing ledger |
| 61 | Wanstead Market | wanstead | Existing missing ledger |
| 62 | Crystal Palace Food Market | crystal-palace-food | Existing missing ledger |
| 63 | Chapel Market | chapel | Existing missing ledger |
| 64 | Chrisp Street Market | chrisp-street | Existing missing ledger |
| 65 | Church Street Market | church-street | Existing missing ledger |
| 66 | Enfield Market | enfield | Existing missing ledger |
| 67 | Exmouth Market | exmouth | Existing missing ledger |
| 68 | Greenwich Market | greenwich | Existing missing ledger |
| 69 | Portobello Road Market | portobello-road | Existing missing ledger |
| 70 | Queen’s Market | queens-market | Existing missing ledger |
| 71 | Spitalfields Vinyl Market | spitalfields-vinyl | Existing missing ledger |
| 72 | Stratford Outdoor Market | stratford-outdoor | Existing missing ledger |
| 73 | Street Food Market at St James’s Piccadilly | st-james-street-food | Existing missing ledger |
| 74 | Strutton Ground Market | strutton-ground | Existing missing ledger |
| 75 | Surrey Street Market | surrey-street | Existing missing ledger |
| 76 | Tachbrook Street Market | tachbrook | Existing missing ledger |
| 77 | Walthamstow Market | walthamstow-traditional | Existing missing ledger |
| 78 | Watney Market | watney | Existing missing ledger |
| 79 | Whitechapel Market | whitechapel | Existing missing ledger |
| 80 | Whitecross Street Market | whitecross | Existing missing ledger |
| 81 | Wood Street Indoor Market | wood-street-indoor | Existing missing ledger |
| 82 | Lloyd Park Saturday Market | lloyd-park | Existing missing ledger |
| 83 | Lymington Avenue Market | HOLD | Held |
| 84 | North Cross Road Market | north-cross-road | Existing missing ledger |
| 85 | Notting Hill Farmers' Market | LFM-Notting-Hill | Existing missing ledger |
| 86 | Parliament Hill Farmers' Market | LFM-Parliament-Hill | Existing missing ledger |
| 87 | Pimlico Road Farmers' Market | LFM-Pimlico-Road | Existing missing ledger |
| 88 | Portobello Green Vintage Market | portobello-green | Existing missing ledger |
| 89 | Portobello Road Antiques Market | portobello-road | Alias/subformat |
| 90 | Roman Road Market | roman-road | Existing missing ledger |
| 91 | South Kensington Farmers' Market | LFM-South-Kensington | Existing missing ledger |
| 92 | Stepney City Farm Farmers Market | stepney-farm | Existing missing ledger |
| 93 | Stoke Newington Farmers' Market | stoke-newington-farmers | Existing missing ledger |
| 94 | Telegraph Hill Market | telegraph-hill | Existing missing ledger |
| 95 | Stroud Green Market | stroud-green | Existing missing ledger |
| 96 | Swiss Cottage Farmers' Market | LFM-Swiss-Cottage | Existing missing ledger |
| 97 | Holcombe Market | HOLD | Held |
| 98 | Ealing Farmers' Market | LFM-Ealing | Existing missing ledger |
| 99 | Fulham Farmers' Market | fulham-farmers | Existing missing ledger |
| 100 | The Grove Market | the-grove | Existing missing ledger |

100 observed title strings against 108 headline listings; arithmetic gap eight, not verified missing distinct records. P retained; not session-level reconciliation. Ealing temporary-address and Grove alias cautions retained. Chelsea History Festival dates explicitly usual/unconfirmed. MCM 24–26 Oct already counted; unusual Sunday–Tuesday dates require release recheck. Whisky Show, previously uncounted section 67 lead, now reconfirmed in official ticket sale.

| Ledger key | Identity | Borough | Venue | Dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| whisky-show-london | Whisky Show | City of London | Old Billingsgate | 1–3 Oct 2027 | 3 | From £85, day-specific tiers and hours pending | https://whiskyshow.com/london/ ; https://www.thewhiskyexchange.com/events/16729/whisky-show |

French Roam earlier comparator membership, not confirmed market-category classification. Distinct from Welcome to Whisky in February. Ticket price is advertised minimum, not all-day tariff. 

## 224. Matrix-first: London Travel Geek October 2027

Monthly https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-october/ updated 21 Nov but explicitly covers 2026 annual fixtures; no dates or prices extrapolated. Target-year major-event heading https://www.londontravelgeek.co.uk/whats-on/big-events/ has thirteen cards, 1–30 Oct: Andrea Bocelli, The Island, Bootleg Beatles, EPICA, Teskey Brothers, Paloma Faith, S Club, KPop Demon Hunters Golden World Tour, Mika, Texas, Laura Pausini, Meshuggah, The Humans. All extended concerts or theatre openings; no individual ticket verification or core increment. Exhibition guide https://www.londontravelgeek.co.uk/articles/london-exhibitions-2027/ names Piero della Francesca, primary National Gallery https://www.nationalgallery.org.uk/exhibitions/piero-della-francesca confirms 2 Oct 2027–30 Jan 2028; separate extended exhibition, tariff pending. David Hockney opening lead 7 Oct comparator-only in this pass. Vegan Life Live co-located grouped programme reconfirmed 22–24 Oct by https://london.omyogashow.com/ ; no duplicate. London Restaurant Festival 2027 dates pending. P retained.

## 225. Matrix-first: Visit London October 2027

https://www.visitlondon.com/things-to-do/london-by-month/october updated 30 Nov. Targeted highlights and key dates reviewed, not all linked recommendations. BFI dates primary-confirmed below; Frieze and London Literature Festival TBC. Black History Month, Halloween, Oktoberfest and school half term are themes, not standalone dated programmes. Harry Potter studio outside Greater London; routine attractions and ongoing theatre separate. Correct guide's stale clock-change date: 31 Oct 2027, not 25 Oct.

| Ledger key | Identity | Borough | Venue | Dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| bfi-london-film-festival | BFI London Film Festival | Multiple London boroughs | Participating London cinemas and venues | 6–17 Oct 2027 | 12 | Ticketed screenings and other sessions; target-year prices pending | https://www.bfi.org.uk/london-film-festival/news/70th-bfi-london-film-festival-announces-lff-audience-award-winners |

BFI explicitly announces 71st edition dates. London programme venue list pending; national partner venues excluded from London listings. One festival identity, twelve published envelope days; no individual sessions yet verified. Distinct from BFI Flare. P retained.

## 226. Matrix-first: Time Out London October 2027

Dedicated https://www.timeout.com/london/london-events-in-october inaccessible. Targeted search did not return reliable newly dated October 2027 core events; older Labyrinth announcement relates to July. Standing market crosswalk reused, not a complete October inventory. P retained.

## 227. Matrix-first: Stallday October 2027

https://stallday.co.uk/vintage-markets retrieved rolling directory, not October denominator. Previously identified London Antique & Vintage Textile Fair 17 Oct reconfirmed by https://www.textilesociety.org.uk/event/london-antique-vintage-textile-fair-2 and antique doll/bear/toy fair 10 Oct by https://antiquedollbearandtoyfair.com/ ; both already counted. Doll fair page contains older 2026 text, newer explicit 2027 heading controls. No additional roster or dated card extracted. P retained.

## 228. Matrix-first: What's Going On October 2027

https://whatsgoingon.london/browse/events/october retrieved snapshot explicitly says October 2026, not target year. Do not use its headline as 2027 denominator. No new independently verified target-year membership from targeted search; previously recorded Mind Body Soul 22–24 Oct and Card Market 31 Oct retained. P retained, not complete.

## 229. Matrix-first: The LDN Directory October 2027

https://theldndirectory.com/ shows 74 live site-wide events and loading featured card. Targeted domain search did not establish October inventory. N retained.

## 230. Matrix-first: On In London October 2027

https://www.oninlondon.com/events/festivals retrieved; find Oct gives no match. Targeted search did not establish reliable October membership. N retained, not zero events.

## 231. Matrix-first: AskGreaterLondon October 2027

https://www.askgreaterlondon.co.uk/events timed out; targeted domain search did not yield target-month inventory. API not retested. N retained.

## 232. Matrix-first: OnToday Greater London October 2027

Both https://greater-london.ontoday.uk/?category=Shopping+%26+Markets and https://greater-london.ontoday.uk/?category=Shopping+%26+Markets&page=2 retrieved, find Oct 2027 returns no match. No all-category inventory. N retained.

## 233. Matrix-first: In London Today October 2027

https://www.inlondontoday.com/ current daily December snapshot, find October 2027 no match; targeted domain search no reliable October membership. N retained.

### Supplemental primary discoveries

| Ledger key | Identity | Borough | Venue | Published dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| goldsmiths-fair | Goldsmiths' Fair | City of London | Goldsmiths' Hall | 21–26 Sep and 28 Sep–3 Oct | 12 | Ticketed, 2027 tariff not yet verified | https://www.goldsmithsfair.co.uk/ ; https://www.goldsmithsfair.co.uk/apply/ |
| hali-london | HALI London 50th anniversary fair and programme | Multiple, precise boroughs pending | Central London multiple venues | 18–24 Oct | 7 | Exact visitor eligibility and tariff pending | https://www.hali.com/editorial/hali-london-returns-to-celebrate-50-years-of-hali-magazine |

Goldsmiths' homepage and dated exhibitor application both agree on two six-day periods. About page conflicts by ending first week 27 Sep; hold that extra day pending visitor schedule. Visitor page still uses 2026 tariff; don't copy. HALI organiser confirms revised 18–24 October dates and fair plus lectures/exhibitions, seven-day envelope only, actual fair opening dates and public ticket details pending. No duplicate child programme increments. Supplemental independent primary discoveries, not established comparator memberships. Knit + Stitch, Frieze, PAD and Chelsea History Festival dates remain held. Royal Docks Originals autumn 2027 month-long return announced https://www.royaldocks.london/articles/royal-docks-originals-returns-for-2027 but precise dates not published; no increment.

### October batch checkpoint

All 13 targeted October investigation records appended. Jan–Oct 13/13 each; 130/156 (83.3%) second-pass records, 26 remaining. First pass 156/156; cumulative 86 P, 24 R, 46 N, 0 C unchanged. Four additional core dated identities, 34 published programme dates/envelope days (Whisky Show 3, BFI 12, Goldsmiths 12, HALI 7), including nine September days. Cumulative 322 missing core identities (157 standing, 165 dated), 674 published missing programme days. Production annual/calendar and catalogue baseline SHAs unchanged from section 91; none of four newly counted identities present. Roam 100/108 observed titles, arithmetic gap eight; restricted and stale inventories, HALI details, Goldsmiths discrepancy and individual programme sessions remain outstanding. No production edits, application tests or deployment. Next: November, all 13 comparators.

## 234–235. Matrix-first: November Antiques Fair Map and London Farmers' Markets (1 December 2026)

Reopened https://antiquesfairmap.co.uk/area/london/ (10 records) and https://www.lfm.org.uk/markets-home/ (19 operator identities); existing crosswalk of 28 distinct identities after Marylebone overlap reused. No fresh full dated-instance enumeration.

| Identity | November disposition |
|---|---|
| Wimbledon Homes & Antiques Fair | No November date in published six-date programme |
| Crook Log | No November date in published four-date programme |
| Hackney Flea Market | 27–28 Nov, already counted; operator https://hackneyfleamarket.com/ |
| Marylebone Farmers' Market | Sundays 7,14,21,28 projected |
| Greenwich Market | 30 daily openings projected, festive exceptions pending |
| Old Spitalfields Thursday Antiques | 4,11,18,25 projected |

LFM has four Saturdays, Sundays, Wednesdays and Thursdays in November: 4 × (9+7+2+2) = 80 projected openings, not separately published date confirmations; holiday and operational exceptions unresolved. Both R retained.

## 236. Matrix-first: Roam LDN November 2027

Important rollover discovery: indexed https://roamldn.com/events/november/ now explicitly says November 2027, snapshot 1 Dec 2026, 312 listings including 108 markets, 87 tours, 30 classes/activities, 29 concerts, 18 performances, 17 comedy, 12 exhibitions, 6 classical/opera, 3 nightlife, 1 dance, 1 film. Direct open returned the older 22 Nov snapshot for November 2026 (894 total/142 markets). Do not mix the two. Targeted Acton/Borough searches yielded no unambiguous November 2027 named market cards; indexed calendar exposes aggregate day counts and non-recurring entertainment rather than those cards. Market title numerator not established. Earlier section 69 N superseded by P (target-year partial inventory now surfaced, not fully reconciled).

Indexed target-month evidence includes Lost Evenings X, 4–7 Nov, OVO Arena Wembley, independently confirmed by https://www.ovoarena.co.uk/events/detail/frank-turner ; extended music festival stream, no core increment. Renaissance Festival London on 19 Nov at Hackney Church is a comparator performance lead, scope/organiser verification pending. Red Bull Dance Your Style World Final, 6 Nov at Copper Box, extended dance/sport lead pending primary verification. Other entertainment picks not counted as core events. No 2026 Christmas cards migrated.

## 237. Matrix-first: London Travel Geek November 2027

https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-november/ explicitly covers November 2026. Major-events guide https://www.londontravelgeek.co.uk/whats-on/big-events/ target-year section contains seven cards: Billy Ocean, Powerwolf, Lost Evenings X, Nanny McPhee, West Side Story, Within Temptation, Ricky Gervais. All seven classified extended entertainment, not seven core gaps. Lost Evenings dates independently confirmed as above. EFG London Jazz Festival organiser https://efglondonjazzfestival.org.uk/ confirms 12–21 Nov 2027, already recorded in extended stream section 87; do not count twice. Exhibition guide https://www.londontravelgeek.co.uk/articles/london-exhibitions-2027/ contains continuing exhibition runs; not exhaustive session reconciliation. P retained.

## 238. Matrix-first: Visit London November 2027

https://www.visitlondon.com/things-to-do/london-by-month/november and https://www.visitlondon.com/things-to-do/whats-on/christmas/best-christmas-markets-in-london still show 2026 seasonal programming. Do not project Winter Wonderland, Christmas at Kew or market dates from that season. Lord Mayor's Show previous annual lead now independently confirmed for 2027 by City of London Corporation; specific parade route, timings and 2027 accessibility information pending.

| Ledger key | Identity | Borough | Venue | Dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| lord-mayors-show | Lord Mayor's Show | City of London | City streets; exact route pending | 13 Nov 2027 | 1 | Public parade; 2027 viewing arrangements pending | https://news.cityoflondon.gov.uk/guide-for-participants-and-float-holders/ ; https://news.cityoflondon.gov.uk/lord-mayors-show-guide-for-city-hospitality-venues/ |

Official event homepage still features 2026. Corporation's explicit future date controls. One new missing core dated identity; not claimed as a target-year Visit London card. P retained.

## 239. Matrix-first: Time Out London November 2027

https://www.timeout.com/london/london-events-in-november inaccessible. No target-year inventory extracted in this pass; existing standing crosswalk not proof of complete coverage. P retained from earlier evidence.

## 240. Matrix-first: Stallday November 2027

https://stallday.co.uk/vintage-markets rolling directory and https://stallday.co.uk/markets/borough-market/on/2027-11-07 indexed dated card (110 advertised traders) surfaced. Existing Borough Market identity; roster is a platform listing, not proof each trader will attend. Handmade in Highgate 19–21 and 26–28 Nov independently announced https://hand-made-in-highgate.com/future-fairs-and-application-details/ ; already counted, no new increment. No full November denominator. P retained.

## 241. Matrix-first: What's Going On November 2027

https://whatsgoingon.london/browse/events/november explicitly displays November 2026. No new 2027 membership extracted from this surface. Earlier P retained.

## 242. Matrix-first: The LDN Directory November 2027

https://theldndirectory.com/ still displays 74 site-wide live events and loading featured card. No target-month inventory extracted. N retained.

## 243. Matrix-first: On In London November 2027

https://www.oninlondon.com/events/festivals retrieved general category page; no November 2027 inventory established. N retained.

## 244. Matrix-first: AskGreaterLondon November 2027

https://www.askgreaterlondon.co.uk/events timed out; no dated inventory extracted. API not retested. N retained.

## 245. Matrix-first: OnToday Greater London November 2027

https://greater-london.ontoday.uk/?category=Shopping+%26+Markets retrieved rolling category, not a November 2027 export. No target-month inventory established; N retained.

## 246. Matrix-first: In London Today November 2027

https://www.inlondontoday.com/ currently displays 1 Dec 2026 daily content and 2026 Christmas guides. No November 2027 inventory extracted. N retained.

### Supplemental primary evidence and holds

- Spirit of Christmas Fair 1–7 Nov reconfirmed https://www.spiritofchristmasfair.co.uk/ ; already present in production (section 98), no increment.
- Co-located Luxury Travel Fair 5–7 Nov 2027 explicitly announced in https://www.spiritofchristmasfair.co.uk/exhibiting . Its own venue and visitor pages still give 2026 dates and ticket arrangements. Record dated lead; defer increment until 2027 public access and separate/grouped programme policy resolved.
- Handmade Chelsea public 11–13 Nov confirmed https://www.handmadeinbritain.co.uk/handmade-chelsea-the-contemporary-craft-and-design-fair/ ; 10 Nov preview separate, already counted.
- Primrose Hill Street Fair 28 Nov 2027, free entry, https://irvinleisure.co.uk/upcoming-funfairs/primrose-hill-street-fair-nov-2027-free-entry/ ; operator's directory labels future funfairs proposed, retain provisional lead pending permission/confirmation. Separate from weekly Primrose Hill Food Market.

### November batch checkpoint

All thirteen targeted November investigation records appended. Jan–Nov each 13/13; second-pass 143/156 (91.7%), 13 remaining. First pass 156/156. Current status distribution 87 P, 24 R, 45 N, 0 C (November Roam N upgraded to P; earlier matrix snapshot retained as historical). One additional counted core dated identity, one programme day. Cumulative 323 missing core identities (157 standing, 166 dated), 675 published missing programme days. Production baseline blobs checked unchanged from section 91 and neither contains Lord Mayor's Show. No production edits, application tests or deployment. November Roam 108 headline market listings without verified title numerator; full extraction, session verification and unannounced Christmas programmes remain unresolved. Next: December, all 13 comparators.

## 247–248. Matrix-first: December Antiques Fair Map and London Farmers' Markets (1 December 2026)

Reopened https://antiquesfairmap.co.uk/area/london/ (10 records) and https://www.lfm.org.uk/markets-home/ (19 operator locations). Existing 28-identity crosswalk retained. Crook Log and Wimbledon have no December edition in their published 2027 programmes. Marylebone Sunday pattern would yield 5, 12, 19, 26 Dec; Old Spitalfields Thursday antiques pattern 2, 9, 16, 23, 30 Dec; Greenwich daily pattern requires festive exceptions. No newly announced December dates established from these two directories.

LFM nominal projection: four Saturdays × 9, four Sundays × 7, five Wednesdays × 2 and five Thursdays × 2 = 84 possible openings before exceptions. Christmas Day falls on Saturday, Boxing Day on Sunday; no assumption these markets will operate. Operator's 51-week claim does not identify exact Christmas closures. Both R retained.

## 249. Matrix-first: Roam LDN December 2027

Direct https://roamldn.com/events/december/ and French/Spanish equivalents https://roamldn.com/fr/evenements/decembre/ and https://roamldn.com/es/eventos/diciembre/ explicitly describe December 2026. Spanish indexed 1293 total is not a target-year denominator. Seasonal https://roamldn.com/london-christmas-markets-and-winter-events/ is 2026–27, not 2027–28. Targeted year searches did not establish December 2027 market membership. N retained. No extrapolation from November rollover, and no assumption of zero events.

## 250. Matrix-first: London Travel Geek December 2027

https://www.londontravelgeek.co.uk/whats-on/big-events/ (updated 30 Nov) contains five target-month cards: The Winslow Boy (1 Dec), Bros (3 Dec), Heilung (8 Dec), Sophie Ellis-Bextor (15 Dec), Human League (19 Dec). All extended entertainment, not individually ticket-verified here. Dedicated https://www.londontravelgeek.co.uk/articles/things-to-do-in-london-in-december/ is explicitly 2026. Food guide https://www.londontravelgeek.co.uk/articles/london-food-festivals-2027/ gives London Vegan Fayre 4 Dec; organiser https://www.vegfest.co.uk/about-2/our-events/ explicitly marks 4 Dec 10–18 TBC. Do not promote to confirmed or assume 2026 venue. Exhibition guide https://www.londontravelgeek.co.uk/articles/london-exhibitions-2027/ names ongoing exhibitions including Simone Leigh through 12 Dec, separately tracked extended exhibitions. P retained.

## 251. Matrix-first: Visit London December 2027

https://www.visitlondon.com/things-to-do/london-by-month/december and https://www.visitlondon.com/things-to-do/whats-on/christmas/best-christmas-markets-in-london explicitly cover December 2026/January 2027. No direct late-2027 comparator inventory established. The Christmas Independent Ceramics Market in the latter guide refers to 2026; its future editions now verified independently in section 253. N retained for target-year comparator inventory, not an assertion of no events. Historic Royal Palaces' own 2027 newsletter confirms the following separate seasonal programmes; recorded as extended family/heritage experiences pending product scope decision, not additional core market identities.

| Programme | Venue / borough | Published run | Status |
|---|---|---|---|
| Christmas at the Tower of London | Tower of London, Tower Hamlets | 27 Nov 2027–3 Jan 2028 | Announced envelope; individual openings/prices pending |
| Winter Palace: A Christmas Beast Ball | Hampton Court Palace, Richmond upon Thames | 27 Nov 2027–3 Jan 2028 | Announced envelope, distinct from Festive Fayre and ice rink |
| Christmas at Kensington Palace | Kensington Palace, Kensington and Chelsea | 27 Nov 2027–3 Jan 2028 | Announced envelope; programme and prices pending |

Primary https://www.hrp.org.uk/travel-trade/fanfare-newsletter/ ; https://www.hrp.org.uk/hampton-court-palace/whats-on/winter-palace/ visitor page still describes 2026/27 edition, explicitly says return in 2027. No daily opening assumptions or import of existing year's admission/accessibility details. Hillsborough Castle outside London.

## 252. Matrix-first: Time Out London December 2027

https://www.timeout.com/london/shopping/christmas-markets-and-fairs-in-london and https://www.timeout.com/london/news/christmas-market-opening-dates-2026-110626 refer to 2026 Christmas season; no 2027 late-season market opening dates independently established through these pages. P retained based on earlier extended exhibition/standing coverage; not a complete target-month extraction.

## 253. Matrix-first: Stallday December 2027 and ceramics market year schedule

https://stallday.co.uk/christmas-markets current rolling season is primarily December 2026. Several entries lack next announced dates; neither 2026 market dates nor generic return claims imported as 2027. https://stallday.co.uk/markets/spitalfields-arts-market and official https://www.spitalfields.co.uk/spitalfields-arts-market/ support existing 3–5 Dec 2027 edition; no duplicate count. Hampton Court Palace Festive Fayre 3–5 and 10–12 Dec 2027 reconfirmed in HRP newsletter, already counted in section 96. https://stallday.co.uk/markets/independent-ceramics-market lists Feb 14 2027; independent organiser calendar exposes the full five-day 2027 programme below. December membership on Stallday itself not demonstrated.

| Ledger key | Identity | Borough | Venue | Dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| independent-ceramics-market-peckham | Independent Ceramics Market | Southwark | Unit 8, Copeland Park, 133 Copeland Road SE15 3SN | 14 Feb, 11–12 Sep, 4–5 Dec 2027 | 5 | Advertised £2 entry; advance fees may differ | https://independentceramicsmarket.com/ |

Organiser website lists 11–17 for all five dates; linked date-specific ticket pages establish target year: https://www.eventbrite.co.uk/e/independent-ceramics-market-valentines-edition-tickets-1997327255588 ; https://www.eventbrite.co.uk/e/independent-ceramics-market-tickets-2003501139842 ; https://www.eventbrite.co.uk/e/independent-ceramics-market-tickets-2003501537030 ; https://www.eventbrite.co.uk/e/christmas-independent-ceramics-market-tickets-2003501961299 ; https://www.eventbrite.co.uk/e/christmas-independent-ceramics-market-tickets-2003502416661 . 4 Dec ticket header 11–13 conflicts with general 11–17 visitor programme; treat as possible timed-entry slot, recheck before publication. Distinguish Christmas and Valentine's editions from separate market identities; one series, five published days. No existing production ID or previously counted ledger identity. Stallday P retained; no full December roster extraction.

## 254. Matrix-first: What's Going On December 2027

https://whatsgoingon.london/browse/events/december is 2026, but indexed individual detail pages have explicit December 2027 sessions. https://whatsgoingon.london/events/s/15bad432 Aladdin at Lyric Hammersmith, official https://lyric.co.uk/shows/aladdin-2027/ confirms 7 Dec 2027–9 Jan 2028 with more dates to be announced, extended theatre. https://whatsgoingon.london/events/s/c7cb4385 Art of Christmas independent National Gallery tour shows 3,10,17 Dec; organiser tickets not independently verified, extended tour. https://whatsgoingon.london/events/s/7e661df8 Funk of Chaka Khan 10 Dec is extended music, primary date pending. https://whatsgoingon.london/events/s/c7417fd9 professional paediatric life support course and https://whatsgoingon.london/events/s/55c7bf13 professional driver training excluded as occupational courses, not public discovery events. Other indexed networking, workshops and gallery lates require independent verification; no exhaustive inventory. P retained.

## 255. Matrix-first: The LDN Directory December 2027

https://theldndirectory.com/ still reports 74 site-wide live events, featured event loading. No December-specific target-year cards exposed. N retained.

## 256. Matrix-first: On In London December 2027

https://www.oninlondon.com/events/festivals retrieved rolling category; indexed December 2027 search did not establish reliable core membership. Existing 2026 Christmas articles remain 2026. N retained.

## 257. Matrix-first: AskGreaterLondon December 2027

https://www.askgreaterlondon.co.uk/events timed out; target-month search did not yield reliable inventory. N retained; no API tested in this batch.

## 258. Matrix-first: OnToday Greater London December 2027

https://greater-london.ontoday.uk/?category=Shopping+%26+Markets retrieved; find for Dec 2027 returned no match. Targeted domain search did not establish target-year listings. Not an all-category extraction. N retained.

## 259. Matrix-first: In London Today December 2027

https://www.inlondontoday.com/ explicitly shows Christmas, Boxing Day and New Year's Eve 2026, with New Year's Day 2027 only. No December 2027 listing set located. N retained.

### Supplemental dated discovery and seasonal hold

| Ledger key | Identity | Borough | Venue | Dates | Days | Admission | Primary |
|---|---|---|---|---|---:|---|---|
| diy-art-market-peckham | DIY Art Market | Southwark | Unit 8, Copeland Park | 13 Feb 2027, 11–17 | 1 | Ticket terms not independently extracted | https://www.eventbrite.co.uk/e/diy-art-market-valentines-edition-tickets-1997326648773 |

Organiser-authored ticket listing confirms the Valentine's edition; distinct art market from ceramics market at same venue. Direct https://www.diyartmarket.com/ inaccessible in this pass. No December DIY Art Market date confirmed, and no previous ledger/production matching identity. Count as supplemental February discovery, not December comparator membership.

GLOW at Christmas https://glowatchristmas.com/ announces Holland Park light-art exhibition in November and December 2027, no precise dates. Kensington and Chelsea; record date-pending lead, not a counted dated gap. The major Christmas markets, light trails, local festive fairs and New Year's Eve fireworks require 2027/28-specific organiser announcements; current 2026/27 pages are not evidence.

### Final second-pass checkpoint

All thirteen December investigation records appended; Jan–Dec 13/13 each. First pass 156/156; targeted second pass 156/156 (100%). Latest aggregate status 87 P, 24 R, 45 N, 0 C, unchanged from section 246; earlier matrix was a historical snapshot. P = partial target evidence, R = standing recurrence evidence, N = no usable target-month inventory located, C = fully reconciled. Completion of investigation attempts does not imply comparator completeness, verified recurring sessions or production parity.

Two additional counted core dated identities, six published days (one February DIY Art Market, one February ceramics, two September ceramics, two December ceramics). Cumulative 325 missing core identities (157 standing, 168 dated), 681 published missing programme days; programme days not necessarily individually verified sessions, and projections excluded. Production baseline annual/calendar and catalogue blobs unchanged from section 91, no matching ceramics/art market identity in those files. No production changes, application tests or deployment.

### Recommended next phase

Freeze the second-pass checkpoint; generate a deduplicated machine-readable staging register from all counted ledger sections with source, dates, precision, borough, venue, admission, recurrence and exception status. Validate the aggregate counts against unique keys, cross-references and date ranges before implementing. Retain incomplete source extraction as a separate reconciliation backlog (including Roam month-title deficits and restricted inventories); schedule later announcement checks rather than repeatedly treating unannounced 2027 programmes as discoverable now. Do not claim full competitor parity until the stated completion criteria are met.

## 260. Final research handoff — 1 December 2026

This is the authoritative closing checkpoint for PR #57, not a claim that the 2027 source universe is completely reconciled. All earlier running totals and matrices are retained as dated research evidence, superseded by this section and the canonical [2027 event staging register](2027-event-staging-register.json). The original evidence lines have been preserved so the register's line references remain meaningful. The register's audit and benchmark blob references deliberately identify the immutable extraction snapshots, not these subsequent editorial versions.

### Reconciled results

| Measure | Final result |
|---|---:|
| Comparator sites | 13 |
| Borough research areas | 32 boroughs plus City of London |
| First-pass site-month investigations | 156 / 156 |
| Targeted second-pass site-month investigations | 156 / 156 |
| Distinct missing research identities | 324 |
| Standing series | 157 |
| Dated programme identities | 167 |
| Published programme days, including one additional dated standing-series occurrence | 680 |
| Dated programmes with ISO 8601 date arrays | 167 / 167 |
| Simple weekly recurrence candidates | 68 |
| Records with source URL(s) and venue label | 324 / 324 |
| Records with no extracted admission evidence | 181 |
| Records requiring admission review (including absent, unknown or caveated evidence) | 273 |
| Unassigned borough | 1 |

The preceding 325 identities / 681 days included a duplicate wedding fair. Sections 104 and 117 both counted the same Hampstead and Regent's Park Wedding Fair (31 January 2027, London Marriott Hotel Regents Park, same organiser ticket URL). Retain `hampstead-regents-wedding-fair`, retire `hampstead-wedding-fair` as an alias and preserve both evidence references. Correct the old totals by one dated identity and one day. Two mis-extracted schedule fields were corrected and closure/preview dates were explicitly excluded. The register was read back and its counts reconciled. This is not a fresh live-source re-verification of every record.

The 680 days are the sum of dated programme days and one additional published standing-series date, not 680 unique calendar dates, independently confirmed sessions or unrestricted general-public openings. They include date-range envelopes, some restricted/member sessions and council-generated dates requiring holiday checks. Standing recurrence projections are excluded. The 68 weekly candidates must not be expanded automatically without holiday and schedule review. No source or research record is automatically production-ready.

### Final site-month investigation matrix

P = partial target-year evidence; R = standing recurrence/series evidence, not independently confirmed dates; N = no usable target-month inventory established; C = complete reconciliation. Both investigation passes were recorded for every cell. The matrix describes evidence, not calendar completeness.

| Website | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| What's Going On | P | P | P | P | P | P | P | P | P | P | P | P |
| The LDN Directory | P | P | N | N | N | N | N | N | N | N | N | N |
| London Travel Geek | P | P | P | P | P | P | P | P | P | P | P | P |
| On In London | P | P | P | P | P | P | P | N | N | N | P | N |
| Time Out London | P | P | P | P | P | P | P | P | P | P | P | P |
| Antiques Fair Map | R | R | R | R | R | R | R | R | R | R | R | R |
| Roam LDN | P | P | P | P | P | P | P | P | P | P | P | N |
| Stallday | P | P | P | P | P | P | P | P | P | P | P | P |
| London Farmers' Markets | R | R | R | R | R | R | R | R | R | R | R | R |
| Visit London | P | P | P | P | P | P | P | P | P | P | P | N |
| AskGreaterLondon | P | N | N | N | N | N | N | N | N | N | N | N |
| OnToday Greater London | P | N | N | N | N | N | N | N | N | N | N | N |
| In London Today | P | P | P | P | P | N | N | N | N | N | N | N |

Totals: **87 P, 24 R, 45 N, 0 C** (156 cells). The five changes from the first-pass snapshot are In London Today February–May (carryover evidence) and Roam November (indexed 2027 rollover). Roam's November direct-page and indexed years differ; December remains unavailable for the target year. Preserve partial/blocked statuses even after investigations are complete.

### Scope of closure and follow-up

The original issue #56 is a product benchmark and planning task; this PR supplies the research and does not implement new application features or calendar data. The more ambitious parity completion criteria in section 1 remain open as follow-up research, not silently relaxed. Maintain the distinction between source discovery, source inventory extraction, identity/session matching, and verified publication.

| Remaining work | Disposition / owner |
|---|---|
| Add staged standing and dated events, by bounded batches | Separate data implementation PRs under borough research / data integrity workstreams; validate primary dates, venue/borough, admission, exceptions, public eligibility and grouping before release |
| Unresolved comparator inventories and Roam title/headline gaps | Separate event reconciliation workstream; revisit on target-year source rollover, improved access or new published data |
| Unannounced late-2027 and holiday programmes | Scheduled/periodic date verification; do not extrapolate 2026 schedules |
| Extended entertainment and long-running exhibitions | Scope decision before inclusion; do not inflate core counts |
| Price, location, date and recurrence schema | Coordinate #31 and #43; unknown price is not free, provisional rule is not a confirmed dated instance |
| Visitor discovery features | Existing #31, #45, #44, #46 and #50; sequence in benchmark |
| Mobile/accessibility and interactive competitor tests | Follow-up evidence/testing where necessary; no end-to-end competitor parity claim |

Research acceptance, production acceptance and full comparator parity are three different gates. The present snapshot is sufficient for review of the research/planning PR; subsequent publication must be independently validated, including where primary source links are stale, inaccessible or contain conflicting information.

## 261. Living implementation tracking

The [2027 event verification and publication tracker](2027-event-publication-tracker.md) is the living companion to this frozen research snapshot. It inventories the existing annual schedule, tracks all 324 staged identities and records new discoveries and implementation evidence. Update it with each data PR under #59; do not overwrite historical research counts. Existing code presence is not independent verification.
