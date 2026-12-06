# Event audit — 2026 baseline and 2027 planning

Audit snapshot: 27 November 2026.

## 1. Purpose and scope

This document is the consolidated record of two audits:

- the 2026 schedule review, including source comparisons and decisions about dates, recurrence, hours and venues;
- the audit of 58 generated date-specific Chiswick Calendar URLs and the replacement of unstable destinations with stable event pages.

The audit distinguishes confirmed organiser-published information from recurring patterns carried forward for planning. A recurring pattern does not, by itself, confirm every 2027 date. The public calendar year remains controlled by `ACTIVE_YEAR`; this audit does not activate 2027.

## 2. Recurring-event exclusion model

The annual schedule uses one `exclude` object for exceptions to recurring events:

```js
exclude: {
  months: [1],                 // 1–12; 1 is January
  dates: ["2026-12-06"]        // exact local calendar dates, YYYY-MM-DD
}
```

- `months` and `dates` are optional arrays; an omitted array means no exclusions at that granularity.
- Month numbers are one-based, matching `overridesByMonth` and ordinary calendar notation.
- Date exclusions must be real calendar dates in `YYYY-MM-DD` form.
- The event engine validates the object shape, supported keys, month range and date values before applying exclusions.
- The same rules apply to monthly and weekly recurring events. This keeps the exception mechanism independent of recurrence frequency.

This replaces the separate `skipMonths` and `skipDates` properties. Keeping two typed arrays inside one object is clearer than a flat list of tagged exception records: month-wide and date-specific exclusions remain easy to scan, while validation and future extension have one namespace. The old fields were internal annual-data details, not a public API; all in-repository schedules and tests are migrated together, so no compatibility shim is retained. Individual one-off events are still represented in `individualEvents`, not as recurring exclusions.

## 3. Schedule discrepancy decisions

The following decisions were applied to the calendar after comparing the available sources.

| # | Event | Selected source | Decision applied |
|---:|---|---|---|
| 1 | Flower Market normal winter hours | Official Flower Market calendar | Use 09:30–15:30 from October through April. |
| 2 | Flower Market 4 October 2026 listing | Chiswick Calendar dated listing, consistent with the official calendar | Retain 09:30–15:30. |
| 3 | Flower Market 6 December 2026 | Official Flower Market homepage | Apply a one-date exception of 09:00–15:30 for the Christmas Market; do not change normal winter hours. |
| 4 | Flower Market permitted trading hours | Official advertised visitor hours | Use public visitor hours, not the council's broader permitted trading window. |
| 5–6 | Duck Pond Christmas Market dates, hours and identity | Duck Pond individual listings, organiser poster reported by Chiswick Today, and Chiswick House programme | Treat 5–6 and 19–24 December as eight advertised Christmas-market dates. The 6 December date coincides with the regular first-Sunday Duck Pond Market: it is that month's regular occurrence presented as the Christmas edition, not an additional event. The other seven dates are additional festive-market dates. Chiswick House's festive programme also includes 1 November 2026, which coincides with the regular first-Sunday market; the calendar currently labels 1 November as the regular Duck Pond Market. The organiser's individual event listings and its Chiswick Christmas booking note both specify 10:00–15:00 on all eight dates. Chiswick House's programme and the organiser poster reported by Chiswick Today instead show 10:00–16:00 on the four weekend dates and 10:00–15:00 on 21–24 December. Retain 10:00–15:00: the organiser's specific event listings and booking note are the more direct operational evidence. Record the conflicting weekend information as unresolved rather than silently treating it as settled. Give the Christmas Market its own colour. |
| 7 | Open Art Spaces August | Organiser's August update | Replace the unsupported 30 August entry with the announced 2 August Chiswick Flower Market collaboration. |
| 8 | Open Art Spaces November | Organiser's November update | Add the announced 1 November Chiswick Flower Market collaboration. |
| 9 | Flower Market January recurrence | Official Flower Market calendar | Keep the January exclusion in both annual schedules. |

## 4. Event schedule findings

