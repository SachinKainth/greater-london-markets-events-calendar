# Normal market operating patterns — pilot, 1 December 2026

This is a separate data contract for verified usual operating patterns, not individually confirmed dates. Optional annual `normalSchedules`: one rule per event ID, `days` keys 0 Sunday to 6 Saturday, values `{opens,closes,approximate?}` or null for unknown hours; optional `from`/`until` inclusive dates in year, `ordinal` 1–5 for monthly weekday, `exclude` months/dates. Unknown or cross-midnight hours not invented; explicit dated entry supersedes normal rule; legacy rules unchanged. No alternate-week anchor implementation yet. Exclusions can represent withheld dates as well as actual closures; explain in evidence. Each day displays a collapsed regular-market group with explicit uncertainty warning and lazy event rendering. Three festive dates withheld as a precaution, not claims of closure. Further holiday checks and hosted preview remain outstanding. Normal date matches not counted as confirmed dates. See [observations](2027-normal-schedule-pilot-evidence-2026-12-01.json).

| Key | Normal hours by weekday (0 Sun) | Date matches (not confirmed) | Source IDs |
|---|---|---:|---|
| barnes-farmers | 6: 08:30–14:00 | 51 | s1, s2 |
| brook-green | 6: 09:30–15:00 | 51 | s3 |
| bermondsey-antiques | 5: 06:00–14:00 | 52 | s4 |
| alfies | 2: 10:00–18:00; 3: 10:00–18:00; 4: 10:00–18:00; 5: 10:00–18:00; 6: 10:00–18:00 | 259 | s5 |
| berwick-street | 1: 08:00–18:00; 2: 08:00–18:00; 3: 08:00–18:00; 4: 08:00–18:00; 5: 08:00–18:00; 6: 08:00–18:00 | 311 | s6 |
| broadway-hackney | 0: 10:00–17:00; 6: 09:00–17:00 | 102 | s7 |
| blue-market | 1: 09:00–17:00; 2: 09:00–17:00; 3: 09:00–17:00; 4: 09:00–17:00; 5: 09:00–17:00; 6: 09:00–17:00 | 311 | s8 |
| archway | 6: 10:00–17:00 | 51 | s9 |
| camden-passage | 3: 08:00–17:00 approx.; 6: 08:00–17:00 approx. | 103 | s9 |
| chapel | 0: 08:30–16:00; 2: 09:00–18:00; 3: 09:00–18:00; 4: 09:00–18:00; 5: 09:00–18:00; 6: 09:00–18:00 | 310 | s9 |
| exmouth | 1: 09:00–18:00; 2: 09:00–18:00; 3: 09:00–18:00; 4: 09:00–18:00; 5: 09:00–18:00 | 260 | s9 |
| nags-head-indoor | 0: 08:00–20:00; 1: 08:00–20:30; 2: 08:00–21:30; 3: 08:00–21:30; 4: 08:00–21:30; 5: 08:00–22:30; 6: 08:00–22:30 | 362 | s9 |
| stroud-green | 0: 10:00–14:30 | 51 | s9 |
| tufnell-park | 6: 10:00–14:30 | 51 | s9 |
| brick-lane-street | 0: 10:00–15:00 | 51 | s10 |
| columbia-road-flower | 0: 08:00–14:00 | 51 | s10 |
| petticoat-lane | 0: 09:00–15:00 | 51 | s10 |
| whitechapel | 1: 08:00–18:00; 2: 08:00–18:00; 3: 08:00–18:00; 4: 08:00–18:00; 5: 08:00–18:00; 6: 08:00–18:00 | 311 | s10 |
| chrisp-street | 1: 08:00–18:00; 2: 08:00–18:00; 3: 08:00–18:00; 4: 08:00–18:00; 5: 08:00–18:00; 6: 08:00–18:00 | 311 | s10 |
| roman-road | 2: 08:00–18:00; 4: 08:00–18:00; 6: 08:00–18:00 | 155 | s10 |
| roman-road-square | 1: 08:00–18:00; 2: 08:00–18:00; 3: 08:00–18:00; 4: 08:00–18:00; 5: 08:00–18:00; 6: 08:00–18:00 | 311 | s10 |
| watney | 1: 08:30–18:00; 2: 08:30–18:00; 3: 08:30–18:00; 4: 08:30–18:00; 5: 08:30–18:00; 6: 08:30–18:00 | 311 | s10 |
| bethnal-green | 1: 08:00–18:00; 2: 08:00–18:00; 3: 08:00–18:00; 4: 08:00–18:00; 5: 08:00–18:00; 6: 08:00–18:00 | 311 | s10 |

## Holds

- acton-general: Hold conflicting hours and exact winter closure/reopening; seek organiser update. (h1, h2)
- borough-market: Normal days and New Year closure verified; normal opening hours replaced by festive table. Recheck after seasonal change. (h3, h4, h5)
- elephant-passage: Still held: generated time differs from prose; normal-schedule model now proposed, reconcile hours and holiday next. (h6)

## Sources

- s1: https://barnesfarmersmarket.co.uk/about-us/ — consulted 2026-12-01 (About Us)
- s2: https://barnesfarmersmarket.co.uk/location/ — consulted 2026-12-01 (Location)
- s3: https://www.brookgreenmarket.co.uk/ — consulted 2026-12-01 (Welcome)
- s4: https://bermondseyantiquemarket.co.uk/ — consulted 2026-12-01 (Home)
- s5: https://alfiesantiques.com/faqs/ — consulted 2026-12-01 (FAQs: location, entry fee, opening hours)
- s6: https://www.westminster.gov.uk/licensing/markets-and-street-trading/markets-westminster/berwick-street-w1 — consulted 2026-12-01 (Berwick Street)
- s7: https://www.hackney.gov.uk/business-and-licensing/markets-and-street-trading/broadway-market — consulted 2026-12-01 (Location and opening times)
- s8: https://www.southwark.gov.uk/business-and-licences/markets-and-street-trading/private-and-community-run-markets/blue-market — consulted 2026-12-01 (The Blue Market / Opening times)
- s9: https://www.islington.gov.uk/business/markets/market-information-for-customers — consulted 2026-12-01 (Information about Islington markets)
- s10: https://www.towerhamlets.gov.uk/lgnl/business/markets/markets_in_tower_hamlets.aspx — consulted 2026-12-01 (Individual market sections)
- h1: https://www.actonmarket.co.uk/opening-times — consulted 2026-12-01 (Opening Times)
- h2: https://www.actonmarket.co.uk/market-closures-and-bad-weather — consulted 2026-12-01 (Closures)
- h3: https://boroughmarket.org.uk/frequently-asked-questions/ — consulted 2026-12-01 (FAQ)
- h4: https://boroughmarket.org.uk/events/bank-holiday-opening-times/ — consulted 2026-12-01 (Festive opening times 2026)
- h5: https://boroughmarket.org.uk/visit-us/ — consulted 2026-12-01 (Plan your visit)
- h6: https://www.southwark.gov.uk/southwark-presents/latin-american-market-liverpool-grove — consulted 2026-12-01 (Description and all dates/times)
