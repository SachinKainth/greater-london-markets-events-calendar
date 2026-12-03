import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = [
  {
    "name": "Crown & Greyhound Dulwich Boutique Wedding Fair",
    "location": "73 Dulwich Village, London SE21 7BJ",
    "sessions": [
      [
        "2027-03-21",
        "11:00–14:00"
      ]
    ],
    "link": "https://www.eventbrite.co.uk/e/crown-greyhound-dulwich-boutique-wedding-fair-tickets-2004356945580",
    "category": "fairs"
  },
  {
    "name": "DIY Art Market — Valentine's Edition",
    "location": "Unit 8, 133 Copeland Road, Copeland Park, Peckham SE15 3SN",
    "sessions": [
      [
        "2027-02-13",
        "11:00–17:00"
      ]
    ],
    "link": "https://www.eventbrite.co.uk/e/diy-art-market-valentines-edition-tickets-1997326648773",
    "category": "art-markets"
  },
  {
    "name": "Groundwork Flower Market",
    "location": "Dray Walk Gallery, Truman Brewery, Brick Lane, London E1 6QL",
    "sessions": [
      [
        "2027-02-13",
        "11:00–17:00"
      ],
      [
        "2027-02-14",
        "10:00–16:00"
      ]
    ],
    "link": "https://www.eventbrite.co.uk/e/groundwork-flower-market-tickets-2003593425872",
    "category": "markets"
  },
  {
    "name": "Independent Schools Show — Spring",
    "location": "RHS Lindley Hall, London SW1",
    "sessions": [
      [
        "2027-03-04",
        "09:15–15:30 (ticket schedule; homepage lists 10:00 opening)"
      ]
    ],
    "link": "https://schoolsshow.co.uk/tickets",
    "category": "fairs"
  },
  {
    "name": "LOANHOOD Newham Clothes Swap",
    "location": "East Ham Library, 328 Barking Road, London E6 2RT",
    "sessions": [
      [
        "2027-03-13",
        "11:30–15:30 (drop-off from 11:30; swap from 12:00)"
      ]
    ],
    "link": "https://www.eventbrite.co.uk/e/loanhood-newham-clothes-swap-tickets-2005553819462?aff=ebdssbcitybrowse",
    "category": "pop-ups"
  },
  {
    "name": "Venue 28 Boutique Wedding Fair",
    "location": "Venue 28, 28 Beckenham Road, Beckenham BR3 4LS",
    "sessions": [
      [
        "2027-03-14",
        "11:00–14:00"
      ]
    ],
    "link": "https://www.eventbrite.co.uk/e/wedding-fair-venue-28-beckenham-tickets-1993659286594?aff=ebdssbdestsearch",
    "category": "fairs"
  },
  {
    "name": "Tudor Barn Wedding Showcase Evening",
    "location": "Tudor Barn Eltham, London",
    "sessions": [
      [
        "2027-02-24",
        "18:00–21:00"
      ]
    ],
    "link": "https://www.tudorbarneltham.com/viewings",
    "category": "fairs"
  },
  {
    "name": "Wine Tribe Festival: African Wine Exhibition",
    "location": "The Africa Centre, 66 Great Suffolk Street, London SE1 0BL",
    "sessions": [
      [
        "2027-03-27",
        "12:00–18:00"
      ]
    ],
    "link": "https://www.eventbrite.co.uk/e/wine-tribe-festival-african-wine-exhibition-palm-wine-by-manya-etc-tickets-1993791254313?aff=ebdssbdestsearch",
    "category": "fairs"
  },
  {
    "name": "PARCHED — non-alcoholic drinks tasting",
    "location": "Mare Street Market, King's Cross, London",
    "sessions": [
      [
        "2027-09-29",
        "18:00–20:30 (consumer session)"
      ]
    ],
    "link": "https://www.parchedevent.com/",
    "category": "fairs"
  }
];
describe("independent events: verified sessions and source distinctions", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced dates and details", ({name,location,sessions,link,category}) => {
    const actual=[];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const event of eventsOn(key).filter(e=>e.name===name)) {
        expect(event).toMatchObject({name,location,link,category});
        expect(event).not.toHaveProperty("scheduleStatus");
        actual.push([key,event.time]);
      }
    }
    expect(actual).toEqual(sessions);
  });
  test("Groundwork daily hours are distinct", () => {
    const find=key=>eventsOn(key).find(e=>e.name==="Groundwork Flower Market");
    expect(find("2027-02-13").time).toBe("11:00–17:00");
    expect(find("2027-02-14").time).toBe("10:00–16:00");
  });
  test("do not equate drop-off and swapping start times or trade and public access", () => {
    expect(eventsOn("2027-03-13").find(e=>e.name==="LOANHOOD Newham Clothes Swap").time).toContain("swap from 12:00");
    expect(eventsOn("2027-09-29").find(e=>e.name.startsWith("PARCHED")).time).toBe("18:00–20:30 (consumer session)");
  });
});