| Event | Recurrence / dates checked | Hours and location | 2027 status / action |
|---|---|---|---|
| Chiswick Flower Market | First Sunday monthly except January; the organiser's calendar states this standing rule and seasonal hours. | Summer (May–September) 09:00–16:00; normal winter (October–April) 09:30–15:30. The 6 December 2026 Christmas Market has a date-specific 09:00–15:30 exception. | Standing recurrence and hours are confirmed; the official calendar has not yet listed individual 2027 dates. The trader FAQ already publishes 2027 pitch fees, indicating 2027 planning. |
| Duck Pond Market | First Sunday monthly; the organiser's Chiswick page states this standing recurrence. The regular first-Sunday market is distinct from the separately advertised 2026 Christmas Market. | Regular market 10:00–16:00, Chiswick House & Gardens. | Standing recurrence and normal hours are published, but no individual 2027 dates are listed. Check for 2027 date-specific changes and venue movements before treating every occurrence as final. |
| Duck Pond Christmas Market | Eight advertised Christmas-market dates: 5–6 and 19–24 December 2026. The 6 December date overlaps the regular first-Sunday market and is its Christmas edition, not an additional occurrence; the other seven dates are additional festive dates. Chiswick House's festive programme also includes 1 November, which is the regular first-Sunday occurrence and remains labelled Duck Pond Market in the calendar. | Chiswick House & Gardens. The organiser's individual event listings and its Chiswick Christmas booking note both specify 10:00–15:00 on all eight dates; the calendar retains those hours. | Modelled as a separate event with its own name and colour. Weekend hours conflict: Chiswick House's programme and the organiser poster reported by Chiswick Today say 10:00–16:00 on 5–6 and 19–20 December. However, the organiser's individual event listings and its Chiswick Christmas booking note both specify 10:00–15:00 on all eight dates. Retain 10:00–15:00 because the specific organiser listings and booking note are the more direct operational evidence; document the conflicting weekend information as unresolved. |
| Chiswick Car Boot Sale | First Sunday monthly except January; organiser publishes 6 December 2026 and 7 February, 7 March and 4 April 2027. | 06:30–12:30, Chiswick School. | The three early-2027 dates and January closure are explicitly published by the organiser; the remaining monthly dates follow its standing recurrence rule. |
| Chiswick Antiques & Vintage Market | Second Sunday monthly; Chiswick Calendar's stable market profile describes the recurrence. | 09:00–15:00, Old Market Place / south side of High Road. | Chiswick Calendar now has generated 2027 recurrence pages, but these are not separate organiser confirmations. Keep individual 2027 dates provisional. |
| Chiswick Cheese Market | Third Sunday monthly; the organiser's official site states the standing recurrence and hours and lists all 2026 dates. | 09:30–15:00, Old Market Place. | Standing recurrence and hours are confirmed; the official site still lists only 2026 individual dates. |
| FoodSt | Fourth Sunday monthly; Chiswick Calendar describes the recurrence. | 11:00–16:00, Old Market Place. | Chiswick Calendar has generated 2027 dated pages (for example June and July), but these appear to be recurrence-generated and are not organiser-specific 2027 announcements. Keep individual dates provisional. |
| The Food Market | Weekly Sunday market; official site says every Sunday. The organiser's trader application specifies two annual closures: Easter Sunday and the Sunday after Christmas. | 10:00–14:00, Pavilion, Market Drive, Chiswick W4 2RX. | Apply the standing policy to all relevant years: 5 April and 27 December 2026; 28 March and 26 December 2027. The Christmas closures were missing from the previous schedules and are added by this readiness update. |
| Acton Makers Market | Your Acton BID page lists 18 April, 20 June, 19 September and 12 December 2026; no 2027 dates found. | 10:00–16:30, Churchfield Road, Acton W3 6AY. Dates subject to change. | Do not invent 2027 dates. |
| Open Art Spaces | Organiser updates support Chiswick collaborations on 29 March, 31 May, 2 August, 1 November and 29 November 2026. The unsupported 30 August entry has been removed. | 11:00–16:00, Chiswick High Road / Flower Market collaboration dates as announced. | No 2027 dates found; do not invent. |
| W4 Art & Design Winter Fair | Official site confirms 20 and 21 November 2026. | 20 November 18:00–21:00; 21 November 10:30–18:00; Christchurch Acton Green, South Parade, Chiswick W4 5LG. | No 2027 dates found; do not invent. |

## 5. 2027 readiness review — 27 November 2026

The review separates standing recurrence rules from individually published dates. A third-party calendar's future dated URL is not treated as organiser confirmation when it appears to be generated from a recurring event series.

| Event | Evidence found on 27 November 2026 | Readiness decision |
|---|---|---|
| Flower Market | Official calendar confirms first Sunday except January and seasonal hours. The organiser's trader FAQ already lists 2027 pitch fees, but its public calendar still lists only October–December 2026 dates. | Keep the existing recurrence and seasonal hours. Do not claim that individual 2027 dates have been separately announced. |
| Duck Pond | Official Chiswick page confirms first Sunday monthly, 10:00–16:00. Its event listings still show only 2026 Chiswick festive dates. | Keep the monthly recurrence, but check for 2027 date-specific changes and venue movements. Do not carry forward 2026 festive dates. |
| Car Boot Sale | Official organiser page lists 7 February, 7 March and 4 April 2027 and says there is no January sale; it also states the first-Sunday recurrence. | Existing 2027 monthly recurrence and January exclusion are supported. |
| Antiques | Chiswick Calendar's stable market profile states second Sunday monthly. Future 2027 dated pages are visible on that calendar, but appear to be generated from the series recurrence rather than individual organiser announcements. | Keep dates provisional; do not mistake generated URLs for confirmation. |
| Cheese Market | Official organiser site states third Sunday monthly and 09:30–15:00, but its explicit date list is still for 2026. | Standing recurrence and hours are supported; recheck the organiser's 2027 date list when published. |
| FoodSt | Chiswick Calendar has future dated 2027 pages (including 27 June and 25 July) generated from its fourth-Sunday series. The official FoodSt site has no 2027 date list. | Do not treat those generated pages as organiser confirmation. Keep individual dates provisional. |
| The Food Market | Official site states every Sunday, 10:00–14:00. The organiser's trader application explicitly excludes Easter Sunday and the Sunday after Christmas. | Apply both closures in 2026 and 2027; see the four exact dates in section 4. |
| Acton Makers Market | Your Acton BID page still lists only four 2026 dates. | No 2027 dates to add. |
| Open Art Spaces | Organiser updates found relate to 2026 Chiswick collaborations only. | No 2027 dates to add. |
| W4 Art & Design Winter Fair | Official site remains focused on the 2026 fair. | No 2027 dates to add. |

The 2027 schedule remains provisional overall. The strongest evidence is for standing monthly/weekly recurrence and the Car Boot Sale's first three published dates; this is not the same as confirmation of every future market date. At the time of this initial readiness review, no additional 2027 one-off events had been added.

## 6. 2026 event-link audit

### 5.1 Generated date-specific URLs checked

The 2026 schedule generated 58 date-specific Chiswick Calendar URLs for recurring events. The links were generated from the actual 2026 recurrence rules and checked against the live site.

