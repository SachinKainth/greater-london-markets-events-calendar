import { calendarData } from "../js/data/2027/calendar.js";
import { getEventsForDate } from "../js/core/eventEngine.js";
const cases = [
  [
    "adventureTravelShow",
    "2027-01-09",
    "Adventure Travel Show & Gravel and Adventure Bike Expo",
    "Business Design Centre, 52 Upper Street, London N1 0QH",
    "09:30–17:30",
    "https://www.adventureshow.com/whenandwhere",
    "fairs"
  ],
  [
    "adventureTravelShow",
    "2027-01-10",
    "Adventure Travel Show & Gravel and Adventure Bike Expo",
    "Business Design Centre, 52 Upper Street, London N1 0QH",
    "09:30–16:00",
    "https://www.adventureshow.com/whenandwhere",
    "fairs"
  ],
  [
    "destinationsTravelShow",
    "2027-01-28",
    "Destinations: The Holiday & Travel Show",
    "Olympia, Olympia Way, London W14 8UX (Grand Hall entrance)",
    "10:00–17:30",
    "https://www.destinationsshow.com/london/visiting/plan-visit",
    "fairs"
  ],
  [
    "destinationsTravelShow",
    "2027-01-29",
    "Destinations: The Holiday & Travel Show",
    "Olympia, Olympia Way, London W14 8UX (Grand Hall entrance)",
    "10:00–17:30",
    "https://www.destinationsshow.com/london/visiting/plan-visit",
    "fairs"
  ],
  [
    "destinationsTravelShow",
    "2027-01-30",
    "Destinations: The Holiday & Travel Show",
    "Olympia, Olympia Way, London W14 8UX (Grand Hall entrance)",
    "10:00–17:30",
    "https://www.destinationsshow.com/london/visiting/plan-visit",
    "fairs"
  ],
  [
    "destinationsTravelShow",
    "2027-01-31",
    "Destinations: The Holiday & Travel Show",
    "Olympia, Olympia Way, London W14 8UX (Grand Hall entrance)",
    "10:00–17:30",
    "https://www.destinationsshow.com/london/visiting/plan-visit",
    "fairs"
  ],
  [
    "freshArtFair",
    "2027-01-29",
    "Fresh: Art Fair Alexandra Palace",
    "West Hall, Alexandra Palace, Alexandra Palace Way, London N22 7AY",
    "11:00–19:00",
    "https://www.freshartfair.net/fairs/fresh-art-fair-alexandra-palace/",
    "art-markets"
  ],
  [
    "freshArtFair",
    "2027-01-30",
    "Fresh: Art Fair Alexandra Palace",
    "West Hall, Alexandra Palace, Alexandra Palace Way, London N22 7AY",
    "11:00–18:00",
    "https://www.freshartfair.net/fairs/fresh-art-fair-alexandra-palace/",
    "art-markets"
  ],
  [
    "freshArtFair",
    "2027-01-31",
    "Fresh: Art Fair Alexandra Palace",
    "West Hall, Alexandra Palace, Alexandra Palace Way, London N22 7AY",
    "11:00–17:00",
    "https://www.freshartfair.net/fairs/fresh-art-fair-alexandra-palace/",
    "art-markets"
  ],
  [
    "londonFilmFair",
    "2027-01-24",
    "London Film Fair",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "08:00–16:00 (standard entry from 10:00)",
    "https://londonfilmconvention.co.uk/event/january-2027/",
    "fairs"
  ],
  [
    "londonFilmFair",
    "2027-04-04",
    "London Film Fair",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "08:00–16:00 (standard entry from 10:00)",
    "https://londonfilmconvention.co.uk/event/april-2027/",
    "fairs"
  ],
  [
    "londonFilmFair",
    "2027-06-06",
    "London Film Fair",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "08:00–16:00 (standard entry from 10:00)",
    "https://londonfilmconvention.co.uk/event/june-2027/",
    "fairs"
  ],
  [
    "londonFilmFair",
    "2027-09-05",
    "London Film Fair",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "08:00–16:00 (standard entry from 10:00)",
    "https://londonfilmconvention.co.uk/event/september-2027/",
    "fairs"
  ],
  [
    "londonFilmFair",
    "2027-11-07",
    "London Film Fair",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "08:00–16:00 (standard entry from 10:00)",
    "https://londonfilmconvention.co.uk/event/november-2027/",
    "fairs"
  ],
  [
    "megaConLiveLondon",
    "2027-01-23",
    "MegaCon Live London",
    "ExCeL London, Royal Victoria Dock, 1 Western Gateway, London E16 1XL",
    "09:00–18:00 (standard entry from 11:00)",
    "https://megaconlive.com/london/tickets/",
    "fairs"
  ],
  [
    "megaConLiveLondon",
    "2027-01-24",
    "MegaCon Live London",
    "ExCeL London, Royal Victoria Dock, 1 Western Gateway, London E16 1XL",
    "10:00–17:00 (standard entry from 11:00)",
    "https://megaconlive.com/london/tickets/",
    "fairs"
  ],
  [
    "thamesmeadModelRailway",
    "2027-01-30",
    "Thamesmead Model Railway Exhibition",
    "Harris Garrard Academy, Yarnton Way, Thamesmead, Erith DA18 4DW",
    "10:00–17:00",
    "https://www.erithmrs.co.uk/view_exhibition.php?id=23",
    "exhibitions"
  ],
  [
    "thamesmeadModelRailway",
    "2027-01-31",
    "Thamesmead Model Railway Exhibition",
    "Harris Garrard Academy, Yarnton Way, Thamesmead, Erith DA18 4DW",
    "10:00–16:00",
    "https://www.erithmrs.co.uk/view_exhibition.php?id=23",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-19",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-20",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-21",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-22",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-23",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-24",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-25",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-26",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-27",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-28",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-29",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ],
  [
    "canaryWharfWinterLights",
    "2027-01-30",
    "Canary Wharf Winter Lights",
    "Canary Wharf estate, London",
    null,
    "https://cwg.com/press-release/canary-wharfs-winter-lights-festival-announces-dates-for-2027-and-theme-reimagine-8-10-26/",
    "exhibitions"
  ]
];
const localDate = date => new Date(...date.split("-").map((n,i) => Number(n) - (i === 1 ? 1 : 0)));
describe("verified January exhibitions and shows 2027", () => {
  test.each(cases)("%s %s matches its source-derived public occurrence", (id,date,name,location,time,link,category) => {
    expect(calendarData.individualEvents.filter(e => e.eventId === id && e.date === date)).toHaveLength(1);
    const events = getEventsForDate(localDate(date),calendarData).filter(e => e.name === name);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({name,location,link,category});
    if (time === null) expect(events[0]).not.toHaveProperty("time");
    else expect(events[0].time).toBe(time);
  });
  test("exact dates, no extrapolated recurrence", () => {
    const ids = new Set(cases.map(x => x[0]));
    expect(ids.size).toBe(7);
    expect(calendarData.individualEvents.filter(e => ids.has(e.eventId)).map(e => e.eventId+"|"+e.date).sort()).toEqual(cases.map(x => x[0]+"|"+x[1]).sort());
    expect([...calendarData.weeklyEvents,...calendarData.monthlyEvents].some(e => ids.has(e.eventId))).toBe(false);
  });
  test("private view and dates outside announced festival range excluded", () => {
    expect(getEventsForDate(localDate("2027-01-28"),calendarData).some(e => e.name.startsWith("Fresh: Art Fair"))).toBe(false);
    for (const date of ["2027-01-18","2027-01-31"]) expect(getEventsForDate(localDate(date),calendarData).some(e => e.name === "Canary Wharf Winter Lights")).toBe(false);
  });
});
