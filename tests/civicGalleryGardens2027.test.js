import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = [
  {
    "name": "London Chinese New Year celebrations",
    "location": "Central London, Chinatown and West End (check 2027 programme)",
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
        "time": "Various sessions (some advance booking required)"
      },
      {
        "date": "2027-02-07",
        "time": "Various sessions (some advance booking required)"
      }
    ],
    "link": "https://www.londonmuseum.org.uk/whats-on/lunar-new-year/",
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
    "location": "Participating gardens across London (check individual opening times)",
    "sessions": [
      {
        "date": "2027-06-05",
        "time": "Individual garden opening times to be announced"
      },
      {
        "date": "2027-06-06",
        "time": "Individual garden opening times to be announced"
      }
    ],
    "link": "https://londongardenstrust.org/events/london-open-gardens/",
    "category": "fairs"
  },
  {
    "name": "Notting Hill Carnival",
    "location": "Notting Hill, London (street celebrations)",
    "sessions": [
      {
        "date": "2027-08-28",
        "time": "16:00–midnight (ticketed Panorama)",
        "location": "Emslie Horniman's Pleasance Park, London W10 3DH",
        "link": "https://nhcarnival.org/saturday"
      },
      {
        "date": "2027-08-29",
        "time": "Family day (free; individual programme times vary)",
        "link": "https://nhcarnival.org/sunday"
      },
      {
        "date": "2027-08-30",
        "time": "Adults' day (free; individual programme times vary)",
        "link": "https://nhcarnival.org/monday"
      }
    ],
    "link": "https://nhcarnival.org/carnival-info",
    "category": "fairs"
  },
  {
    "name": "Trooping the Colour",
    "location": "Horse Guards Parade, Whitehall, London",
    "sessions": [
      {
        "date": "2027-06-12",
        "time": "Check spectator access and ballot details"
      }
    ],
    "link": "https://www.army.mod.uk/events/trooping-the-colour/",
    "category": "fairs"
  },
  {
    "name": "Lord Mayor's Show",
    "location": "City of London (2027 route to be confirmed)",
    "sessions": [
      {
        "date": "2027-11-13"
      }
    ],
    "link": "https://news.cityoflondon.gov.uk/guide-for-participants-and-float-holders/",
    "category": "fairs"
  },
  {
    "name": "Pride in London parade",
    "location": "Central London (2027 route to be confirmed)",
    "sessions": [
      {
        "date": "2027-07-03"
      }
    ],
    "link": "https://events.prideinlondon.org/parade2027/rta",
    "category": "fairs"
  }
];
describe("civic celebrations and open weekends: confirmed dates and access", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced dates and details", ({name,location,sessions,link,category}) => {
    const actual=[];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const event of eventsOn(key).filter(e=>e.name===name)) {
        const session=sessions.find(s=>s.date===key);
        expect(session).toBeDefined();
        expect(event).toMatchObject({name,location:session.location||location,link:session.link||link,category});
        expect(event).not.toHaveProperty("scheduleStatus");
        if(session.time===undefined) expect(event).not.toHaveProperty("time"); else expect(event.time).toBe(session.time);
        actual.push(key);
      }
    }
    expect(actual).toEqual(sessions.map(s=>s.date));
  });
  test("Panorama venue and ticketed access differ from free street carnival", () => {
    const find=key=>eventsOn(key).find(e=>e.name==="Notting Hill Carnival");
    expect(find("2027-08-28").location).toContain("Pleasance");
    expect(find("2027-08-28").time).toContain("ticketed");
    expect(find("2027-08-29").time).toContain("free");
    expect(find("2027-08-30").time).toContain("free");
  });
  test("London's Chinese New Year celebration is distinct from museum festival", () => {
    expect(eventsOn("2027-02-06").some(e=>e.name==="London Chinese New Year celebrations")).toBe(false);
    const names=eventsOn("2027-02-07").map(e=>e.name);
    expect(names).toContain("London Chinese New Year celebrations");
    expect(names).toContain("London Museum Docklands Lunar New Year festival");
  });
});