| Event | Generated 2026 links |
|---|---:|
| Chiswick Flower Market | 11 |
| Duck Pond Market (regular first-Sunday dates) | 11 |
| Chiswick Antiques & Vintage Market | 12 |
| Chiswick Cheese Market | 12 |
| FoodSt | 12 |
| **Total** | **58** |

A material issue was found: old date-specific listings are not dependable permanent destinations. Some resolve to a later occurrence of the same event rather than the date encoded in the URL.

| Event | Generated URL date | Date shown after resolution |
|---|---|---|
| Flower Market | 1 February 2026 | 1 November 2026 |
| Antiques | 8 March 2026 | 8 November 2026 |
| FoodSt | 26 April 2026 | 22 November 2026 |

Other checked URLs still returned their requested date, while some older pages returned no readable page content through the audit browser. The date suffix therefore does not guarantee that a listing will remain available for that exact date; links can silently lead to another occurrence.

No 2026 schedule entry was found to contain a hard-coded 2027 event URL. The two W4 Winter Fair links were explicitly dated 2026 URLs and were replaced with the organiser's stable event page.

### 5.2 Stable event destinations now used

The shared event catalogue uses stable, non-date-specific destinations. Annual schedule entries do not need to repeat the same URL for Duck Pond festive dates or the two Winter Fair sessions.

| Event | Link now used | Source / reason |
|---|---|---|
| Chiswick Flower Market | https://chiswickflowermarket.com/calendar/ | Official organiser calendar; lists recurring dates and seasonal visitor hours. |
| Duck Pond Market | https://duckpondmarket.com/chiswick | Official organiser's Chiswick location page. |
| Chiswick Antiques & Vintage Market | https://chiswickcalendar.co.uk/this-is-chiswick/places/chiswick-antiques-vintage-market/ | Stable Chiswick Calendar market profile; dated listings are not reliable permanent links. |
| Chiswick Cheese Market | https://www.chiswickcheesemarket.uk/ | Official organiser site, with recurring information and 2026 dates. |
| FoodSt | https://www.foodst.co.uk/ | Official Food St website. |
| The Food Market | https://thefoodmarketchiswick.com/ | Existing official organiser site; retained. |
| Chiswick Car Boot Sale | https://chiswickcarbootsale.com/ | Existing official organiser site; retained. |
| Your Acton Maker's Market | https://www.youractonbid.co.uk/your-acton-makers-market/ | Existing official BID event page; retained. |
| Open Art Spaces | https://www.openartspaces.co.uk/market | Existing official organiser market page; retained. |
| W4 Art & Design Winter Fair | https://www.w4artanddesign.co.uk/ | Official organiser page confirms the 20–21 November 2026 event; replaces both dated Chiswick Calendar URLs. |

All ten destinations in the table were opened successfully during the link audit. The seven additional December festive dates, plus the 6 December regular monthly occurrence presented as its Christmas edition, are represented under the separate Christmas Market definition/colour. Chiswick House's festive programme also included 1 November, but the calendar retains that date's regular Duck Pond Market label. The calendar retains 10:00–15:00 from the organiser's individual listings and Chiswick Christmas booking note. The conflicting weekend hours in Chiswick House's programme and the organiser poster reported by Chiswick Today remain documented but unresolved. The two Winter Fair sessions remain separate dates and times but use the same stable organiser page.

### 5.3 Link policy

- Prefer a stable organiser page or market profile for recurring events.
- Use a date-specific listing only for a genuinely one-off event when no stable event page exists and the dated page has been verified.
- Do not automatically append a date to a recurring event URL. A URL pattern is not evidence that the corresponding page exists or will remain available.
- When auditing links, check where the page resolves, not merely whether the URL returns a successful response.

## 7. Source register

The following sources informed the schedule and link decisions. The link audit's stable-destination table in section 5.2 records the destinations currently used by the calendar.

- Flower Market official calendar: https://chiswickflowermarket.com/calendar/
- Flower Market visitor FAQ: https://chiswickflowermarket.com/frequently-asked-questions-visitors/
- Flower Market dated October listing: https://chiswickcalendar.co.uk/event/chiswick-flower-market-old-market-place/2026-10-04/
- Flower Market official homepage: https://chiswickflowermarket.com/
- Duck Pond official market page: https://duckpondmarket.com/chiswick
- Chiswick Antiques & Vintage Market stable profile (recurrence description): https://chiswickcalendar.co.uk/this-is-chiswick/places/chiswick-antiques-vintage-market/
- FoodSt official market page: https://www.foodst.co.uk/about-our-markets
- Chiswick House Christmas programme: https://www.chiswickhouseandgardens.org.uk/whats-on/christmas/
- Chiswick Car Boot Sale official site: https://chiswickcarbootsale.com/home
- Chiswick Cheese Market visitor information: https://www.chiswickcheesemarket.uk/visit-us/
- The Food Market official site: https://thefoodmarketchiswick.com/
- The Food Market organiser's trader application (weekly trading exception policy): https://www.surveymonkey.com/r/FoodMarketChiswick
- Your Acton BID Makers Market: https://www.youractonbid.co.uk/your-acton-makers-market/
- Open Art Spaces market: https://www.openartspaces.co.uk/market
- W4 Art & Design: https://www.w4artanddesign.co.uk/

## 8. Outstanding checks and confidence

