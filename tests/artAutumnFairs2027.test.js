import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = [
  {
    "name": "Photo London",
    "location": "National Hall, Olympia, Hammersmith Road, London W14 8UX",
    "dates": [
      "2027-05-13",
      "2027-05-14",
      "2027-05-15",
      "2027-05-16"
    ],
    "hours": {},
    "category": "art-markets"
  },
  {
    "name": "Goldsmiths' Fair",
    "location": "Goldsmiths' Hall, City of London",
    "dates": [
      "2027-09-21",
      "2027-09-22",
      "2027-09-23",
      "2027-09-24",
      "2027-09-25",
      "2027-09-26",
      "2027-09-28",
      "2027-09-29",
      "2027-09-30",
      "2027-10-01",
      "2027-10-02",
      "2027-10-03"
    ],
    "hours": {},
    "category": "makers-artisan"
  },
  {
    "name": "Handmade Chelsea",
    "location": "Chelsea Old Town Hall, King's Road, London SW3 5EE",
    "dates": [
      "2027-11-11",
      "2027-11-12",
      "2027-11-13"
    ],
    "hours": {},
    "category": "makers-artisan"
  },
  {
    "name": "Crouch End Open Studios",
    "location": "Multiple art trail venues, Crouch End, London",
    "dates": [
      "2027-05-15",
      "2027-05-16"
    ],
    "hours": {},
    "category": "art-markets"
  },
  {
    "name": "Second Floor Studios & Arts Deptford Open Studios",
    "location": "Deptford Foundry and Deptford Foreshore, London",
    "dates": [
      "2027-05-15",
      "2027-05-16"
    ],
    "hours": {},
    "category": "art-markets"
  },
  {
    "name": "Chelsea Rare Book Fair",
    "location": "Chelsea Old Town Hall, King's Road, London SW3 5EE",
    "dates": [
      "2027-10-29",
      "2027-10-30"
    ],
    "hours": {
      "2027-10-29": "14:00–19:00",
      "2027-10-30": "11:00–17:00"
    },
    "category": "fairs"
  },
  {
    "name": "Stampex International",
    "location": "Business Design Centre, Islington, London",
    "dates": [
      "2027-10-20",
      "2027-10-21",
      "2027-10-22",
      "2027-10-23"
    ],
    "hours": {},
    "category": "fairs"
  }
];
describe("art and autumn fairs: independently checked dates and public access", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced public dates", ({name,location,dates,hours,category}) => {
    const actual=[];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const event of eventsOn(key).filter(e=>e.name===name)) {
        expect(event).toMatchObject({name,location,category});
        expect(event).not.toHaveProperty("scheduleStatus");
        if(hours[key]===undefined) expect(event).not.toHaveProperty("time"); else expect(event.time).toBe(hours[key]);
        actual.push(key);
      }
    }
    expect(actual).toEqual(dates);
  });
  test("previews and conflicting Goldsmiths date not asserted as public", () => {
    expect(eventsOn("2027-05-12").some(e=>e.name==="Photo London")).toBe(false);
    expect(eventsOn("2027-11-10").some(e=>e.name==="Handmade Chelsea")).toBe(false);
    expect(eventsOn("2027-09-27").some(e=>e.name==="Goldsmiths' Fair")).toBe(false);
  });
  test("separate open studios coexist", () => {
    const names=eventsOn("2027-05-15").map(e=>e.name);
    expect(names).toContain("Crouch End Open Studios");
    expect(names).toContain("Second Floor Studios & Arts Deptford Open Studios");
  });
});
