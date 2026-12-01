import { calendarData } from "../js/data/2027/calendar.js";
import { getEventsForDate } from "../js/core/eventEngine.js";
const editions = [
  [
    "frockMeChelsea",
    "2027-02-07",
    "Frock Me! Chelsea",
    "Chelsea Old Town Hall, King's Road, London SW3 5EE",
    "11:00–17:30",
    "https://frockmevintagefair.squarespace.com/fair-dates"
  ],
  [
    "frockMeChelsea",
    "2027-04-11",
    "Frock Me! Chelsea",
    "Chelsea Old Town Hall, King's Road, London SW3 5EE",
    "11:00–17:30",
    "https://frockmevintagefair.squarespace.com/fair-dates"
  ],
  [
    "frockMeChelsea",
    "2027-05-09",
    "Frock Me! Chelsea",
    "Chelsea Old Town Hall, King's Road, London SW3 5EE",
    "11:00–17:30",
    "https://frockmevintagefair.squarespace.com/fair-dates"
  ],
  [
    "frockMeKensington",
    "2027-03-14",
    "Frock Me! Kensington",
    "Kensington Town Hall, Hornton Street, London W8 7NX",
    "11:00–17:30",
    "https://frockmevintagefair.squarespace.com/fair-dates"
  ],
  [
    "frockMeVictoria",
    "2027-06-06",
    "Frock Me! Victoria",
    "Lindley Hall, Elverton Street, London SW1P 2PB",
    "11:00–17:30",
    "https://frockmevintagefair.squarespace.com/fair-dates"
  ],
  [
    "cardMarketLondon",
    "2027-02-21",
    "Card Market London",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "10:00–16:00 (standard entry from 10:30)",
    "https://cardmarketevents.com/event/london-3/"
  ],
  [
    "cardMarketLondon",
    "2027-10-31",
    "Card Market London",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "10:00–16:00 (standard entry from 10:30)",
    "https://cardmarketevents.com/event/london-4/"
  ],
  [
    "huggletsBearFest",
    "2027-02-28",
    "Hugglets Winter BearFest & BLYTHE & friends",
    "Kensington Town Hall, Hornton Street, London W8 7NX",
    "11:00–16:00",
    "https://hugglets.com/festivals/wbf27-2/"
  ],
  [
    "independentCeramicsPeckham",
    "2027-02-14",
    "Independent Ceramics Market",
    "Unit 8, Copeland Park, London SE15 3SN",
    "11:00–17:00",
    "https://independentceramicsmarket.com/"
  ],
  [
    "independentCeramicsPeckham",
    "2027-09-11",
    "Independent Ceramics Market",
    "Unit 8, Copeland Park, London SE15 3SN",
    "11:00–17:00",
    "https://independentceramicsmarket.com/"
  ],
  [
    "independentCeramicsPeckham",
    "2027-09-12",
    "Independent Ceramics Market",
    "Unit 8, Copeland Park, London SE15 3SN",
    "11:00–17:00",
    "https://independentceramicsmarket.com/"
  ],
  [
    "independentCeramicsPeckham",
    "2027-12-04",
    "Independent Ceramics Market",
    "Unit 8, Copeland Park, London SE15 3SN",
    "11:00–17:00",
    "https://independentceramicsmarket.com/"
  ],
  [
    "independentCeramicsPeckham",
    "2027-12-05",
    "Independent Ceramics Market",
    "Unit 8, Copeland Park, London SE15 3SN",
    "11:00–17:00",
    "https://independentceramicsmarket.com/"
  ]
];
const asDate = date => new Date(...date.split("-").map((n,i) => Number(n) - (i===1?1:0)));
describe("verified vintage and collectors programmes", () => {
  test.each(editions)("%s %s resolves source-supported details", (id,date,name,location,time,link) => {
    expect(calendarData.individualEvents.filter(e=>e.eventId===id&&e.date===date)).toHaveLength(1);
    const events=getEventsForDate(asDate(date),calendarData).filter(e=>e.name===name);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({name,location,time,link});
  });
  test("exact dates and no speculative recurrence",()=>{
    const ids=new Set(editions.map(e=>e[0]));
    expect(calendarData.individualEvents.filter(e=>ids.has(e.eventId)).map(e=>e.eventId+"|"+e.date).sort()).toEqual(editions.map(e=>e[0]+"|"+e[1]).sort());
    expect([...calendarData.monthlyEvents,...calendarData.weeklyEvents].some(e=>ids.has(e.eventId))).toBe(false);
  });
  test("held January sessions not added",()=>{
    expect(calendarData.individualEvents.some(e=>/ceilidh|elephantPassage|brentfordProject/i.test(e.eventId))).toBe(false);
  });
});