1. Recheck individual 2027 dates and links as organisers publish them. Do not mistake a recurrence-generated third-party URL for an organiser's date-specific announcement.
2. The Flower Market, Duck Pond, Cheese Market and Food Market publish standing recurrence rules, but date-specific exceptions and cancellations can still occur. Car Boot's published early-2027 dates support its recurrence.
3. FoodSt and Antiques have future dated 2027 pages on Chiswick Calendar, but these appear to be generated from recurring series rather than independently announced by organisers.
4. The Duck Pond Christmas Market is separately advertised on eight December dates (5–6 and 19–24). However, 6 December coincides with the regular first-Sunday market and is that month's regular occurrence presented as the Christmas edition, not an additional event; the other seven dates are additional festive dates. Chiswick House's festive programme also includes 1 November, coinciding with the regular first-Sunday market, which the calendar currently labels as the regular Duck Pond Market. Hours evidence: the organiser's individual event listings and its Chiswick Christmas booking note both specify 10:00–15:00 on all eight dates. Chiswick House's programme and the organiser poster reported by Chiswick Today instead show 10:00–16:00 on the four weekend dates and 10:00–15:00 on 21–24 December. The calendar retains 10:00–15:00 because the organiser's specific listings and booking note are the more direct operational evidence; the conflicting weekend information remains recorded as unresolved.
5. No 2027 dates were found for Acton Makers Market, Open Art Spaces or W4 Art & Design Winter Fair at the time of this review; do not invent them.

The audit records the selected source for each discrepancy rather than implying that all sources agree. It is a dated snapshot and should be updated when organisers publish new information.

## 9. Greater London scope and event taxonomy

The application is branded **Greater London Markets & Events Calendar**. Greater London is the geographic scope for the application, with expanded event coverage beginning in 2027. The 2026 schedule remains the historical Acton and Chiswick record: its dates, recurrence rules and event details are retained unchanged.

The agreed event categories are:

- **Markets:** food, farmers', antiques, vintage and craft markets.
- **Makers & artisan markets.**
- **Art markets.**
- **Fairs:** seasonal, Christmas, design and specialist fairs.
- **Exhibitions.**
- **Pop-ups & curated temporary shopping.**

Include public visitor events supported by credible organiser information. Categories describe the nature of an event and are separate from its presentation class/colour. An exhibition can therefore retain its own event colour while being classified semantically as an exhibition. The calendar displays the category alongside the event; the existing event-specific colour key remains independent.

### 2027 events identified

| Event | Published details | Category | Schedule treatment |
|---|---|---|---|
| Open Art Show | 4–9 February 2027, JM Gallery, 230 Portobello Road, London W11 1LJ. | Exhibition | Added as six individual consecutive daily entries, each using the organiser's published event details. |
| Chelsea Art Market | Spring 2027, Duke of York Square, Chelsea; 11:00–16:00. Exact date TBC. | Art market | Do not add to the dated calendar until the organiser publishes the exact date. No announcements or watchlist feature will be built. |

Primary organiser sources:
- Open Art Show: https://www.openartspaces.co.uk/show
- Chelsea Art Market: https://www.openartspaces.co.uk/chelsea-art-market

The Open Art Show dates are represented as individual daily entries; no special multi-day event type is required. The Chelsea Art Market will be considered for inclusion once its exact date is announced.


## 10. Greater London 2027 event additions — 27 November 2026

A focused discovery pass identified further public-facing Greater London markets and events with specific 2027 dates published by their organisers. The dates below are represented as individual daily entries. Where the organiser has not published 2027 opening hours, the calendar deliberately leaves the time blank rather than carrying forward last year's hours.

| Event | Confirmed 2027 dates | Venue | Category / treatment |
|---|---|---|---|
| London Art Fair | 20–24 January | Business Design Centre, Islington | Art market. Only public days are included; the 19 January preview is excluded. Published daily opening hours are recorded. |
| The Decorative Fair – Winter | 19–24 January | Evolution London, Battersea Park | Specialist fair. Published daily opening hours are recorded. |
| The Decorative Fair – Spring | 11–16 May | Evolution London, Battersea Park | Specialist fair. Dates published; 2027 hours not yet stated on the event page. |
| The Decorative Fair – Autumn | 28 September–3 October | Evolution London, Battersea Park | Specialist fair. Dates published; 2027 hours not yet stated on the event page. |
| Adams Antiques Fair | 24 January; 28 February; 21 March; 18 April; 16 May; 13 June; 4 July; 12 September; 3 October; 7 November; 12 December | Royal Horticultural Halls, central London | Antiques market. Organiser publishes all 11 dates and standard 10:00–16:30 hours; no August date is listed. |
| Local Makers Market | 6–7 February; 3 April; 1 May; 5 June; 3 July; 7 August; 4 September; 20–21 November; 27 November | Abney Public Hall, Stoke Newington; Corner Corner, Canada Water; Christchurch Hall, Wanstead | Makers & artisan markets. London dates only; Norwich and Cambridge dates are excluded. The organiser says its markets are free to visit. 11:00–16:00 is recorded where shown; the Wanstead listing has no published time. |
| CADA Art & Antiques Fair | 18–21 March | Chelsea Old Town Hall, King's Road | Specialist fair. Daily opening hours are recorded from the organiser's page. |
| Affordable Art Fair – Battersea Spring | 3–7 March | Evolution London, Battersea Park | Art market. Dates and venue confirmed; 2027 opening hours are not yet published. |
| Affordable Art Fair – Hampstead | 5–9 May | Lower Fairground Site, Hampstead Heath | Art market. Dates and venue confirmed; 2027 opening hours are not yet published. |
| Affordable Art Fair – Battersea Autumn | 13–17 October | Evolution London, Battersea Park | Art market. Dates and venue confirmed; 2027 opening hours are not yet published. |
| London Coffee Festival | 15–16 May (public sessions) | The Truman Brewery, Brick Lane | Specialist food-and-drink fair. The event runs 13–16 May, but 13–14 May are industry days and are not included as public calendar entries. |
| Foodies Festival – Syon Park | 29–31 May | Syon Park, Brentford | Food and drink fair/festival, including an artisan market. |
| Kensington Antiques Fair | 30 May | Kensington Town Hall | Antiques market. General visitor hours are 10:30–15:30; early-bird entry is not used as the public opening time. |
| The Treasure House Fair | 23–29 June | Royal Hospital Chelsea | Art, antiques and design fair. Preview day and general-admission dates are included, with the published daily hours. |
| British Art Fair | 23–26 September | Saatchi Gallery, King's Road | Art market. Dates and venue confirmed; the organiser has not yet published daily opening hours. |
| Spirit of Christmas Fair | 1–7 November | Olympia, Hammersmith Road | Christmas shopping fair. Dates confirmed; daily hours are not yet published. |

