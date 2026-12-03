import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";

const expected = [
  {
    "name": "Ceramic Art London",
    "location": "Olympia West Hall, 12 Blythe Road, London W14 8UX",
    "category": "makers-artisan",
    "sessions": [
      [
        "2027-05-06",
        "18:00–21:00 (limited private-view tickets)"
      ],
      [
        "2027-05-07",
        "10:00–18:00 (timed entry)"
      ],
      [
        "2027-05-08",
        "10:00–18:00 (timed entry)"
      ],
      [
        "2027-05-09",
        "10:00–17:00 (timed entry)"
      ]
    ]
  },
  {
    "name": "Handmade in Highgate",
    "location": "Highgate Literary and Scientific Institution, 11 South Grove, London N6 6BS",
    "category": "makers-artisan",
    "sessions": [
      [
        "2027-04-23",
        "17:00–20:00"
      ],
      [
        "2027-04-24",
        "10:00–18:00"
      ],
      [
        "2027-04-25",
        "11:00–17:00"
      ],
      [
        "2027-11-19",
        "17:00–20:00"
      ],
      [
        "2027-11-20",
        "10:00–18:00"
      ],
      [
        "2027-11-21",
        "11:00–17:00"
      ],
      [
        "2027-11-26",
        "17:00–20:00"
      ],
      [
        "2027-11-27",
        "10:00–18:00"
      ],
      [
        "2027-11-28",
        "11:00–17:00"
      ]
    ]
  },
  {
    "name": "Firsts: London's Rare Book Fair",
    "location": "Saatchi Gallery, Chelsea, London",
    "category": "fairs",
    "sessions": [
      [
        "2027-05-20",
        "17:00–21:00 (ticketed preview)"
      ],
      [
        "2027-05-21",
        "11:00–20:00"
      ],
      [
        "2027-05-22",
        "11:00–18:00"
      ],
      [
        "2027-05-23",
        "11:00–17:00"
      ]
    ]
  },
  {
    "name": "London Rare & Antiquarian Book Fair (PBFA)",
    "location": "London Suite, Mercure London Earls Court, 47 Lillie Road, London SW6 1UD",
    "category": "fairs",
    "sessions": [
      [
        "2027-05-22",
        "13:00–19:00"
      ],
      [
        "2027-05-23",
        "10:00–16:00"
      ]
    ]
  },
  {
    "name": "Plant Heritage Highgate Plant Fair",
    "location": "St Michael's C of E Primary School, Highgate, London N6 4BG",
    "category": "fairs",
    "sessions": [
      [
        "2027-04-24",
        "09:30–14:00"
      ]
    ]
  },
  {
    "name": "Garden Museum Spring Plant Fair",
    "location": "Garden Museum, London",
    "category": "fairs",
    "sessions": [
      [
        "2027-04-11",
        "10:00–16:00"
      ]
    ]
  },
  {
    "name": "Wimbledon Art Fair",
    "location": "Wimbledon Art Studios, 10 Riverside Yard, London SW17 0BB",
    "category": "art-markets",
    "sessions": [
      [
        "2027-05-13",
        "14:00–21:00"
      ],
      [
        "2027-05-14",
        "11:00–18:00"
      ],
      [
        "2027-05-15",
        "11:00–18:00"
      ],
      [
        "2027-05-16",
        "11:00–18:00"
      ]
    ]
  },
  {
    "name": "Artists At Home Open Studios",
    "location": "Multiple studios across Chiswick, Hammersmith and Shepherd's Bush, London (see organiser map)",
    "category": "art-markets",
    "sessions": [
      [
        "2027-06-18",
        "18:00–21:00"
      ],
      [
        "2027-06-19",
        "11:00–18:00"
      ],
      [
        "2027-06-20",
        "11:00–18:00"
      ]
    ]
  },
  {
    "name": "Thames-Side Studios Woolwich Open Studios",
    "location": "Thames-Side Studios, Harrington Way, Warspite Road, London SE18 5NR",
    "category": "exhibitions",
    "sessions": [
      [
        "2027-06-05",
        "11:00–17:00"
      ],
      [
        "2027-06-06",
        "11:00–17:00"
      ]
    ]
  }
];

describe("spring arts and crafts: independently verified public sessions", () => {
  const eventsOn = key => getEventsForDate(new Date(key+"T12:00:00"),calendarData);
  test.each(expected)("$name has exactly the announced dates and hours", ({name,location,category,sessions}) => {
    const actual = [];
    for(let i=0;i<365;i++) {
      const d=new Date(2027,0,1+i);
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      const matching=eventsOn(key).filter(e=>e.name===name);
      for(const e of matching) {
        expect(e).toMatchObject({name,location,category});
        expect(e).not.toHaveProperty("scheduleStatus");
        actual.push([key,e.time]);
      }
    }
    expect(actual).toEqual(sessions);
  });
  test("two independent book fairs overlap without deduplication", () => {
    const names=eventsOn("2027-05-22").map(e=>e.name);
    expect(names).toContain("Firsts: London's Rare Book Fair");
    expect(names).toContain("London Rare & Antiquarian Book Fair (PBFA)");
  });
  test("preview is distinct from daytime entry; launch not duplicated", () => {
    expect(eventsOn("2027-05-06").find(e=>e.name==="Ceramic Art London").time).toBe("18:00–21:00 (limited private-view tickets)");
    expect(eventsOn("2027-05-13").filter(e=>e.name==="Wimbledon Art Fair")).toHaveLength(1);
  });
});
