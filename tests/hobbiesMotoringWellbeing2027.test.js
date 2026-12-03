import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = [
  {
    "name": "London Film & Comic Con",
    "location": "Olympia London, Hammersmith Road, London",
    "sessions": [
      {
        "date": "2027-08-14",
        "time": "09:00–19:00"
      },
      {
        "date": "2027-08-15",
        "time": "09:00–18:00"
      }
    ],
    "link": "https://londonfilmandcomiccon.com/"
  },
  {
    "name": "London Anime & Gaming Con",
    "location": "Novotel London West, Shortlands, London W6 8DR",
    "sessions": [
      {
        "date": "2027-02-19",
        "time": "From 12:30 (standard; early entry 11:00)"
      },
      {
        "date": "2027-02-20",
        "time": "From 11:30 (standard; early entry 10:00)"
      },
      {
        "date": "2027-02-21",
        "time": "From 11:30 (standard; early entry 10:00)"
      },
      {
        "date": "2027-08-27",
        "time": "From 12:30 (standard; early entry 11:00)",
        "link": "https://summer.londonanimecon.com/key-info"
      },
      {
        "date": "2027-08-28",
        "time": "From 11:30 (standard; early entry 10:00)",
        "link": "https://summer.londonanimecon.com/key-info"
      },
      {
        "date": "2027-08-29",
        "time": "From 11:30 (standard; early entry 10:00)",
        "link": "https://summer.londonanimecon.com/key-info"
      }
    ],
    "link": "https://winter.londonanimecon.com/key-info"
  },
  {
    "name": "MCM London Comic Con",
    "location": "Excel London, Royal Victoria Dock, London E16 1XL",
    "sessions": [
      {
        "date": "2027-05-28",
        "time": "10:00–18:00 (after-hours to 21:00; reservation required)"
      },
      {
        "date": "2027-05-29",
        "time": "09:00–19:00"
      },
      {
        "date": "2027-05-30",
        "time": "10:00–17:00"
      },
      {
        "date": "2027-10-22"
      },
      {
        "date": "2027-10-23"
      },
      {
        "date": "2027-10-24"
      }
    ],
    "link": "https://www.mcmcomiccon.com/"
  },
  {
    "name": "London Concours",
    "location": "Honourable Artillery Company, Armoury House, City Road, London EC1Y 2BQ",
    "sessions": [
      {
        "date": "2027-06-08",
        "time": "11:00–20:00"
      },
      {
        "date": "2027-06-09",
        "time": "11:00–20:00"
      },
      {
        "date": "2027-06-10",
        "time": "11:00–19:30"
      }
    ],
    "link": "https://londonconcours.co.uk/tickets/"
  },
  {
    "name": "Mind Body Soul Experience / OM Yoga Show / Vegan Life Live",
    "location": "Alexandra Palace, Alexandra Palace Way, London N22 7AY",
    "sessions": [
      {
        "date": "2027-10-22"
      },
      {
        "date": "2027-10-23"
      },
      {
        "date": "2027-10-24"
      }
    ],
    "link": "https://www.mindbodysoul.show/"
  },
  {
    "name": "London Festival of Railway Modelling",
    "location": "Alexandra Palace, Alexandra Palace Way, London N22 7AY",
    "sessions": [
      {
        "date": "2027-03-20"
      },
      {
        "date": "2027-03-21"
      }
    ],
    "link": "https://www.themodelrailwayclub.org/"
  },
  {
    "name": "Motorsport Expo & Car Culture UK",
    "location": "Excel London, Royal Victoria Dock, London E16 1XL",
    "sessions": [
      {
        "date": "2027-02-27",
        "time": "09:30–17:00 (general admission)"
      },
      {
        "date": "2027-02-28",
        "time": "09:30–16:00 (general admission)"
      }
    ],
    "link": "https://carshowco.com/motorsport/motorsport-expo-tickets/general-admission/"
  }
];
describe("hobbies, motoring and wellbeing shows: verified dates and access", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced public dates", ({name,location,sessions,link}) => {
    const actual=[];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const event of eventsOn(key).filter(e=>e.name===name)) {
        const session=sessions.find(s=>s.date===key);
        expect(session).toBeDefined();
        expect(event).toMatchObject({name,location,link:session.link||link,category:"fairs"});
        expect(event).not.toHaveProperty("scheduleStatus");
        if(session.time===undefined) expect(event).not.toHaveProperty("time"); else expect(event.time).toBe(session.time);
        actual.push(key);
      }
    }
    expect(actual).toEqual(sessions.map(s=>s.date));
  });
  test("exclude trade-only Friday and avoid duplicated shared-ticket weekend", () => {
    expect(eventsOn("2027-02-26").some(e=>e.name.includes("Motorsport Expo"))).toBe(false);
    expect(eventsOn("2027-02-27").filter(e=>e.name.includes("Motorsport Expo")||e.name.includes("Car Culture UK"))).toHaveLength(1);
  });
  test("October MCM uses corrected homepage dates without assuming May hours", () => {
    expect(eventsOn("2027-10-22").find(e=>e.name==="MCM London Comic Con")).not.toHaveProperty("time");
    expect(eventsOn("2027-10-26").some(e=>e.name==="MCM London Comic Con")).toBe(false);
  });
});
