import { holidayReviewEventIds } from "./holidayReview.js";
// Provisional 2027 schedule. Individually published dates and normal operating
// patterns are distinct; normal patterns are not confirmed individual openings.
// Recurring exclusions use 1-based months and ISO YYYY-MM-DD dates.
const individualEvents = [
  {"date":"2027-01-09","eventId":"loanhoodBarkingClothesSwap","overrides":{"time":"11:30–15:30 (drop-off from 11:30; swap from 12:00)","link":"https://www.eventbrite.co.uk/e/loanhood-barking-dagenham-clothes-swap-tickets-2005135255526?aff=ebdssbdestsearch"}},
  {"date":"2027-02-10","eventId":"imagineSouthbankStoryNook"},
  {"date":"2027-02-11","eventId":"imagineSouthbankStoryNook"},
  {"date":"2027-02-12","eventId":"imagineSouthbankStoryNook"},
  {"date":"2027-02-12","eventId":"imagineSouthbankChalkboard"},
  {"date":"2027-02-13","eventId":"imagineSouthbankChalkboard"},
  {"date":"2027-02-14","eventId":"imagineSouthbankChalkboard"},
  {"date":"2027-02-15","eventId":"imagineSouthbankChalkboard"},
  {"date":"2027-02-16","eventId":"imagineSouthbankChalkboard"},
  {"date":"2027-02-17","eventId":"imagineSouthbankChalkboard"},
  {"date":"2027-02-18","eventId":"imagineSouthbankChalkboard"},
  {"date":"2027-02-19","eventId":"imagineSouthbankChalkboard"},
  {"date":"2027-02-20","eventId":"imagineSouthbankChalkboard","overrides":{"time":"10:30–15:00"}},
  {"date":"2027-02-13","eventId":"imagineSouthbankFamilyTrail"},
  {"date":"2027-02-14","eventId":"imagineSouthbankFamilyTrail"},
  {"date":"2027-02-15","eventId":"imagineSouthbankFamilyTrail"},
  {"date":"2027-02-16","eventId":"imagineSouthbankFamilyTrail"},
  {"date":"2027-02-17","eventId":"imagineSouthbankFamilyTrail"},
  {"date":"2027-02-18","eventId":"imagineSouthbankFamilyTrail"},
  {"date":"2027-02-19","eventId":"imagineSouthbankFamilyTrail"},
  {"date":"2027-02-13","eventId":"londonBookshopCrawlSwap"},
  {
    "date": "2027-01-09",
    "eventId": "maltbyStreetMarket"
  },
  {
    "date": "2027-03-05",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-03-06",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-03-07",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-04-02",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-04-03",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-04-04",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-05-07",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-05-08",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-05-09",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-06-04",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-06-05",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-06-06",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-07-02",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-07-03",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-07-04",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-08-06",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-08-07",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-08-08",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-09-03",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-09-04",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-09-05",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-10-01",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-10-02",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-10-03",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-11-05",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-11-06",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-11-07",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-12-03",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-12-04",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-12-05",
    "eventId": "spitalfieldsArtsMarket"
  },
  {
    "date": "2027-02-09",
    "eventId": "guildhallPancakeRaces"
  },
  {
    "date": "2027-01-01",
    "eventId": "kingstonChristmasMarket",
    "overrides": {
      "location": "Ancient Market Place, Kingston upon Thames KT1 1JS",
      "time": "10:00–20:00 (gift stalls; food and bar hours vary)"
    }
  },
  {
    "date": "2027-04-16",
    "eventId": "newGamePlus"
  },
  {
    "date": "2027-04-17",
    "eventId": "newGamePlus"
  },
  {
    "date": "2027-03-06",
    "eventId": "bostonManorFarmers",
    "overrides": {"location": "Walled Garden, Boston Manor Park, Brentford TW8 9JU (park visitor postcode)"}
  },
  {
    "date": "2027-04-03",
    "eventId": "bostonManorFarmers",
    "overrides": {"location": "Walled Garden, Boston Manor Park, Brentford TW8 9JU (park visitor postcode)"}
  },
  {
    "date": "2027-05-01",
    "eventId": "bostonManorFarmers",
    "overrides": {"location": "Walled Garden, Boston Manor Park, Brentford TW8 9JU (park visitor postcode)"}
  },
  {
    "date": "2027-06-05",
    "eventId": "bostonManorFarmers",
    "overrides": {"location": "Walled Garden, Boston Manor Park, Brentford TW8 9JU (park visitor postcode)"}
  },
  {
    "date": "2027-07-03",
    "eventId": "bostonManorFarmers",
    "overrides": {"location": "Walled Garden, Boston Manor Park, Brentford TW8 9JU (park visitor postcode)"}
  },
  {
    "date": "2027-02-27",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-03-13",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-03-27",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-04-10",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-04-24",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-05-08",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-05-22",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-06-12",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-06-26",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-07-10",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-07-24",
    "eventId": "brentfordProjectMarket"
  },
  {
    "date": "2027-01-03",
    "eventId": "giantLondonFlea",
    "overrides": {
      "link": "https://www.eventbrite.co.uk/e/the-giant-london-flea--tickets-2002795436063?keep_tld=true"
    }
  },
  {
    "date": "2027-02-07",
    "eventId": "giantLondonFlea",
    "overrides": {
      "link": "https://www.eventbrite.co.uk/e/the-giant-london-flea-market-tickets-2002796056920"
    }
  },
  {
    "date": "2027-02-26",
    "eventId": "collectFair",
    "overrides": {
      "time": "11:00–20:00",
      "link": "https://www.somersethouse.org.uk/press/somerset-house-announces-2027-programme-highlights"
    }
  },
  {
    "date": "2027-02-27",
    "eventId": "collectFair",
    "overrides": {
      "time": "11:00–18:00",
      "link": "https://www.somersethouse.org.uk/press/somerset-house-announces-2027-programme-highlights"
    }
  },
  {
    "date": "2027-02-28",
    "eventId": "collectFair",
    "overrides": {
      "time": "11:00–17:00",
      "link": "https://www.somersethouse.org.uk/press/somerset-house-announces-2027-programme-highlights"
    }
  },
  {
    "date": "2027-05-12",
    "eventId": "futureIconsSelects"
  },
  {
    "date": "2027-05-13",
    "eventId": "futureIconsSelects"
  },
  {
    "date": "2027-05-14",
    "eventId": "futureIconsSelects"
  },
  {
    "date": "2027-05-15",
    "eventId": "futureIconsSelects"
  },
  {
    "date": "2027-01-30",
    "eventId": "vipRecordVictoria",
    "overrides": {
      "time": "10:00–16:30 (general admission from 12:00)",
      "link": "https://www.eventbrite.co.uk/e/londons-biggest-vinyl-record-fair-fast-track-tickets-tickets-2005692069973?aff=ebdssbcitybrowse"
    }
  },
  {
    "date": "2027-04-10",
    "eventId": "vipRecordVictoria"
  },
  {
    "date": "2027-09-04",
    "eventId": "vipRecordVictoria"
  },
  {
    "date": "2027-11-27",
    "eventId": "vipRecordVictoria"
  },
  {
    "date": "2027-04-18",
    "eventId": "vipRecordWembley"
  },
  {
    "date": "2027-10-10",
    "eventId": "vipRecordRussellSquare"
  },
  {
    "date": "2027-02-07",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–15:30"
    }
  },
  {
    "date": "2027-03-07",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–15:30"
    }
  },
  {
    "date": "2027-04-04",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–15:30"
    }
  },
  {
    "date": "2027-05-02",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–16:00"
    }
  },
  {
    "date": "2027-06-06",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–16:00"
    }
  },
  {
    "date": "2027-07-04",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–16:00"
    }
  },
  {
    "date": "2027-08-01",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–16:00"
    }
  },
  {
    "date": "2027-09-05",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–16:00"
    }
  },
  {
    "date": "2027-10-03",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–15:30"
    }
  },
  {
    "date": "2027-11-07",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–15:30"
    }
  },
  {
    "date": "2027-12-05",
    "eventId": "flowers",
    "overrides": {
      "time": "09:00–15:30"
    }
  },
  {
    "date": "2027-02-07",
    "eventId": "carBoot"
  },
  {
    "date": "2027-03-07",
    "eventId": "carBoot"
  },
  {
    "date": "2027-04-04",
    "eventId": "carBoot"
  },
  {
    "date": "2027-05-02",
    "eventId": "carBoot"
  },
  {
    "date": "2027-06-06",
    "eventId": "carBoot"
  },
  {
    "date": "2027-07-04",
    "eventId": "carBoot"
  },
  {
    "date": "2027-08-01",
    "eventId": "carBoot"
  },
  {
    "date": "2027-01-01",
    "eventId": "hydeParkWinterWonderland",
    "overrides": {
      "time": "11:00–22:00"
    }
  },
  {
    "date": "2027-01-01",
    "eventId": "leicesterSquareChristmasMarket"
  },
  {
    "date": "2027-01-01",
    "eventId": "trafalgarChristmasMarket"
  },
  {
    "date": "2027-01-01",
    "eventId": "winterByRiver",
    "overrides": {
      "time": "11:00–22:00"
    }
  },
  {
    "date": "2027-01-01",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-01",
    "eventId": "londonParade",
    "overrides": {
      "time": "From 13:00",
      "link": "https://www.visitlondon.com/things-to-do/event/42844535-new-year-s-day-in-london"
    }
  },
  {
    "date": "2027-01-02",
    "eventId": "myddletonRoadMarket"
  },
  {
    "date": "2027-01-02",
    "eventId": "hydeParkWinterWonderland",
    "overrides": {
      "time": "10:00–22:00"
    }
  },
  {
    "date": "2027-01-02",
    "eventId": "kingsCrossWinterMarket",
    "overrides": {
      "time": "11:00–22:00"
    }
  },
  {
    "date": "2027-01-02",
    "eventId": "kingstonChristmasMarket",
    "overrides": {"location":"Ancient Market Place, Kingston upon Thames KT1 1JS","time":"10:00–20:00 (gift stalls; food and bar hours vary)"}
  },
  {
    "date": "2027-01-02",
    "eventId": "leicesterSquareChristmasMarket"
  },
  {
    "date": "2027-01-02",
    "eventId": "trafalgarChristmasMarket"
  },
  {
    "date": "2027-01-02",
    "eventId": "winterByRiver",
    "overrides": {
      "time": "11:00–22:00"
    }
  },
  {
    "date": "2027-01-02",
    "eventId": "southbankWinterMarket",
    "overrides": {
      "time": "11:00–22:00"
    }
  },
  {
    "date": "2027-01-02",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-03",
    "eventId": "hallPlaceFarmers",
    "overrides": {
      "link": "https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-01-03/"
    }
  },
  {
    "date": "2027-01-03",
    "eventId": "hydeParkWinterWonderland",
    "overrides": {
      "time": "10:00–22:00"
    }
  },
  {
    "date": "2027-01-03",
    "eventId": "kingsCrossWinterMarket",
    "overrides": {
      "time": "11:00–22:00"
    }
  },
  {
    "date": "2027-01-03",
    "eventId": "kingstonChristmasMarket",
    "overrides": {"location":"Ancient Market Place, Kingston upon Thames KT1 1JS","time":"10:00–18:00 (gift stalls; food and bar hours vary)"}
  },
  {
    "date": "2027-01-03",
    "eventId": "leicesterSquareChristmasMarket"
  },
  {
    "date": "2027-01-03",
    "eventId": "trafalgarChristmasMarket"
  },
  {
    "date": "2027-01-03",
    "eventId": "winterByRiver",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-01-03",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-04",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-05",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-06",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-07",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-08",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-09",
    "eventId": "ageExchangeBookSale"
  },
  {
    "date": "2027-01-09",
    "eventId": "adventureTravelShow",
    "overrides": {
      "time": "09:30–17:30"
    }
  },
  {
    "date": "2027-01-09",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-01-09",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-10",
    "eventId": "crookLogAntiques",
    "overrides": {
      "time": "10:00–16:00"
    }
  },
  {
    "date": "2027-01-10",
    "eventId": "adventureTravelShow",
    "overrides": {
      "time": "09:30–16:00"
    }
  },
  {
    "date": "2027-01-10",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-01-10",
    "eventId": "southbankWinterLight"
  },
  {
    "date": "2027-01-16",
    "eventId": "judysMarylebone",
    "overrides": {
      "time": "10:30–15:30 (early entry; general entry from 11:30)",
      "link": "https://judysvintagefair.com/markets/judys-at-st-cyprians-2027-01-16-ed9201e3"
    }
  },
  {
    "date": "2027-01-16",
    "eventId": "oldMaryleboneWeddingShowcase"
  },
  {
    "date": "2027-01-16",
    "eventId": "bigSouthLondonFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-01-16",
    "eventId": "surbitonFarmersMarket",
    "overrides": {
      "time": "09:00–13:00",
      "link": "https://surbitonpartnership.co.uk/event/surbiton-farmers-market-3/"
    }
  },
  {
    "date": "2027-01-17",
    "eventId": "judysEastLondon",
    "overrides": {
      "time": "11:00–15:30 (early entry; general entry from 12:00)",
      "link": "https://judysvintagefair.com/markets/judys-east-london-2027-01-17-0ea68891"
    }
  },
  {
    "date": "2027-01-17",
    "eventId": "peckhamSalvageYard",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-01-19",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Winter",
      "time": "12:00–20:00"
    }
  },
  {
    "date": "2027-01-19",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-20",
    "eventId": "londonArtFair",
    "overrides": {
      "link": "https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/",
      "time": "11:00–21:00"
    }
  },
  {
    "date": "2027-01-20",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Winter",
      "time": "11:00–20:00"
    }
  },
  {
    "date": "2027-01-20",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-21",
    "eventId": "londonArtFair",
    "overrides": {
      "link": "https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/",
      "time": "11:00–19:00"
    }
  },
  {
    "date": "2027-01-21",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Winter",
      "time": "11:00–20:00"
    }
  },
  {
    "date": "2027-01-21",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-22",
    "eventId": "londonArtFair",
    "overrides": {
      "link": "https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/",
      "time": "11:00–19:00"
    }
  },
  {
    "date": "2027-01-22",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Winter",
      "time": "11:00–19:00"
    }
  },
  {
    "date": "2027-01-22",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-23",
    "eventId": "londonArtFair",
    "overrides": {
      "link": "https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/",
      "time": "11:00–19:00"
    }
  },
  {
    "date": "2027-01-23",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Winter",
      "time": "11:00–19:00"
    }
  },
  {
    "date": "2027-01-23",
    "eventId": "judysHampstead",
    "overrides": {
      "time": "10:30–15:30 (advertised hours; check entry ticket times)",
      "link": "https://judysvintagefair.com/markets/judys-at-st-judes-2027-01-23-aac2c037"
    }
  },
  {
    "date": "2027-01-23",
    "eventId": "megaConLiveLondon",
    "overrides": {
      "time": "09:00–18:00 (standard entry from 11:00)"
    }
  },
  {
    "date": "2027-01-23",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-23",
    "eventId": "goEastVintage"
  },
  {
    "date": "2027-01-23",
    "eventId": "littleChildrensMarketEnfield"
  },
  {
    "date": "2027-01-24",
    "eventId": "londonArtFair",
    "overrides": {
      "link": "https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/",
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-01-24",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Winter",
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-01-24",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-01-24",
    "eventId": "londonFilmFair",
    "overrides": {
      "time": "08:00–16:00 (standard entry from 10:00)",
      "link": "https://londonfilmconvention.co.uk/event/january-2027/"
    }
  },
  {
    "date": "2027-01-24",
    "eventId": "megaConLiveLondon",
    "overrides": {
      "time": "10:00–17:00 (standard entry from 11:00)"
    }
  },
  {
    "date": "2027-01-24",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-25",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-26",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-27",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-28",
    "eventId": "destinationsTravelShow",
    "overrides": {
      "location": "Olympia, Olympia Way, London W14 8UX (Grand Hall entrance)",
      "time": "10:00–17:30"
    }
  },
  {
    "date": "2027-01-28",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-29",
    "eventId": "judysHydePark",
    "overrides": {
      "time": "18:00–21:30 (early entry; general entry from 19:00)",
      "link": "https://judysvintagefair.com/markets/judys-twilight-at-hyde-park-2027-01-29-27e58487",
      "name": "Judy's Hyde Park Twilight Market"
    }
  },
  {
    "date": "2027-01-29",
    "eventId": "destinationsTravelShow",
    "overrides": {
      "location": "Olympia, Olympia Way, London W14 8UX (Grand Hall entrance)",
      "time": "10:00–17:30"
    }
  },
  {
    "date": "2027-01-29",
    "eventId": "freshArtFair",
    "overrides": {
      "time": "11:00–19:00"
    }
  },
  {
    "date": "2027-01-29",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-30",
    "eventId": "judysHydePark",
    "overrides": {
      "time": "10:30–15:30",
      "link": "https://judysvintagefair.com/markets/judys-at-hyde-park-2027-01-30-16f2a743"
    }
  },
  {
    "date": "2027-01-30",
    "eventId": "destinationsTravelShow",
    "overrides": {
      "location": "Olympia, Olympia Way, London W14 8UX (Grand Hall entrance)",
      "time": "10:00–17:30"
    }
  },
  {
    "date": "2027-01-30",
    "eventId": "freshArtFair",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-01-30",
    "eventId": "thamesmeadModelRailway",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-01-30",
    "eventId": "canaryWharfWinterLights"
  },
  {
    "date": "2027-01-30",
    "eventId": "saladDaysSampleSale"
  },
  {
    "date": "2027-01-30",
    "eventId": "ultimateSnowdropSale"
  },
  {
    "date": "2027-01-31",
    "eventId": "judysCrouchEnd",
    "overrides": {
      "time": "10:30–15:30",
      "link": "https://judysvintagefair.com/markets/judys-at-crouch-end-2027-01-31-b2e516c8"
    }
  },
  {
    "date": "2027-01-31",
    "eventId": "londonComicMart"
  },
  {
    "date": "2027-01-31",
    "eventId": "destinationsTravelShow",
    "overrides": {
      "location": "Olympia, Olympia Way, London W14 8UX (Grand Hall entrance)",
      "time": "10:00–17:30"
    }
  },
  {
    "date": "2027-01-31",
    "eventId": "freshArtFair",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-01-31",
    "eventId": "thamesmeadModelRailway",
    "overrides": {
      "time": "10:00–16:00"
    }
  },
  {
    "date": "2027-01-31",
    "eventId": "saladDaysSampleSale"
  },
  {
    "date": "2027-01-31",
    "eventId": "hampsteadRegentsWeddingFair"
  },
  {
    "date": "2027-01-31",
    "eventId": "asianaBridalShow",
    "overrides": {
      "time": "10:00–19:00"
    }
  },
  {
    "date": "2027-02-04",
    "eventId": "openArtShow"
  },
  {
    "date": "2027-02-05",
    "eventId": "openArtShow"
  },
  {
    "date": "2027-02-05",
    "eventId": "listedPropertyShow",
    "overrides": {
      "time": "09:00–17:00"
    }
  },
  {
    "date": "2027-02-06",
    "eventId": "openArtShow"
  },
  {
    "date": "2027-02-06",
    "eventId": "localMakers",
    "overrides": {
      "location": "Abney Public Hall, Stoke Newington, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-02-06",
    "eventId": "londonCoinFair",
    "overrides": {
      "link": "https://www.coinfairs.co.uk/events/london-coin-fair-2027-02-06/"
    }
  },
  {
    "date": "2027-02-06",
    "eventId": "ageExchangeBookSale"
  },
  {
    "date": "2027-02-06",
    "eventId": "listedPropertyShow",
    "overrides": {
      "time": "09:00–16:00 (check organiser)"
    }
  },
  {
    "date": "2027-02-06",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-06",
    "eventId": "samiNationalDay",
    "overrides": {
      "time": "12:00–18:30 (programme; check individual sessions)"
    }
  },
  {
    "date": "2027-02-06",
    "eventId": "docklandsLunarNewYear",
    "overrides": {
      "time": "Various sessions (some advance booking required)"
    }
  },
  {
    "date": "2027-02-07",
    "eventId": "openArtShow"
  },
  {
    "date": "2027-02-07",
    "eventId": "localMakers",
    "overrides": {
      "location": "Abney Public Hall, Stoke Newington, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-02-07",
    "eventId": "hallPlaceFarmers",
    "overrides": {
      "link": "https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-02-07/"
    }
  },
  {
    "date": "2027-02-07",
    "eventId": "myddletonRoadMarket"
  },
  {
    "date": "2027-02-07",
    "eventId": "frockMeChelsea",
    "overrides": {
      "link": "https://frockmevintagefair.squarespace.com/fair-dates",
      "time": "11:00–17:30"
    }
  },
  {
    "date": "2027-02-07",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-07",
    "eventId": "londonChineseNewYear"
  },
  {
    "date": "2027-02-07",
    "eventId": "docklandsLunarNewYear",
    "overrides": {
      "time": "Various sessions (some advance booking required)"
    }
  },
  {
    "date": "2027-02-08",
    "eventId": "openArtShow"
  },
  {
    "date": "2027-02-08",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "Timed booking required; check opening time"
    }
  },
  {
    "date": "2027-02-09",
    "eventId": "openArtShow"
  },
  {
    "date": "2027-02-09",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-10",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-11",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-12",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-12",
    "eventId": "kewOrchidsAfterHours",
    "overrides": {
      "time": "Entry slots 18:30 / 19:15 / 20:15; ends 22:00"
    }
  },
  {
    "date": "2027-02-13",
    "eventId": "judysBlackheath",
    "overrides": {
      "time": "11:00–15:30 (early entry; general entry from 12:00)",
      "link": "https://judysvintagefair.com/markets/judys-at-blackheath-2027-02-13-cf2127b0"
    }
  },
  {
    "date": "2027-02-13",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-02-13",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-02-13",
    "eventId": "creativeMileLove",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-02-13",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-13",
    "eventId": "kewOrchidsAfterHours",
    "overrides": {
      "time": "Entry slots 18:30 / 19:15 / 20:15; ends 22:00"
    }
  },
  {
    "date": "2027-02-13",
    "eventId": "nmmLunarNewYear",
    "overrides": {
      "time": "10:00–16:00"
    }
  },
  {
    "date": "2027-02-13",
    "eventId": "diyArtMarketPeckham",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-02-13",
    "eventId": "groundworkFlowerMarket",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-02-14",
    "eventId": "judysBattersea",
    "overrides": {
      "time": "10:30–15:30 (advertised hours; check entry ticket times)",
      "link": "https://judysvintagefair.com/markets/judys-at-battersea-art-centre-2027-02-14-a8dac6ec"
    }
  },
  {
    "date": "2027-02-14",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-02-14",
    "eventId": "independentCeramicsPeckham",
    "overrides": {
      "link": "https://independentceramicsmarket.com/",
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-02-14",
    "eventId": "creativeMileLove",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-02-14",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-14",
    "eventId": "groundworkFlowerMarket",
    "overrides": {
      "time": "10:00–16:00"
    }
  },
  {
    "date": "2027-02-15",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "Timed booking required; check opening time"
    }
  },
  {
    "date": "2027-02-16",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-17",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-18",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-19",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-19",
    "eventId": "kewOrchidsAfterHours",
    "overrides": {
      "time": "Entry slots 18:30 / 19:15 / 20:15; ends 22:00"
    }
  },
  {
    "date": "2027-02-19",
    "eventId": "londonAnimeGamingCon",
    "overrides": {
      "time": "From 12:30 (standard; early entry 11:00)"
    }
  },
  {
    "date": "2027-02-20",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-20",
    "eventId": "kewOrchidsAfterHours",
    "overrides": {
      "time": "Entry slots 18:30 / 19:15 / 20:15; ends 22:00"
    }
  },
  {
    "date": "2027-02-20",
    "eventId": "nmmOutAtSea"
  },
  {
    "date": "2027-02-20",
    "eventId": "londonAnimeGamingCon",
    "overrides": {
      "time": "From 11:30 (standard; early entry 10:00)"
    }
  },
  {
    "date": "2027-02-21",
    "eventId": "judysChelsea",
    "overrides": {
      "time": "11:00–16:00 (early entry; general entry from 12:00)",
      "link": "https://judysvintagefair.com/markets/judys-at-chelsea-town-hall-2027-02-21-743193db"
    }
  },
  {
    "date": "2027-02-21",
    "eventId": "cardMarketLondon",
    "overrides": {
      "link": "https://cardmarketevents.com/event/london-3/",
      "time": "10:00–16:00 (standard entry from 10:30)"
    }
  },
  {
    "date": "2027-02-21",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-21",
    "eventId": "londonAnimeGamingCon",
    "overrides": {
      "time": "From 11:30 (standard; early entry 10:00)"
    }
  },
  {
    "date": "2027-02-22",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "Timed booking required; check opening time"
    }
  },
  {
    "date": "2027-02-23",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-24",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-24",
    "eventId": "tudorBarnWeddingShowcase",
    "overrides": {
      "time": "18:00–21:00"
    }
  },
  {
    "date": "2027-02-25",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-26",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-26",
    "eventId": "kewOrchidsAfterHours",
    "overrides": {
      "time": "Entry slots 18:30 / 19:15 / 20:15; ends 22:00"
    }
  },
  {
    "date": "2027-02-26",
    "eventId": "welcomeToWhisky",
    "overrides": {
      "time": "17:30–21:30"
    }
  },
  {
    "date": "2027-02-27",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-27",
    "eventId": "kewOrchidsAfterHours",
    "overrides": {
      "time": "Entry slots 18:30 / 19:15 / 20:15; ends 22:00"
    }
  },
  {
    "date": "2027-02-27",
    "eventId": "welcomeToWhisky",
    "overrides": {
      "time": "12:00–17:00"
    }
  },
  {
    "date": "2027-02-27",
    "eventId": "motorsportExpoCarCulture",
    "overrides": {
      "time": "09:30–17:00 (general admission)"
    }
  },
  {
    "date": "2027-02-28",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-02-28",
    "eventId": "judysWandsworth",
    "overrides": {
      "time": "11:00–16:00 (advertised hours; check entry ticket times)",
      "link": "https://judysvintagefair.com/markets/judys-at-le-gothique-2027-02-28-482fb346"
    }
  },
  {
    "date": "2027-02-28",
    "eventId": "huggletsBearFest",
    "overrides": {
      "link": "https://hugglets.com/festivals/wbf27-2/",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-02-28",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-02-28",
    "eventId": "motorsportExpoCarCulture",
    "overrides": {
      "time": "09:30–16:00 (general admission)"
    }
  },
  {
    "date": "2027-03-01",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "Timed booking required; check opening time"
    }
  },
  {
    "date": "2027-03-02",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-03",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Spring",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-03-03",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-04",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Spring",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-03-04",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-04",
    "eventId": "independentSchoolsShowSpring",
    "overrides": {
      "time": "09:15–15:30 (ticket schedule; homepage lists 10:00 opening)"
    }
  },
  {
    "date": "2027-03-05",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Spring",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-03-05",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-05",
    "eventId": "babyShowLondon",
    "overrides": {
      "time": "09:30–17:00"
    }
  },
  {
    "date": "2027-03-05",
    "eventId": "wowLondonFestival",
    "overrides": {
      "time": "Day pass from 10:00; individual sessions vary"
    }
  },
  {
    "date": "2027-03-06",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Spring",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-03-06",
    "eventId": "judysRegentsPark",
    "overrides": {
      "time": "10:30–16:00 (early entry; general entry from 11:30)",
      "link": "https://judysvintagefair.com/markets/judys-at-regents-park-2027-03-06-ec3eda98"
    }
  },
  {
    "date": "2027-03-06",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-06",
    "eventId": "babyShowLondon",
    "overrides": {
      "time": "09:30–17:30"
    }
  },
  {
    "date": "2027-03-06",
    "eventId": "wowLondonFestival",
    "overrides": {
      "time": "Day pass from 10:00; individual sessions vary"
    }
  },
  {
    "date": "2027-03-07",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Spring",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-03-07",
    "eventId": "crookLogAntiques"
  },
  {
    "date": "2027-03-07",
    "eventId": "myddletonRoadMarket"
  },
  {
    "date": "2027-03-07",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-07",
    "eventId": "babyShowLondon",
    "overrides": {
      "time": "09:30–17:00"
    }
  },
  {
    "date": "2027-03-07",
    "eventId": "slcNewCross", "overrides": {"link": "https://www.solastcenturyfair.co.uk/"}
  },
  {
    "date": "2027-03-07",
    "eventId": "wowLondonFestival",
    "overrides": {
      "time": "Day pass from 10:00; individual sessions vary"
    }
  },
  {
    "date": "2027-03-08",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "Timed booking required; check opening time"
    }
  },
  {
    "date": "2027-03-09",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-10",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-11",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-12",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-13",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-03-13",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-03-13",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-13",
    "eventId": "photographyVideoShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-03-13",
    "eventId": "loanhoodNewhamClothesSwap",
    "overrides": {
      "time": "11:30–15:30 (drop-off from 11:30; swap from 12:00)"
    }
  },
  {
    "date": "2027-03-14",
    "eventId": "vipRecordRussellSquare",
    "overrides": {"time":"09:00–15:30 (general admission from 11:00)","link":"https://www.eventbrite.co.uk/e/big-new-record-fair-for-london-fast-track-tickets-tickets-1994794405766"}
  },
  {
    "date": "2027-03-14",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-03-14",
    "eventId": "frockMeKensington",
    "overrides": {
      "link": "https://frockmevintagefair.squarespace.com/fair-dates",
      "time": "11:00–17:30"
    }
  },
  {
    "date": "2027-03-14",
    "eventId": "kewOrchids",
    "overrides": {
      "time": "From 10:30 (timed booking required)"
    }
  },
  {
    "date": "2027-03-14",
    "eventId": "photographyVideoShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-03-14",
    "eventId": "stPatricksFestival",
    "overrides": {
      "time": "12:00–18:00"
    }
  },
  {
    "date": "2027-03-14",
    "eventId": "venue28WeddingFair",
    "overrides": {
      "time": "11:00–14:00"
    }
  },
  {
    "date": "2027-03-15",
    "eventId": "photographyVideoShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-03-16",
    "eventId": "photographyVideoShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-03-17",
    "eventId": "southbankUnlimited",
    "overrides": {
      "time": "Various sessions; check programme"
    }
  },
  {
    "date": "2027-03-18",
    "eventId": "cadaFair",
    "overrides": {
      "time": "12:00–20:00"
    }
  },
  {
    "date": "2027-03-18",
    "eventId": "southbankUnlimited",
    "overrides": {
      "time": "Various sessions; check programme"
    }
  },
  {
    "date": "2027-03-19",
    "eventId": "cadaFair",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-03-19",
    "eventId": "moveIt",
    "overrides": {
      "time": "10:00–18:15"
    }
  },
  {
    "date": "2027-03-19",
    "eventId": "southbankUnlimited",
    "overrides": {
      "time": "Various sessions; check programme"
    }
  },
  {
    "date": "2027-03-20",
    "eventId": "cadaFair",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-03-20",
    "eventId": "judysHydePark",
    "overrides": {
      "time": "10:30–16:00 (advertised hours; check entry ticket times)",
      "link": "https://judysvintagefair.com/markets/judys-hyde-park-market-2027-03-20-9acd52ae"
    }
  },
  {
    "date": "2027-03-20",
    "eventId": "moveIt",
    "overrides": {
      "time": "10:00–18:15"
    }
  },
  {
    "date": "2027-03-20",
    "eventId": "londonFestivalRailwayModelling"
  },
  {
    "date": "2027-03-20",
    "eventId": "southbankUnlimited",
    "overrides": {
      "time": "Various sessions; check programme"
    }
  },
  {
    "date": "2027-03-21",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-03-21",
    "eventId": "cadaFair",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-03-21",
    "eventId": "londonComicMart"
  },
  {
    "date": "2027-03-21",
    "eventId": "moveIt",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-03-21",
    "eventId": "londonFestivalRailwayModelling"
  },
  {
    "date": "2027-03-21",
    "eventId": "crownGreyhoundWeddingFair",
    "overrides": {
      "time": "11:00–14:00"
    }
  },
  {
    "date": "2027-03-21",
    "eventId": "southbankUnlimited",
    "overrides": {
      "time": "Various sessions; check programme"
    }
  },
  {
    "date": "2027-03-27",
    "eventId": "wineTribeAfricanWineExhibition",
    "overrides": {
      "time": "12:00–18:00"
    }
  },
  {
    "date": "2027-03-29",
    "eventId": "slcMansion", "overrides": {"link": "https://www.solastcenturyfair.co.uk/"}
  },
  {
    "date": "2027-04-02",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-03",
    "eventId": "localMakers",
    "overrides": {
      "location": "Corner Corner, Canada Water, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-04-03",
    "eventId": "londonCoinFair",
    "overrides": {
      "link": "https://www.coinfairs.co.uk/events/london-coin-fair-3-2027-04-03/"
    }
  },
  {
    "date": "2027-04-03",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-03",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-04-04",
    "eventId": "londonFilmFair",
    "overrides": {
      "time": "08:00–16:00 (standard entry from 10:00)",
      "link": "https://londonfilmconvention.co.uk/event/april-2027/"
    }
  },
  {
    "date": "2027-04-04",
    "eventId": "myddletonRoadMarket"
  },
  {
    "date": "2027-04-04",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-04",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-04-04",
    "eventId": "wimbledonHomesAntiques",
    "overrides": {
      "time": "09:30–14:00"
    }
  },
  {
    "date": "2027-04-04",
    "eventId": "wembleyAntiques",
    "overrides": {
      "time": "10:00–15:00 (public; early entry from 08:00)"
    }
  },
  {
    "date": "2027-04-04",
    "eventId": "veganFestivalWalthamstow",
    "overrides": {
      "time": "12:00–18:00"
    }
  },
  {
    "date": "2027-04-05",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-06",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-07",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-08",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-09",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-10",
    "eventId": "bigSouthLondonFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-10",
    "eventId": "nationalWeddingShow",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-10",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-04-11",
    "eventId": "judysCrouchEnd",
    "overrides": {
      "time": "10:30–15:30",
      "link": "https://judysvintagefair.com/markets/judys-crouch-end-market-2027-04-11-b2b1bf1a"
    }
  },
  {
    "date": "2027-04-11",
    "eventId": "peckhamSalvageYard",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-04-11",
    "eventId": "frockMeChelsea",
    "overrides": {
      "link": "https://frockmevintagefair.squarespace.com/fair-dates",
      "time": "11:00–17:30"
    }
  },
  {
    "date": "2027-04-11",
    "eventId": "gardenMuseumPlantFair",
    "overrides": {
      "time": "10:00–16:00"
    }
  },
  {
    "date": "2027-04-11",
    "eventId": "nationalWeddingShow",
    "overrides": {
      "time": "10:00–16:00"
    }
  },
  {
    "date": "2027-04-11",
    "eventId": "idealHomeShow",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-04-16",
    "eventId": "londonCardShowXL"
  },
  {
    "date": "2027-04-17",
    "eventId": "judysMarylebone",
    "overrides": {
      "time": "10:30–15:30 (early entry; general entry from 11:30)",
      "link": "https://judysvintagefair.com/markets/judys-marylebone-market-2027-04-17-e2995870"
    }
  },
  {
    "date": "2027-04-17",
    "eventId": "londonCardShowXL"
  },
  {
    "date": "2027-04-17",
    "eventId": "vaisakhiSquare",
    "overrides": {
      "time": "12:00–18:00"
    }
  },
  {
    "date": "2027-04-18",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-04-18",
    "eventId": "londonCardShowXL"
  },
  {
    "date": "2027-04-18",
    "eventId": "londonGamingMarket",
    "overrides": {
      "time": "10:30–16:30 (staggered ticketed entry)"
    }
  },
  {
    "date": "2027-04-23",
    "eventId": "handmadeHighgate",
    "overrides": {
      "time": "17:00–20:00"
    }
  },
  {
    "date": "2027-04-24",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-04-24",
    "eventId": "handmadeHighgate",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-04-24",
    "eventId": "highgatePlantFair",
    "overrides": {
      "time": "09:30–14:00"
    }
  },
  {
    "date": "2027-04-24",
    "eventId": "classicCarBootKingsCross"
  },
  {
    "date": "2027-04-25",
    "eventId": "handmadeHighgate",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-04-25",
    "eventId": "classicCarBootKingsCross"
  },
  {
    "date": "2027-04-30",
    "eventId": "grandDesignsLive",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-05-01",
    "eventId": "localMakers",
    "overrides": {
      "location": "Corner Corner, Canada Water, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-05-01",
    "eventId": "underFlyoverFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-05-01",
    "eventId": "grandDesignsLive",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-05-02",
    "eventId": "myddletonRoadMarket"
  },
  {
    "date": "2027-05-02",
    "eventId": "grandDesignsLive",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-05-02",
    "eventId": "wimbledonHomesAntiques"
  },
  {
    "date": "2027-05-03",
    "eventId": "grandDesignsLive",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-05-03",
    "eventId": "slcMansion", "overrides": {"link": "https://www.solastcenturyfair.co.uk/"}
  },
  {
    "date": "2027-05-05",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Hampstead",
      "location": "Lower Fairground Site, Hampstead Heath, London NW3 1TH"
    }
  },
  {
    "date": "2027-05-06",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Hampstead",
      "location": "Lower Fairground Site, Hampstead Heath, London NW3 1TH"
    }
  },
  {
    "date": "2027-05-06",
    "eventId": "ceramicArtLondon",
    "overrides": {
      "time": "18:00–21:00 (limited private-view tickets)"
    }
  },
  {
    "date": "2027-05-07",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Hampstead",
      "location": "Lower Fairground Site, Hampstead Heath, London NW3 1TH"
    }
  },
  {
    "date": "2027-05-07",
    "eventId": "ceramicArtLondon",
    "overrides": {
      "time": "10:00–18:00 (timed entry)"
    }
  },
  {
    "date": "2027-05-08",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Hampstead",
      "location": "Lower Fairground Site, Hampstead Heath, London NW3 1TH"
    }
  },
  {
    "date": "2027-05-08",
    "eventId": "judysHydePark",
    "overrides": {
      "time": "10:30–16:00 (advertised hours; check entry ticket times)",
      "link": "https://judysvintagefair.com/markets/judys-hyde-park-market-2027-05-08-d901dd44"
    }
  },
  {
    "date": "2027-05-08",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-05-08",
    "eventId": "ceramicArtLondon",
    "overrides": {
      "time": "10:00–18:00 (timed entry)"
    }
  },
  {
    "date": "2027-05-08",
    "eventId": "richmondMayCraftFair",
    "overrides": {
      "time": "10:00–17:00 (craft fair)"
    }
  },
  {
    "date": "2027-05-08",
    "eventId": "dulwichFestivalOpenHouse",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-05-09",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Hampstead",
      "location": "Lower Fairground Site, Hampstead Heath, London NW3 1TH"
    }
  },
  {
    "date": "2027-05-09",
    "eventId": "crookLogAntiques"
  },
  {
    "date": "2027-05-09",
    "eventId": "londonComicMart"
  },
  {
    "date": "2027-05-09",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-05-09",
    "eventId": "frockMeChelsea",
    "overrides": {
      "link": "https://frockmevintagefair.squarespace.com/fair-dates",
      "time": "11:00–17:30"
    }
  },
  {
    "date": "2027-05-09",
    "eventId": "ceramicArtLondon",
    "overrides": {
      "time": "10:00–17:00 (timed entry)"
    }
  },
  {
    "date": "2027-05-09",
    "eventId": "dulwichFestivalOpenHouse",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-05-11",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Spring"
    }
  },
  {
    "date": "2027-05-12",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Spring"
    }
  },
  {
    "date": "2027-05-13",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Spring"
    }
  },
  {
    "date": "2027-05-13",
    "eventId": "wimbledonArtFair",
    "overrides": {
      "time": "14:00–21:00"
    }
  },
  {
    "date": "2027-05-13",
    "eventId": "photoLondon"
  },
  {
    "date": "2027-05-14",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Spring"
    }
  },
  {
    "date": "2027-05-14",
    "eventId": "wimbledonArtFair",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-05-14",
    "eventId": "photoLondon"
  },
  {
    "date": "2027-05-15",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Spring"
    }
  },
  {
    "date": "2027-05-15",
    "eventId": "londonCoffeeFestival"
  },
  {
    "date": "2027-05-15",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-05-15",
    "eventId": "wimbledonArtFair",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-05-15",
    "eventId": "photoLondon"
  },
  {
    "date": "2027-05-15",
    "eventId": "crouchEndOpenStudios"
  },
  {
    "date": "2027-05-15",
    "eventId": "secondFloorDeptford"
  },
  {
    "date": "2027-05-15",
    "eventId": "dulwichFestivalOpenHouse",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-05-16",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Spring"
    }
  },
  {
    "date": "2027-05-16",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-05-16",
    "eventId": "londonCoffeeFestival"
  },
  {
    "date": "2027-05-16",
    "eventId": "wimbledonArtFair",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-05-16",
    "eventId": "photoLondon"
  },
  {
    "date": "2027-05-16",
    "eventId": "crouchEndOpenStudios"
  },
  {
    "date": "2027-05-16",
    "eventId": "secondFloorDeptford"
  },
  {
    "date": "2027-05-16",
    "eventId": "dulwichFestivalOpenHouse",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-05-18",
    "eventId": "rhsChelseaFlowerShow",
    "overrides": {
      "time": "08:00–20:00 (RHS members' days)"
    }
  },
  {
    "date": "2027-05-19",
    "eventId": "rhsChelseaFlowerShow",
    "overrides": {
      "time": "08:00–20:00 (RHS members' days)"
    }
  },
  {
    "date": "2027-05-20",
    "eventId": "firstsLondon",
    "overrides": {
      "time": "17:00–21:00 (ticketed preview)"
    }
  },
  {
    "date": "2027-05-20",
    "eventId": "rhsChelseaFlowerShow",
    "overrides": {
      "time": "08:00–20:00"
    }
  },
  {
    "date": "2027-05-21",
    "eventId": "firstsLondon",
    "overrides": {
      "time": "11:00–20:00"
    }
  },
  {
    "date": "2027-05-21",
    "eventId": "rhsChelseaFlowerShow",
    "overrides": {
      "time": "08:00–20:00; Chelsea Late 17:30–22:00 (separate session)"
    }
  },
  {
    "date": "2027-05-22",
    "eventId": "firstsLondon",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-05-22",
    "eventId": "pbfaLondonRareBook",
    "overrides": {
      "time": "13:00–19:00"
    }
  },
  {
    "date": "2027-05-22",
    "eventId": "eidSquare",
    "overrides": {
      "time": "12:00–18:00"
    }
  },
  {
    "date": "2027-05-22",
    "eventId": "danishFair"
  },
  {
    "date": "2027-05-22",
    "eventId": "rhsChelseaFlowerShow",
    "overrides": {
      "time": "08:00–17:30"
    }
  },
  {
    "date": "2027-05-23",
    "eventId": "firstsLondon",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-05-23",
    "eventId": "pbfaLondonRareBook",
    "overrides": {
      "time": "10:00–16:00"
    }
  },
  {
    "date": "2027-05-27",
    "eventId": "dulwichBeerCiderFestival",
    "overrides": {
      "time": "12:00–22:30"
    }
  },
  {
    "date": "2027-05-28",
    "eventId": "dulwichBeerCiderFestival",
    "overrides": {
      "time": "12:00–22:30"
    }
  },
  {
    "date": "2027-05-28",
    "eventId": "mcmLondonComicCon",
    "overrides": {
      "time": "10:00–18:00 (after-hours to 21:00; reservation required)"
    }
  },
  {
    "date": "2027-05-29",
    "eventId": "foodiesFestival",
    "overrides": {
      "time": "11:00–21:00",
      "link": "https://foodiesfestival.com/events/syon-park-london-2/"
    }
  },
  {
    "date": "2027-05-29",
    "eventId": "dulwichBeerCiderFestival",
    "overrides": {
      "time": "12:00–22:30 (may close earlier if stock runs out)"
    }
  },
  {
    "date": "2027-05-29",
    "eventId": "freeFromFestivalLondon"
  },
  {
    "date": "2027-05-29",
    "eventId": "mcmLondonComicCon",
    "overrides": {
      "time": "09:00–19:00"
    }
  },
  {
    "date": "2027-05-30",
    "eventId": "kensingtonAntiques",
    "overrides": {
      "time": "10:00–15:00",
      "link": "https://kensingtonantiquesfair.co.uk/tickets/kensington-antiques-fair-2/"
    }
  },
  {
    "date": "2027-05-30",
    "eventId": "foodiesFestival",
    "overrides": {
      "time": "11:00–21:00",
      "link": "https://foodiesfestival.com/events/syon-park-london-2/"
    }
  },
  {
    "date": "2027-05-30",
    "eventId": "freeFromFestivalLondon"
  },
  {
    "date": "2027-05-30",
    "eventId": "mcmLondonComicCon",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-05-31",
    "eventId": "foodiesFestival",
    "overrides": {
      "time": "11:00–20:00",
      "link": "https://foodiesfestival.com/events/syon-park-london-2/"
    }
  },
  {
    "date": "2027-05-31",
    "eventId": "slcMansion", "overrides": {"link": "https://www.solastcenturyfair.co.uk/"}
  },
  {
    "date": "2027-06-04",
    "eventId": "londonGalleryWeekend",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-06-05",
    "eventId": "localMakers",
    "overrides": {
      "location": "Corner Corner, Canada Water, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-06-05",
    "eventId": "londonCoinFair"
  },
  {
    "date": "2027-06-05",
    "eventId": "thamesSideWoolwich",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-06-05",
    "eventId": "londonGalleryWeekend",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-06-05",
    "eventId": "londonOpenGardens",
    "overrides": {
      "time": "Individual garden opening times to be announced"
    }
  },
  {
    "date": "2027-06-06",
    "eventId": "londonFilmFair",
    "overrides": {
      "time": "08:00–16:00 (standard entry from 10:00)",
      "link": "https://londonfilmconvention.co.uk/event/june-2027/"
    }
  },
  {
    "date": "2027-06-06",
    "eventId": "drumshedsFlea",
    "overrides": {
      "time": "10:00–16:00"
    }
  },
  {
    "date": "2027-06-06",
    "eventId": "frockMeVictoria",
    "overrides": {
      "link": "https://frockmevintagefair.squarespace.com/fair-dates",
      "time": "11:00–17:30"
    }
  },
  {
    "date": "2027-06-06",
    "eventId": "thamesSideWoolwich",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-06-06",
    "eventId": "londonGalleryWeekend",
    "overrides": {
      "time": "12:00–17:00"
    }
  },
  {
    "date": "2027-06-06",
    "eventId": "londonOpenGardens",
    "overrides": {
      "time": "Individual garden opening times to be announced"
    }
  },
  {
    "date": "2027-06-08",
    "eventId": "londonConcours",
    "overrides": {
      "time": "11:00–20:00"
    }
  },
  {
    "date": "2027-06-09",
    "eventId": "londonConcours",
    "overrides": {
      "time": "11:00–20:00"
    }
  },
  {
    "date": "2027-06-10",
    "eventId": "londonConcours",
    "overrides": {
      "time": "11:00–19:30"
    }
  },
  {
    "date": "2027-06-12",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-06-12",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-06-12",
    "eventId": "hamFair"
  },
  {
    "date": "2027-06-12",
    "eventId": "troopingTheColour",
    "overrides": {
      "time": "Check spectator access and ballot details"
    }
  },
  {
    "date": "2027-06-13",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-06-13",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-06-18",
    "eventId": "artistsAtHome",
    "overrides": {
      "time": "18:00–21:00"
    }
  },
  {
    "date": "2027-06-19",
    "eventId": "underFlyoverFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-06-19",
    "eventId": "artistsAtHome",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-06-19",
    "eventId": "greatExhibitionRoadFestival",
    "overrides": {
      "time": "12:00–18:00"
    }
  },
  {
    "date": "2027-06-20",
    "eventId": "londonComicMart"
  },
  {
    "date": "2027-06-20",
    "eventId": "artistsAtHome",
    "overrides": {
      "time": "11:00–18:00"
    }
  },
  {
    "date": "2027-06-20",
    "eventId": "slcDulwich", "overrides": {"link": "https://www.solastcenturyfair.co.uk/"}
  },
  {
    "date": "2027-06-20",
    "eventId": "wimbledonHomesAntiques"
  },
  {
    "date": "2027-06-20",
    "eventId": "greatExhibitionRoadFestival",
    "overrides": {
      "time": "12:00–18:00"
    }
  },
  {
    "date": "2027-06-23",
    "eventId": "treasureHouseFair",
    "overrides": {
      "time": "11:00–21:00",
      "name": "The Treasure House Fair — Preview Day"
    }
  },
  {
    "date": "2027-06-24",
    "eventId": "treasureHouseFair",
    "overrides": {
      "time": "11:00–20:00"
    }
  },
  {
    "date": "2027-06-25",
    "eventId": "treasureHouseFair",
    "overrides": {
      "time": "11:00–20:00"
    }
  },
  {
    "date": "2027-06-26",
    "eventId": "treasureHouseFair",
    "overrides": {
      "time": "11:00–19:00"
    }
  },
  {
    "date": "2027-06-27",
    "eventId": "treasureHouseFair",
    "overrides": {
      "time": "11:00–19:00"
    }
  },
  {
    "date": "2027-06-28",
    "eventId": "treasureHouseFair",
    "overrides": {
      "time": "11:00–20:00"
    }
  },
  {
    "date": "2027-06-29",
    "eventId": "treasureHouseFair",
    "overrides": {
      "time": "11:00–20:00"
    }
  },
  {
    "date": "2027-07-03",
    "eventId": "localMakers",
    "overrides": {
      "location": "Corner Corner, Canada Water, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-07-03",
    "eventId": "prideLondonParade",
    "overrides": {
      "link": "https://prideinlondon.org/"
    }
  },
  {
    "date": "2027-07-04",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-07-10",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-07-10",
    "eventId": "barnesFair"
  },
  {
    "date": "2027-07-11",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-07-18",
    "eventId": "walthamstowFlea",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-07-18",
    "eventId": "slcMansion", "overrides": {"link": "https://www.solastcenturyfair.co.uk/"}
  },
  {
    "date": "2027-07-18",
    "eventId": "wimbledonHomesAntiques"
  },
  {
    "date": "2027-07-24",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-08-07",
    "eventId": "localMakers",
    "overrides": {
      "location": "Corner Corner, Canada Water, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-08-07",
    "eventId": "underFlyoverFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-08-08",
    "eventId": "londonComicMart"
  },
  {
    "date": "2027-08-14",
    "eventId": "londonFilmComicCon",
    "overrides": {
      "time": "09:00–19:00"
    }
  },
  {
    "date": "2027-08-15",
    "eventId": "wimbledonHomesAntiques"
  },
  {
    "date": "2027-08-15",
    "eventId": "londonFilmComicCon",
    "overrides": {
      "time": "09:00–18:00"
    }
  },
  {
    "date": "2027-08-21",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-08-27",
    "eventId": "londonAnimeGamingCon",
    "overrides": {
      "time": "From 12:30 (standard; early entry 11:00)",
      "link": "https://summer.londonanimecon.com/key-info"
    }
  },
  {
    "date": "2027-08-28",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-08-28",
    "eventId": "hamptonCourtFoodFestival",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-08-28",
    "eventId": "londonAnimeGamingCon",
    "overrides": {
      "time": "From 11:30 (standard; early entry 10:00)",
      "link": "https://summer.londonanimecon.com/key-info"
    }
  },
  {
    "date": "2027-08-28",
    "eventId": "nottingHillCarnival",
    "overrides": {
      "time": "16:00–midnight (ticketed Panorama)",
      "location": "Emslie Horniman's Pleasance Park, London W10 3DH",
      "link": "https://nhcarnival.org/saturday"
    }
  },
  {
    "date": "2027-08-29",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-08-29",
    "eventId": "hamptonCourtFoodFestival",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-08-29",
    "eventId": "londonAnimeGamingCon",
    "overrides": {
      "time": "From 11:30 (standard; early entry 10:00)",
      "link": "https://summer.londonanimecon.com/key-info"
    }
  },
  {
    "date": "2027-08-29",
    "eventId": "nottingHillCarnival",
    "overrides": {
      "time": "Family day (free; individual programme times vary)",
      "link": "https://nhcarnival.org/sunday"
    }
  },
  {
    "date": "2027-08-30",
    "eventId": "slcMansion", "overrides": {"link": "https://www.solastcenturyfair.co.uk/"}
  },
  {
    "date": "2027-08-30",
    "eventId": "hamptonCourtFoodFestival",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-08-30",
    "eventId": "nottingHillCarnival",
    "overrides": {
      "time": "Adults' day (free; individual programme times vary)",
      "link": "https://nhcarnival.org/monday"
    }
  },
  {
    "date": "2027-09-04",
    "eventId": "localMakers",
    "overrides": {
      "location": "Corner Corner, Canada Water, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-09-04",
    "eventId": "londonCoinFair",
    "overrides": {
      "link": "https://www.coinfairs.co.uk/events/london-show-2027-09-04/"
    }
  },
  {
    "date": "2027-09-04",
    "eventId": "blackOnSquare",
    "overrides": {
      "time": "12:00–18:00"
    }
  },
  {
    "date": "2027-09-05",
    "eventId": "londonFilmFair",
    "overrides": {
      "time": "08:00–16:00 (standard entry from 10:00)",
      "link": "https://londonfilmconvention.co.uk/event/september-2027/"
    }
  },
  {
    "date": "2027-09-05",
    "eventId": "wimbledonHomesAntiques"
  },
  {
    "date": "2027-09-11",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-09-11",
    "eventId": "independentCeramicsPeckham",
    "overrides": {
      "link": "https://independentceramicsmarket.com/",
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-09-12",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-09-12",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-09-12",
    "eventId": "independentCeramicsPeckham",
    "overrides": {
      "link": "https://independentceramicsmarket.com/",
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-09-18",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-09-18",
    "eventId": "underFlyoverFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-09-18",
    "eventId": "veganFestivalKingston",
    "overrides": {
      "time": "10:30–16:30"
    }
  },
  {
    "date": "2027-09-21",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-09-22",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-09-23",
    "eventId": "britishArtFair"
  },
  {
    "date": "2027-09-23",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-09-24",
    "eventId": "britishArtFair"
  },
  {
    "date": "2027-09-24",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-09-25",
    "eventId": "britishArtFair"
  },
  {
    "date": "2027-09-25",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-09-26",
    "eventId": "britishArtFair"
  },
  {
    "date": "2027-09-26",
    "eventId": "drumshedsFlea",
    "overrides": {
      "time": "10:00–16:00"
    }
  },
  {
    "date": "2027-09-26",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-09-28",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Autumn"
    }
  },
  {
    "date": "2027-09-28",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-09-29",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Autumn"
    }
  },
  {
    "date": "2027-09-29",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-09-29",
    "eventId": "parched",
    "overrides": {
      "time": "18:00–20:30 (consumer session)"
    }
  },
  {
    "date": "2027-09-30",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Autumn"
    }
  },
  {
    "date": "2027-09-30",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-10-01",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Autumn"
    }
  },
  {
    "date": "2027-10-01",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-10-01",
    "eventId": "whiskyShowLondon",
    "overrides": {
      "time": "16:00–21:00"
    }
  },
  {
    "date": "2027-10-02",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Autumn"
    }
  },
  {
    "date": "2027-10-02",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-10-02",
    "eventId": "whiskyShowLondon",
    "overrides": {
      "time": "11:30–18:00"
    }
  },
  {
    "date": "2027-10-03",
    "eventId": "decorativeFair",
    "overrides": {
      "name": "The Decorative Fair – Autumn"
    }
  },
  {
    "date": "2027-10-03",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-10-03",
    "eventId": "crookLogAntiques"
  },
  {
    "date": "2027-10-03",
    "eventId": "walthamstowFlea",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-10-03",
    "eventId": "goldsmithsFair"
  },
  {
    "date": "2027-10-03",
    "eventId": "whiskyShowLondon",
    "overrides": {
      "time": "11:30–17:30"
    }
  },
  {
    "date": "2027-10-10",
    "eventId": "antiqueDollBearToy",
    "overrides": {
      "time": "10:30–15:00 (general; early entry 08:30 or 09:30)"
    }
  },
  {
    "date": "2027-10-13",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Autumn",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-10-14",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Autumn",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-10-15",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Autumn",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-10-16",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Autumn",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-10-16",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-10-16",
    "eventId": "slcCatford", "overrides": {"link": "https://www.solastcenturyfair.co.uk/"}
  },
  {
    "date": "2027-10-17",
    "eventId": "affordableArtFair",
    "overrides": {
      "name": "Affordable Art Fair – Battersea Autumn",
      "location": "Evolution London, Battersea Park, London"
    }
  },
  {
    "date": "2027-10-17",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-10-17",
    "eventId": "slcCatford", "overrides": {"link": "https://www.solastcenturyfair.co.uk/"}
  },
  {
    "date": "2027-10-17",
    "eventId": "londonAntiqueTextile",
    "overrides": {
      "time": "11:30–16:30 (general; priority from 10:00)"
    }
  },
  {
    "date": "2027-10-20",
    "eventId": "stampexInternational"
  },
  {
    "date": "2027-10-21",
    "eventId": "stampexInternational"
  },
  {
    "date": "2027-10-22",
    "eventId": "babyShowLondon",
    "overrides": {
      "time": "09:30–17:00",
      "location": "Olympia London, Hammersmith Road, London W14 8UX",
      "link": "https://www.thebabyshow.co.uk/olympia"
    }
  },
  {
    "date": "2027-10-22",
    "eventId": "stampexInternational"
  },
  {
    "date": "2027-10-22",
    "eventId": "mcmLondonComicCon"
  },
  {
    "date": "2027-10-22",
    "eventId": "mindBodySoulExperience"
  },
  {
    "date": "2027-10-23",
    "eventId": "bigSouthLondonFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-10-23",
    "eventId": "babyShowLondon",
    "overrides": {
      "time": "09:30–17:30",
      "location": "Olympia London, Hammersmith Road, London W14 8UX",
      "link": "https://www.thebabyshow.co.uk/olympia"
    }
  },
  {
    "date": "2027-10-23",
    "eventId": "stampexInternational"
  },
  {
    "date": "2027-10-23",
    "eventId": "mcmLondonComicCon"
  },
  {
    "date": "2027-10-23",
    "eventId": "mindBodySoulExperience"
  },
  {
    "date": "2027-10-24",
    "eventId": "londonComicMart"
  },
  {
    "date": "2027-10-24",
    "eventId": "peckhamSalvageYard",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-10-24",
    "eventId": "babyShowLondon",
    "overrides": {
      "time": "09:30–17:00",
      "location": "Olympia London, Hammersmith Road, London W14 8UX",
      "link": "https://www.thebabyshow.co.uk/olympia"
    }
  },
  {
    "date": "2027-10-24",
    "eventId": "mcmLondonComicCon"
  },
  {
    "date": "2027-10-24",
    "eventId": "mindBodySoulExperience"
  },
  {
    "date": "2027-10-29",
    "eventId": "chelseaRareBookFair",
    "overrides": {
      "time": "14:00–19:00"
    }
  },
  {
    "date": "2027-10-30",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-10-30",
    "eventId": "chelseaRareBookFair",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-10-31",
    "eventId": "cardMarketLondon",
    "overrides": {
      "link": "https://cardmarketevents.com/event/london-4/",
      "time": "10:00–16:00 (standard entry from 10:30)"
    }
  },
  {
    "date": "2027-11-01",
    "eventId": "spiritOfChristmas"
  },
  {
    "date": "2027-11-02",
    "eventId": "spiritOfChristmas"
  },
  {
    "date": "2027-11-03",
    "eventId": "spiritOfChristmas"
  },
  {
    "date": "2027-11-04",
    "eventId": "spiritOfChristmas"
  },
  {
    "date": "2027-11-05",
    "eventId": "spiritOfChristmas"
  },
  {
    "date": "2027-11-06",
    "eventId": "spiritOfChristmas"
  },
  {
    "date": "2027-11-06",
    "eventId": "londonCoinFair",
    "overrides": {
      "link": "https://www.coinfairs.co.uk/events/london-show-2-2027-11-06/"
    }
  },
  {
    "date": "2027-11-07",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-11-07",
    "eventId": "spiritOfChristmas"
  },
  {
    "date": "2027-11-07",
    "eventId": "londonFilmFair",
    "overrides": {
      "time": "08:00–16:00 (standard entry from 10:00)",
      "link": "https://londonfilmconvention.co.uk/event/november-2027/"
    }
  },
  {
    "date": "2027-11-11",
    "eventId": "handmadeChelsea"
  },
  {
    "date": "2027-11-12",
    "eventId": "handmadeChelsea"
  },
  {
    "date": "2027-11-13",
    "eventId": "handmadeChelsea"
  },
  {
    "date": "2027-11-13",
    "eventId": "lordMayorsShow"
  },
  {
    "date": "2027-11-19",
    "eventId": "handmadeHighgate",
    "overrides": {
      "time": "17:00–20:00"
    }
  },
  {
    "date": "2027-11-20",
    "eventId": "localMakers",
    "overrides": {
      "location": "Abney Public Hall, Stoke Newington, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-11-20",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-11-20",
    "eventId": "handmadeHighgate",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-11-21",
    "eventId": "localMakers",
    "overrides": {
      "location": "Abney Public Hall, Stoke Newington, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-11-21",
    "eventId": "handmadeHighgate",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-11-26",
    "eventId": "handmadeHighgate",
    "overrides": {
      "time": "17:00–20:00"
    }
  },
  {
    "date": "2027-11-27",
    "eventId": "localMakers",
    "overrides": {
      "location": "Christchurch Hall, Wanstead, London",
      "time": "11:00–16:00"
    }
  },
  {
    "date": "2027-11-27",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-11-27",
    "eventId": "handmadeHighgate",
    "overrides": {
      "time": "10:00–18:00"
    }
  },
  {
    "date": "2027-11-28",
    "eventId": "hackneyFlea",
    "overrides": {
      "time": "10:00–17:00"
    }
  },
  {
    "date": "2027-11-28",
    "eventId": "handmadeHighgate",
    "overrides": {
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-12-03",
    "eventId": "hamptonCourtFestiveFayre"
  },
  {
    "date": "2027-12-04",
    "eventId": "independentCeramicsPeckham",
    "overrides": {
      "link": "https://independentceramicsmarket.com/",
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-12-04",
    "eventId": "hamptonCourtFestiveFayre"
  },
  {
    "date": "2027-12-05",
    "eventId": "londonComicMart"
  },
  {
    "date": "2027-12-05",
    "eventId": "independentCeramicsPeckham",
    "overrides": {
      "link": "https://independentceramicsmarket.com/",
      "time": "11:00–17:00"
    }
  },
  {
    "date": "2027-12-05",
    "eventId": "hamptonCourtFestiveFayre"
  },
  {
    "date": "2027-12-10",
    "eventId": "hamptonCourtFestiveFayre"
  },
  {
    "date": "2027-12-11",
    "eventId": "ealingRecordFair"
  },
  {
    "date": "2027-12-11",
    "eventId": "hamptonCourtFestiveFayre"
  },
  {
    "date": "2027-12-12",
    "eventId": "adamsAntiques"
  },
  {
    "date": "2027-12-12",
    "eventId": "hamptonCourtFestiveFayre"
  },
  {
    "date": "2027-12-18",
    "eventId": "ealingRecordFair"
  }
]
  .sort((a, b) => a.date.localeCompare(b.date));

export const calendarData = {
  year: 2027,
  status: "provisional",
  holidayReviewEventIds,
  individualEvents,
  normalSchedules: [
  {
    "eventId": "maidaHillMarket",
    "days": {
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-03-26",
        "2027-12-25"
      ]
    }
  },
  {
    "eventId": "barkingMarket",
    "days": {
      "1": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-03-26",
        "2027-03-29",
        "2027-05-03",
        "2027-05-31",
        "2027-08-30",
        "2027-12-25",
        "2027-12-26",
        "2027-12-27",
        "2027-12-28"
      ]
    }
  },
  {
    "eventId": "brixtonVillageMarketRow",
    "days": {
      "0": {
        "opens": "08:00",
        "closes": "24:00"
      },
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "24:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "24:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "24:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "24:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "24:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-03-26",
        "2027-03-29",
        "2027-05-03",
        "2027-05-31",
        "2027-08-30",
        "2027-12-25",
        "2027-12-26",
        "2027-12-27",
        "2027-12-28"
      ]
    }
  },
  {
    "eventId": "chaltonStreetMarket",
    "days": {
      "3": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "4": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "5": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-03-26"
      ]
    }
  },
  {
    "eventId": "barnesFarmers",
    "days": {
      "6": {
        "opens": "08:30",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "brookGreenFarmers",
    "days": {
      "6": {
        "opens": "09:30",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "bermondseyAntiqueMarket",
    "days": {
      "5": {
        "opens": "06:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01"
      ]
    }
  },
  {
    "eventId": "alfiesAntiques",
    "days": {
      "2": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "10:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "berwickStreetMarket",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "broadwayMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "blueMarket",
    "days": {
      "1": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25"
      ]
    }
  },
  {
    "eventId": "archwayMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "camdenPassageMarket",
    "days": {
      "3": {
        "opens": "08:00",
        "closes": "17:00",
        "approximate": true
      },
      "6": {
        "opens": "08:00",
        "closes": "17:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "chapelMarket",
    "days": {
      "0": {
        "opens": "08:30",
        "closes": "16:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "exmouthMarket",
    "days": {
      "1": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "nagsHeadIndoorMarket",
    "days": {
      "0": {
        "opens": "08:00",
        "closes": "20:00"
      },
      "1": {
        "opens": "08:00",
        "closes": "20:30"
      },
      "2": {
        "opens": "08:00",
        "closes": "21:30"
      },
      "3": {
        "opens": "08:00",
        "closes": "21:30"
      },
      "4": {
        "opens": "08:00",
        "closes": "21:30"
      },
      "5": {
        "opens": "08:00",
        "closes": "22:30"
      },
      "6": {
        "opens": "08:00",
        "closes": "22:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "stroudGreenMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "tufnellParkMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "14:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "brickLaneStreetMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "columbiaRoadFlowerMarket",
    "days": {
      "0": {
        "opens": "08:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "petticoatLaneMarket",
    "days": {
      "0": {
        "opens": "09:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "whitechapelMarket",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "chrispStreetMarket",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "romanRoadMarket",
    "days": {
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "romanRoadSquareMarket",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "watneyMarket",
    "days": {
      "1": {
        "opens": "08:30",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:30",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:30",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:30",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:30",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:30",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "bethnalGreenMarket",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "catfordMarket",
    "days": {
      "1": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "deptfordMarket",
    "days": {
      "3": {
        "opens": "09:00",
        "closes": "17:30"
      },
      "5": {
        "opens": "09:00",
        "closes": "17:30"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "brockleyMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "beckenhamPlaceFarmers",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "eastStreetMarket",
    "days": {
      "0": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "17:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "17:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "camberwellGreenMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "churchStreetMarket",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "chatsworthRoadMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "bromleyCharterMarket",
    "days": {
      "4": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "enfieldMarket",
    "days": {
      "4": {
        "opens": "09:00",
        "closes": "16:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "16:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "crystalPalaceFoodMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "beresfordSquareMarket",
    "days": {
      "0": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "1": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "camdenMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "19:00"
      },
      "1": {
        "opens": "10:00",
        "closes": "19:00"
      },
      "2": {
        "opens": "10:00",
        "closes": "19:00"
      },
      "3": {
        "opens": "10:00",
        "closes": "19:00"
      },
      "4": {
        "opens": "10:00",
        "closes": "19:00"
      },
      "5": {
        "opens": "10:00",
        "closes": "19:00"
      },
      "6": {
        "opens": "10:00",
        "closes": "19:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-25"
      ]
    }
  },
  {
    "eventId": "lfmBalham",
    "days": {
      "6": {
        "opens": "09:00",
        "closes": "13:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmBlackheath",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmBloomsburyLunch",
    "days": {
      "3": {
        "opens": "09:00",
        "closes": "14:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "14:00"
      }
    }
  },
  {
    "eventId": "lfmEaling",
    "days": {
      "6": {
        "opens": "09:00",
        "closes": "13:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmHighburyFields",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmHighStreetKensington",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmIslington",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmMarylebone",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmNottingHill",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmParliamentHill",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmPimlicoRoad",
    "days": {
      "6": {
        "opens": "09:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmQueensPark",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmSouthKensington",
    "days": {
      "6": {
        "opens": "09:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmSwissCottage",
    "days": {
      "3": {
        "opens": "10:00",
        "closes": "15:00"
      }
    }
  },
  {
    "eventId": "lfmTwickenham",
    "days": {
      "6": {
        "opens": "09:00",
        "closes": "13:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmWalthamstow",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmWestHampstead",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lfmWestminsterBridgeLunch",
    "days": {
      "4": {
        "opens": "10:00",
        "closes": "15:00"
      }
    }
  },
  {
    "eventId": "lfmWimbledon",
    "days": {
      "6": {
        "opens": "09:00",
        "closes": "13:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "fulhamFarmersMarket",
    "days": {
      "6": {
        "opens": "09:30",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "dealPorterSquareMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "20:00"
      },
      "1": {
        "opens": "10:00",
        "closes": "20:00"
      },
      "2": {
        "opens": "10:00",
        "closes": "20:00"
      },
      "3": {
        "opens": "10:00",
        "closes": "20:00"
      },
      "4": {
        "opens": "10:00",
        "closes": "20:00"
      },
      "5": {
        "opens": "10:00",
        "closes": "20:00"
      },
      "6": {
        "opens": "10:00",
        "closes": "20:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "northCrossRoadMarket",
    "days": {
      "6": {
        "opens": "08:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-25"
      ]
    }
  },
  {
    "eventId": "lewishamMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "1": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "hornimanMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "herneHillMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "ovalFarmersMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "primroseHillFoodMarket",
    "days": {
      "6": {
        "opens": "09:30",
        "closes": "14:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "newAddingtonMarket",
    "days": {
      "2": {
        "opens": "07:00",
        "closes": "15:00"
      },
      "5": {
        "opens": "07:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "graysAntiqueMarket",
    "days": {
      "1": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "10:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-03-26",
        "2027-03-29",
        "2027-05-03",
        "2027-05-31",
        "2027-08-30",
        "2027-12-25",
        "2027-12-26",
        "2027-12-27",
        "2027-12-28"
      ]
    }
  },
  {
    "eventId": "jubileeMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "1": {
        "opens": "05:00",
        "closes": "17:00"
      },
      "2": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "3": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "4": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "5": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "6": {
        "opens": "10:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "queensMarket",
    "days": {
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "queensSquareMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "queensSundayMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "pilgrimsWayMarket",
    "days": {
      "0": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "1": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "kellandRoadMarket",
    "days": {
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "woodgrangeMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "earlhamStreetMarket",
    "days": {
      "1": {
        "opens": "10:00",
        "closes": "19:00",
        "approximate": true
      },
      "2": {
        "opens": "10:00",
        "closes": "19:00",
        "approximate": true
      },
      "3": {
        "opens": "10:00",
        "closes": "19:00",
        "approximate": true
      },
      "4": {
        "opens": "10:00",
        "closes": "19:00",
        "approximate": true
      },
      "5": {
        "opens": "10:00",
        "closes": "19:00",
        "approximate": true
      },
      "6": {
        "opens": "10:00",
        "closes": "19:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "goodgePlaceMarket",
    "days": {
      "1": {
        "opens": "10:00",
        "closes": "15:00",
        "approximate": true
      },
      "2": {
        "opens": "10:00",
        "closes": "15:00",
        "approximate": true
      },
      "3": {
        "opens": "10:00",
        "closes": "15:00",
        "approximate": true
      },
      "4": {
        "opens": "10:00",
        "closes": "15:00",
        "approximate": true
      },
      "5": {
        "opens": "10:00",
        "closes": "15:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "invernessStreetMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "18:00",
        "approximate": true
      },
      "1": {
        "opens": "10:00",
        "closes": "18:00",
        "approximate": true
      },
      "2": {
        "opens": "10:00",
        "closes": "18:00",
        "approximate": true
      },
      "3": {
        "opens": "10:00",
        "closes": "18:00",
        "approximate": true
      },
      "4": {
        "opens": "10:00",
        "closes": "18:00",
        "approximate": true
      },
      "5": {
        "opens": "10:00",
        "closes": "18:00",
        "approximate": true
      },
      "6": {
        "opens": "10:00",
        "closes": "18:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "leatherLaneMarket",
    "days": {
      "1": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "2": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "3": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "4": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "5": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "plenderStreetMarket",
    "days": {
      "1": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "2": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "3": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "4": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "5": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      },
      "6": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "queensCrescentMarket",
    "days": {
      "4": null,
      "6": null
    },
    "exclude": {
      "dates": [
        "2027-12-25"
      ]
    }
  },
  {
    "eventId": "swissCottageMarket",
    "days": {
      "2": {
        "opens": "10:00",
        "closes": "17:00",
        "approximate": true
      },
      "3": {
        "opens": "10:00",
        "closes": "17:00",
        "approximate": true
      },
      "4": {
        "opens": "10:00",
        "closes": "17:00",
        "approximate": true
      },
      "5": {
        "opens": "10:00",
        "closes": "17:00",
        "approximate": true
      },
      "6": {
        "opens": "10:00",
        "closes": "17:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "ridleyRoadMarket",
    "days": {
      "1": {
        "opens": "09:30",
        "closes": "16:00"
      },
      "2": {
        "opens": "09:30",
        "closes": "16:00"
      },
      "3": {
        "opens": "09:30",
        "closes": "16:00"
      },
      "4": {
        "opens": "09:30",
        "closes": "16:00"
      },
      "5": {
        "opens": "09:30",
        "closes": "16:00"
      },
      "6": {
        "opens": "09:30",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-03-29",
        "2027-05-03",
        "2027-05-31",
        "2027-08-30",
        "2027-12-25",
        "2027-12-26",
        "2027-12-27",
        "2027-12-28"
      ]
    }
  },
  {
    "eventId": "hoxtonStreetMarket",
    "days": {
      "6": {
        "opens": "09:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-03-29",
        "2027-05-03",
        "2027-05-31",
        "2027-08-30",
        "2027-12-25",
        "2027-12-26",
        "2027-12-27",
        "2027-12-28"
      ]
    }
  },
  {
    "eventId": "ridleyRoadSundayCollective",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "stratfordIndoorMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "1": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "stratfordOutdoorMarket",
    "days": {
      "0": null,
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "theGroveMarket",
    "days": {
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "walthamstowMarket",
    "days": {
      "2": {
        "opens": "08:00",
        "closes": "17:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "17:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "17:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "walthamstowSundaySocialMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lloydParkMarket",
    "overrides": {"name": "Lloyd Park Market (Sunday: hot food stalls only)"},
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "6": {
        "opens": "10:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "westernInternationalSundayMarket",
    "days": {
      "0": {
        "opens": "08:30",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "hounslowWestMarketCarBoot",
    "days": {
      "0": {
        "opens": "06:00",
        "closes": "15:00"
      },
      "6": {
        "opens": "06:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "vennStreetMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "victoriaParkMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "woodStreetIndoorMarket",
    "days": {
      "2": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "3": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "4": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "5": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "6": {
        "opens": "10:00",
        "closes": "17:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "surreyStreetMarket",
    "days": {
      "0": {
        "opens": "10:30",
        "closes": "17:00"
      },
      "1": {
        "opens": "06:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "06:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "06:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "06:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "06:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "06:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "tachbrookStreetMarket",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "struttonGroundMarket",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "whitecrossStreetMarket",
    "days": {
      "1": {
        "opens": "11:00",
        "closes": "14:00"
      },
      "2": {
        "opens": "11:00",
        "closes": "14:00"
      },
      "3": {
        "opens": "11:00",
        "closes": "14:00"
      },
      "4": {
        "opens": "11:00",
        "closes": "14:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "lowerMarshMarket",
    "days": {
      "1": {
        "opens": "11:00",
        "closes": "15:00"
      },
      "2": {
        "opens": "11:00",
        "closes": "15:00"
      },
      "3": {
        "opens": "11:00",
        "closes": "15:00"
      },
      "4": {
        "opens": "11:00",
        "closes": "15:00"
      },
      "5": {
        "opens": "11:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "stJamesStreetFoodMarket",
    "days": {
      "1": {
        "opens": "11:00",
        "closes": "15:00"
      },
      "2": {
        "opens": "11:00",
        "closes": "15:00"
      },
      "3": {
        "opens": "11:00",
        "closes": "15:00"
      },
      "4": {
        "opens": "11:00",
        "closes": "15:00"
      },
      "5": {
        "opens": "11:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "shepherdsBushMarket",
    "days": {
      "1": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-03-26",
        "2027-03-29",
        "2027-05-03",
        "2027-05-31",
        "2027-08-30",
        "2027-12-25",
        "2027-12-26",
        "2027-12-27",
        "2027-12-28"
      ]
    }
  },
  {
    "eventId": "ryeLaneIndoorMarket",
    "days": {
      "0": {
        "opens": "11:00",
        "closes": "17:00"
      },
      "1": {
        "opens": "09:30",
        "closes": "20:00"
      },
      "2": {
        "opens": "09:30",
        "closes": "20:00"
      },
      "3": {
        "opens": "09:30",
        "closes": "20:00"
      },
      "4": {
        "opens": "09:30",
        "closes": "20:00"
      },
      "5": {
        "opens": "09:30",
        "closes": "20:00"
      },
      "6": {
        "opens": "09:30",
        "closes": "20:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "telegraphHillMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "princessMayCarBoot",
    "days": {
      "0": {
        "opens": "07:30",
        "closes": "14:00"
      },
      "6": {
        "opens": "07:30",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "stAugustinesCarBoot",
    "days": {
      "6": {
        "opens": "07:30",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "crystalPalaceCarBoot",
    "days": {
      "3": {
        "opens": "07:30",
        "closes": "12:00"
      }
    }
  },
  {
    "eventId": "hampsteadSaturdayIndoorMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "hampsteadCommunityMarket",
    "days": {
      "0": null,
      "1": null,
      "2": null,
      "3": null,
      "4": null,
      "5": null,
      "6": null
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "netilMarket",
    "days": {
      "0": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "1": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "22:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "22:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "22:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "22:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "rupertStreetMarket",
    "days": {
      "1": {
        "opens": "15:00",
        "closes": "22:00"
      },
      "2": {
        "opens": "15:00",
        "closes": "22:00"
      },
      "3": {
        "opens": "15:00",
        "closes": "22:00"
      },
      "4": {
        "opens": "15:00",
        "closes": "22:00"
      },
      "5": {
        "opens": "15:00",
        "closes": "22:00"
      },
      "6": {
        "opens": "15:00",
        "closes": "22:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "portobelloGreenMarket",
    "days": {
      "0": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "romfordMarket",
    "days": {
      "3": {
        "opens": "09:00",
        "closes": "16:30"
      },
      "5": {
        "opens": "09:00",
        "closes": "16:30"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "alexandraPalaceFarmersMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "elthamProducersMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "ordinals": [
      2,
      4
    ],
    "exclude": {
      "months": [
        12
      ],
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "royalArsenalProducersMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "ordinals": [
      2,
      4
    ],
    "exclude": {
      "months": [
        12
      ],
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "kidbrookeVillageMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "ordinal": 4,
    "exclude": {
      "months": [
        12
      ],
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "hamParadeMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "ordinal": 1,
    "exclude": {
      "months": [
        1
      ],
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "kewVillageMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "ordinal": 1,
    "exclude": {
      "months": [
        1
      ],
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "surbitonFarmersMarket",
    "days": {
      "6": {
        "opens": "09:00",
        "closes": "13:00"
      }
    },
    "ordinal": 3
  },
  {
    "eventId": "coventGardenAppleMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "1": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "10:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "10:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "coventGardenEastColonnadeMarket",
    "days": {
      "0": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "1": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "2": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "3": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "4": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "5": {
        "opens": "10:30",
        "closes": "19:00"
      },
      "6": {
        "opens": "10:30",
        "closes": "19:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "richmondDuckPondMarket",
    "days": {
      "0": {"variable": true},
      "6": {"variable": true}
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "islingtonSquareSaturdayMarket",
    "days": {
      "6": {
        "opens": "11:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "leadenhallStreetFoodLunch",
    "days": {
      "2": {
        "opens": "11:30",
        "closes": "14:30"
      },
      "3": {
        "opens": "11:30",
        "closes": "14:30"
      },
      "4": {
        "opens": "11:30",
        "closes": "14:30"
      }
    }
  },
  {
    "eventId": "fleaLondonHackneyBridge",
    "days": {
      "0": {
        "opens": "11:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "11:00",
        "closes": "17:00"
      }
    },
    "until": "2027-03-28"
  },
  {
    "eventId": "greenwichMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "1": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "2": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "3": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "4": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "5": {
        "opens": "10:00",
        "closes": "17:30"
      },
      "6": {
        "opens": "10:00",
        "closes": "17:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-04",
        "2027-01-11",
        "2027-01-18",
        "2027-01-25",
        "2027-02-01",
        "2027-02-08",
        "2027-12-25"
      ]
    }
  },
  {
    "eventId": "oldSpitalfieldsDailyMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "1": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "2": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "3": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "10:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "oldSpitalfieldsAntiquesMarket",
    "days": {
      "4": {
        "opens": "08:00",
        "closes": "17:00"
      }
    }
  },
  {
    "eventId": "oldSpitalfieldsVinylMarket",
    "days": {
      "5": {
        "opens": "10:00",
        "closes": "17:00"
      }
    },
    "ordinals": [
      1,
      3
    ],
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "petticoatLaneStreetFood",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "16:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "northEndRoadMarket",
    "days": {
      "1": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "2": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "3": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "4": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "08:00",
        "closes": "18:00"
      },
      "6": {
        "opens": "08:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "rathboneMarket",
    "days": {
      "2": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "maltbyStreetMarket",
    "from": "2027-01-09",
    "days": {
      "0": {
        "opens": "11:00",
        "closes": "16:00"
      },
      "6": {
        "opens": "10:30",
        "closes": "17:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "calthorpeFleaMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "ordinal": 3
  },
  {
    "eventId": "chingfordSaturdayMarket",
    "days": {
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "ordinal": 2
  },
  {
    "eventId": "westGreenMarket",
    "days": {
      "6": null
    },
    "ordinal": 1
  },
  {
    "eventId": "walthamstowSaturdaySocial",
    "days": {
      "6": {
        "opens": "11:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "southWoodfordMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00",
        "approximate": true
      }
    },
    "ordinal": 3
  },
  {
    "eventId": "wansteadMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      }
    },
    "ordinal": 1,
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ],
      "months": [
        9
      ]
    }
  },
  {
    "eventId": "ruislipDuckPondMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "ordinals": [
      1,
      3
    ],
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ],
      "months": [
        1
      ]
    }
  },
  {
    "eventId": "urbanMakersSpitalfields",
    "days": {
      "3": {
        "opens": "11:00",
        "closes": "17:00"
      }
    }
  },
  {
    "eventId": "portobelloRoadMarket",
    "days": {
      "5": {
        "opens": "08:30",
        "closes": "18:00",
        "approximate": true
      },
      "6": {
        "opens": "08:30",
        "closes": "18:00",
        "approximate": true
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "stepneyCityFarmFarmersMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "15:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "stokeNewingtonFarmersMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "14:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-02",
        "2027-12-25"
      ]
    }
  },
  {
    "eventId": "elephantPassageLatinAmericanMarket",
    "days": {
      "6": {
        "opens": "10:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "southHarrowIndoorMarket",
    "overrides": {"location": "Northolt Road, South Harrow, London (check entrance postcode)", "link": "https://www.visitlondon.com/things-to-do/place/607585-south-harrow-market"},
    "days": {
      "1": {
        "opens": "07:30",
        "closes": "19:30"
      },
      "2": {
        "opens": "07:30",
        "closes": "19:30"
      },
      "3": {
        "opens": "07:30",
        "closes": "19:30"
      },
      "4": {
        "opens": "07:30",
        "closes": "19:30"
      },
      "5": {
        "opens": "07:30",
        "closes": "19:30"
      },
      "6": {
        "opens": "07:30",
        "closes": "19:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "boroughMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "2": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "3": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "4": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "5": {
        "opens": "10:00",
        "closes": "17:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "17:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "actonGeneralMarket",
    "days": {
      "3": {
        "opens": "10:00",
        "closes": "16:30"
      },
      "4": {
        "opens": "10:00",
        "closes": "16:30"
      },
      "5": {
        "opens": "10:00",
        "closes": "16:30"
      },
      "6": {
        "opens": "10:00",
        "closes": "16:30"
      }
    },
    "from": "2027-01-27",
    "until": "2027-12-18"
  },
  {
    "eventId": "canopyMarket",
    "days": {
      "0": {
        "opens": "11:00",
        "closes": "18:00"
      },
      "5": {
        "opens": "12:00",
        "closes": "20:00"
      },
      "6": {
        "opens": "11:00",
        "closes": "18:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "canopyStreetFood",
    "days": {
      "3": {
        "opens": "12:00",
        "closes": "19:00"
      },
      "4": {
        "opens": "12:00",
        "closes": "20:00"
      }
    }
  },
  {
    "eventId": "sevenSistersMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "1": {
        "opens": "09:00",
        "closes": "20:00"
      },
      "2": {
        "opens": "09:00",
        "closes": "20:00"
      },
      "3": {
        "opens": "09:00",
        "closes": "20:00"
      },
      "4": {
        "opens": "09:00",
        "closes": "20:00"
      },
      "5": {
        "opens": "09:00",
        "closes": "20:00"
      },
      "6": {
        "opens": "09:00",
        "closes": "20:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-01-01",
        "2027-12-25",
        "2027-12-26",
        "2027-12-27",
        "2027-12-28"
      ]
    },
    "hoursByDate": {
      "2027-03-26": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "2027-03-29": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "2027-05-03": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "2027-05-31": {
        "opens": "10:00",
        "closes": "16:00"
      },
      "2027-08-30": {
        "opens": "10:00",
        "closes": "16:00"
      }
    }
  },
  {
    "eventId": "capitalCarbootSunday",
    "days": {
      "0": {
        "opens": "10:15",
        "closes": "14:30"
      }
    },
    "exclude": {
      "dates": [
        "2027-03-28",
        "2027-08-29"
      ]
    },
    "from": "2027-02-01",
    "until": "2027-11-30"
  } ,
  {
    "eventId": "duckPond",
    "ordinal": 1,
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "16:00"
      }
    }
  },
  {
    "eventId": "carBoot",
    "ordinal": 1,
    "days": {
      "0": {
        "opens": "06:30",
        "closes": "12:30"
      }
    },
    "from": "2027-02-07"
  },
  {
    "eventId": "antiques",
    "ordinal": 2,
    "days": {
      "0": {
        "opens": "09:00",
        "closes": "15:00"
      }
    }
  },
  {
    "eventId": "cheese",
    "ordinal": 3,
    "days": {
      "0": {
        "opens": "09:30",
        "closes": "15:00"
      }
    }
  },
  {
    "eventId": "foodSt",
    "ordinal": 4,
    "days": {
      "0": {
        "opens": "11:00",
        "closes": "16:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-12-26"
      ]
    }
  },
  {
    "eventId": "foodMarket",
    "days": {
      "0": {
        "opens": "10:00",
        "closes": "14:00"
      }
    },
    "exclude": {
      "dates": [
        "2027-03-28",
        "2027-12-26"
      ]
    }
  }
],
  monthlyEvents: [],
  weeklyEvents: []
};
