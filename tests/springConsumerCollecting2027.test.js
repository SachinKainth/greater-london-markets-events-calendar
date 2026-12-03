import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";

const expected = [
  {
    "name": "The Baby Show London",
    "location": "Excel London, Royal Victoria Dock, London E16 1XL",
    "link": "https://www.thebabyshow.co.uk/excel/visit/excel-faqs",
    "category": "fairs",
    "sessions": [
      {
        "date": "2027-03-05",
        "time": "09:30–17:00"
      },
      {
        "date": "2027-03-06",
        "time": "09:30–17:30"
      },
      {
        "date": "2027-03-07",
        "time": "09:30–17:00"
      },
      {
        "date": "2027-10-22",
        "time": "09:30–17:00",
        "location": "Olympia London, Hammersmith Road, London W14 8UX",
        "link": "https://www.thebabyshow.co.uk/olympia"
      },
      {
        "date": "2027-10-23",
        "time": "09:30–17:30",
        "location": "Olympia London, Hammersmith Road, London W14 8UX",
        "link": "https://www.thebabyshow.co.uk/olympia"
      },
      {
        "date": "2027-10-24",
        "time": "09:30–17:00",
        "location": "Olympia London, Hammersmith Road, London W14 8UX",
        "link": "https://www.thebabyshow.co.uk/olympia"
      }
    ]
  },
  {
    "name": "MOVE IT",
    "location": "Excel London, Royal Victoria Dock, London E16 1XL",
    "link": "https://www.excel.london/visitor/whats-on/move-it-2027",
    "category": "fairs",
    "sessions": [
      {
        "date": "2027-03-19",
        "time": "10:00–18:15"
      },
      {
        "date": "2027-03-20",
        "time": "10:00–18:15"
      },
      {
        "date": "2027-03-21",
        "time": "10:00–17:00"
      }
    ]
  },
  {
    "name": "The National Wedding Show",
    "location": "Excel London, Royal Victoria Dock, London E16 1XL",
    "link": "https://www.nationalweddingshow.co.uk/london-excel",
    "category": "fairs",
    "sessions": [
      {
        "date": "2027-04-10",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-04-11",
        "time": "10:00–16:00"
      }
    ]
  },
  {
    "name": "Grand Designs Live",
    "location": "Excel London, Royal Victoria Dock, London E16 1XL",
    "link": "https://www.granddesignslive.com/visit/opening-times",
    "category": "fairs",
    "sessions": [
      {
        "date": "2027-04-30",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-05-01",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-05-02",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-05-03",
        "time": "10:00–17:00"
      }
    ]
  },
  {
    "name": "Ideal Home Show",
    "location": "Olympia London, Hammersmith Road, London W14 8UX",
    "link": "https://www.idealhomeshow.co.uk/plan-visit/dates-times",
    "category": "fairs",
    "sessions": [
      {
        "date": "2027-04-02",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-04-03",
        "time": "10:00–18:00"
      },
      {
        "date": "2027-04-04",
        "time": "10:00–18:00"
      },
      {
        "date": "2027-04-05",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-04-06",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-04-07",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-04-08",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-04-09",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-04-10",
        "time": "10:00–18:00"
      },
      {
        "date": "2027-04-11",
        "time": "10:00–18:00"
      }
    ]
  },
  {
    "name": "The Photography & Video Show",
    "location": "Excel London, Royal Victoria Dock, London E16 1XL",
    "link": "https://www.photographyshow.com/faqs",
    "category": "fairs",
    "sessions": [
      {
        "date": "2027-03-13",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-03-14",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-03-15",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-03-16",
        "time": "10:00–17:00"
      }
    ]
  },
  {
    "name": "London Card Show XL",
    "location": "Excel London, Royal Victoria Dock, London E16 1XL",
    "link": "https://londoncardshow.co.uk/lcs-xl-info/",
    "category": "fairs",
    "sessions": [
      {
        "date": "2027-04-16"
      },
      {
        "date": "2027-04-17"
      },
      {
        "date": "2027-04-18"
      }
    ]
  },
  {
    "name": "London Gaming Market",
    "location": "Royal National Hotel, London",
    "link": "https://www.londongamingmarket.com/news/the-london-gaming-market-return-on-18th-april-2027/",
    "category": "markets",
    "sessions": [
      {
        "date": "2027-04-18",
        "time": "10:30–16:30 (staggered ticketed entry)"
      }
    ]
  }
];

describe("consumer and collecting shows: verified dates and opening hours", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced dates and details", ({name,location,link,category,sessions}) => {
    const actual = [];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const e of eventsOn(key).filter(e=>e.name===name)) {
        const session=sessions.find(s=>s.date===key);
        expect(session).toBeDefined();
        expect(e).toMatchObject({name,location:session.location||location,link:session.link||link,category});
        expect(e).not.toHaveProperty("scheduleStatus");
        if(session.time===undefined) expect(e).not.toHaveProperty("time");
        else expect(e.time).toBe(session.time);
        actual.push(key);
      }
    }
    expect(actual).toEqual(sessions.map(s=>s.date));
  });
  test("Baby Show venue and visitor link differ between London editions", () => {
    const find=key=>eventsOn(key).find(e=>e.name==="The Baby Show London");
    expect(find("2027-03-06").location).toContain("Excel");
    expect(find("2027-10-23").location).toContain("Olympia");
    expect(find("2027-03-06").link).not.toBe(find("2027-10-23").link);
  });
  test("London Gaming Market early opening is not unrestricted admission", () => {
    expect(eventsOn("2027-04-18").find(e=>e.name==="London Gaming Market").time).toBe("10:30–16:30 (staggered ticketed entry)");
  });
  test("no duplicate Ideal Home sub-programme", () => {
    expect(eventsOn("2027-04-03").filter(e=>e.name==="Ideal Home Show")).toHaveLength(1);
    expect(eventsOn("2027-04-03").some(e=>e.name==="Eat & Drink Festival")).toBe(false);
  });
});
