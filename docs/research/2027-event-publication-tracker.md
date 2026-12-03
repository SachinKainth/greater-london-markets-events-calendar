# 2027 event verification and publication tracker

Living implementation companion to [PR #57's research audit](2027-competitor-event-parity-audit.md#260-final-research-handoff--1-december-2026) and [staging register](2027-event-staging-register.json). Implementation: #59. Historical research remains unchanged; this tracker records actual delivery and verification, not revised historical discovery totals.

## Status at 2 December 2026

| Measure | Count |
|---|---:|
| Original staged candidate identities | 324 |
| Pending candidate dispositions (including partial and holds) | 135 |
| Fully verified and integrated staged candidates | 189 (53 dated, 136 complete normal patterns) |
| Verified — awaiting integration | 9 |
| Not yet investigated in implementation passes | 86 |
| Partially integrated | 7 |
| Additional identities integrated | 2 (one shared-ticket programme) |
| Held pending conflicting, insufficient or scope evidence | 33 |
| Existing scheduled production IDs at baseline | 20 |
| Existing explicit dated entries at baseline | 94 |
| Existing recurring rules at baseline | 7 |
| Baseline IDs newly verified in this tracker | 3 (one additional partial) |
| Current explicit dated entries on main | 310 |
| Current scheduled production IDs on main | 217 (77 dated/legacy only, 140 normal patterns including four partial patterns) |
| New explicit dated entries merged | 216 |
| Normal operating patterns merged through PR #85 | 140 |
| Normal-pattern date matches on main (not confirmed editions) | 21688 |

Existing means present in the 2027 dataset, not independently verified today or already live on the active 2026 site. IDs are not physical event identities: some span multiple venues or editions. Catalogue-only definitions are not scheduled coverage. Baseline source blobs: calendar `53537f658d4518c32e303b178018358bdf6f0e7e`, catalogue `f64a4cbb62917984936c2e5a95540100c288a1fd`, register `1a6fe214841282210a48d033878fcbec72404e9b`. The baseline was extracted directly from code; source links below are existing catalogue links, not a new live-source review.

## Existing 2027 dataset baseline

| Production ID | Name | Venue(s) | Explicit dates or recurrence rule | Existing catalogue source | Verification status |
| --- | --- | --- | --- | --- | --- |
| decorativeFair | The Decorative Fair | Evolution London, Battersea Park, London SW11 4NJ | 2027-01-19, 2027-01-20, 2027-01-21, 2027-01-22, 2027-01-23, 2027-01-24, 2027-05-11, 2027-05-12, 2027-05-13, 2027-05-14, 2027-05-15, 2027-05-16, 2027-09-28, 2027-09-29, 2027-09-30, 2027-10-01, 2027-10-02, 2027-10-03 | https://decorativefair.com/ | Verified — dates and published hours match; [baseline evidence](verification/2027-baseline-fairs-recheck-2026-12-02.json) |
| londonArtFair | London Art Fair | Business Design Centre, 52 Upper Street, London N1 0QH | 2027-01-20, 2027-01-21, 2027-01-22, 2027-01-23, 2027-01-24 | https://www.londonartfair.co.uk/ | Verified — dates and published hours match; [baseline evidence](verification/2027-baseline-fairs-recheck-2026-12-02.json) |
| adamsAntiques | Adams Antiques Fair | Royal Horticultural Halls, Elverton Street, London SW1 2PB | 2027-01-24, 2027-02-28, 2027-03-21, 2027-04-18, 2027-05-16, 2027-06-13, 2027-07-04, 2027-09-12, 2027-10-03, 2027-11-07, 2027-12-12 | https://www.adamsantiquesfairs.com/fair-dates | Verified — dates and published hours match; [baseline evidence](verification/2027-baseline-fairs-recheck-2026-12-02.json) |
| openArtShow | Open Art Show | JM Gallery, 230 Portobello Road, London W11 1LJ | 2027-02-04, 2027-02-05, 2027-02-06, 2027-02-07, 2027-02-08, 2027-02-09 | https://www.openartspaces.co.uk/show | Partial — exhibition envelope matches; public session details pending; [baseline evidence](verification/2027-baseline-fairs-recheck-2026-12-02.json) |
| localMakers | Local Makers Market | Abney Public Hall, Stoke Newington, London; Corner Corner, Canada Water, London; Christchurch Hall, Wanstead, London | 2027-02-06, 2027-02-07, 2027-04-03, 2027-05-01, 2027-06-05, 2027-07-03, 2027-08-07, 2027-09-04, 2027-11-20, 2027-11-21, 2027-11-27 | https://localmakers.uk/markets | Existing — live verification pending |
| affordableArtFair | Affordable Art Fair | Evolution London, Battersea Park, London; Lower Fairground Site, Hampstead Heath, London NW3 1TH | 2027-03-03, 2027-03-04, 2027-03-05, 2027-03-06, 2027-03-07, 2027-05-05, 2027-05-06, 2027-05-07, 2027-05-08, 2027-05-09, 2027-10-13, 2027-10-14, 2027-10-15, 2027-10-16, 2027-10-17 | https://affordableartfair.com/london/ | Existing — live verification pending |
| cadaFair | CADA Art & Antiques Fair | Chelsea Old Town Hall, King's Road, London SW3 5EE | 2027-03-18, 2027-03-19, 2027-03-20, 2027-03-21 | https://www.cotswolds-antiques-art.com/cada-fairs | Existing — live verification pending |
| londonCoffeeFestival | London Coffee Festival | The Truman Brewery, 15 Hanbury Street, London E1 6QR | 2027-05-15, 2027-05-16 | https://www.londoncoffeefestival.com/ | Existing — live verification pending |
| foodiesFestival | Foodies Festival | Syon Park, Brentford, London TW8 8JF | 2027-05-29, 2027-05-30, 2027-05-31 | https://foodiesfestival.com/ | Existing — live verification pending |
| kensingtonAntiques | Kensington Antiques Fair | Kensington Town Hall, Hornton Street, London W8 7NX | 2027-05-30 | https://kensingtonantiquesfair.co.uk/ | Existing — live verification pending |
| treasureHouseFair | The Treasure House Fair | Royal Hospital Chelsea, South Grounds, London SW3 4SR | 2027-06-23, 2027-06-24, 2027-06-25, 2027-06-26, 2027-06-27, 2027-06-28, 2027-06-29 | https://www.treasurehousefair.com/visitors | Existing — live verification pending |
| britishArtFair | British Art Fair | Saatchi Gallery, King's Road, London SW3 4RY | 2027-09-23, 2027-09-24, 2027-09-25, 2027-09-26 | https://www.britishartfair.co.uk/fair-information | Existing — live verification pending |
| spiritOfChristmas | Spirit of Christmas Fair | Olympia, Hammersmith Road, London W14 8UX | 2027-11-01, 2027-11-02, 2027-11-03, 2027-11-04, 2027-11-05, 2027-11-06, 2027-11-07 | https://www.spiritofchristmasfair.co.uk/ | Existing — live verification pending |
| flowers | Flowers | Old Market Place | { sunday: 1, eventId: "flowers", exclude: { months: [1] } } | https://chiswickflowermarket.com/calendar/ | Existing — live verification pending |
| duckPond | Duck Pond | Chiswick House & Gardens | { sunday: 1, eventId: "duckPond" } | https://duckpondmarket.com/chiswick | Existing — live verification pending |
| carBoot | Car Boot Sale | Chiswick School | { sunday: 1, eventId: "carBoot", exclude: { months: [1] } } | https://chiswickcarbootsale.com/ | Existing — live verification pending |
| antiques | Antiques | Old Market Place | { sunday: 2, eventId: "antiques" } | https://chiswickcalendar.co.uk/this-is-chiswick/places/chiswick-antiques-vintage-market/ | Existing — live verification pending |
| cheese | Cheese | Old Market Place | { sunday: 3, eventId: "cheese" } | https://www.chiswickcheesemarket.uk/ | Existing — live verification pending |
| foodSt | FoodSt | Old Market Place | { sunday: 4, eventId: "foodSt" } | https://www.foodst.co.uk/ | Existing — live verification pending |
| foodMarket | The Food Market | Pavilion, Market Drive | { eventId: "foodMarket", exclude: { dates: ["2027-03-28", "2027-12-26"] } } | https://thefoodmarketchiswick.com/ | Existing — live verification pending |

Review each baseline ID and its dates, venues and exceptions against primary evidence. Cross-reference prior audit evidence where available; add missing evidence, not duplicate identities. Record corrections separately and never assume old data is verified because it is already in the code.

## Candidate checklist

All original 324 keys start pending. A check mark means the entire identity has been resolved, not merely that its first date was added. Statuses: **Pending**, **Verified — awaiting integration**, **Partially integrated**, **Integrated — verified**, **Already covered — verified**, **Held**, **Excluded**. Only integrated/covered/excluded with documented reasons are terminal; held and partial remain open. For each transition record date-level disposition, production ID, evidence manifest, review date and PR. For excluded entries the reason is mandatory. No mark solely for discovery or unverified existing coverage.

| Done | Staging key | Event | Type | Published programme days in research | Status | Production ID / evidence / PR |
| --- | --- | --- | --- | --- | --- | --- |
| ☐ | acton-general | Acton Market | standing | 0 | Held | [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); Hold conflicting hours and exact winter closure/reopening; seek organiser update. |
| ☑ | adventure-travel-show | Adventure Travel Show / Gravel & Adventure Bike Expo | dated | 2 | Integrated — verified | adventureTravelShow; [January exhibitions verification](verification/2027-january-exhibitions-2026-12-01.md); 2 merged dates; PR #64; reconciled 1 December 2026 |
| ☑ | age-exchange-book-sale | Age Exchange Monthly Book Sale | dated | 2 | Integrated — verified | ageExchangeBookSale; [Specialist fair verification](verification/2027-specialist-fairs-2026-12-01.md); 2 merged dates; PR #63; reconciled 1 December 2026 |
| ☑ | alexandra-palace-farmers | Alexandra Palace Farmers' Market | standing | 0 | Integrated — verified | alexandraPalaceFarmersMarket; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☑ | alfies | Alfies Antique Market | standing | 0 | Integrated — verified | alfiesAntiques; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☐ | antique-doll-bear-toy | London International Antique Doll, Bear & Toy Fair | dated | 1 | Pending | — |
| ☑ | apple-market-covent-garden | Apple Market | standing | 0 | Integrated — verified | coventGardenAppleMarket; [Venue/operator evidence](verification/2027-venue-operator-batch-2026-12-02.json); normal operating pattern only; 362 potential date matches; merged PR #83; reconciled 2026-12-02 |
| ☑ | archway | Archway Market | standing | 0 | Integrated — verified | archwayMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☐ | artists-at-home | Artists At Home Open Studios | dated | 3 | Verified — awaiting integration | artistsAtHome; [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); 3 explicit dates proposed |
| ☑ | asiana-bridal-show-london | Tilda Asiana Bridal Show London | dated | 1 | Integrated — verified | asianaBridalShow; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 1 merged dates; PR #68; reconciled 2026-12-01 |
| ☐ | baby-show-london | The Baby Show London | dated | 6 | Pending | — |
| ☐ | balham-carboot | Balham Car Boot | standing | 0 | Held | [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); Operator says February 2027, fortnightly 10–14 but no first date. Other directory dates not independently confirmed; no anchor. |
| ☐ | barking | Barking Market | standing | 0 | Held | [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); Conflicting Wednesday trading; operator council URL 403; hold pending direct confirmation. |
| ☐ | barnes-fair | Barnes Fair | dated | 1 | Pending | — |
| ☑ | barnes-farmers | Barnes Farmers Market | standing | 0 | Integrated — verified | barnesFarmers; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | beckenham-place | Food & Farmers Market at Beckenham Place Park | standing | 0 | Integrated — verified | beckenhamPlaceFarmers; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☑ | beresford-square | Beresford Square Market | standing | 0 | Integrated — verified | beresfordSquareMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☑ | bermondsey-antiques | Bermondsey Antique Market | standing | 0 | Integrated — verified | bermondseyAntiqueMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | berwick-street | Berwick Street Market | standing | 0 | Integrated — verified | berwickStreetMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | bethnal-green | Bethnal Green Market | standing | 0 | Integrated — verified | bethnalGreenMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☐ | bfi-flare | BFI Flare: London LGBTQIA+ Film Festival | dated | 12 | Pending | — |
| ☐ | bfi-london-film-festival | BFI London Film Festival | dated | 12 | Pending | — |
| ☑ | big-south-london-flea | Big South London Flea | dated | 3 | Integrated — verified | bigSouthLondonFlea; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 3 merged dates; PR #68; reconciled 2026-12-01 |
| ☐ | black-on-square | Black on the Square | dated | 1 | Pending | — |
| ☑ | blue-market | The Blue Market | standing | 0 | Integrated — verified | blueMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☐ | borough-market | Borough Market | standing | 0 | Held | [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); Normal days and New Year closure verified; normal opening hours replaced by festive table. Recheck after seasonal change. |
| ☐ | boston-manor-farmers | Boston Manor Farmers Market | dated | 5 | Held | [February evidence](verification/2027-february-source-rechecks-2026-12-01.json); Direct organiser page still has no readable text; dates and hours not verified. |
| ☐ | brentford-project-market | The Brentford Project Market | dated | 11 | Held | [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); Primary schedule unreadable; retain staged dates as leads only. |
| ☐ | brentham-street-food | Trash & Treasure Street Food Friday Night Market | standing | 0 | Held | [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); Operator confirms 2027 return and second Friday 17–21, but no start month or season boundaries. Do not extrapolate January or full-year trading. |
| ☑ | brick-lane-street | Brick Lane Sunday Market | standing | 0 | Integrated — verified | brickLaneStreetMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☐ | brixton-village-market-row | Brixton Village / Market Row | standing | 0 | Held | [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); Trader page says 23:30; other sources indicate midnight, operator page needs direct confirmation and end-of-day representation; hold. |
| ☑ | broadway-hackney | Broadway Market | standing | 0 | Integrated — verified | broadwayMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | brockley | Brockley Market | standing | 0 | Integrated — verified | brockleyMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☑ | bromley-charter | Bromley Charter Market | standing | 0 | Integrated — verified | bromleyCharterMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☑ | brook-green | Brook Green Farmers Market | standing | 0 | Integrated — verified | brookGreenFarmers; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | calthorpe-flea | Calthorpe's Flea Market | standing | 0 | Integrated — verified | calthorpeFleaMarket; [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); normal pattern; merged PR #85; reconciled 2026-12-02 |
| ☑ | camberwell-green | Camberwell Green Market | standing | 0 | Integrated — verified | camberwellGreenMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☑ | camden-market | Camden Market | standing | 0 | Integrated — verified | camdenMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☑ | camden-passage | Camden Passage Market | standing | 0 | Integrated — verified | camdenPassageMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | canary-wharf-winter-lights | Canary Wharf Winter Lights | dated | 12 | Integrated — verified | canaryWharfWinterLights; [January exhibitions verification](verification/2027-january-exhibitions-2026-12-01.md); 12 merged dates; PR #64; reconciled 1 December 2026 |
| ☐ | canopy | Canopy Market | standing | 0 | Held | [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); Wed/Thu food-only vs Fri–Sun full market, plus bank holiday Mondays; current single weekly record cannot accurately express distinct edition content and additional holiday dates. |
| ☐ | capital-antique-pimlico | Capital Antique Market | standing | 0 | Held | [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); First/third Saturdays published but no upcoming dates; conflicts with overlapping Capital Carboot Saturday statements. Multiple monthly ordinals unsupported. |
| ☐ | capital-carboot | Capital Carboot Sale | standing | 0 | Held | [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); Operator homepage first/second Saturdays conflicts with About first/third Saturdays; Sunday pattern verified but expansion and holiday exceptions need resolution. |
| ☐ | car-culture-uk | Car Culture UK | dated | 2 | Pending | — |
| ☑ | card-market-london | Card Market London | dated | 2 | Integrated — verified | cardMarketLondon; [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); 2 merged dates; PR #69; reconciled 1 December 2026 |
| ☑ | catford | Catford Market | standing | 0 | Integrated — verified | catfordMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☐ | ceilidh-club-burns-porchester | Ceilidh Club Burns Night | dated | 2 | Held | [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); Hold for scope decision: verified ticketed music/dance or supper session, not a market/fair/exhibition. Preserve in extended-entertainment research; do not permanently exclude seasonal cultural events without scope agreement. |
| ☐ | ceramic-art-london | Ceramic Art London | dated | 4 | Verified — awaiting integration | ceramicArtLondon; [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); 4 explicit dates proposed |
| ☐ | chalton-street | Chalton Street Market | standing | 0 | Held | [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); Mon–Fri trial began 19 October 2026; normal Wed–Fri, continuation in 2027 unknown; typical hours weather-dependent. |
| ☑ | chapel | Chapel Market | standing | 0 | Integrated — verified | chapelMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | chatsworth-road | Chatsworth Road Market | standing | 0 | Integrated — verified | chatsworthRoadMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☐ | chelsea-rare-book-fair | Chelsea Rare Book Fair | dated | 2 | Pending | — |
| ☐ | chinese-new-year-london | London Chinese New Year celebrations | dated | 1 | Pending | — |
| ☑ | chingford-saturday | North Chingford Village / Chingford Saturday Market | standing | 0 | Integrated — verified | chingfordSaturdayMarket; [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); normal pattern; merged PR #85; reconciled 2026-12-02 |
| ☑ | chrisp-street | Chrisp Street Market | standing | 0 | Integrated — verified | chrispStreetMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | church-street | Church Street Market | standing | 0 | Integrated — verified | churchStreetMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☐ | classic-car-boot-kings-cross | Classic Car Boot Sale | dated | 2 | Pending | — |
| ☐ | collect-fair | Collect contemporary craft fair | dated | 3 | Held | [February evidence](verification/2027-february-source-rechecks-2026-12-01.json); Visitor ticket page still returns 403; retain public-date lead and preview distinction; seek accessible visitor evidence. |
| ☑ | columbia-road-flower | Columbia Road Flower Market | standing | 0 | Integrated — verified | columbiaRoadFlowerMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | creative-mile-love | LOVE Art Trail | dated | 2 | Integrated — verified | creativeMileLove; [February evidence](verification/2027-february-source-rechecks-2026-12-01.json); 2 merged dates; PR #74; reconciled 2026-12-02 |
| ☑ | crook-log | Crook Log Antique & Collectors Fair | dated | 4 | Integrated — verified | crookLogAntiques; [Bexley pilot](verification/2027-bexley-pilot-2026-12-01.md); PR #61; reconciled 1 December 2026 |
| ☐ | crouch-end-open-studios | Crouch End Open Studios | dated | 2 | Pending | — |
| ☐ | crown-greyhound-wedding-fair | Crown & Greyhound Dulwich Boutique Wedding Fair | dated | 1 | Pending | — |
| ☑ | crystal-palace-carboot | Crystal Palace Car Boot Sale | standing | 0 | Integrated — verified | crystalPalaceCarBoot; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☑ | crystal-palace-food | Crystal Palace Food Market | standing | 0 | Integrated — verified | crystalPalaceFoodMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☐ | danish-fair-st-katharines | Danish Fair | dated | 1 | Pending | — |
| ☑ | deal-porter-square | Deal Porter Square Market | standing | 0 | Integrated — verified | dealPorterSquareMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | deptford | Deptford Market | standing | 0 | Integrated — verified | deptfordMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☑ | destinations-travel-show | Destinations: Holiday & Travel Show | dated | 4 | Integrated — verified | destinationsTravelShow; [January exhibitions verification](verification/2027-january-exhibitions-2026-12-01.md); 4 merged dates; PR #64; reconciled 1 December 2026 |
| ☐ | diy-art-market-peckham | DIY Art Market | dated | 1 | Pending | — |
| ☐ | docklands-lunar-new-year | London Museum Docklands Lunar New Year festival | dated | 2 | Pending | — |
| ☑ | drumsheds-flea | Drumsheds Flea | dated | 2 | Integrated — verified | drumshedsFlea; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 2 merged dates; PR #68; reconciled 2026-12-01 |
| ☑ | duck-pond-richmond | Richmond Duck Pond Market | standing | 0 | Integrated — verified | richmondDuckPondMarket; [Venue/operator evidence](verification/2027-venue-operator-batch-2026-12-02.json); normal operating pattern only; 102 potential date matches; merged PR #83; reconciled 2026-12-02 |
| ☐ | duck-pond-ruislip | Ruislip Duck Pond Market | standing | 0 | Partially integrated | ruislipDuckPondMarket; [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); Merged supported schedule only (PR #85): Operator confirms first/third Sundays; reopening January 18 is stale or ambiguous (18 Jan 2027 Monday; 18 Jan 2026 Sunday). Withhold January, no extrapolated reopening. Secondary listing Jan 17 2027 not operator-confirmed. Christmas specials not extrapolated. |
| ☐ | dulwich-beer-cider-festival | Dulwich Beer & Cider Festival | dated | 3 | Pending | — |
| ☐ | dulwich-festival | Dulwich Festival | dated | 10 | Pending | — |
| ☑ | ealing-record-fair | Ealing Record Fair | dated | 12 | Integrated — verified | ealingRecordFair; [Specialist fair verification](verification/2027-specialist-fairs-2026-12-01.md); 12 merged dates; PR #63; reconciled 1 December 2026 |
| ☑ | earlham-street | Earlham Street Market | standing | 0 | Integrated — verified | earlhamStreetMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | east-colonnade-covent-garden | East Colonnade Market | standing | 0 | Integrated — verified | coventGardenEastColonnadeMarket; [Venue/operator evidence](verification/2027-venue-operator-batch-2026-12-02.json); normal operating pattern only; 362 potential date matches; merged PR #83; reconciled 2026-12-02 |
| ☑ | east-street | East Street Market | standing | 0 | Integrated — verified | eastStreetMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☐ | eid-square | Eid on the Square | dated | 1 | Pending | — |
| ☐ | elephant-passage | Latin American Market at Liverpool Grove / Elephant Passage | dated | 52 | Held | [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); Normal Saturday schedule verified, contradictory generated times and Christmas exception; need normal schedule model and clarification. |
| ☑ | eltham-producers | Eltham Producers' Market (Passey Place) | standing | 0 | Integrated — verified | elthamProducersMarket; [Monthly evidence](verification/2027-monthly-market-batch-2026-12-02.json); normal monthly pattern; merged PR #81; reconciled 2026-12-02 |
| ☑ | enfield | Enfield Market | standing | 0 | Integrated — verified | enfieldMarket; [Batch two evidence](verification/2027-normal-schedules-batch-two-2026-12-01.json); normal operating pattern only; merged PR #73; reconciled 2026-12-02 |
| ☑ | exmouth | Exmouth Market | standing | 0 | Integrated — verified | exmouthMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☐ | firsts-london | Firsts London Rare Book Fair | dated | 4 | Verified — awaiting integration | firstsLondon; [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); 4 explicit dates proposed |
| ☑ | flea-hackney-bridge | Flea London at Hackney Bridge | standing | 0 | Integrated — verified | fleaLondonHackneyBridge; [Venue/operator evidence](verification/2027-venue-operator-batch-2026-12-02.json); bounded to 2027-03-28; 26 potential date matches; merged PR #83; reconciled 2026-12-02 |
| ☐ | free-from-festival-london | Free From Festival London | dated | 2 | Pending | — |
| ☑ | fresh-art-fair | Fresh: Art Fair Alexandra Palace | dated | 3 | Integrated — verified | freshArtFair; [January exhibitions verification](verification/2027-january-exhibitions-2026-12-01.md); 3 merged dates; PR #64; reconciled 1 December 2026 |
| ☑ | frock-me-chelsea | Frock Me! Chelsea | dated | 3 | Integrated — verified | frockMeChelsea; [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); 3 merged dates; PR #69; reconciled 1 December 2026 |
| ☑ | frock-me-kensington | Frock Me! Kensington | dated | 1 | Integrated — verified | frockMeKensington; [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); 1 merged dates; PR #69; reconciled 1 December 2026 |
| ☑ | frock-me-victoria | Frock Me! Victoria | dated | 1 | Integrated — verified | frockMeVictoria; [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); 1 merged dates; PR #69; reconciled 1 December 2026 |
| ☑ | fulham-farmers | Fulham Farmers' Market | standing | 0 | Integrated — verified | fulhamFarmersMarket; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☐ | future-icons-selects | Future Icons Selects | dated | 4 | Pending | — |
| ☐ | garden-museum-plant-fair | Garden Museum Spring Plant Fair | dated | 1 | Verified — awaiting integration | gardenMuseumPlantFair; [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); 1 explicit dates proposed |
| ☐ | giant-london-flea | Giant London Flea | dated | 2 | Held | [Bexley pilot](verification/2027-bexley-pilot-2026-12-01.md); [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); rechecked, still held |
| ☑ | go-east-vintage | Go East Vintage & Creatives Market | dated | 1 | Integrated — verified | goEastVintage; [January local markets evidence](verification/2027-january-local-markets-2026-12-01.md); 1 merged dates; PR #65; reconciled 1 December 2026 |
| ☐ | goldsmiths-fair | Goldsmiths' Fair | dated | 12 | Pending | — |
| ☑ | goodge-place | Goodge Place Market | standing | 0 | Integrated — verified | goodgePlaceMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☐ | grand-designs | Grand Designs Live | dated | 4 | Pending | — |
| ☑ | grays-antiques | Grays Antique Market | standing | 0 | Integrated — verified | graysAntiqueMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☐ | great-exhibition-road | Great Exhibition Road Festival | dated | 2 | Pending | — |
| ☑ | greenwich | Greenwich Market | standing | 0 | Integrated — verified | greenwichMarket; [Exception/specialism evidence](verification/2027-market-exceptions-and-specialisms-2026-12-02.json); normal pattern; merged PR #84; reconciled 2026-12-02 |
| ☐ | groundwork-flower | Groundwork Flower Market | dated | 2 | Pending | — |
| ☐ | guildhall-pancake-races | 23rd Shrove Tuesday Inter-Livery Pancake Races | dated | 1 | Held | [February evidence](verification/2027-february-source-rechecks-2026-12-01.json); 2027 event confirmed by Livery Committee, but spectator access and public race times not stated; hold. |
| ☑ | hackney-flea | Hackney Flea Market | dated | 22 | Integrated — verified | hackneyFlea; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 22 merged dates; PR #68; reconciled 2026-12-01 |
| ☐ | hali-london | HALI London 50th anniversary fair and programme | dated | 7 | Pending | — |
| ☑ | hall-place-farmers | Hall Place Farmers' Market | dated | 2 | Integrated — verified | hallPlaceFarmers; [Bexley pilot](verification/2027-bexley-pilot-2026-12-01.md); PR #61; reconciled 1 December 2026 |
| ☐ | ham-fair | Ham Fair | dated | 1 | Pending | — |
| ☑ | ham-parade-market | Ham Parade Market | standing | 0 | Integrated — verified | hamParadeMarket; [Monthly evidence](verification/2027-monthly-market-batch-2026-12-02.json); normal monthly pattern; merged PR #81; reconciled 2026-12-02 |
| ☑ | hampstead-community-outdoor | Hampstead Community Market | standing | 0 | Integrated — verified | hampsteadCommunityMarket; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☑ | hampstead-regents-wedding-fair | Hampstead and Regents Park Wedding Fair | dated | 1 | Integrated — verified | hampsteadRegentsWeddingFair; [January local markets evidence](verification/2027-january-local-markets-2026-12-01.md); 1 merged dates; PR #65; reconciled 1 December 2026 |
| ☑ | hampstead-saturday-indoor | Hampstead Saturday Indoor Market | standing | 0 | Integrated — verified | hampsteadSaturdayIndoorMarket; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☐ | hampton-court-festive | Hampton Court Palace Festive Fayre | dated | 6 | Pending | — |
| ☐ | hampton-court-food | Hampton Court Palace Food Festival | dated | 3 | Pending | — |
| ☐ | handmade-chelsea | Handmade Chelsea | dated | 3 | Pending | — |
| ☐ | handmade-highgate | Handmade in Highgate | dated | 9 | Verified — awaiting integration | handmadeHighgate; [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); 9 explicit dates proposed |
| ☑ | herne-hill | Herne Hill Market | standing | 0 | Integrated — verified | herneHillMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☐ | highgate-plant-fair | Plant Heritage Highgate April Plant Fair | dated | 1 | Verified — awaiting integration | highgatePlantFair; [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); 1 explicit dates proposed |
| ☑ | horniman | Horniman Market | standing | 0 | Integrated — verified | hornimanMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | hounslow-west-market-boot | Hounslow West Market and Car Boot | standing | 0 | Integrated — verified | hounslowWestMarketCarBoot; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☑ | hoxton-street | Hoxton Street Market | standing | 0 | Integrated — verified | hoxtonStreetMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | hugglets-bearfest | Hugglets Winter BearFest / BLYTHE & friends | dated | 1 | Integrated — verified | huggletsBearFest; [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); 1 merged dates; PR #69; reconciled 1 December 2026 |
| ☑ | hyde-park-winter-wonderland | Hyde Park Winter Wonderland 2026/27 | dated | 3 | Integrated — verified | hydeParkWinterWonderland; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 3 merged dates; PR #68; reconciled 2026-12-01 |
| ☐ | ideal-home | Ideal Home Show | dated | 10 | Pending | — |
| ☐ | imagine-southbank | Imagine family festival | dated | 11 | Held | [February evidence](verification/2027-february-source-rechecks-2026-12-01.json); Source now readable; festival dates 10–20 February and mixed free/paid family sessions confirmed. Hold for scope and individual-session model; not a single market/fair/exhibition. |
| ☑ | independent-ceramics-market-peckham | Independent Ceramics Market | dated | 5 | Integrated — verified | independentCeramicsPeckham; [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); 5 merged dates; PR #69; reconciled 1 December 2026 |
| ☐ | independent-schools-show-spring | Independent Schools Show Spring | dated | 1 | Pending | — |
| ☑ | inverness-street | Inverness Street Market | standing | 0 | Integrated — verified | invernessStreetMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | islington-square-saturday | Islington Square Saturday Market (Urban Food Fest) | standing | 0 | Integrated — verified | islingtonSquareSaturdayMarket; [Venue/operator evidence](verification/2027-venue-operator-batch-2026-12-02.json); normal operating pattern only; 51 potential date matches; merged PR #83; reconciled 2026-12-02 |
| ☑ | jubilee-covent-garden | Jubilee Market | standing | 0 | Integrated — verified | jubileeMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | judys-battersea | Judy's Battersea Market | dated | 1 | Integrated — verified | judysBattersea; [Judy's verification](verification/2027-judys-2026-12-01.md); 1 merged dates (including newly announced dates where applicable); PR #62; reconciled 1 December 2026 |
| ☑ | judys-blackheath | Judy's Blackheath Market | dated | 1 | Integrated — verified | judysBlackheath; [Judy's verification](verification/2027-judys-2026-12-01.md); 1 merged dates (including newly announced dates where applicable); PR #62; reconciled 1 December 2026 |
| ☑ | judys-chelsea | Judy's Chelsea Market | dated | 1 | Integrated — verified | judysChelsea; [Judy's verification](verification/2027-judys-2026-12-01.md); 1 merged dates (including newly announced dates where applicable); PR #62; reconciled 1 December 2026 |
| ☑ | judys-crouch-end | Judy's Crouch End Market | dated | 1 | Integrated — verified | judysCrouchEnd; [Judy's verification](verification/2027-judys-2026-12-01.md); 2 merged dates (including newly announced dates where applicable); PR #62; reconciled 1 December 2026 |
| ☑ | judys-east-london | Judy's East London | dated | 1 | Integrated — verified | judysEastLondon; [Judy's verification](verification/2027-judys-2026-12-01.md); 1 merged dates (including newly announced dates where applicable); PR #62; reconciled 1 December 2026 |
| ☑ | judys-hampstead | Judy's Hampstead Market | dated | 1 | Integrated — verified | judysHampstead; [Judy's verification](verification/2027-judys-2026-12-01.md); 1 merged dates (including newly announced dates where applicable); PR #62; reconciled 1 December 2026 |
| ☑ | judys-hyde-park | Judy's Hyde Park Market | dated | 2 | Integrated — verified | judysHydePark; [Judy's verification](verification/2027-judys-2026-12-01.md); 4 merged dates (including newly announced dates where applicable); PR #62; reconciled 1 December 2026 |
| ☑ | judys-marylebone | Judy's Marylebone Market | dated | 1 | Integrated — verified | judysMarylebone; [Judy's verification](verification/2027-judys-2026-12-01.md); 2 merged dates (including newly announced dates where applicable); PR #62; reconciled 1 December 2026 |
| ☑ | judys-regents-park | Judy's Regent's Park Market | dated | 1 | Integrated — verified | judysRegentsPark; [Judy's verification](verification/2027-judys-2026-12-01.md); 1 merged dates (including newly announced dates where applicable); PR #62; reconciled 1 December 2026 |
| ☑ | kelland-road | Kelland Road Market | standing | 0 | Integrated — verified | kellandRoadMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | kew-orchids | Kew Orchid Festival | dated | 37 | Integrated — verified | kewOrchids; [February evidence](verification/2027-february-source-rechecks-2026-12-01.json); 37 merged dates; PR #74; reconciled 2026-12-02 |
| ☑ | kew-orchids-after-hours | Kew Orchids After Hours | dated | 6 | Integrated — verified | kewOrchidsAfterHours; [February evidence](verification/2027-february-source-rechecks-2026-12-01.json); 6 merged dates; PR #74; reconciled 2026-12-02 |
| ☑ | kew-village | Kew Village Market | standing | 0 | Integrated — verified | kewVillageMarket; [Monthly evidence](verification/2027-monthly-market-batch-2026-12-02.json); normal monthly pattern; merged PR #81; reconciled 2026-12-02 |
| ☑ | kidbrooke-village | Kidbrooke Village Sunday Market | standing | 0 | Integrated — verified | kidbrookeVillageMarket; [Monthly evidence](verification/2027-monthly-market-batch-2026-12-02.json); normal monthly pattern; merged PR #81; reconciled 2026-12-02 |
| ☑ | kings-cross-winter | King's Cross Winter Market | dated | 2 | Integrated — verified | kingsCrossWinterMarket; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 2 merged dates; PR #68; reconciled 2026-12-01 |
| ☐ | kingston-christmas | Kingston Christmas Market | dated | 2 | Partially integrated | kingstonChristmasMarket; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 2 merged dates; additional date or programme question remains held; PR #68; reconciled 2026-12-01 |
| ☑ | leadenhall-lunch | Trash & Treasure Street Food Lunchtimes | standing | 0 | Integrated — verified | leadenhallStreetFoodLunch; [Venue/operator evidence](verification/2027-venue-operator-batch-2026-12-02.json); normal operating pattern only; 156 potential date matches; merged PR #83; reconciled 2026-12-02 |
| ☑ | leather-lane | Leather Lane Market | standing | 0 | Integrated — verified | leatherLaneMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | leicester-square-christmas-market | Leicester Square Christmas Market / Skate Leicester Square festive market | dated | 3 | Integrated — verified | leicesterSquareChristmasMarket; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 3 merged dates; PR #68; reconciled 2026-12-01 |
| ☑ | lewisham | Lewisham Market | standing | 0 | Integrated — verified | lewishamMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | LFM-Balham | Balham Farmers' Market | standing | 0 | Integrated — verified | lfmBalham; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Blackheath | Blackheath Farmers' Market | standing | 0 | Integrated — verified | lfmBlackheath; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Bloomsbury-Lunch | Bloomsbury Lunch Farmers' Market | standing | 0 | Integrated — verified | lfmBloomsburyLunch; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Ealing | Ealing Farmers' Market | standing | 0 | Integrated — verified | lfmEaling; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-High-Street-Kensington | High Street Kensington Farmers' Market | standing | 0 | Integrated — verified | lfmHighStreetKensington; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Highbury-Fields | Highbury Fields Farmers' Market | standing | 0 | Integrated — verified | lfmHighburyFields; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Islington | Islington Farmers' Market | standing | 0 | Integrated — verified | lfmIslington; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Marylebone | Marylebone Farmers' Market | standing | 0 | Integrated — verified | lfmMarylebone; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Notting-Hill | Notting Hill Farmers' Market | standing | 0 | Integrated — verified | lfmNottingHill; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Parliament-Hill | Parliament Hill Farmers' Market | standing | 0 | Integrated — verified | lfmParliamentHill; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Pimlico-Road | Pimlico Road Farmers' Market | standing | 0 | Integrated — verified | lfmPimlicoRoad; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Queens-Park | Queens Park Farmers' Market | standing | 0 | Integrated — verified | lfmQueensPark; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-South-Kensington | South Kensington Farmers' Market | standing | 0 | Integrated — verified | lfmSouthKensington; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Swiss-Cottage | Swiss Cottage Farmers' Market | standing | 0 | Integrated — verified | lfmSwissCottage; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Twickenham | Twickenham Farmers' Market | standing | 0 | Integrated — verified | lfmTwickenham; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Walthamstow | Walthamstow Farmers' Market | standing | 0 | Integrated — verified | lfmWalthamstow; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-West-Hampstead | West Hampstead Farmers' Market | standing | 0 | Integrated — verified | lfmWestHampstead; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Westminster-Bridge-Lunch | Westminster Bridge Lunch Farmers' Market | standing | 0 | Integrated — verified | lfmWestminsterBridgeLunch; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | LFM-Wimbledon | Wimbledon Farmers' Market | standing | 0 | Integrated — verified | lfmWimbledon; [Operator batch evidence](verification/2027-farmers-market-operator-batch-2026-12-02.json); normal operating pattern only; merged PR #76; reconciled 2026-12-02 |
| ☑ | listed-property | Listed Property Show | dated | 2 | Integrated — verified | listedPropertyShow; [February evidence](verification/2027-february-source-rechecks-2026-12-01.json); 2 merged dates; PR #74; reconciled 2026-12-02 |
| ☑ | little-childrens-market-enfield | The Little Children's Market — Enfield Nearly New Sale | dated | 1 | Integrated — verified | littleChildrensMarketEnfield; [January local markets evidence](verification/2027-january-local-markets-2026-12-01.md); 1 merged dates; PR #65; reconciled 1 December 2026 |
| ☑ | lloyd-park | Lloyd Park Market | standing | 0 | Integrated — verified | lloydParkMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☐ | loanhood-barking | LOANHOOD Barking & Dagenham Clothes Swap | dated | 1 | Held | [January local markets evidence](verification/2027-january-local-markets-2026-12-01.md); direct primary ticket inaccessible; PR #65 |
| ☐ | loanhood-newham | LOANHOOD Newham Clothes Swap | dated | 1 | Pending | — |
| ☐ | london-anime-gaming-con | London Anime & Gaming Con | dated | 6 | Pending | — |
| ☐ | london-antique-textile | London Antique & Vintage Textile Fair | dated | 1 | Pending | — |
| ☐ | london-bookshop-crawl | London Bookshop Crawl | dated | 3 | Held | [February evidence](verification/2027-february-source-rechecks-2026-12-01.json); Dates and public sessions confirmed on organiser page; hold for scope and programme/session model (multi-venue literary activities, no appropriate current category or single tariff). |
| ☐ | london-card-show-xl | London Card Show XL | dated | 3 | Pending | — |
| ☐ | london-cocktail-week | London Cocktail Week | dated | 7 | Pending | — |
| ☑ | london-coin-fair | London Coin & Banknote Fair | dated | 5 | Integrated — verified | londonCoinFair; [Specialist fair verification](verification/2027-specialist-fairs-2026-12-01.md); 5 merged dates; PR #63; reconciled 1 December 2026 |
| ☑ | london-comic-mart | London Comic Mart | dated | 7 | Integrated — verified | londonComicMart; [Specialist fair verification](verification/2027-specialist-fairs-2026-12-01.md); 7 merged dates; PR #63; reconciled 1 December 2026 |
| ☐ | london-concours | London Concours | dated | 3 | Pending | — |
| ☐ | london-design-festival | London Design Festival | dated | 9 | Pending | — |
| ☐ | london-festival-architecture | London Festival of Architecture | dated | 30 | Pending | — |
| ☐ | london-festival-railway-modelling | London Festival of Railway Modelling | dated | 2 | Pending | — |
| ☐ | london-film-comic-con | London Film & Comic Con | dated | 2 | Pending | — |
| ☑ | london-film-fair | London Film Fair | dated | 5 | Integrated — verified | londonFilmFair; [January exhibitions verification](verification/2027-january-exhibitions-2026-12-01.md); 5 merged dates; PR #64; reconciled 1 December 2026 |
| ☐ | london-gallery-weekend | London Gallery Weekend | dated | 3 | Pending | — |
| ☐ | london-games-festival | London Games Festival | dated | 8 | Pending | — |
| ☐ | london-gaming-market | London Gaming Market | dated | 1 | Pending | — |
| ☐ | london-open-gardens | London Open Gardens | dated | 2 | Pending | — |
| ☑ | london-parade | London Parade | dated | 1 | Integrated — verified | londonParade; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 1 merged dates; PR #68; reconciled 2026-12-01 |
| ☐ | lord-mayors-show | Lord Mayor's Show | dated | 1 | Pending | — |
| ☑ | lower-marsh | Lower Marsh Market | standing | 0 | Integrated — verified | lowerMarshMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☐ | maida-hill | Maida Hill Market | standing | 0 | Held | [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); Council advertises Fri/Sat 08–18 but describes redevelopment and temporary licences; active public trading needs corroboration. |
| ☐ | maltby-street | Maltby Street Market | standing | 0 | Partially integrated | maltbyStreetMarket; [Exception/specialism evidence](verification/2027-market-exceptions-and-specialisms-2026-12-02.json); merged weekends only; summer Fridays unresolved; PR #84 |
| ☐ | mcm-comic-con | MCM London Comic Con | dated | 6 | Pending | — |
| ☑ | megacon-live | MegaCon Live London | dated | 2 | Integrated — verified | megaConLiveLondon; [January exhibitions verification](verification/2027-january-exhibitions-2026-12-01.md); 2 merged dates; PR #64; reconciled 1 December 2026 |
| ☐ | mind-body-soul | Mind Body Soul Experience / OM Yoga Show / Vegan Life Live | dated | 3 | Pending | — |
| ☐ | motorsport-expo | Motorsport Expo | dated | 3 | Pending | — |
| ☐ | move-it | MOVE IT | dated | 3 | Pending | — |
| ☑ | myddelton-house-snowdrop-sale | Ultimate Snowdrop Sale | dated | 1 | Integrated — verified | ultimateSnowdropSale; [January local markets evidence](verification/2027-january-local-markets-2026-12-01.md); 1 merged dates; PR #65; reconciled 1 December 2026 |
| ☑ | myddleton-road | Myddleton Road Market | dated | 5 | Integrated — verified | myddletonRoadMarket; [January local markets evidence](verification/2027-january-local-markets-2026-12-01.md); 5 merged dates; PR #65; reconciled 1 December 2026 |
| ☑ | nags-head-indoor | Nag's Head Indoor Market | standing | 0 | Integrated — verified | nagsHeadIndoorMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☐ | national-wedding | National Wedding Show | dated | 2 | Pending | — |
| ☐ | nest-burns-ceilidh | Nest Collective Burns Night Ceilidh | dated | 3 | Held | [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); Hold for scope decision: verified ticketed music/dance or supper session, not a market/fair/exhibition. Preserve in extended-entertainment research; do not permanently exclude seasonal cultural events without scope agreement. |
| ☐ | nest-burns-family-ceilidh | Nest Collective Family Burns Ceilidh | dated | 1 | Held | [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); Hold for scope decision: verified ticketed music/dance or supper session, not a market/fair/exhibition. Preserve in extended-entertainment research; do not permanently exclude seasonal cultural events without scope agreement. |
| ☑ | netil-market | Netil Market | standing | 0 | Integrated — verified | netilMarket; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☑ | new-addington-market | New Addington Market | standing | 0 | Integrated — verified | newAddingtonMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☐ | nmm-lunar-new-year | National Maritime Museum Lunar New Year | dated | 1 | Pending | — |
| ☐ | nmm-out-at-sea | Out at Sea family festival | dated | 1 | Pending | — |
| ☑ | north-cross-road | North Cross Road Market | standing | 0 | Integrated — verified | northCrossRoadMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | north-end-road | North End Road Outdoor Market | standing | 0 | Integrated — verified | northEndRoadMarket; [Exception/specialism evidence](verification/2027-market-exceptions-and-specialisms-2026-12-02.json); normal pattern; merged PR #84; reconciled 2026-12-02 |
| ☐ | notting-hill-carnival | Notting Hill Carnival | dated | 3 | Pending | — |
| ☑ | old-marylebone-wedding-showcase | New Year Wedding Showcase | dated | 1 | Integrated — verified | oldMaryleboneWeddingShowcase; [January local markets evidence](verification/2027-january-local-markets-2026-12-01.md); 1 merged dates; PR #65; reconciled 1 December 2026 |
| ☑ | old-spitalfields-antiques | Old Spitalfields Thursday Antiques Market | standing | 0 | Integrated — verified | oldSpitalfieldsAntiquesMarket; [Exception/specialism evidence](verification/2027-market-exceptions-and-specialisms-2026-12-02.json); normal pattern; merged PR #84; reconciled 2026-12-02 |
| ☑ | old-spitalfields-daily | Old Spitalfields Daily Market | standing | 0 | Integrated — verified | oldSpitalfieldsDailyMarket; [Exception/specialism evidence](verification/2027-market-exceptions-and-specialisms-2026-12-02.json); normal pattern; merged PR #84; reconciled 2026-12-02 |
| ☐ | open-house-festival | Open House Festival | dated | 9 | Pending | — |
| ☐ | other-art-fair | The Other Art Fair London | dated | 4 | Pending | — |
| ☑ | oval-farmers | Oval Farmers' Market | standing | 0 | Integrated — verified | ovalFarmersMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☐ | parched | Parched | dated | 1 | Pending | — |
| ☐ | pbfa-london-rare-book | London Rare & Antiquarian Book Fair | dated | 2 | Verified — awaiting integration | pbfaLondonRareBook; [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); 2 explicit dates proposed |
| ☐ | peckham-carboot | Peckham Car Boot | standing | 0 | Held | [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); Operator states every other Sunday mid-February to December. Homepage 21 February belongs to Leyton, not Peckham. No target-year anchor. |
| ☐ | peckham-salvage-yard | Peckham Salvage Yard | dated | 3 | Partially integrated | peckhamSalvageYard; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 3 merged dates; additional date or programme question remains held; PR #68; reconciled 2026-12-01 |
| ☑ | petticoat-lane | Petticoat Lane Market | standing | 0 | Integrated — verified | petticoatLaneMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | petticoat-lane-food | Petticoat Lane Street Food | standing | 0 | Integrated — verified | petticoatLaneStreetFood; [Exception/specialism evidence](verification/2027-market-exceptions-and-specialisms-2026-12-02.json); normal pattern; merged PR #84; reconciled 2026-12-02 |
| ☐ | photo-london | Photo London | dated | 4 | Pending | — |
| ☐ | photography-video-show | Photography & Video Show | dated | 4 | Pending | — |
| ☑ | pilgrims-way | Pilgrim's Way Market | standing | 0 | Integrated — verified | pilgrimsWayMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | plender-street | Plender Street Market | standing | 0 | Integrated — verified | plenderStreetMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | portobello-green | Portobello Green Market | standing | 0 | Integrated — verified | portobelloGreenMarket; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☐ | portobello-road | Portobello Road Market | standing | 0 | Pending | — |
| ☐ | pride-london | Pride in London parade | dated | 1 | Pending | — |
| ☑ | primrose-hill-food | Primrose Hill Food Market | standing | 0 | Integrated — verified | primroseHillFoodMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | princess-may-carboot | Princess May School Car Boot | standing | 0 | Integrated — verified | princessMayCarBoot; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☑ | queens-crescent | Queen's Crescent Market | standing | 0 | Integrated — verified | queensCrescentMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; seasonal hours withheld; merged PR #78; reconciled 2026-12-02 |
| ☑ | queens-market | Queen's Market | standing | 0 | Integrated — verified | queensMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | queens-square | Queens Square Market | standing | 0 | Integrated — verified | queensSquareMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | queens-sunday | Queen's Sunday Market | standing | 0 | Integrated — verified | queensSundayMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☑ | rathbone | Rathbone Market | standing | 0 | Integrated — verified | rathboneMarket; [Exception/specialism evidence](verification/2027-market-exceptions-and-specialisms-2026-12-02.json); normal pattern; merged PR #84; reconciled 2026-12-02 |
| ☐ | reel-thing-burns-ceilidh | Reel Thing Events Burns Night Ceilidh | dated | 1 | Held | [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); Hold for scope decision: verified ticketed music/dance or supper session, not a market/fair/exhibition. Preserve in extended-entertainment research; do not permanently exclude seasonal cultural events without scope agreement. |
| ☐ | rhs-chelsea | RHS Chelsea Flower Show | dated | 5 | Pending | — |
| ☐ | richmond-may-craft | Richmond May Fair / Craft Fair | dated | 1 | Pending | — |
| ☑ | ridley-road | Ridley Road Market | standing | 0 | Integrated — verified | ridleyRoadMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | ridley-road-sunday | Ridley Road Sunday Collective | standing | 0 | Integrated — verified | ridleyRoadSundayCollective; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | roman-road | Roman Road Market | standing | 0 | Integrated — verified | romanRoadMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | roman-road-square | Roman Road Square Market (Globe Town) | standing | 0 | Integrated — verified | romanRoadSquareMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | romford | Romford Market | standing | 0 | Integrated — verified | romfordMarket; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☑ | royal-arsenal | Royal Arsenal Producers Market | standing | 0 | Integrated — verified | royalArsenalProducersMarket; [Monthly evidence](verification/2027-monthly-market-batch-2026-12-02.json); normal monthly pattern; merged PR #81; reconciled 2026-12-02 |
| ☐ | rscds-burns-ceilidh | RSCDS London Burns Ceilidh and Supper | dated | 1 | Held | [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md); Hold for scope decision: verified ticketed music/dance or supper session, not a market/fair/exhibition. Preserve in extended-entertainment research; do not permanently exclude seasonal cultural events without scope agreement. |
| ☑ | rupert-street | Rupert Street Market | standing | 0 | Integrated — verified | rupertStreetMarket; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☑ | rye-lane-indoor | Rye Lane Market (indoor) | standing | 0 | Integrated — verified | ryeLaneIndoorMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☑ | salad-days-sample-sale | Salad Days Small Business Sample Sale | dated | 2 | Integrated — verified | saladDaysSampleSale; [January local markets evidence](verification/2027-january-local-markets-2026-12-01.md); 2 merged dates; PR #65; reconciled 1 December 2026 |
| ☐ | second-floor-deptford | Second Floor Studios & Arts Deptford Open Studios | dated | 2 | Pending | — |
| ☐ | serendipity-arts | Serendipity Arts Festival London | dated | 9 | Pending | — |
| ☐ | seven-sisters | Seven Sisters Market | standing | 0 | Held | [Exception/specialism evidence](verification/2027-market-exceptions-and-specialisms-2026-12-02.json); operator weekday hours conflict; bank holiday overrides needed |
| ☑ | shepherds-bush | Shepherd's Bush Market | standing | 0 | Integrated — verified | shepherdsBushMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☐ | slc-catford | So Last Century Vintage Fair — Catford | dated | 2 | Pending | — |
| ☐ | slc-dulwich | So Last Century Summer Vintage Market — Dulwich | dated | 1 | Pending | — |
| ☐ | slc-mansion | So Last Century Vintage Market at the Mansion | dated | 5 | Pending | — |
| ☐ | slc-new-cross | So Last Century Vintage Fair — New Cross | dated | 1 | Pending | — |
| ☐ | somerset-house-sami-national-day | Sámi National Day | dated | 1 | Pending | — |
| ☐ | south-harrow-indoor | South Harrow Indoor Market | standing | 0 | Held | [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); Trade association confirms Mon–Sat; accessibility page could not be opened and current hours/venue not independently corroborated. |
| ☑ | south-woodford | South Woodford Market | standing | 0 | Integrated — verified | southWoodfordMarket; [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); normal pattern; merged PR #85; reconciled 2026-12-02 |
| ☐ | southbank-unlimited | Unlimited Festival | dated | 5 | Pending | — |
| ☑ | southbank-winter | Southbank Centre Winter Market | dated | 1 | Integrated — verified | southbankWinterMarket; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 1 merged dates; PR #68; reconciled 2026-12-01 |
| ☑ | southbank-winter-light | Southbank Centre Winter Light | dated | 10 | Integrated — verified | southbankWinterLight; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 10 merged dates; PR #68; reconciled 2026-12-01 |
| ☐ | spitalfields-arts-market | Spitalfields Arts Market | dated | 30 | Held | [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); primary source inaccessible; 30 dates withheld pending corroboration |
| ☑ | spitalfields-vinyl | Old Spitalfields Vinyl Market | standing | 0 | Integrated — verified | oldSpitalfieldsVinylMarket; [Exception/specialism evidence](verification/2027-market-exceptions-and-specialisms-2026-12-02.json); normal pattern; merged PR #84; reconciled 2026-12-02 |
| ☑ | st-augustine-carboot | St Augustine's School Car Boot | standing | 0 | Integrated — verified | stAugustinesCarBoot; [Independent market evidence](verification/2027-independent-market-batch-2026-12-02.json); normal operating pattern only; merged PR #80; reconciled 2026-12-02 |
| ☑ | st-james-street-food | St James's Piccadilly Street Food Market | standing | 0 | Integrated — verified | stJamesStreetFoodMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☐ | st-patricks-festival | St Patrick's Festival | dated | 1 | Pending | — |
| ☐ | stampex-international | Stampex International | dated | 4 | Pending | — |
| ☐ | stepney-farm | Stepney City Farm Farmers' Market | standing | 0 | Held | [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); operator 15:00 vs host 16:00 closing conflict |
| ☐ | stoke-newington-farmers | Stoke Newington Farmers' Market | standing | 0 | Held | [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); operator retrieval blocked; conflicting postcode |
| ☑ | stratford-indoor | Stratford Indoor Market | standing | 0 | Integrated — verified | stratfordIndoorMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | stratford-outdoor | Stratford Outdoor Market | standing | 0 | Integrated — verified | stratfordOutdoorMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; Sunday hours withheld; merged PR #78; reconciled 2026-12-02 |
| ☑ | stroud-green | Stroud Green Market | standing | 0 | Integrated — verified | stroudGreenMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | strutton-ground | Strutton Ground Market | standing | 0 | Integrated — verified | struttonGroundMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☑ | surbiton-farmers | Surbiton Farmers' Market | standing | 1 | Integrated — verified | surbitonFarmersMarket; [Monthly evidence](verification/2027-monthly-market-batch-2026-12-02.json); normal pattern plus 16 January explicit edition; merged PR #81; reconciled 2026-12-02 |
| ☑ | surrey-street | Surrey Street Market | standing | 0 | Integrated — verified | surreyStreetMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☑ | swiss-cottage-general | Swiss Cottage Market | standing | 0 | Integrated — verified | swissCottageMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | tachbrook | Tachbrook Street Market | standing | 0 | Integrated — verified | tachbrookStreetMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☑ | telegraph-hill | Telegraph Hill Market | standing | 0 | Integrated — verified | telegraphHillMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☐ | thames-side-woolwich | Thames-Side Studios Woolwich Open Studios | dated | 2 | Verified — awaiting integration | thamesSideWoolwich; [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); 2 explicit dates proposed |
| ☑ | thamesmead-model-railway | Thamesmead Model Railway Exhibition | dated | 2 | Integrated — verified | thamesmeadModelRailway; [January exhibitions verification](verification/2027-january-exhibitions-2026-12-01.md); 2 merged dates; PR #64; reconciled 1 December 2026 |
| ☑ | the-grove | The Grove Market | standing | 0 | Integrated — verified | theGroveMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | trafalgar-square-christmas | Christmas in Trafalgar Square | dated | 3 | Integrated — verified | trafalgarChristmasMarket; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 3 merged dates; PR #68; reconciled 2026-12-01 |
| ☐ | trooping-colour | Trooping the Colour | dated | 1 | Pending | — |
| ☐ | tudor-barn-eltham-showcase | Tudor Barn Wedding Showcase Evening | dated | 1 | Pending | — |
| ☑ | tufnell-park | Tufnell Park Market | standing | 0 | Integrated — verified | tufnellParkMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | under-the-flyover-flea | Under The Flyover Flea | dated | 4 | Integrated — verified | underFlyoverFlea; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 4 merged dates; PR #68; reconciled 2026-12-01 |
| ☐ | urban-makers-spitalfields | Urban Makers at Old Spitalfields Market | standing | 0 | Partially integrated | urbanMakersSpitalfields; [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); Merged supported schedule only (PR #85): Operator confirms Wednesday and last weekend; Wednesday hours in separate operator article. Current recurrence supports single weekday map plus global ordinals, not Wednesday plus last weekend in one identity. Publish Wednesdays only; weekend hours and last-weekend semantics unresolved. |
| ☐ | vaisakhi-square | Vaisakhi on the Square | dated | 1 | Pending | — |
| ☐ | vegan-festival-kingston | London Vegan Festival Kingston | dated | 1 | Pending | — |
| ☐ | vegan-festival-walthamstow | London Vegan Festival Walthamstow | dated | 1 | Pending | — |
| ☑ | venn-street | Venn Street Market | standing | 0 | Integrated — verified | vennStreetMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☐ | venue28-wedding-fair | Venue 28 Boutique Wedding Fair | dated | 1 | Pending | — |
| ☑ | victoria-park | Victoria Park Market | standing | 0 | Integrated — verified | victoriaParkMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☐ | vip-record-russell-square | VIP Record Fair Russell Square | dated | 2 | Partially integrated | vipRecordRussellSquare; [Specialist fair verification](verification/2027-specialist-fairs-2026-12-01.md); 1 merged date; 10 October held; PR #63; reconciled 1 December 2026 |
| ☐ | vip-record-victoria | VIP Record Fair Victoria | dated | 4 | Held | [Specialist fair verification](verification/2027-specialist-fairs-2026-12-01.md); PR #63 |
| ☐ | vip-record-wembley | VIP Record Fair Wembley | dated | 1 | Held | [Specialist fair verification](verification/2027-specialist-fairs-2026-12-01.md); PR #63 |
| ☑ | walthamstow-flea | Walthamstow Flea Market | dated | 2 | Integrated — verified | walthamstowFlea; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 2 merged dates; PR #68; reconciled 2026-12-01 |
| ☑ | walthamstow-saturday-social | Walthamstow Saturday Social Food Market | standing | 0 | Integrated — verified | walthamstowSaturdaySocial; [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); normal pattern; merged PR #85; reconciled 2026-12-02 |
| ☑ | walthamstow-sunday-social | Walthamstow Sunday Social Market | standing | 0 | Integrated — verified | walthamstowSundaySocialMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☑ | walthamstow-traditional | Walthamstow Market | standing | 0 | Integrated — verified | walthamstowMarket; [Four borough evidence](verification/2027-four-borough-street-market-batch-2026-12-02.json); normal pattern; see evidence for hours; merged PR #78; reconciled 2026-12-02 |
| ☐ | wandsworth-arts-fringe | Wandsworth Arts Fringe | dated | 5 | Pending | — |
| ☐ | wanstead | Wanstead Market | standing | 0 | Partially integrated | wansteadMarket; [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); Merged supported schedule only (PR #85): Council records September festival displacement and additional December Saturday in 2026; exclude September pending 2027 confirmation, retain regular first Sundays in other months. Extra December date not extrapolated. |
| ☑ | watney | Watney Market | standing | 0 | Integrated — verified | watneyMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☐ | welcome-to-whisky | Welcome to Whisky 2027 | dated | 2 | Pending | — |
| ☐ | wembley-antiques | Wembley Park Antiques & Vintage Market | dated | 1 | Pending | — |
| ☑ | west-green | West Green Market | standing | 0 | Integrated — verified | westGreenMarket; [Community market evidence](verification/2027-monthly-community-market-batch-2026-12-02.json); normal pattern; merged PR #85; reconciled 2026-12-02 |
| ☑ | western-international-sunday | Western International Sunday Market | standing | 0 | Integrated — verified | westernInternationalSundayMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☐ | whisky-show-london | Whisky Show | dated | 3 | Pending | — |
| ☑ | whitechapel | Whitechapel Market | standing | 0 | Integrated — verified | whitechapelMarket; [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md); normal operating pattern only; merged PR #70; reconciled 2026-12-01 |
| ☑ | whitecross | Whitecross Street Market | standing | 0 | Integrated — verified | whitecrossStreetMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☐ | wimbledon-art-fair | Wimbledon Art Fair | dated | 4 | Verified — awaiting integration | wimbledonArtFair; [Spring fair evidence](verification/2027-spring-arts-crafts-fairs-2026-12-02.json); 4 explicit dates proposed |
| ☐ | wimbledon-homes-antiques | Wimbledon Homes & Antiques Fair | dated | 6 | Pending | — |
| ☐ | wine-tribe-africa-centre | Wine Tribe Festival: African Wine Exhibition | dated | 1 | Pending | — |
| ☑ | winter-by-the-river | Winter by the River | dated | 3 | Integrated — verified | winterByRiver; [Flea and winter verification](verification/2027-flea-winter-2026-12-01.md); 3 merged dates; PR #68; reconciled 2026-12-01 |
| ☑ | wood-street-indoor | Wood Street Indoor Market | standing | 0 | Integrated — verified | woodStreetIndoorMarket; [Weekly market evidence](verification/2027-weekly-market-batch-three-2026-12-02.json); normal operating pattern only; merged PR #79; reconciled 2026-12-02 |
| ☑ | woodgrange | Woodgrange Market | standing | 0 | Integrated — verified | woodgrangeMarket; [Council/community evidence](verification/2027-council-community-market-batch-2026-12-02.json); normal operating pattern only; merged PR #77; reconciled 2026-12-02 |
| ☐ | wow-london-festival | WOW London Festival (Women of the World) | dated | 3 | Pending | — |

## Required update in every data PR

1. Compare current annual schedule and catalogue with the staged identity, aliases, dates and venues before adding anything.
2. Record live primary-source evidence and check date in a small batch-specific manifest under `docs/research/verification/`; capture confirmed dates, venue/address, borough, eligibility, hours and admission or explicitly unknown optional fields. Hold unsupported core facts. Distinguish confirmed occurrences from normal recurrence.
3. Update this checklist and summary counts in the same PR as the corresponding data changes; include the production ID and evidence/PR reference. Record partial and held dates individually in the batch manifest.
4. Add every newly scheduled identity discovered outside the original register to a separate additional-discovery table below, with the same verification gate. Do not silently change the original 324 denominator.
5. Run relevant tests and CI, review preview where applicable, and reconcile status against actual code after merge. A proposed integration is not merged coverage until the PR lands. No concurrent writes to shared files; independent verification batches may proceed in parallel.

## Additional discoveries outside original register

| Identity | Status | Production ID | Evidence / PR |
|---|---|---|---|
| Judy's Wandsworth Market (28 February 2027) | Integrated — verified | judysWandsworth | [Judy's verification](verification/2027-judys-2026-12-01.md); PR #62 |
| London Pop & Collectibles Market (seven co-located sessions) | Integrated — shared-ticket programme, not additional occurrences | londonComicMart | [Specialist fair verification](verification/2027-specialist-fairs-2026-12-01.md); PR #63 |

## Batch evidence index

- [Bexley pilot](verification/2027-bexley-pilot-2026-12-01.md) — two identities, six dates proposed; two conflicting flea-market records held. Existing baseline reconciliation remains outstanding. Integration is not counted until merge.
- [Judy's verification](verification/2027-judys-2026-12-01.md) — nine original staged identities, one additional Wandsworth identity, 15 dates; four additional dates for original identities. PR #62 stacked on #61. No terminal integration count until merge.
- [Specialist fair verification](verification/2027-specialist-fairs-2026-12-01.md) — four fully supported original keys, one partial; 27 proposed dates, six held dates across three keys (including Russell Square October). Pop & Collectibles Market represented in the same seven Comic Mart entries rather than inflating dates. PR #63 stacked on #62.
- [January exhibitions verification](verification/2027-january-exhibitions-2026-12-01.md) — seven original keys, 30 dates; private view excluded and unspecified Winter Lights hours left unknown. Stacked on #63. No terminal integration count until merge.
- [January local markets evidence](verification/2027-january-local-markets-2026-12-01.md) — seven original keys and twelve dates proposed; Barking clothes swap held. Separate structured source observations and decisions retained, including access failures and competing address/schedule evidence.

## First tranche merged and reconciled — 1 December 2026

All five data PRs #61–#65 merged into main. Reconciliation performed against commit `1689ee2d6abc89dad58c63800ed2345ab60a6101`, matching exact date/production ID pairs to all five batch evidence files, and the frozen staging register. 90 additional explicit dated entries, including 89 under original keys and one additional Wandsworth date. The additional Pop & Collectibles Market name shares seven Comic Mart occurrences; do not count these twice. No duplicate date/ID pairs; 29 original identities complete, one partial (Russell Square October held), five held, 289 pending; 295 nonterminal. The original 20 scheduled IDs still need independent review. Baseline 94 explicit entries / seven recurrence rules; current 184 explicit entries / seven recurrence rules. 304 rendered occurrences in automated Chromium preview. ACTIVE_YEAR remains 2026. Browser checks passed at desktop/mobile in [first run](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/46764531549) and [second run](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/46765301552); hosted Cloudflare preview remains outstanding (#37), screenshots generated but not visually reviewed. This reconciliation checks integration against saved evidence, not a fresh source re-verification. Historical batch descriptions above retain their original proposal wording.

## Second tranche — proposed flea and winter additions

[Flea and winter verification](verification/2027-flea-winter-2026-12-01.md) — 16 programme identities, 65 dated entries proposed; 14 complete at core-fact level, 2 partial and Giant remains held. Main remains at 184 until merge. Source observations retain retrieval outcomes, competing values and decisions. Hosted preview deferred per user instruction, CI mandatory.

## Second tranche checkpoint

PR #68 merged; 65 dates matched saved evidence, 14 complete original identities and two partial; no duplicates. [Vintage and collectors evidence](verification/2027-vintage-collectors-2026-12-01.md) — six identities, 13 dates proposed; seven holds, five of which need scope decision. Hosted preview deferred. No date or evidence erased.

## Normal-schedule pilot

#69 merged; all thirteen dated occurrences reconciled against the saved manifest. [Normal schedule pilot evidence](verification/2027-normal-schedule-pilot-2026-12-01.md): 23 distinct normal patterns proposed, 4188 possible date matches separately labelled; no new confirmed dates. Two newly held records and Elephant Passage rechecked. Normal-schedule identity completion refers to verified published patterns, not individual opening confirmation. The three festive dates are withheld, not claimed cancelled. Hosted preview deferred.

## Normal-schedule pilot merged and reconciled — 1 December 2026

PR #70 merged at `b61059c1e84db4d835922bba112bfe7400399aa6`. Initial CI failed due to a double-escaped digit regex in clock validation; fixed without weakening validation. [Replacement CI run](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/46772052169): 297/297 tests, 18/18 suites, 100% reported core coverage. Reconciled all 23 tracker IDs against actual main normalSchedules and independently counted 4,188 day matches, excluding the three withheld holiday dates. 72 of 324 original identities integrated (49 dated and 23 normal patterns), 252 nonterminal. No newly confirmed individual dates, no active-year change. Hosted preview remains deferred. Independent February evidence is staged separately in #71; not counted as integration.

## Normal-schedule batch two (proposed)

13 further source-supported patterns, 2376 additional possible date matches (6564 total after merge), no new confirmed dated editions. Five held. [Evidence manifest](verification/2027-normal-schedules-batch-two-2026-12-01.json) records all observations, disagreements and withholding. Main counts unchanged until merge. The same three festive dates are withheld as a precaution, not asserted closed. Admission amounts remain unknown. Source update dates and location uncertainty preserved; borough metadata is evidence-only. 

## Normal-schedule batch two merged; February programmes proposed — 2 December 2026

PR #73 merged at `27ac2c32ad413aa0626f350ad7b86ced9b41cc98`; CI 298/298 tests, 18 suites, 100% reported core coverage. Reconciled all 13 pending IDs against actual main, independently counted 6,564 possible dates over 36 rules. 85 integrated / 324. February proposal adds four identities and 47 explicitly supported dates; five other candidates held (including two multi-session programmes for scope/model decisions). Prior #71 observations retained and appended, no historic evidence overwritten. No active-year changes. Hosted preview deferred.

## February reconciliation and operator batch — 2 December 2026

All 47 date/ID pairs from #74 match actual merged main at 3d2d1282273b8488055cd9f4a111fbcf192db63e; 89/324 integrated. Three baseline IDs now verified against current dates and hours; Open Art Show public access remains partial. Preserve #75 evidence and append rechecks. Propose 20 further normal operating schedules (1075 additional potential day matches, 7639 after merge); no new individually confirmed dates. Operator annual break dates not verified; festive withholding is conservative only. Ealing return to Leeland Road and distinct Islington farmers market verified. Evidence-only #71 and #75 superseded once their observations are incorporated in merged main. Hosted preview deferred.

## Council and community markets — 2 December 2026

Reconciled all 20 #76 identities against merged main at db0c6f4e70099f4f62d3b839a767ac932801e9d6. 109/324 integrated, 56 normal patterns, 7,639 potential matches. Proposed 16 further patterns (+2886 potential matches; 10525 total); Stepney held due to source closing-time conflict. Grays explicit bank holiday closure applied using GOV.UK England 2027 calendar; no extrapolation of 2026 December specials. Queen's Market, Sunday Market and Queens Square separated by council descriptions. No new dated events or active-year change.

## Four-borough street market batch — 2 December 2026

PR #77 merged at 1b0deedbcbf5f00788b84105327817a791272c7a; reconciled all 16 IDs and independently counted 10,525 normal matches. 125/324 integrated. Proposed 16 further normal patterns (+3616 potential matches; 14141 total after merge); Camden typical hours marked approximate; Queen's Crescent seasonal hours withheld, Stratford casual Sunday hours withheld. Hackney public/bank holiday closures except Good Friday applied. No new confirmed dates. Chalton trial remains held. Evidence: 18 observations, including GOV.UK. No active-year change.

## Weekly market batch three — 2 December 2026

All 16 #78 IDs reconciled against merged main at 09f3010ebbb76a7d26a491869fbd421c6dc6f4ac. 141/324 integrated; 88 patterns, 14,141 possible matches. Proposed 14 additional weekly patterns (+2944 possible matches; 17085 total). Stoke Newington held; postcode uncertainty retained for Hounslow West, which has a clear station car park venue. Shepherd's Bush general bank holiday policy applied conservatively. 21 observations retained, including failed retrievals. No new confirmed dates or active-year changes.

## Independent market batch — 2 December 2026

Reconciled all 14 #79 IDs against merged main 604b423d8f4185a0cbc2c7bbb05acd380f20a721; 155/324 integrated, 102 patterns, 17,085 possible matches. Proposed 10 additional normal patterns (+1651 potential matches; 18736 total). Three held for contradictory Saturday programmes or unresolved active trading. Public buyer hours exclude dealer-only time at Crystal Palace; variable venue and trader hours explicit. 19 source observations retained. No active-year change.

## Monthly and fortnightly recurrence extension — 2 December 2026

Reconciled all ten #80 patterns against merged main 057cfa73d75b27f41e6beeb5fc5816438ee19b05. 165/324 integrated. Six monthly candidates proposed (one previously held Eltham; five pending), 88 additional normal matches and one explicitly dated Surbiton edition. Fortnightly capability is tested but no actual fortnightly rule is published without verified anchor. 11 source observations, postcode conflict and seasonal exclusions retained. Existing single ordinal and 2026 schedules unchanged. #43 remains open for broader validation.

## Market exceptions and specialist programmes — 2 December 2026

Reconciled six #83 IDs against merged main d0f56d3323e77d784714a0582801e8d611d176c0. 177/324 complete, 124 normal patterns, 19,883 potential matches. Eight proposed patterns (+1621 potential matches, 21504 total): seven complete candidate dispositions and one partial (Maltby weekends; seasonal Fridays unresolved). When merged, mark Maltby Partially integrated, not terminal; 184/324 complete and 132 normal patterns, including Maltby. Seven Sisters held. Greenwich six explicit 2027 stall closure dates retained as exceptions; Jan 1 and Dec 26 withheld conservatively, not confirmed closures. 18 source observations include failed retrievals and conflicts. No active-year change.

## Monthly community markets — 2 December 2026

Reconciled #84 merged main 22111196e916de7b45cbca68bd9325e3932927fa: 184/324 complete, Maltby partial, 132 normal patterns, 21,504 potential matches. Eight new proposals (+184 potential matches): five terminal after merge, three partial (Wanstead, Ruislip and Urban Makers). Four held; Balham/Peckham no anchor, Brentham no season start, South Harrow incomplete corroboration. 28 observations retained. After merge mark three partial, not terminal; 189/324 complete, 140 normal patterns, 21688 possible matches. No new explicit dates or active-year change.

## Spring arts, crafts and book fairs — 2 December 2026

Reconciled eight #85 schedules against merged main b21762b2fb885ca15c143690d12f3c5510eaa58b: five complete, three partial. 189/324 complete; 140 normal patterns, 21,688 potential matches, 310 explicit dates. Proposed nine dated candidates (30 further dates, 340 explicit total), with date-level hours, admission evidence and conflict resolution. Spitalfields Arts Market held (inaccessible source; 30 staged dates withheld). Two separate May book fairs retained. Garden Museum date supported by named participating exhibitor, tariff TBC. No 2026 or active-year change. After merge: 198/324 fully integrated, 126 remain; normal match count unchanged.
