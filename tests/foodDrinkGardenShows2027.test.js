import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = [
  {
    "name": "RHS Chelsea Flower Show",
    "location": "Royal Hospital Chelsea, Royal Hospital Road, London SW3 4SR",
    "sessions": [
      {
        "date": "2027-05-18",
        "time": "08:00–20:00 (RHS members' days)"
      },
      {
        "date": "2027-05-19",
        "time": "08:00–20:00 (RHS members' days)"
      },
      {
        "date": "2027-05-20",
        "time": "08:00–20:00"
      },
      {
        "date": "2027-05-21",
        "time": "08:00–20:00; Chelsea Late 17:30–22:00 (separate session)"
      },
      {
        "date": "2027-05-22",
        "time": "08:00–17:30"
      }
    ],
    "link": "https://www.rhs.org.uk/shows-events/rhs-chelsea-flower-show/plan-your-visit"
  },
  {
    "name": "Hampton Court Palace Food Festival",
    "location": "Hampton Court Palace, East Molesey, Greater London",
    "sessions": [
      {
        "date": "2027-08-28",
        "time": "10:00–18:00"
      },
      {
        "date": "2027-08-29",
        "time": "10:00–18:00"
      },
      {
        "date": "2027-08-30",
        "time": "10:00–18:00"
      }
    ],
    "link": "https://www.hrp.org.uk/hampton-court-palace/whats-on/?types=2551"
  },
  {
    "name": "Hampton Court Palace Festive Fayre",
    "location": "Hampton Court Palace, East Molesey, Greater London",
    "sessions": [
      {
        "date": "2027-12-03"
      },
      {
        "date": "2027-12-04"
      },
      {
        "date": "2027-12-05"
      },
      {
        "date": "2027-12-10"
      },
      {
        "date": "2027-12-11"
      },
      {
        "date": "2027-12-12"
      }
    ],
    "link": "https://www.hrp.org.uk/travel-trade/fanfare-newsletter/"
  },
  {
    "name": "London Vegan Festival (Kingston)",
    "location": "Tolworth Recreation Centre, Fullers Way North, Surbiton KT6 7LQ",
    "sessions": [
      {
        "date": "2027-09-18",
        "time": "10:30–16:30"
      }
    ],
    "link": "https://www.veganeventsuk.co.uk/cus-events/london-vegan-festival-kingston"
  },
  {
    "name": "London Vegan Festival (Walthamstow)",
    "location": "Big Penny Social, 1 Priestley Way, London E17 6AL",
    "sessions": [
      {
        "date": "2027-04-04",
        "time": "12:00–18:00"
      }
    ],
    "link": "https://www.veganeventsuk.co.uk/cus-events/london-vegan-festival-walthemstow"
  },
  {
    "name": "Dulwich Beer & Cider Festival",
    "location": "Dulwich Hamlet FC, Champion Hill Stadium, East Dulwich, London",
    "sessions": [
      {
        "date": "2027-05-27",
        "time": "12:00–22:30"
      },
      {
        "date": "2027-05-28",
        "time": "12:00–22:30"
      },
      {
        "date": "2027-05-29",
        "time": "12:00–22:30 (may close earlier if stock runs out)"
      }
    ],
    "link": "https://camra.org.uk/event/4th-dulwich-beer-cider-festival-84284"
  },
  {
    "name": "Free From Festival London",
    "location": "Woolwich Works, Woolwich, London",
    "sessions": [
      {
        "date": "2027-05-29"
      },
      {
        "date": "2027-05-30"
      }
    ],
    "link": "https://www.freefromfestival.co.uk/"
  },
  {
    "name": "Welcome to Whisky",
    "location": "Glaziers Hall, London Bridge, London",
    "sessions": [
      {
        "date": "2027-02-26",
        "time": "17:30–21:30"
      },
      {
        "date": "2027-02-27",
        "time": "12:00–17:00"
      }
    ],
    "link": "https://www.thewhiskyexchange.com/about/events"
  },
  {
    "name": "The Whisky Exchange Whisky Show",
    "location": "Old Billingsgate, 1 Old Billingsgate Walk, London EC3R 6DX",
    "sessions": [
      {
        "date": "2027-10-01",
        "time": "16:00–21:00"
      },
      {
        "date": "2027-10-02",
        "time": "11:30–18:00"
      },
      {
        "date": "2027-10-03",
        "time": "11:30–17:30"
      }
    ],
    "link": "https://whiskyshow.com/london/about-the-show/"
  }
];
describe("food, drink and garden shows: announced dates and admission distinctions", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced dates and details", ({name,location,sessions,link}) => {
    const actual=[];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const event of eventsOn(key).filter(e=>e.name===name)) {
        const session=sessions.find(s=>s.date===key);
        expect(session).toBeDefined();
        expect(event).toMatchObject({name,location,link,category:"fairs"});
        expect(event).not.toHaveProperty("scheduleStatus");
        if(session.time===undefined) expect(event).not.toHaveProperty("time"); else expect(event.time).toBe(session.time);
        actual.push(key);
      }
    }
    expect(actual).toEqual(sessions.map(s=>s.date));
  });
  test("Chelsea member days and late session not confused with general access", () => {
    const find=key=>eventsOn(key).find(e=>e.name==="RHS Chelsea Flower Show");
    expect(find("2027-05-18").time).toContain("members");
    expect(find("2027-05-20").time).not.toContain("members");
    expect(find("2027-05-21").time).toContain("separate session");
    expect(find("2027-05-22").time).toBe("08:00–17:30");
    expect(find("2027-05-17")).toBeUndefined();
  });
  test("Hampton Court festive fayre does not span intervening weekdays or copy hours", () => {
    const find=key=>eventsOn(key).find(e=>e.name==="Hampton Court Palace Festive Fayre");
    expect(find("2027-12-04")).not.toHaveProperty("time");
    expect(find("2027-12-07")).toBeUndefined();
    expect(find("2027-12-11")).toBeDefined();
  });
});
