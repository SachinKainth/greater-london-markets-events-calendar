// ONS GSS local authority district identifiers, not postcode areas.
// https://get-information-schools.service.gov.uk/Guidance/LaNameCodes
export const boroughs=Object.freeze([
  {
    "id": "E09000001",
    "name": "City of London"
  },
  {
    "id": "E09000002",
    "name": "Barking and Dagenham"
  },
  {
    "id": "E09000003",
    "name": "Barnet"
  },
  {
    "id": "E09000004",
    "name": "Bexley"
  },
  {
    "id": "E09000005",
    "name": "Brent"
  },
  {
    "id": "E09000006",
    "name": "Bromley"
  },
  {
    "id": "E09000007",
    "name": "Camden"
  },
  {
    "id": "E09000008",
    "name": "Croydon"
  },
  {
    "id": "E09000009",
    "name": "Ealing"
  },
  {
    "id": "E09000010",
    "name": "Enfield"
  },
  {
    "id": "E09000011",
    "name": "Greenwich"
  },
  {
    "id": "E09000012",
    "name": "Hackney"
  },
  {
    "id": "E09000013",
    "name": "Hammersmith and Fulham"
  },
  {
    "id": "E09000014",
    "name": "Haringey"
  },
  {
    "id": "E09000015",
    "name": "Harrow"
  },
  {
    "id": "E09000016",
    "name": "Havering"
  },
  {
    "id": "E09000017",
    "name": "Hillingdon"
  },
  {
    "id": "E09000018",
    "name": "Hounslow"
  },
  {
    "id": "E09000019",
    "name": "Islington"
  },
  {
    "id": "E09000020",
    "name": "Kensington and Chelsea"
  },
  {
    "id": "E09000021",
    "name": "Kingston upon Thames"
  },
  {
    "id": "E09000022",
    "name": "Lambeth"
  },
  {
    "id": "E09000023",
    "name": "Lewisham"
  },
  {
    "id": "E09000024",
    "name": "Merton"
  },
  {
    "id": "E09000025",
    "name": "Newham"
  },
  {
    "id": "E09000026",
    "name": "Redbridge"
  },
  {
    "id": "E09000027",
    "name": "Richmond upon Thames"
  },
  {
    "id": "E09000028",
    "name": "Southwark"
  },
  {
    "id": "E09000029",
    "name": "Sutton"
  },
  {
    "id": "E09000030",
    "name": "Tower Hamlets"
  },
  {
    "id": "E09000031",
    "name": "Waltham Forest"
  },
  {
    "id": "E09000032",
    "name": "Wandsworth"
  },
  {
    "id": "E09000033",
    "name": "Westminster"
  }
].map(Object.freeze));
const ids=new Set(boroughs.map(b=>b.id));
export const isBoroughId=id=>ids.has(id);
export const boroughName=id=>boroughs.find(b=>b.id===id)?.name??null;