### Source register for the new dates

- London Art Fair: https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/
- The Decorative Fair: https://decorativefair.com/plan-your-visit/ and https://decorativefair.com/spring-fair/ and https://decorativefair.com/autumn-fair/
- Adams Antiques Fairs: https://www.adamsantiquesfairs.com/fair-dates
- Local Makers Market: https://localmakers.uk/markets
- CADA Art & Antiques Fair: https://www.cotswolds-antiques-art.com/cada-fairs
- Affordable Art Fair: https://affordableartfair.com/london/
- London Coffee Festival: https://www.londoncoffeefestival.com/visiting
- Foodies Festival: https://foodiesfestival.com/
- Kensington Antiques Fair: https://kensingtonantiquesfair.co.uk/
- The Treasure House Fair: https://www.treasurehousefair.com/visitors
- British Art Fair: https://www.britishartfair.co.uk/fair-information
- Spirit of Christmas Fair: https://www.spiritofchristmasfair.co.uk/

### Inclusion and exclusion decisions

- Only events with published 2027 dates and credible organiser or venue evidence are included. Dates generated by third-party recurring-event pages are not treated as confirmation.
- Local Makers Market entries are limited to Greater London venues; the organiser's Norwich and Cambridge dates are not included.
- The London Coffee Festival's two industry-only days are excluded; only its public Saturday and Sunday sessions are listed.
- The London Antique Rug & Textile Art Fair is co-located within The Decorative Fair's Winter edition, and Tribal Art London is hosted within its Autumn edition. They are not duplicated as separate calendar entries.
- The Chelsea Art Market remains excluded until its exact date is announced.
- Opening hours are omitted when the organiser has not published 2027 hours. No 2026 hours have been copied forward.

These additions increase the 2027 rendered event total from 126 to 214. The 2026 historical schedule remains unchanged, and `ACTIVE_YEAR` remains 2026.

## 11. Duck Pond Christmas Market hours recheck — 28 November 2026

Issue #41 prompted a fresh check of the four December weekend dates (5, 6, 19 and 20 December) against the currently published organiser and venue information.

### Evidence checked

