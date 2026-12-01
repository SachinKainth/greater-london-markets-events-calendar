import { calendarData } from "../js/data/2027/calendar.js";
import { getEventsForDate } from "../js/core/eventEngine.js";

// Source-derived expected public occurrences, independent of production data.
const editions = [
  [
    "ealingRecordFair",
    "2027-02-13",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-03-13",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-04-24",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-05-15",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-06-12",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-07-24",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-08-21",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-09-18",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-10-30",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-11-20",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-12-11",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "ealingRecordFair",
    "2027-12-18",
    "Ealing Record Fair",
    "Christ the Saviour Parish Church, New Broadway, London W5 2XA",
    "10:00–17:00",
    "https://ealingrecordfair.com/",
    "fairs"
  ],
  [
    "londonCoinFair",
    "2027-02-06",
    "London Coin & Banknote Fair",
    "Novotel London West, 1 Shortlands, London W6 8DR",
    "10:00–15:00",
    "https://www.coinfairs.co.uk/events/london-coin-fair-2027-02-06/",
    "fairs"
  ],
  [
    "londonCoinFair",
    "2027-04-03",
    "London Coin & Banknote Fair",
    "Novotel London West, 1 Shortlands, London W6 8DR",
    "10:00–15:00",
    "https://www.coinfairs.co.uk/events/london-coin-fair-3-2027-04-03/",
    "fairs"
  ],
  [
    "londonCoinFair",
    "2027-06-05",
    "London Coin & Banknote Fair",
    "Novotel London West, 1 Shortlands, London W6 8DR",
    "10:00–15:00",
    "https://www.coinfairs.co.uk/london-coin-fair/",
    "fairs"
  ],
  [
    "londonCoinFair",
    "2027-09-04",
    "London Coin & Banknote Fair",
    "Novotel London West, 1 Shortlands, London W6 8DR",
    "10:00–15:00",
    "https://www.coinfairs.co.uk/events/london-show-2027-09-04/",
    "fairs"
  ],
  [
    "londonCoinFair",
    "2027-11-06",
    "London Coin & Banknote Fair",
    "Novotel London West, 1 Shortlands, London W6 8DR",
    "10:00–15:00",
    "https://www.coinfairs.co.uk/events/london-show-2-2027-11-06/",
    "fairs"
  ],
  [
    "londonComicMart",
    "2027-01-31",
    "London Comic Mart & London Pop & Collectibles Market",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "11:00–16:00",
    "https://londoncomicmart.co.uk/events/",
    "fairs"
  ],
  [
    "londonComicMart",
    "2027-03-21",
    "London Comic Mart & London Pop & Collectibles Market",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "11:00–16:00",
    "https://londoncomicmart.co.uk/events/",
    "fairs"
  ],
  [
    "londonComicMart",
    "2027-05-09",
    "London Comic Mart & London Pop & Collectibles Market",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "11:00–16:00",
    "https://londoncomicmart.co.uk/events/",
    "fairs"
  ],
  [
    "londonComicMart",
    "2027-06-20",
    "London Comic Mart & London Pop & Collectibles Market",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "11:00–16:00",
    "https://londoncomicmart.co.uk/events/",
    "fairs"
  ],
  [
    "londonComicMart",
    "2027-08-08",
    "London Comic Mart & London Pop & Collectibles Market",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "11:00–16:00",
    "https://londoncomicmart.co.uk/events/",
    "fairs"
  ],
  [
    "londonComicMart",
    "2027-10-24",
    "London Comic Mart & London Pop & Collectibles Market",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "11:00–16:00",
    "https://londoncomicmart.co.uk/events/",
    "fairs"
  ],
  [
    "londonComicMart",
    "2027-12-05",
    "London Comic Mart & London Pop & Collectibles Market",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "11:00–16:00",
    "https://londoncomicmart.co.uk/events/",
    "fairs"
  ],
  [
    "ageExchangeBookSale",
    "2027-01-09",
    "Age Exchange Monthly Book Sale",
    "Bakehouse, Age Exchange, 11 Blackheath Village, London SE3 9LA",
    null,
    "https://www.age-exchange.org.uk/hub-cafe/book-sales/",
    "markets"
  ],
  [
    "ageExchangeBookSale",
    "2027-02-06",
    "Age Exchange Monthly Book Sale",
    "Bakehouse, Age Exchange, 11 Blackheath Village, London SE3 9LA",
    null,
    "https://www.age-exchange.org.uk/hub-cafe/book-sales/",
    "markets"
  ],
  [
    "vipRecordRussellSquare",
    "2027-03-14",
    "VIP Record Fair Russell Square",
    "Royal National Hotel, 38–51 Bedford Way, London WC1H 0DG",
    "09:00–15:30 (general admission from 11:00)",
    "https://www.eventbrite.co.uk/e/big-new-record-fair-for-london-fast-track-tickets-tickets-1994794405766",
    "fairs"
  ]
];
const asDate = key => new Date(...key.split("-").map((n, i) => Number(n) - (i === 1 ? 1 : 0)));

describe("verified 2027 specialist fairs", () => {
  test.each(editions)("%s on %s renders the confirmed public details", (id, date, name, location, hours, link, category) => {
    expect(calendarData.individualEvents.filter(e => e.eventId === id && e.date === date)).toHaveLength(1);
    const events = getEventsForDate(asDate(date), calendarData).filter(e => e.name === name);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({name, location, link, category});
    if (hours === null) expect(events[0]).not.toHaveProperty("time");
    else expect(events[0].time).toBe(hours);
  });

  test("only the 27 supported occurrences are scheduled, without recurrence", () => {
    const ids = new Set(editions.map(e => e[0]));
    const actual = calendarData.individualEvents.filter(e => ids.has(e.eventId)).map(e => e.eventId + "|" + e.date).sort();
    expect(actual).toEqual(editions.map(e => e[0] + "|" + e[1]).sort());
    expect([...calendarData.monthlyEvents, ...calendarData.weeklyEvents].some(e => ids.has(e.eventId))).toBe(false);
  });

  test("held VIP editions do not appear", () => {
    const held = ["2027-01-30", "2027-04-10", "2027-04-18", "2027-09-04", "2027-10-10", "2027-11-27"];
    for (const date of held) expect(getEventsForDate(asDate(date), calendarData).some(e => e.name.startsWith("VIP Record Fair"))).toBe(false);
  });

  test("the shared Comic Mart and Pop Market ticket is represented only once per date", () => {
    const dates = editions.filter(e => e[0] === "londonComicMart").map(e => e[1]);
    expect(dates).toHaveLength(7);
    for (const date of dates) {
      const events = getEventsForDate(asDate(date), calendarData).filter(e => /London Comic Mart|London Pop & Collectibles Market/.test(e.name));
      expect(events).toHaveLength(1);
      expect(events[0].name).toBe("London Comic Mart & London Pop & Collectibles Market");
    }
  });
});
