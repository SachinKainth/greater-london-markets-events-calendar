import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = [
  {
    "name": "London Chinese New Year celebrations",
    "location": "Central London, Chinatown and West End (programme pending)",
    "sessions": [
      {
        "date": "2027-02-07"
      }
    ],
    "link": "https://lccauk.com/gb/?trk=public_post_main-feed-card-text",
    "category": "fairs"
  },
  {
    "name": "London Museum Docklands Lunar New Year festival",
    "location": "London Museum Docklands, No. 1 Warehouse, West India Quay, London E14 4AL",
    "sessions": [
      {
        "date": "2027-02-06",
        "time": "Various sessions; check programme"
      },
      {
        "date": "2027-02-07",
        "time": "Various sessions; check programme"
      }
    ],
    "link": "https://www.londonmuseum.org.uk/whats-on/lucky-charms-craft-activity/",
    "category": "fairs"
  },
  {
    "name": "London Gallery Weekend",
    "location": "Participating galleries across London",
    "sessions": [
      {
        "date": "2027-06-04",
        "time": "11:00–18:00"
      },
      {
        "date": "2027-06-05",
        "time": "11:00–18:00"
      },
      {
        "date": "2027-06-06",
        "time": "12:00–17:00"
      }
    ],
    "link": "https://londongalleryweekend.art/about/",
    "category": "art-markets"
  },
  {
    "name": "London Open Gardens",
    "location": "Participating gardens across 12 London boroughs",
    "sessions": [
      {
        "date": "2027-06-05"
      },
      {
        "date": "2027-06-06"
      }
    ],
    "link": "https://londongardenstrust.org/events/london-open-gardens/",
    "category": "fairs"
  },
  {
    "name": "Trooping the Colour",
    "location": "Horse Guards Parade, Whitehall, London",
    "sessions": [
      {
        "date": "2027-06-12"
      }
    ],
    "link": "https://www.army.mod.uk/events/trooping-the-colour/",
    "category": "fairs"
  },
  {
    "name": "Pride in London parade",
    "location": "Central London (2027 route pending)",
    "sessions": [
      {
        "date": "2027-07-03"
      }
    ],
    "link": "https://events.prideinlondon.org/parade2027/rta",
    "category": "fairs"
  },
  {
    "name": "Notting Hill Carnival",
    "location": "Notting Hill, West London",
    "sessions": [
      {
        "date": "2027-08-28",
        "name": "Notting Hill Carnival — Panorama",
        "location": "Emslie Horniman's Pleasance Park, London W10 3DH",
        "time": "16:00–00:00 (ticketed Panorama)",
        "link": "https://nhcarnival.org/saturday"
      },
      {
        "date": "2027-08-29",
        "time": "Various times (free family and children's day)",
        "link": "https://nhcarnival.org/sunday"
      },
      {
        "date": "2027-08-30",
        "time": "Various times (free adults' day)",
        "link": "https://nhcarnival.org/monday"
      }
    ],
    "link": "https://nhcarnival.org/carnival-info",
    "category": "fairs"
  },
  {
    "name": "Lord Mayor's Show",
    "location": "City of London (2027 route pending)",
    "sessions": [
      {
        "date": "2027-11-13"
      }
    ],
    "link": "https://news.cityoflondon.gov.uk/guide-for-participants-and-float-holders/",
    "category": "fairs"
  }
];
describe("major public events: announced dates, venues and scoped access", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced dates and details", ({name,location,sessions,link,category}) => {
    const actual=[];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const event of eventsOn(key).filter(e=>e.name===name||sessions.some(s=>s.name===e.name))) {
        const session=sessions.find(s=>s.date===key);
        expect(session).toBeDefined();
        expect(event).toMatchObject({name:session.name||name,location:session.location||location,link:session.link||link,category});
        expect(event).not.toHaveProperty("scheduleStatus");
        if(session.time===undefined) expect(event).not.toHaveProperty("time"); else expect(event.time).toBe(session.time);
        actual.push(key);
      }
    }
    expect(actual).toEqual(sessions.map(s=>s.date));
  });
  test("Panorama venue and ticketed admission differ from street carnival", () => {
    const sat=eventsOn("2027-08-28").find(e=>e.name==="Notting Hill Carnival — Panorama");
    const sun=eventsOn("2027-08-29").find(e=>e.name==="Notting Hill Carnival");
    expect(sat.location).toContain("Emslie");
    expect(sat.time).toContain("ticketed");
    expect(sun.time).toContain("free");
    expect(sun.location).not.toBe(sat.location);
  });
  test("Docklands festival and Chinatown celebration remain separate", () => {
    const names=eventsOn("2027-02-07").map(e=>e.name);
    expect(names).toContain("London Museum Docklands Lunar New Year festival");
    expect(names).toContain("London Chinese New Year celebrations");
  });
});
