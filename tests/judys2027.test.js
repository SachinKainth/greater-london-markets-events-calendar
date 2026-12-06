import { calendarData } from "../js/data/2027/calendar.js";
import { eventCatalog } from "../js/data/eventCatalog.js";
import { getEventsForDate } from "../js/core/eventEngine.js";

// Independent expected occurrence data transcribed from the verified operator edition records.
const editions = [
  [
    "judysMarylebone",
    "2027-01-16",
    "10:30–15:30 (early entry; general entry from 11:30)",
    "https://judysvintagefair.com/markets/judys-at-st-cyprians-2027-01-16-ed9201e3",
    "Judy's Marylebone Market"
  ],
  [
    "judysEastLondon",
    "2027-01-17",
    "11:00–15:30 (early entry; general entry from 12:00)",
    "https://judysvintagefair.com/markets/judys-east-london-2027-01-17-0ea68891",
    "Judy's East London Market"
  ],
  [
    "judysHampstead",
    "2027-01-23",
    "10:30–15:30 (advertised hours; check entry ticket times)",
    "https://judysvintagefair.com/markets/judys-at-st-judes-2027-01-23-aac2c037",
    "Judy's Hampstead Market"
  ],
  [
    "judysHydePark",
    "2027-01-29",
    "18:00–21:30 (early entry; general entry from 19:00)",
    "https://judysvintagefair.com/markets/judys-twilight-at-hyde-park-2027-01-29-27e58487",
    "Judy's Hyde Park Twilight Market"
  ],
  [
    "judysHydePark",
    "2027-01-30",
    "10:30–15:30",
    "https://judysvintagefair.com/markets/judys-at-hyde-park-2027-01-30-16f2a743",
    "Judy's Hyde Park Market"
  ],
  [
    "judysCrouchEnd",
    "2027-01-31",
    "10:30–15:30",
    "https://judysvintagefair.com/markets/judys-at-crouch-end-2027-01-31-b2e516c8",
    "Judy's Crouch End Market"
  ],
  [
    "judysBlackheath",
    "2027-02-13",
    "11:00–15:30 (early entry; general entry from 12:00)",
    "https://judysvintagefair.com/markets/judys-at-blackheath-2027-02-13-cf2127b0",
    "Judy's Blackheath Market"
  ],
  [
    "judysBattersea",
    "2027-02-14",
    "10:30–15:30 (advertised hours; check entry ticket times)",
    "https://judysvintagefair.com/markets/judys-at-battersea-art-centre-2027-02-14-a8dac6ec",
    "Judy's Battersea Market"
  ],
  [
    "judysChelsea",
    "2027-02-21",
    "11:00–16:00 (early entry; general entry from 12:00)",
    "https://judysvintagefair.com/markets/judys-at-chelsea-town-hall-2027-02-21-743193db",
    "Judy's Chelsea Market"
  ],
  [
    "judysWandsworth",
    "2027-02-28",
    "11:00–16:00 (advertised hours; check entry ticket times)",
    "https://judysvintagefair.com/markets/judys-at-le-gothique-2027-02-28-482fb346",
    "Judy's Wandsworth Market"
  ],
  [
    "judysRegentsPark",
    "2027-03-06",
    "10:30–16:00 (early entry; general entry from 11:30)",
    "https://judysvintagefair.com/markets/judys-at-regents-park-2027-03-06-ec3eda98",
    "Judy's Regent's Park Market"
  ],
  [
    "judysHydePark",
    "2027-03-20",
    "10:30–16:00 (advertised hours; check entry ticket times)",
    "https://judysvintagefair.com/markets/judys-hyde-park-market-2027-03-20-9acd52ae",
    "Judy's Hyde Park Market"
  ],
  [
    "judysCrouchEnd",
    "2027-04-11",
    "10:30–15:30",
    "https://judysvintagefair.com/markets/judys-crouch-end-market-2027-04-11-b2b1bf1a",
    "Judy's Crouch End Market"
  ],
  [
    "judysMarylebone",
    "2027-04-17",
    "10:30–15:30 (early entry; general entry from 11:30)",
    "https://judysvintagefair.com/markets/judys-marylebone-market-2027-04-17-e2995870",
    "Judy's Marylebone Market"
  ],
  [
    "judysHydePark",
    "2027-05-08",
    "10:30–16:00 (advertised hours; check entry ticket times)",
    "https://judysvintagefair.com/markets/judys-hyde-park-market-2027-05-08-d901dd44",
    "Judy's Hyde Park Market"
  ]
];

const localDate = key => new Date(...key.split("-").map((n, i) => Number(n) - (i === 1 ? 1 : 0)));

describe("verified Judy's 2027 market editions", () => {
  test.each(editions)("%s on %s resolves only the verified public edition", (id, date, time, link, name) => {
    const scheduled = calendarData.individualEvents.filter(e => e.eventId === id && e.date === date);
    expect(scheduled).toHaveLength(1);
    const resolved = getEventsForDate(localDate(date), calendarData).filter(e => e.name === name);
    expect(resolved).toHaveLength(1);
    expect(resolved[0]).toMatchObject({name, time, link, location: eventCatalog[id].location, category: "markets", class: "antiques"});
  });

  test("exact set of 15 dates across ten venue IDs, no inferred occurrences", () => {
    const ids = new Set(editions.map(e => e[0]));
    expect(ids.size).toBe(10);
    const actual = calendarData.individualEvents.filter(e => ids.has(e.eventId)).map(e => e.eventId + "|" + e.date).sort();
    expect(actual).toEqual(editions.map(e => e[0] + "|" + e[1]).sort());
    expect([...calendarData.monthlyEvents, ...calendarData.weeklyEvents].some(e => ids.has(e.eventId))).toBe(false);
    expect(getEventsForDate(localDate("2027-01-24"), calendarData).some(e => e.name.startsWith("Judy's"))).toBe(false);
  });
});