- Duck Pond's four individual Chiswick event listings each publish **10:00–15:00**:
  - [5 December](https://duckpondmarket.com/events/2026/12/05-duck-pond-market-chiswick-house)
  - [6 December](https://duckpondmarket.com/events/2026/12/06-duck-pond-market-chiswick-house)
  - [19 December](https://duckpondmarket.com/events/2026/12/19-duck-pond-market-chiswick-house)
  - [20 December](https://duckpondmarket.com/events/2026/12/20-duck-pond-market-chiswick-house)
- Duck Pond's [Chiswick page](https://duckpondmarket.com/chiswick), checked on 28 November, links to all four individual listings and its Christmas booking note says: “Christmas bookings are 10-3pm.” The note does not explicitly say whether this is the public visitor window, trader booking window or trading hours.
- Chiswick House & Gardens' [official Duck Pond Festive Market listing](https://chiswickhouseandgardens.org.uk/event/duck-pond-festive-market/) publishes 10:00–16:00 for the listed festive dates. It does not distinguish weekend dates from 21–24 December.
- Chiswick Today’s [24 November report](https://chiswicktoday.co.uk/duck-pond-christmas-market-chiswick-house/) reproduces a Duck Pond poster supplied by the organiser. The poster specifies 10:00–16:00 on the four December weekend dates and 10:00–15:00 on 21–24 December. The report also says Duck Pond's separate winter dates sheet lists all Chiswick dates as “10 till 4”, which conflicts with both the individual event listings and the Christmas booking note.

### Assessment and decision

The recheck confirms that the conflicting information is still live and is not explained by a simple stale-page error. The individual date listings and booking note support 10:00–15:00, while the venue's event listing and organiser-supplied poster support 10:00–16:00 on the weekend dates.

The available published material does **not** establish whether the one-hour difference represents public visitor access, trader operating/booking hours, or inconsistent event information. In particular, the booking note does not define what “Christmas bookings” means in relation to public opening.

No direct clarification from Duck Pond or Chiswick House was available during this recheck. The calendar therefore retains **10:00–15:00** for all eight Christmas Market dates: this matches the four date-specific organiser listings and the organiser's booking note, and avoids changing visitor-facing data on the strength of an unresolved interpretation. This is a documented best-available-evidence decision, not confirmation that the weekend public visitor hours end at 15:00.

If the organiser or venue later clarifies the public visitor hours, update the four weekend dates and this audit together. Do not change the 1 November regular Duck Pond Market entry.


### Follow-up evidence and final editorial decision — 6 December 2026 (#41)

All eight individual organiser pages were retrieved again, including the four dates outside the original weekend discrepancy. Each identifies its specific date and publishes **10:00–15:00** (event header, lines 90–95 in the retrieved text):

| Date in December 2026 | Date-specific organiser page | Published hours |
| --- | --- | --- |
| 5 | [5 December](https://duckpondmarket.com/events/2026/12/05-duck-pond-market-chiswick-house) | 10:00–15:00 |
| 6 | [6 December](https://duckpondmarket.com/events/2026/12/06-duck-pond-market-chiswick-house) | 10:00–15:00 |
| 19 | [19 December](https://duckpondmarket.com/events/2026/12/19-duck-pond-market-chiswick-house) | 10:00–15:00 |
| 20 | [20 December](https://duckpondmarket.com/events/2026/12/20-duck-pond-market-chiswick-house) | 10:00–15:00 |
| 21 | [21 December](https://duckpondmarket.com/events/2026/12/21-duck-pond-market-chiswick-house) | 10:00–15:00 |
| 22 | [22 December](https://duckpondmarket.com/events/2026/12/22-duck-pond-market-chiswick-house) | 10:00–15:00 |
| 23 | [23 December](https://duckpondmarket.com/events/2026/12/23-duck-pond-market-chiswick-house) | 10:00–15:00 |
| 24 | [24 December](https://duckpondmarket.com/events/2026/12/24-duck-pond-market-chiswick-house) | 10:00–15:00 |

Other sources directly retrieved on 6 December:

- [Duck Pond Market Chiswick](https://duckpondmarket.com/chiswick), booking section (lines 246–252): the weekday stall discount and weekend restriction establish that the adjacent 10:00–15:00 Christmas booking note is in a trader-facing context. It does not independently define public visitor access.
- [Chiswick House & Gardens festive market](https://chiswickhouseandgardens.org.uk/event/duck-pond-festive-market/), event details (lines 46–56): all advertised dates grouped under 10:00–16:00.
- [English Heritage event listing](https://www.english-heritage.org.uk/visit/whats-on/chiswick-house-duck-pond-festive-market/), lines 215–243 and 262–264: eight December dates with 10:00–16:00; expressly identifies external management by Chiswick House & Gardens. This is additional corroboration of the venue programme, not an independent organiser confirmation.
- [Chiswick Today report](https://chiswicktoday.co.uk/duck-pond-christmas-market-chiswick-house/), lines 33–47: the article attributes its poster to the organiser and describes weekend closing at 16:00 and weekday closing at 15:00; the linked poster's accessible description includes 5 December. The separate winter sheet reportedly uses 16:00 throughout. The poster attribution and times are reported by the publisher, not a newly obtained direct response.
- [Duck Pond contact page](https://duckpondmarket.com/contact), lines 98–110: contact route inspected; no direct enquiry sent or reply obtained in this review.

**Decision:** retain the current 10:00–15:00 calendar display for all eight dates, giving precedence to the specific organiser visitor-facing event headers and the earlier, conservative closing time. The 16:00 weekend alternative remains credible, and the additional English Heritage listing does not settle the contradiction because it refers visitors to the venue. No verified actual on-site closing time for 5–6 December or definitive public/trader distinction has been obtained. These were advertised hours, not retrospective confirmation of observed trading. The 19–20 December weekend remains subject to clarification; revisit if the organiser or venue explicitly corrects the visitor hours. Issue #41 allows a documented unresolved discrepancy, so the editorial decision can be completed without claiming the underlying factual conflict has been settled.

No calendar data change is justified. Existing tests in `tests/events.test.js` already check all eight 10:00–15:00 listings, the single Christmas occurrence on 6 December, and the separation of regular and festive editions. The 1 November regular event, all 2027 data, and ACTIVE_YEAR are unchanged.


## 12. Acton 2026 event recheck — 28 November 2026

A fresh review of the remaining 2026 Acton listings was carried out for 29 November–31 December. Sources included the current Your Acton BID event feed and individual event pages, linked event-registration information, ARTification's own events page, and ActOne Cinema's venue listings.

### Confirmed additions

| Event | Date and public hours | Venue | Calendar treatment |
|---|---|---|---|
| Your Acton Maker's Christmas Market and lights switch-on | 29 November, 10:00–17:00; performances from 13:00 | St Mary's Church Hall, The Mount, Acton, W3 9NW | Added as a makers & artisan market. The BID's individual event page confirms the date, hours, venue and market/performance programme. |
| Christmas Making Fair | 5 December, 13:00–16:00 | Oak Tree Anglican Fellowship, 216 High Street, Acton, W3 9NX | Added as a fair. The BID listing identifies Little Club Acton at this address; its linked registration form confirms 13:00–16:00, free entry and advance registration. |
| ARTification Xmas Market | 5 December, 13:00–16:00 | North Acton Pavilion, Eastfields Road, Acton, W3 0JF | Added as a fair. ARTification's current events page confirms the date, hours, free entry, venue and market programme. |

The 12 December Acton BID Makers Market was already present in the 2026 schedule and was not duplicated. Its individual BID listing confirms 10:00–16:30 at Churchfield Road, Acton, W3 6BD, with more than 50 makers, food stalls and artists.

### Research leads not added

- **Station House:** the remaining listing found was a fabric-wreath workshop on 30 November. It is a workshop rather than a market, fair, exhibition or pop-up, so it was not added.
- **ActOne Cinema:** the remaining special listing found was The Muppet Christmas Carol Drink-Along on 12–13 December, 20:30–23:00. Ordinary film screenings were excluded, and this special screening does not fit any of the calendar's six existing categories; no new category was introduced for this one event.
- **Winter Arts Exhibition (ARTification):** the organiser says the exhibition runs from 5 November 2026 to 16 February 2027 and is free to visit. No public visiting days or hours were published in the checked listing, so no daily dates or opening times were inferred.
- **W3 Community Day (ARTification):** the BID listing describes a 12 December community event with stalls, live music, refreshments and activities. ARTification's current events page instead lists its Xmas Market on 5 December and does not list a separate 12 December event. The relationship between these listings could not be established; the 12 December entry was not added pending organiser clarification.
- **Christmas Fair at St Vincent's Primary School:** listed for 28 November, 13:00–16:00. It was no longer upcoming at the time of this recheck and was not added.
- **Acton Big Weekender:** the 27–29 November listing is a live-music fundraiser at The White Hart, not an event in the current market/fair/exhibition/pop-up taxonomy.
- **Other BID listings:** workshops, routine library sessions, concerts, pub entertainment, tastings and church services were not added because they do not fit the current event categories. The Acton Makers Market's 12 December occurrence was already scheduled.

### Sources checked

- Your Acton Maker's Christmas Market and lights switch-on: https://www.youractonbid.co.uk/events/your-acton-makers-christmas-market-and-lights-switch-on-for-an-event/
- Christmas Making Fair listing: https://www.youractonbid.co.uk/events/15791/
- Christmas Making Fair registration and visitor details: https://docs.google.com/forms/d/e/1FAIpQLSfEfnPmtVy2jrrq3Aox4g1Z2fcun3__wDp-mHpjU40URFd2zw/viewform
- ARTification events and exhibitions: https://artification.org.uk/events/
- Acton BID Makers Market — 12 December: https://www.youractonbid.co.uk/events/acton-bid-makers-market-19th-september/
- W3 Community Day listing: https://www.youractonbid.co.uk/events/w3-community-day-artification-6/
- ActOne Cinema venue listings: https://ealingculture.org/venue/actone-cinema/

---

## 2027 recurring market verification — 28 November 2026

Issue: [#40 — Verify 2027 dates and exceptions for existing recurring markets](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/40)

## Scope and decision standard

Reviewed every recurrence rule in `js/data/2027/calendar.js` and the multi-date market series represented by individual entries. Organiser-published 2027 dates are treated as date-specific evidence. A standing recurrence statement supports the pattern, but does not prove that every 2027 occurrence will take place. Third-party calendar pages generated from recurrence rules are not treated as organiser confirmation.

No 2027 calendar dates, venues, hours or exclusions have been changed as a result of this review. The schedule remains provisional where individual dates have not been published. This avoids converting a recurring pattern or a pending licence application into a stronger claim than the evidence supports.

## Recurrence rules

| Series | Rule currently represented | 2027 evidence found | Assessment and treatment |
|---|---|---|---|
| Chiswick Flower Market | First Sunday, excluding January | The organiser's calendar currently lists only the remaining 2026 dates. Its About page states that it opens on the first Sunday of every month; its trader FAQ publishes 2027 pitch fees, showing 2027 trader planning, but does not publish 2027 public dates. | Retain the recurrence as provisional. No individually confirmed 2027 dates or date-specific exceptions found. Do not copy the 2026 calendar forward as confirmation. |
| Duck Pond Market — Chiswick House & Gardens | First Sunday | The organiser's Chiswick page states first Sunday of every month and 10:00–16:00, but the dated listings currently visible are for 2026. No 2027 date list or date-specific exception was found. | Retain the recurrence as provisional. The standing organiser rule supports the pattern, not each individual 2027 occurrence. Do not carry the 2026 Christmas programme into 2027. |
| Chiswick Antiques & Vintage Market | Second Sunday | Hounslow's 2025 licensing decision confirms a second-Sunday market and 09:00–15:00 hours for the licensed 2025 period. Chiswick Calendar has 2027 dated pages, but these are recurrence-generated third-party listings, not organiser announcements or a 2027 licence. | Retain the recurrence provisionally. No 2027 organiser-published date list or 2027 street-trading licence was found. Keep the existing 09:00–15:00 default as a historical schedule value, not as newly verified 2027 hours. Recheck the 2027 licence/organiser announcement. |
| Chiswick Cheese Market | Third Sunday | The organiser's visitor page states the third-Sunday pattern and 09:30–15:00 hours. Its published dated list remains the 2026 calendar; no 2027 dates or exceptions were found. | Retain the recurrence as provisional. The standing pattern supports the schedule rule, but no individual 2027 occurrence is confirmed. |
| FoodSt — Old Market Place | Fourth Sunday | Hounslow's published pending street-trading application for Food St Market lists 24 January, 28 February, 28 March, 25 April, 23 May and 27 June 2027, with Sunday trading hours 11:00–16:00. The application is explicitly pending, so it is evidence of the operator's proposed first-half dates, not proof that the licence was granted or that each market will proceed. | The six proposed dates match the existing fourth-Sunday recurrence. Keep the recurrence provisional and do not label these dates confirmed. Recheck the licensing outcome and organiser announcements before upgrading confidence. The application includes Easter Sunday, 28 March; do not add an Easter exclusion based on assumptions. |
| The Food Market Chiswick — Dukes Meadows | Every Sunday, excluding Easter Sunday and the Sunday after Christmas | The organiser's site states every Sunday, 10:00–14:00. Chiswick Calendar's market information describes exceptional closures including Easter Sunday and the day of the London cycle race. The current project rule explicitly excludes 28 March (Easter Sunday) and 26 December (the day after Christmas Day in 2027). No complete 2027 date list or specific 2027 cycle-race closure was found. | Retain the weekly recurrence and the two existing exclusions. The Easter exclusion is consistent with published local market information. The post-Christmas exclusion remains the project's existing rule; it was not independently re-confirmed for 2027 during this review. Do not infer any additional cycle-race exclusion until the 2027 date and market closure are published. |
| Chiswick Car Boot Sale | First Sunday, excluding January | The organiser's own homepage explicitly states first Sunday except January and publishes 7 February, 7 March and 4 April 2027. It states 06:30–12:30 hours. | These first three 2027 occurrences are individually confirmed by the organiser. Retain the recurrence for later months provisionally; no further 2027 dates are listed yet. The January exclusion is explicit. |

## Other multi-date market series in the 2027 schedule

These are represented as individual dated entries rather than recurrence rules, but were checked because they are recurring market series.

| Series | Organiser evidence | Result |
|---|---|---|
| Adams Antiques Fair | The organiser's 2027 fair-dates page lists 24 January, 28 February, 21 March, 18 April, 16 May, 13 June, 4 July, 12 September, 3 October, 7 November and 12 December. It states fairs run 10:00–16:30. | All 11 dates in the 2027 schedule match the organiser's list. August is not listed by the organiser and is correctly absent. No change required. |
| Local Makers Market | The organiser's 2027 market-dates page lists the London dates: 6–7 February (Abney Public Hall), 3 April, 1 May, 5 June, 3 July, 7 August and 4 September (Corner Corner), 20–21 November (Abney Public Hall) and 27 November (Christchurch Hall, Wanstead). The organiser states visitor hours 11:00–16:00 for the listed London events. | All 11 London dates in the 2027 schedule match the organiser's current list. Norwich and Cambridge dates are correctly excluded. No change required. |

## Schedule and exception checks

- The first-half FoodSt dates in the pending council application match the fourth-Sunday recurrence already in the schedule.
- The FoodSt application includes 28 March 2027 (Easter Sunday). The Food Market is a separate market and retains its own Easter exclusion; do not apply that exclusion to FoodSt.
- The Food Market's 2027 excluded dates, 28 March and 26 December, are Sundays. No other date-specific closure was verified.
- The Chiswick Car Boot Sale has no January 2027 occurrence and its first three dates match the organiser's published list.
- The Adams Antiques Fair schedule correctly omits August, matching the organiser's complete 11-date list.
- Local Makers Market entries are restricted to the organiser's Greater London venues and match its current London date list.
- Third-party 2027 Chiswick Antiques pages were deliberately not treated as confirmation. They are generated from the standing recurrence description.
- No evidence was found to justify changing any recurring market's venue or published time in the 2027 data.

## Follow-up checks

Revisit these items as organisers publish further information:

1. Obtain the 2027 Chiswick Flower Market date list and check for any month-specific closure.
2. Check Duck Pond's 2027 Chiswick schedule and any venue/event exceptions, particularly around the Christmas period.
3. Check the 2027 Hounslow street-trading licence and organiser dates for Chiswick Antiques & Vintage Market.
4. Check the 2027 Chiswick Cheese Market dated calendar and any special-date changes.
5. Check the outcome of FoodSt's pending street-trading application and confirm whether the proposed dates proceed; then check July–December dates.
6. Recheck The Food Market's post-Christmas closure and any 2027 cycle-race closure when dates are announced.
7. Recheck later Chiswick Car Boot Sale dates after the currently published 7 February, 7 March and 4 April dates.

## Source register

### Organiser / venue sources

- Chiswick Flower Market calendar: https://chiswickflowermarket.com/calendar/
- Chiswick Flower Market About: https://chiswickflowermarket.com/about/
- Chiswick Flower Market trader FAQ (2027 pitch fees): https://chiswickflowermarket.com/frequently-asked-questions-traders/
- Duck Pond Market — Chiswick: https://duckpondmarket.com/chiswick
- Chiswick Cheese Market — Visit Us: https://www.chiswickcheesemarket.uk/visit-us/
- FoodSt — About our markets: https://www.foodst.co.uk/about-our-markets
- The Food Market Chiswick: https://thefoodmarketchiswick.com/
- Chiswick Car Boot Sale: https://chiswickcarbootsale.com/
- Adams Antiques Fairs — 2027 dates: https://www.adamsantiquesfairs.com/fair-dates
- Local Makers Market — 2027 dates: https://localmakers.uk/markets

### Council / secondary evidence

- Hounslow pending Food St Market street-trading application (lists proposed January–June 2027 dates): https://www.hounslow.gov.uk/downloads/file/14628/pending-street-trading-application-food-st-market
- Hounslow Licensing Panel decision for Chiswick Antiques & Vintage Market (2025 licence period and second-Sunday pattern): https://democraticservices.hounslow.gov.uk/ieDecisionDetails.aspx?Id=20165
- Chiswick Calendar — Chiswick Antiques & Vintage Market profile: https://chiswickcalendar.co.uk/this-is-chiswick/places/chiswick-antiques-vintage-market/
- Chiswick Calendar — The Food Market Chiswick and exceptional closures: https://chiswickcalendar.co.uk/chiswick-food-market/

## Conclusion

The existing 2027 recurrence rules remain a reasonable provisional representation of the published standing patterns. The evidence does not support replacing those rules with a fully confirmed date list for most Chiswick monthly markets. The only individually published dates among the named recurring series are the first three 2027 Chiswick Car Boot Sale dates and the first six proposed FoodSt dates in a pending licence application. Adams Antiques Fair and Local Makers Market have complete organiser-published 2027 date lists, and the current schedule matches both.

No event data or code changes are warranted by this evidence snapshot. The principal outstanding work is to recheck the relevant organisers and licensing records as 2027 dates and approvals are published.
