// Shared descriptions and defaults for markets. Annual schedules reference
// these IDs rather than copying unchanged details.
//
// Names, locations, times and links are defaults, not immutable facts. A year
// whose information differs should specify only those changed fields in that
// year's schedule using an "overrides" object. The event engine also supports
// overriding appendDateToLink when that year's URL format differs.
export const eventCatalog = {
  flowers: {
    name: "Flowers",
    location: "Old Market Place",
    // The organiser's calendar and dated Chiswick Calendar listings agree on
    // 09:30–15:30 in winter; the FAQ/home page have conflicting 09:00 starts.
    time: "09:30–15:30",
    overridesByMonth: {
      1: { time: "09:30–15:30" },
      2: { time: "09:30–15:30" },
      3: { time: "09:30–15:30" },
      4: { time: "09:30–15:30" },
      5: { time: "09:00–16:00" },
      6: { time: "09:00–16:00" },
      7: { time: "09:00–16:00" },
      8: { time: "09:00–16:00" },
      9: { time: "09:00–16:00" },
      10: { time: "09:30–15:30" },
      11: { time: "09:30–15:30" },
      12: { time: "09:30–15:30" }
    },
    area: "chiswick",
    category: "markets",
    class: "flowers",
    link: "https://chiswickflowermarket.com/calendar/"
  },
  duckPond: {
    name: "Duck Pond",
    location: "Chiswick House & Gardens",
    time: "10:00–16:00",
    area: "chiswick",
    category: "makers-artisan",
    class: "duck",
    link: "https://duckpondmarket.com/chiswick"
  },
  duckPondChristmas: {
    name: "Duck Pond Christmas Market",
    location: "Chiswick House & Gardens",
    time: "10:00–15:00",
    area: "chiswick",
    category: "fairs",
    class: "duckchristmas",
    link: "https://duckpondmarket.com/chiswick"
  },
  carBoot: {
    name: "Car Boot Sale",
    location: "Chiswick School",
    time: "06:30–12:30",
    area: "chiswick",
    category: "markets",
    class: "car",
    link: "https://chiswickcarbootsale.com/",
    appendDateToLink: false
  },
  antiques: {
    name: "Antiques",
    location: "Old Market Place",
    time: "09:00–15:00",
    area: "chiswick",
    category: "markets",
    class: "antiques",
    link: "https://chiswickcalendar.co.uk/this-is-chiswick/places/chiswick-antiques-vintage-market/"
  },
  cheese: {
    name: "Cheese",
    location: "Old Market Place",
    time: "09:30–15:00",
    area: "chiswick",
    category: "markets",
    class: "cheese",
    link: "https://www.chiswickcheesemarket.uk/"
  },
  foodSt: {
    name: "FoodSt",
    location: "Old Market Place",
    time: "11:00–16:00",
    area: "chiswick",
    category: "markets",
    class: "streetfood",
    link: "https://www.foodst.co.uk/"
  },
  foodMarket: {
    name: "The Food Market",
    location: "Pavilion, Market Drive",
    time: "10:00–14:00",
    area: "chiswick",
    category: "markets",
    class: "foodmarket",
    link: "https://thefoodmarketchiswick.com/"
  },
  makersMarket: {
    name: "Makers Market",
    location: "Churchfield Road",
    time: "10:00–16:30",
    area: "acton",
    category: "makers-artisan",
    class: "makers",
    link: "https://www.youractonbid.co.uk/your-acton-makers-market/"
  },
  actonChristmasMakersMarket: {
    name: "Your Acton Maker's Christmas Market",
    location: "St Mary's Church Hall, The Mount, Acton, W3 9NW",
    time: "10:00–17:00",
    area: "acton",
    category: "makers-artisan",
    class: "makers",
    link: "https://www.youractonbid.co.uk/events/your-acton-makers-christmas-market-and-lights-switch-on-for-an-event/"
  },
  littleClubChristmasFair: {
    name: "Christmas Making Fair",
    location: "Oak Tree Anglican Fellowship, 216 High Street, Acton, W3 9NX",
    time: "13:00–16:00",
    area: "acton",
    category: "fairs",
    class: "fair",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSfEfnPmtVy2jrrq3Aox4g1Z2fcun3__wDp-mHpjU40URFd2zw/viewform"
  },
  artificationXmasMarket: {
    name: "ARTification Xmas Market",
    location: "North Acton Pavilion, Eastfields Road, Acton, W3 0JF",
    time: "13:00–16:00",
    area: "acton",
    category: "fairs",
    class: "fair",
    link: "https://artification.org.uk/events/"
  },
  openArtMarket: {
    name: "Art",
    location: "Chiswick High Road",
    time: "11:00–16:00",
    area: "chiswick",
    category: "art-markets",
    class: "art",
    link: "https://www.openartspaces.co.uk/market",
    appendDateToLink: false
  },
  winterFair: {
    name: "W4 Art & Design Winter Fair",
    location: "Christchurch Acton Green",
    area: "chiswick",
    category: "fairs",
    class: "winterfair",
    link: "https://www.w4artanddesign.co.uk/"
  },
  openArtShow: {
    name: "Open Art Show",
    location: "JM Gallery, 230 Portobello Road, London W11 1LJ",
    area: "london",
    category: "exhibitions",
    class: "exhibition",
    link: "https://www.openartspaces.co.uk/show"
  },
  londonArtFair: { name:"London Art Fair", location:"Business Design Centre, 52 Upper Street, London N1 0QH", area:"london", category:"art-markets", class:"art", link:"https://www.londonartfair.co.uk/" },
  decorativeFair: { name:"The Decorative Fair", location:"Evolution London, Battersea Park, London SW11 4NJ", area:"london", category:"fairs", class:"fair", link:"https://decorativefair.com/" },
  adamsAntiques: { name:"Adams Antiques Fair", location:"Royal Horticultural Halls, Elverton Street, London SW1 2PB", time:"10:00–16:30", area:"london", category:"markets", class:"antiques", link:"https://www.adamsantiquesfairs.com/fair-dates" },
  localMakers: { name:"Local Makers Market", area:"london", category:"makers-artisan", class:"makers", link:"https://localmakers.uk/markets" },
  kensingtonAntiques: { name:"Kensington Antiques Fair", location:"Kensington Town Hall, Hornton Street, London W8 7NX", time:"10:30–15:30", area:"london", category:"markets", class:"antiques", link:"https://kensingtonantiquesfair.co.uk/" },
  affordableArtFair: { name:"Affordable Art Fair", area:"london", category:"art-markets", class:"art", link:"https://affordableartfair.com/london/" },
  cadaFair: { name:"CADA Art & Antiques Fair", location:"Chelsea Old Town Hall, King's Road, London SW3 5EE", area:"london", category:"fairs", class:"fair", link:"https://www.cotswolds-antiques-art.com/cada-fairs" },
  foodiesFestival: { name:"Foodies Festival", location:"Syon Park, Brentford, London TW8 8JF", area:"london", category:"fairs", class:"fair", link:"https://foodiesfestival.com/" },
  londonCoffeeFestival: { name:"London Coffee Festival", location:"The Truman Brewery, 15 Hanbury Street, London E1 6QR", area:"london", category:"fairs", class:"fair", link:"https://www.londoncoffeefestival.com/" },
  treasureHouseFair: { name:"The Treasure House Fair", location:"Royal Hospital Chelsea, South Grounds, London SW3 4SR", area:"london", category:"fairs", class:"fair", link:"https://www.treasurehousefair.com/visitors" },
  britishArtFair: { name:"British Art Fair", location:"Saatchi Gallery, King's Road, London SW3 4RY", area:"london", category:"art-markets", class:"art", link:"https://www.britishartfair.co.uk/fair-information" },
  spiritOfChristmas: { name:"Spirit of Christmas Fair", location:"Olympia, Hammersmith Road, London W14 8UX", area:"london", category:"fairs", class:"fair", link:"https://www.spiritofchristmasfair.co.uk/" },
  crookLogAntiques: { name: "Crook Log Antique & Collectors Fair", location: "Crook Log Leisure Centre, Brampton Road, Bexleyheath DA7 4HH", area: "london", category: "fairs", class: "fair", link: "https://www.haddonevents.co.uk/2027-dates.html" },
  hallPlaceFarmers: { name: "Hall Place Farmers' Market", location: "Hall Place & Gardens, Bourne Road, Bexley DA5 1PQ", time: "10:00–14:00", area: "london", category: "markets", class: "markets", link: "https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-01-03/" },
  judysMarylebone: {"name":"Judy's Marylebone Market","location":"St Cyprian’s Church, NW1 6AX","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-at-st-cyprians-2027-01-16-ed9201e3"},
  judysEastLondon: {"name":"Judy's East London Market","location":"Art Pavilion, Mile End Park, Clinton Road E3 4QY","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-east-london-2027-01-17-0ea68891"},
  judysHampstead: {"name":"Judy's Hampstead Market","location":"St Jude’s on the Hill, Central Square NW11 7AH","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-at-st-judes-2027-01-23-aac2c037"},
  judysHydePark: {"name":"Judy's Hyde Park Market","location":"St John's Church, Hyde Park Crescent, London W2 2QD","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-twilight-at-hyde-park-2027-01-29-27e58487"},
  judysCrouchEnd: {"name":"Judy's Crouch End Market","location":"Hornsey Town Hall, The Broadway N8 9JJ","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-at-crouch-end-2027-01-31-b2e516c8"},
  judysBlackheath: {"name":"Judy's Blackheath Market","location":"Blackheath Halls, 23 Lee Road SE3 9RQ","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-at-blackheath-2027-02-13-cf2127b0"},
  judysBattersea: {"name":"Judy's Battersea Market","location":"Battersea Arts Centre, Lavender Hill SW11 5TN","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-at-battersea-art-centre-2027-02-14-a8dac6ec"},
  judysChelsea: {"name":"Judy's Chelsea Market","location":"Chelsea Town Hall, King’s Road SW3 5EE","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-at-chelsea-town-hall-2027-02-21-743193db"},
  judysWandsworth: {"name":"Judy's Wandsworth Market","location":"Le Gothique, Royal Victoria Patriotic Building, John Archer Way, London SW18 3SX","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-at-le-gothique-2027-02-28-482fb346"},
  judysRegentsPark: {"name":"Judy's Regent's Park Market","location":"Cecil Sharp House, 2 Regent’s Park Road NW1 7AY","area":"london","category":"markets","class":"antiques","link":"https://judysvintagefair.com/markets/judys-at-regents-park-2027-03-06-ec3eda98"},
  ealingRecordFair: {"name":"Ealing Record Fair","location":"Christ the Saviour Parish Church, New Broadway, London W5 2XA","time":"10:00–17:00","area":"london","category":"fairs","class":"fair","link":"https://ealingrecordfair.com/"},
  londonCoinFair: {"name":"London Coin & Banknote Fair","location":"Novotel London West, 1 Shortlands, London W6 8DR","time":"10:00–15:00","area":"london","category":"fairs","class":"fair","link":"https://www.coinfairs.co.uk/london-coin-fair/"},
  londonComicMart: {"name":"London Comic Mart & London Pop & Collectibles Market","location":"Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG","time":"11:00–16:00","area":"london","category":"fairs","class":"fair","link":"https://londoncomicmart.co.uk/events/"},
  ageExchangeBookSale: {"name":"Age Exchange Monthly Book Sale","location":"Bakehouse, Age Exchange, 11 Blackheath Village, London SE3 9LA","area":"london","category":"markets","class":"antiques","link":"https://www.age-exchange.org.uk/hub-cafe/book-sales/"},
  vipRecordRussellSquare: {"name":"VIP Record Fair Russell Square","location":"Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG","time":"09:00–15:30 (general admission from 11:00)","area":"london","category":"fairs","class":"fair","link":"https://www.eventbrite.co.uk/e/big-new-record-fair-for-london-fast-track-tickets-tickets-1994794405766"},
  adventureTravelShow: {"name":"Adventure Travel Show & Gravel and Adventure Bike Expo","location":"Business Design Centre, 52 Upper Street, London N1 0QH","area":"london","category":"fairs","class":"fair","link":"https://www.adventureshow.com/whenandwhere"},
  destinationsTravelShow: {"name":"Destinations: The Holiday & Travel Show","location":"Grand Hall, Olympia, Olympia Way, London W14 8UX","area":"london","category":"fairs","class":"fair","link":"https://www.destinationsshow.com/london/visiting/plan-visit"},
  freshArtFair: {"name":"Fresh: Art Fair Alexandra Palace","location":"West Hall, Alexandra Palace, Alexandra Palace Way, London N22 7AY","area":"london","category":"art-markets","class":"art","link":"https://www.freshartfair.net/fairs/fresh-art-fair-alexandra-palace/"},
  londonFilmFair: {"name":"London Film Fair","location":"Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG","area":"london","category":"fairs","class":"fair","link":"https://londonfilmconvention.co.uk/event/"},
  megaConLiveLondon: {"name":"MegaCon Live London","location":"ExCeL London, Royal Victoria Dock, 1 Western Gateway, London E16 1XL","area":"london","category":"fairs","class":"fair","link":"https://megaconlive.com/london/tickets/"},
  thamesmeadModelRailway: {"name":"Thamesmead Model Railway Exhibition","location":"Harris Garrard Academy, Yarnton Way, Thamesmead, Erith DA18 4DW","area":"london","category":"exhibitions","class":"exhibition","link":"https://www.erithmrs.co.uk/view_exhibition.php?id=23"},
  canaryWharfWinterLights: {"name":"Canary Wharf Winter Lights","location":"Canary Wharf estate, London","area":"london","category":"exhibitions","class":"exhibition","link":"https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/"},
  goEastVintage: {"name":"Go East Vintage & Creatives Market","location":"Eastway Baths, 80 Eastway, Hackney Wick, London E9 5JH","time":"14:00–19:00","area":"london","category":"markets","class":"antiques","link":"https://www.goeast.uk/"},
  myddletonRoadMarket: {"name":"Myddleton Road Market","location":"Myddleton Road, Bowes Park, London","time":"11:00–16:00","area":"london","category":"markets","class":"fair","link":"https://www.myddletonroadmarket.co.uk/markets"},
  saladDaysSampleSale: {"name":"Salad Days Small Business Sample Sale","location":"Corner Corner, Canada Water, London SE16 7LL","time":"11:00–16:00","area":"london","category":"makers-artisan","class":"makers","link":"https://saladdaysmarket.co.uk/events-salad-days-market-south-london"},
  ultimateSnowdropSale: {"name":"Ultimate Snowdrop Sale","location":"Myddelton House Gardens, Bulls Cross, Enfield EN2 9HG","time":"From 10:30","area":"london","category":"fairs","class":"fair","link":"https://www.visitleevalley.org.uk/post/love-winter26"},
  littleChildrensMarketEnfield: {"name":"The Little Children's Market — Enfield Nearly New Sale","location":"Enfield Grammar (Upper) School, Little Park Gardens, Enfield EN2 6PQ","time":"10:30–12:00","area":"london","category":"markets","class":"fair","link":"https://www.thelittlechildrensmarket.co.uk/events/enfield-baby-childrens-nearly-new-sale-jan27"},
  oldMaryleboneWeddingShowcase: {"name":"New Year Wedding Showcase — Old Marylebone Town Hall","location":"Old Marylebone Town Hall, 97–113 Marylebone Road, London NW1 5PT","time":"11:00–15:00 (last arrival 14:30)","area":"london","category":"fairs","class":"fair","link":"https://www.eventbrite.co.uk/e/new-year-wedding-showcase-2027-the-old-marylebone-town-hall-tickets-2003706745815"},
  hampsteadRegentsWeddingFair: {"name":"Hampstead and Regents Park Wedding Fair","location":"London Marriott Hotel Regents Park, 128 King Henry's Road, London NW3 3ST","time":"11:00–15:00","area":"london","category":"fairs","class":"fair","link":"https://www.eventbrite.co.uk/e/free-hampstead-and-regents-park-wedding-fair-sunday-31-january-2027-tickets-2003854922014"},
  hackneyFlea: {"name":"Hackney Flea Market","location":"Abney Hall, 73a Stoke Newington Church Street, London N16 0AS","area":"london","category":"markets","class":"antiques","link":"https://hackneyfleamarket.com/"},
  bigSouthLondonFlea: {"name":"Big South London Flea","location":"Unit 8, Copeland Park, 133 Copeland Road, London SE15 3SN","area":"london","category":"markets","class":"antiques","link":"https://hackneyfleamarket.com/"},
  peckhamSalvageYard: {"name":"Peckham Salvage Yard","location":"Unit 8, Copeland Park, 133 Copeland Road, London SE15 3SN","area":"london","category":"markets","class":"antiques","link":"https://hackneyfleamarket.com/"},
  drumshedsFlea: {"name":"Drumsheds Flea","location":"Drumsheds, 6 Glover Drive, London N18 3HF","area":"london","category":"markets","class":"antiques","link":"https://hackneyfleamarket.com/"},
  underFlyoverFlea: {"name":"Under the Flyover Flea","location":"Hammersmith Flyover, London W6 9PJ","area":"london","category":"markets","class":"antiques","link":"https://hackneyfleamarket.com/"},
  walthamstowFlea: {"name":"Walthamstow Flea Market","location":"Big Penny Social, 1 Priestley Way, London E17 6AL","area":"london","category":"markets","class":"antiques","link":"https://hackneyfleamarket.com/"},
  hydeParkWinterWonderland: {"name":"Hyde Park Winter Wonderland","location":"Hyde Park, London","area":"london","category":"fairs","class":"winterfair","link":"https://hydeparkwinterwonderland.com/tickets-guide/"},
  kingsCrossWinterMarket: {"name":"King's Cross Winter Market","location":"Granary Square, King's Cross, London","area":"london","category":"markets","class":"winterfair","link":"https://www.kingscross.co.uk/event/kings-cross-winter-market"},
  kingstonChristmasMarket: {"name":"Kingston Christmas Market","location":"Kingston town centre market, Kingston upon Thames","area":"london","category":"markets","class":"winterfair","link":"https://kingstonuponthames.info/christmas"},
  leicesterSquareChristmasMarket: {"name":"Leicester Square Christmas Market & Skate Leicester Square","location":"Leicester Square, London","area":"london","category":"markets","class":"winterfair","link":"https://skateleicestersquare.co.uk/"},
  trafalgarChristmasMarket: {"name":"Christmas in Trafalgar Square","location":"Trafalgar Square, London","area":"london","category":"markets","class":"winterfair","link":"https://underbelly.co.uk/events/christmas-in-trafalgar-square/"},
  winterByRiver: {"name":"Winter by the River","location":"London Bridge City, riverside, London SE1","area":"london","category":"markets","class":"winterfair","link":"https://www.londonbridgecity.co.uk/events/2026/november/winter-by-the-river-2026"},
  southbankWinterMarket: {"name":"Southbank Centre Winter Market","location":"Queen's Walk under Hungerford Bridge, London SE1","area":"london","category":"markets","class":"winterfair","link":"https://www.southbankcentre.co.uk/activity/winter-market/?eventId=925047"},
  southbankWinterLight: {"name":"Southbank Centre Winter Light","location":"Riverside Terrace, Southbank Centre, London SE1 8XX","area":"london","category":"exhibitions","class":"exhibition","link":"https://www.southbankcentre.co.uk/whats-on/winter-light/"},
  asianaBridalShow: {"name":"Tilda Asiana Bridal Show London","location":"The Savoy, Strand, London WC2R 0BP","area":"london","category":"fairs","class":"fair","link":"https://asianabridalshow.co.uk/"},
  londonParade: {"name":"London New Year's Day Parade","location":"Central London, Westminster","area":"london","category":"fairs","class":"fair","link":"https://londonparade.com/"}
};
