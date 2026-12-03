import { getEventsForDate, getNormalScheduleEvents } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = [
  {
    "name": "WOW London Festival (Women of the World)",
    "location": "Southbank Centre, London SE1",
    "sessions": [
      {
        "date": "2027-03-05",
        "time": "Day pass from 10:00; individual sessions vary"
      },
      {
        "date": "2027-03-06",
        "time": "Day pass from 10:00; individual sessions vary"
      },
      {
        "date": "2027-03-07",
        "time": "Day pass from 10:00; individual sessions vary"
      }
    ],
    "link": "https://www.southbankcentre.co.uk/events/wow-london-festival/",
    "category": "fairs"
  },
  {
    "name": "Unlimited Festival",
    "location": "Southbank Centre, London SE1",
    "sessions": [
      {
        "date": "2027-03-17",
        "time": "Various sessions; check programme"
      },
      {
        "date": "2027-03-18",
        "time": "Various sessions; check programme"
      },
      {
        "date": "2027-03-19",
        "time": "Various sessions; check programme"
      },
      {
        "date": "2027-03-20",
        "time": "Various sessions; check programme"
      },
      {
        "date": "2027-03-21",
        "time": "Various sessions; check programme"
      }
    ],
    "link": "https://www.southbankcentre.co.uk/events/unlimited/",
    "category": "fairs"
  },
  {
    "name": "Dulwich Festival — Artists' Open House",
    "location": "Participating studios and venues in Dulwich and surrounding areas, London",
    "sessions": [
      {
        "date": "2027-05-08",
        "time": "11:00–18:00"
      },
      {
        "date": "2027-05-09",
        "time": "11:00–18:00"
      },
      {
        "date": "2027-05-15",
        "time": "11:00–18:00"
      },
      {
        "date": "2027-05-16",
        "time": "11:00–18:00"
      }
    ],
    "link": "https://dulwichfestival.co.uk/artists-open-house/",
    "category": "art-markets"
  }
];
describe("final first pass: verified festival sessions and full street market", () => {
  const local = key => new Date(key+"T12:00:00");
  const eventsOn = key => getEventsForDate(local(key),calendarData);
  test.each(expected)("$name has exactly the announced public dates", ({name,location,sessions,link,category}) => {
    const actual=[];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const event of eventsOn(key).filter(e=>e.name===name)) {
        const session=sessions.find(s=>s.date===key);
        expect(session).toBeDefined();
        expect(event).toMatchObject({name,location,link,category,time:session.time});
        expect(event).not.toHaveProperty("scheduleStatus");
        actual.push(key);
      }
    }
    expect(actual).toEqual(sessions.map(s=>s.date));
  });
  test("Dulwich only lists verified open studio dates, not the entire festival", () => {
    expect(eventsOn("2027-05-07").some(e=>e.name.startsWith("Dulwich Festival"))).toBe(false);
    expect(eventsOn("2027-05-08").find(e=>e.name.startsWith("Dulwich Festival")).time).toBe("11:00–18:00");
    expect(eventsOn("2027-05-10").some(e=>e.name.startsWith("Dulwich Festival"))).toBe(false);
  });
  test("Portobello full market is approximate Friday/Saturday, with no inferred Sundays", () => {
    const find=key=>getNormalScheduleEvents(local(key),calendarData).find(e=>e.name==="Portobello Road Market — full street market");
    expect(find("2027-02-05").time).toBe("08:30–18:00 (approximate)");
    expect(find("2027-02-06")).toBeDefined();
    expect(find("2027-02-07")).toBeUndefined();
    expect(find("2027-02-04")).toBeUndefined();
    expect(find("2027-01-01")).toBeUndefined();
    expect(find("2027-12-25")).toBeUndefined();
  });
});
