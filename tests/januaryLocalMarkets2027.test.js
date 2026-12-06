import { calendarData } from "../js/data/2027/calendar.js";
import { getEventsForDate } from "../js/core/eventEngine.js";
const editions = [
  ["loanhoodBarkingClothesSwap","2027-01-09","LOANHOOD Barking & Dagenham Clothes Swap","11:30–15:30 (drop-off from 11:30; swap from 12:00)","Barking Learning Centre (Library), 2 Town Square, Barking IG11 7NB","https://www.eventbrite.co.uk/e/loanhood-barking-dagenham-clothes-swap-tickets-2005135255526?aff=ebdssbdestsearch"],
  [
    "goEastVintage",
    "2027-01-23",
    "Go East Vintage & Creatives Market",
    "14:00–19:00",
    "Eastway Baths, 80 Eastway, Hackney Wick, London E9 5JH",
    "https://www.goeast.uk/"
  ],
  [
    "myddletonRoadMarket",
    "2027-01-02",
    "Myddleton Road Market",
    "11:00–16:00",
    "Myddleton Road, Bowes Park, London",
    "https://www.myddletonroadmarket.co.uk/markets"
  ],
  [
    "myddletonRoadMarket",
    "2027-02-07",
    "Myddleton Road Market",
    "11:00–16:00",
    "Myddleton Road, Bowes Park, London",
    "https://www.myddletonroadmarket.co.uk/markets"
  ],
  [
    "myddletonRoadMarket",
    "2027-03-07",
    "Myddleton Road Market",
    "11:00–16:00",
    "Myddleton Road, Bowes Park, London",
    "https://www.myddletonroadmarket.co.uk/markets"
  ],
  [
    "myddletonRoadMarket",
    "2027-04-04",
    "Myddleton Road Market",
    "11:00–16:00",
    "Myddleton Road, Bowes Park, London",
    "https://www.myddletonroadmarket.co.uk/markets"
  ],
  [
    "myddletonRoadMarket",
    "2027-05-02",
    "Myddleton Road Market",
    "11:00–16:00",
    "Myddleton Road, Bowes Park, London",
    "https://www.myddletonroadmarket.co.uk/markets"
  ],
  [
    "saladDaysSampleSale",
    "2027-01-30",
    "Salad Days Small Business Sample Sale",
    "11:00–16:00",
    "Corner Corner, Canada Water, London SE16 7LL",
    "https://saladdaysmarket.co.uk/events-salad-days-market-south-london"
  ],
  [
    "saladDaysSampleSale",
    "2027-01-31",
    "Salad Days Small Business Sample Sale",
    "11:00–16:00",
    "Corner Corner, Canada Water, London SE16 7LL",
    "https://saladdaysmarket.co.uk/events-salad-days-market-south-london"
  ],
  [
    "ultimateSnowdropSale",
    "2027-01-30",
    "Ultimate Snowdrop Sale",
    "From 10:30",
    "Myddelton House Gardens, Bulls Cross, Enfield EN2 9HG",
    "https://www.visitleevalley.org.uk/post/love-winter26"
  ],
  [
    "littleChildrensMarketEnfield",
    "2027-01-23",
    "The Little Children's Market — Enfield Nearly New Sale",
    "10:30–12:00",
    "Enfield Grammar (Upper) School, Little Park Gardens, Enfield EN2 6PQ",
    "https://www.thelittlechildrensmarket.co.uk/events/enfield-baby-childrens-nearly-new-sale-jan27"
  ],
  [
    "oldMaryleboneWeddingShowcase",
    "2027-01-16",
    "New Year Wedding Showcase — Old Marylebone Town Hall",
    "11:00–15:00 (last arrival 14:30)",
    "Old Marylebone Town Hall, 97–113 Marylebone Road, London NW1 5PT",
    "https://www.eventbrite.co.uk/e/new-year-wedding-showcase-2027-the-old-marylebone-town-hall-tickets-2003706745815"
  ],
  [
    "hampsteadRegentsWeddingFair",
    "2027-01-31",
    "Hampstead and Regents Park Wedding Fair",
    "11:00–15:00",
    "London Marriott Hotel Regents Park, 128 King Henry's Road, London NW3 3ST",
    "https://www.eventbrite.co.uk/e/free-hampstead-and-regents-park-wedding-fair-sunday-31-january-2027-tickets-2003854922014"
  ]
];
const asDate = date => new Date(...date.split("-").map((n,i) => Number(n) - (i === 1 ? 1 : 0)));
describe("January local markets and showcases 2027", () => {
  test.each(editions)("%s on %s has its verified public details", (id,date,name,time,location,link) => {
    expect(calendarData.individualEvents.filter(e => e.eventId === id && e.date === date)).toHaveLength(1);
    const matches = getEventsForDate(asDate(date),calendarData).filter(e => e.name === name);
    expect(matches).toHaveLength(1);
    expect(matches[0]).toMatchObject({name,time,location,link});
  });
  test("January Saturday exception, no extrapolation, recovered swap only", () => {
    const ids = new Set(editions.map(e => e[0]));
    expect(calendarData.individualEvents.filter(e => ids.has(e.eventId)).map(e => e.eventId+"|"+e.date).sort()).toEqual(editions.map(e => e[0]+"|"+e[1]).sort());
    expect([...calendarData.monthlyEvents,...calendarData.weeklyEvents].some(e => ids.has(e.eventId))).toBe(false);
    expect(getEventsForDate(asDate("2027-01-03"),calendarData).some(e => e.name === "Myddleton Road Market")).toBe(false);
    expect(getEventsForDate(asDate("2027-01-09"),calendarData).filter(e => e.name.includes("LOANHOOD"))).toHaveLength(1);
    expect(getEventsForDate(asDate("2027-01-10"),calendarData).some(e => e.name.includes("LOANHOOD"))).toBe(false);
  });
});
