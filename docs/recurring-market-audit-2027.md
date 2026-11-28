# 2027 recurring market verification — 28 November 2026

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
