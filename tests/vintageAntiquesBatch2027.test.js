import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = [
  {
    "name": "So Last Century Vintage Fair — New Cross",
    "location": "Goldsmiths, University of London, New Cross SE14 6NW",
    "dates": [
      "2027-03-07"
    ],
    "hours": {}
  },
  {
    "name": "So Last Century Vintage Market at the Mansion",
    "location": "Beckenham Place Park, London BR3 1SY",
    "dates": [
      "2027-03-29",
      "2027-05-03",
      "2027-05-31",
      "2027-07-18",
      "2027-08-30"
    ],
    "hours": {}
  },
  {
    "name": "So Last Century Summer Vintage Market — Dulwich",
    "location": "Dulwich Picture Gallery, London SE21 7AD",
    "dates": [
      "2027-06-20"
    ],
    "hours": {}
  },
  {
    "name": "So Last Century Vintage Fair — Catford",
    "location": "St Dunstan's College, Catford, London SE6 4TY",
    "dates": [
      "2027-10-16",
      "2027-10-17"
    ],
    "hours": {}
  },
  {
    "name": "Classic Car Boot Sale — King's Cross",
    "location": "King's Cross, London",
    "dates": [
      "2027-04-24",
      "2027-04-25"
    ],
    "hours": {}
  },
  {
    "name": "Wimbledon Homes & Antiques Fair",
    "location": "Prince George's Playing Fields, Bushey Road, Raynes Park, London SW20 8TE",
    "dates": [
      "2027-04-04",
      "2027-05-02",
      "2027-06-20",
      "2027-07-18",
      "2027-08-15",
      "2027-09-05"
    ],
    "hours": {
      "2027-04-04": "09:30–14:00"
    }
  },
  {
    "name": "Wembley Park Antiques & Vintage Market",
    "location": "Canada Lane, off First Way, Wembley, London HA9 0QA",
    "dates": [
      "2027-04-04"
    ],
    "hours": {
      "2027-04-04": "10:00–15:00 (public; early entry from 08:00)"
    }
  },
  {
    "name": "London International Antique Doll, Bear & Toy Fair",
    "location": "Kensington Town Hall, Hornton Street, London W8 7NX",
    "dates": [
      "2027-10-10"
    ],
    "hours": {
      "2027-10-10": "10:30–15:00 (general; early entry 08:30 or 09:30)"
    }
  },
  {
    "name": "London Antique & Vintage Textile Fair",
    "location": "Chelsea Old Town Hall, King's Road, London SW3 5EE",
    "dates": [
      "2027-10-17"
    ],
    "hours": {
      "2027-10-17": "11:30–16:30 (general; priority from 10:00)"
    }
  }
];
describe("vintage and collectors fairs: announced dates, public opening and unknown hours", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced dates and details", ({name,location,dates,hours}) => {
    const actual=[];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const event of eventsOn(key).filter(e=>e.name===name)) {
        expect(event.location).toBe(location);
        expect(event).not.toHaveProperty("scheduleStatus");
        if(hours[key]===undefined) expect(event).not.toHaveProperty("time"); else expect(event.time).toBe(hours[key]);
        actual.push(key);
      }
    }
    expect(actual).toEqual(dates);
  });
  test("independent April fairs coexist", () => {
    const names=eventsOn("2027-04-04").map(e=>e.name);
    expect(names).toContain("Wimbledon Homes & Antiques Fair");
    expect(names).toContain("Wembley Park Antiques & Vintage Market");
  });
  test("next-event hours do not propagate to later Wimbledon dates", () => {
    expect(eventsOn("2027-04-04").find(e=>e.name==="Wimbledon Homes & Antiques Fair").time).toBe("09:30–14:00");
    expect(eventsOn("2027-05-02").find(e=>e.name==="Wimbledon Homes & Antiques Fair")).not.toHaveProperty("time");
  });
});
