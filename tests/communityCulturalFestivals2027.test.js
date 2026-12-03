import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = [
  {
    "name": "St Patrick's Festival",
    "location": "Trafalgar Square, Westminster, London WC2N 5DN",
    "dates": [
      "2027-03-14"
    ],
    "time": "12:00–18:00",
    "link": "https://www.london.gov.uk/events/st-patricks-day"
  },
  {
    "name": "Vaisakhi on the Square",
    "location": "Trafalgar Square, Westminster, London WC2N 5DN",
    "dates": [
      "2027-04-17"
    ],
    "time": "12:00–18:00",
    "link": "https://www.london.gov.uk/events/vaisakhi-square-2027"
  },
  {
    "name": "Eid on the Square",
    "location": "Trafalgar Square, Westminster, London WC2N 5DN",
    "dates": [
      "2027-05-22"
    ],
    "time": "12:00–18:00",
    "link": "https://www.london.gov.uk/events/eid"
  },
  {
    "name": "Black On The Square",
    "location": "Trafalgar Square, Westminster, London WC2N 5DN",
    "dates": [
      "2027-09-04"
    ],
    "time": "12:00–18:00",
    "link": "https://www.london.gov.uk/events/black-square-2027"
  },
  {
    "name": "Great Exhibition Road Festival",
    "location": "Exhibition Road and participating venues, South Kensington, London",
    "dates": [
      "2027-06-19",
      "2027-06-20"
    ],
    "time": "12:00–18:00",
    "link": "https://www.greatexhibitionroadfestival.co.uk/visit-us/faqs/"
  },
  {
    "name": "National Maritime Museum Lunar New Year",
    "location": "National Maritime Museum, Greenwich, London",
    "dates": [
      "2027-02-13"
    ],
    "time": "10:00–16:00",
    "link": "https://www.rmg.co.uk/whats-on/national-maritime-museum/lunar-new-year-2027"
  },
  {
    "name": "Out at Sea family festival",
    "location": "National Maritime Museum, Greenwich, London",
    "dates": [
      "2027-02-20"
    ],
    "time": null,
    "link": "https://www.rmg.co.uk/whats-on/national-maritime-museum/out-sea"
  },
  {
    "name": "Sámi National Day",
    "location": "Somerset House, Strand, London",
    "dates": [
      "2027-02-06"
    ],
    "time": "12:00–18:30 (programme; check individual sessions)",
    "link": "https://www.somersethouse.org.uk/whats-on/sami-national-day"
  },
  {
    "name": "Barnes Fair",
    "location": "Barnes Green, Barnes, London",
    "dates": [
      "2027-07-10"
    ],
    "time": null,
    "link": "https://www.barnes-ca.org/barnes-fair-stallholder-applications"
  },
  {
    "name": "Ham Fair",
    "location": "Ham Common, Upper Ham Road, Richmond TW10 7JU",
    "dates": [
      "2027-06-12"
    ],
    "time": null,
    "link": "https://hamandpetersham.com/ham-fair-homepage/"
  },
  {
    "name": "Danish Fair",
    "location": "St Katharine's, Danish Church, 4 St Katharines Precinct, London NW1 4HH",
    "dates": [
      "2027-05-22"
    ],
    "time": null,
    "link": "https://www.danskekirke.org/en/cultural-house/danish-fair"
  },
  {
    "name": "Richmond May Fair / Craft Fair",
    "location": "Richmond Green, Richmond TW9 1LX",
    "dates": [
      "2027-05-08"
    ],
    "time": "10:00–17:00 (craft fair)",
    "link": "https://www.richmondcraftfair.co.uk/contact"
  }
];
describe("community and cultural festivals: confirmed dates and scoped opening hours", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced dates and details", ({name,location,dates,time,link}) => {
    const actual=[];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      for(const event of eventsOn(key).filter(e=>e.name===name)) {
        expect(event).toMatchObject({name,location,link,category:"fairs"});
        expect(event).not.toHaveProperty("scheduleStatus");
        if(time===null) expect(event).not.toHaveProperty("time"); else expect(event.time).toBe(time);
        actual.push(key);
      }
    }
    expect(actual).toEqual(dates);
  });
  test("Richmond's craft component has one listing with scoped hours", () => {
    const events=eventsOn("2027-05-08").filter(e=>e.name==="Richmond May Fair / Craft Fair");
    expect(events).toHaveLength(1);
    expect(events[0].time).toBe("10:00–17:00 (craft fair)");
  });
  test("different festivals coexist on 22 May", () => {
    const names=eventsOn("2027-05-22").map(e=>e.name);
    expect(names).toContain("Eid on the Square");
    expect(names).toContain("Danish Fair");
  });
});
