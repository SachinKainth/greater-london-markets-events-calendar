import { calendarData } from "../js/data/2027/calendar.js";
import { getEventsForDate } from "../js/core/eventEngine.js";
const editions = [
  [
    "hackneyFlea",
    "2027-01-09",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-01-10",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-02-13",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-02-14",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-03-13",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-03-14",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-04-03",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-04-04",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-05-08",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-05-09",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-06-12",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-06-13",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-07-10",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-07-11",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-08-28",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-08-29",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-09-11",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-09-12",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-10-16",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-10-17",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-11-27",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hackneyFlea",
    "2027-11-28",
    "Hackney Flea Market",
    "Abney Hall, 73a Stoke Newington Church Street, London N16 0AS",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "bigSouthLondonFlea",
    "2027-01-16",
    "Big South London Flea",
    "Unit 8, Copeland Park, 133 Copeland Road, London SE15 3SN",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "bigSouthLondonFlea",
    "2027-04-10",
    "Big South London Flea",
    "Unit 8, Copeland Park, 133 Copeland Road, London SE15 3SN",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "bigSouthLondonFlea",
    "2027-10-23",
    "Big South London Flea",
    "Unit 8, Copeland Park, 133 Copeland Road, London SE15 3SN",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "peckhamSalvageYard",
    "2027-01-17",
    "Peckham Salvage Yard",
    "Unit 8, Copeland Park, 133 Copeland Road, London SE15 3SN",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "peckhamSalvageYard",
    "2027-04-11",
    "Peckham Salvage Yard",
    "Unit 8, Copeland Park, 133 Copeland Road, London SE15 3SN",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "peckhamSalvageYard",
    "2027-10-24",
    "Peckham Salvage Yard",
    "Unit 8, Copeland Park, 133 Copeland Road, London SE15 3SN",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "drumshedsFlea",
    "2027-06-06",
    "Drumsheds Flea",
    "Drumsheds, 6 Glover Drive, London N18 3HF",
    "10:00–16:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "drumshedsFlea",
    "2027-09-26",
    "Drumsheds Flea",
    "Drumsheds, 6 Glover Drive, London N18 3HF",
    "10:00–16:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "underFlyoverFlea",
    "2027-05-01",
    "Under the Flyover Flea",
    "Hammersmith Flyover, London W6 9PJ",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "underFlyoverFlea",
    "2027-06-19",
    "Under the Flyover Flea",
    "Hammersmith Flyover, London W6 9PJ",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "underFlyoverFlea",
    "2027-08-07",
    "Under the Flyover Flea",
    "Hammersmith Flyover, London W6 9PJ",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "underFlyoverFlea",
    "2027-09-18",
    "Under the Flyover Flea",
    "Hammersmith Flyover, London W6 9PJ",
    "10:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "walthamstowFlea",
    "2027-07-18",
    "Walthamstow Flea Market",
    "Big Penny Social, 1 Priestley Way, London E17 6AL",
    "11:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "walthamstowFlea",
    "2027-10-03",
    "Walthamstow Flea Market",
    "Big Penny Social, 1 Priestley Way, London E17 6AL",
    "11:00–17:00",
    "https://hackneyfleamarket.com/",
    "markets"
  ],
  [
    "hydeParkWinterWonderland",
    "2027-01-01",
    "Hyde Park Winter Wonderland",
    "Hyde Park, London",
    "11:00–22:00",
    "https://hydeparkwinterwonderland.com/tickets-guide/",
    "fairs"
  ],
  [
    "hydeParkWinterWonderland",
    "2027-01-02",
    "Hyde Park Winter Wonderland",
    "Hyde Park, London",
    "10:00–22:00",
    "https://hydeparkwinterwonderland.com/tickets-guide/",
    "fairs"
  ],
  [
    "hydeParkWinterWonderland",
    "2027-01-03",
    "Hyde Park Winter Wonderland",
    "Hyde Park, London",
    "10:00–22:00",
    "https://hydeparkwinterwonderland.com/tickets-guide/",
    "fairs"
  ],
  [
    "kingsCrossWinterMarket",
    "2027-01-02",
    "King's Cross Winter Market",
    "Granary Square, King's Cross, London",
    "11:00–22:00",
    "https://www.kingscross.co.uk/event/kings-cross-winter-market",
    "markets"
  ],
  [
    "kingsCrossWinterMarket",
    "2027-01-03",
    "King's Cross Winter Market",
    "Granary Square, King's Cross, London",
    "11:00–22:00",
    "https://www.kingscross.co.uk/event/kings-cross-winter-market",
    "markets"
  ],
  [
    "kingstonChristmasMarket",
    "2027-01-01",
    "Kingston Christmas Market",
    "Ancient Market Place, Kingston upon Thames KT1 1JS",
    "10:00–20:00 (gift stalls; food and bar hours vary)",
    "https://kingstonuponthames.info/christmas",
    "markets"
  ],
  [
    "kingstonChristmasMarket",
    "2027-01-02",
    "Kingston Christmas Market",
    "Ancient Market Place, Kingston upon Thames KT1 1JS",
    "10:00–20:00 (gift stalls; food and bar hours vary)",
    "https://kingstonuponthames.info/christmas",
    "markets"
  ],
  [
    "kingstonChristmasMarket",
    "2027-01-03",
    "Kingston Christmas Market",
    "Ancient Market Place, Kingston upon Thames KT1 1JS",
    "10:00–18:00 (gift stalls; food and bar hours vary)",
    "https://kingstonuponthames.info/christmas",
    "markets"
  ],
  [
    "leicesterSquareChristmasMarket",
    "2027-01-01",
    "Leicester Square Christmas Market & Skate Leicester Square",
    "Leicester Square, London",
    null,
    "https://skateleicestersquare.co.uk/",
    "markets"
  ],
  [
    "leicesterSquareChristmasMarket",
    "2027-01-02",
    "Leicester Square Christmas Market & Skate Leicester Square",
    "Leicester Square, London",
    null,
    "https://skateleicestersquare.co.uk/",
    "markets"
  ],
  [
    "leicesterSquareChristmasMarket",
    "2027-01-03",
    "Leicester Square Christmas Market & Skate Leicester Square",
    "Leicester Square, London",
    null,
    "https://skateleicestersquare.co.uk/",
    "markets"
  ],
  [
    "trafalgarChristmasMarket",
    "2027-01-01",
    "Christmas in Trafalgar Square",
    "Trafalgar Square, London",
    null,
    "https://underbelly.co.uk/events/christmas-in-trafalgar-square/",
    "markets"
  ],
  [
    "trafalgarChristmasMarket",
    "2027-01-02",
    "Christmas in Trafalgar Square",
    "Trafalgar Square, London",
    null,
    "https://underbelly.co.uk/events/christmas-in-trafalgar-square/",
    "markets"
  ],
  [
    "trafalgarChristmasMarket",
    "2027-01-03",
    "Christmas in Trafalgar Square",
    "Trafalgar Square, London",
    null,
    "https://underbelly.co.uk/events/christmas-in-trafalgar-square/",
    "markets"
  ],
  [
    "winterByRiver",
    "2027-01-01",
    "Winter by the River",
    "London Bridge City, riverside, London SE1",
    "11:00–22:00",
    "https://www.londonbridgecity.co.uk/events/2026/november/winter-by-the-river-2026",
    "markets"
  ],
  [
    "winterByRiver",
    "2027-01-02",
    "Winter by the River",
    "London Bridge City, riverside, London SE1",
    "11:00–22:00",
    "https://www.londonbridgecity.co.uk/events/2026/november/winter-by-the-river-2026",
    "markets"
  ],
  [
    "winterByRiver",
    "2027-01-03",
    "Winter by the River",
    "London Bridge City, riverside, London SE1",
    "11:00–17:00",
    "https://www.londonbridgecity.co.uk/events/2026/november/winter-by-the-river-2026",
    "markets"
  ],
  [
    "southbankWinterMarket",
    "2027-01-02",
    "Southbank Centre Winter Market",
    "Queen's Walk under Hungerford Bridge, London SE1",
    "11:00–22:00",
    "https://www.southbankcentre.co.uk/activity/winter-market/?eventId=925047",
    "markets"
  ],
  [
    "southbankWinterLight",
    "2027-01-01",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "southbankWinterLight",
    "2027-01-02",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "southbankWinterLight",
    "2027-01-03",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "southbankWinterLight",
    "2027-01-04",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "southbankWinterLight",
    "2027-01-05",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "southbankWinterLight",
    "2027-01-06",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "southbankWinterLight",
    "2027-01-07",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "southbankWinterLight",
    "2027-01-08",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "southbankWinterLight",
    "2027-01-09",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "southbankWinterLight",
    "2027-01-10",
    "Southbank Centre Winter Light",
    "Riverside Terrace, Southbank Centre, London SE1 8XX",
    null,
    "https://www.southbankcentre.co.uk/whats-on/winter-light/",
    "exhibitions"
  ],
  [
    "asianaBridalShow",
    "2027-01-31",
    "Tilda Asiana Bridal Show London",
    "The Savoy, Strand, London WC2R 0BP",
    "10:00–19:00",
    "https://asianabridalshow.co.uk/",
    "fairs"
  ],
  [
    "londonParade",
    "2027-01-01",
    "London New Year's Day Parade",
    "Central London, Westminster",
    "From 13:00",
    "https://www.visitlondon.com/things-to-do/event/42844535-new-year-s-day-in-london",
    "fairs"
  ]
];
const localDate = date => new Date(...date.split("-").map((n,i) => Number(n) - (i === 1 ? 1 : 0)));
describe("verified flea and winter programmes 2027", () => {
  test.each(editions)("%s %s matches saved public facts", (id,date,name,location,time,link,category) => {
    expect(calendarData.individualEvents.filter(e => e.eventId === id && e.date === date)).toHaveLength(1);
    const events = getEventsForDate(localDate(date),calendarData).filter(e => e.name === name);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({name,location,link,category});
    if (time === null) expect(events[0]).not.toHaveProperty("time");
    else expect(events[0].time).toBe(time);
  });
  test("exact dates and no inferred recurrence", () => {
    const ids = new Set(editions.map(e=>e[0]));
    expect(calendarData.individualEvents.filter(e=>ids.has(e.eventId)).map(e=>e.eventId+"|"+e.date).sort()).toEqual(editions.map(e=>e[0]+"|"+e[1]).sort());
    expect([...calendarData.monthlyEvents,...calendarData.weeklyEvents].some(e=>ids.has(e.eventId))).toBe(false);
  });
  test("holiday closures and unresolved overlapping dates excluded", () => {
    for (const date of ["2027-01-01","2027-01-03"]) expect(getEventsForDate(localDate(date),calendarData).some(e=>e.name==="Southbank Centre Winter Market")).toBe(false);
    const first = getEventsForDate(localDate("2027-01-01"),calendarData);
    expect(first.some(e=>e.name==="King's Cross Winter Market")).toBe(false);
    expect(getEventsForDate(localDate("2027-01-16"),calendarData).some(e=>e.name==="Peckham Salvage Yard")).toBe(false);
    for (const date of ["2027-03-07"]) expect(getEventsForDate(localDate(date),calendarData).some(e=>e.name.includes("Giant London Flea"))).toBe(false);
  });
});
