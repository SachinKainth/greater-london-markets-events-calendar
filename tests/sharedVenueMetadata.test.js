import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const groups = [
  {
    "venue": "ExCeL",
    "id": "E09000025",
    "events": [
      "megaConLiveLondon",
      "babyShowLondon",
      "moveIt",
      "nationalWeddingShow",
      "grandDesignsLive",
      "photographyVideoShow",
      "londonCardShowXL",
      "mcmLondonComicCon",
      "motorsportExpoCarCulture"
    ]
  },
  {
    "venue": "Olympia",
    "id": "E09000013",
    "events": [
      "spiritOfChristmas",
      "destinationsTravelShow",
      "listedPropertyShow",
      "ceramicArtLondon",
      "idealHomeShow",
      "photoLondon",
      "londonFilmComicCon"
    ]
  },
  {
    "venue": "Business Design Centre",
    "id": "E09000019",
    "events": [
      "newGamePlus",
      "londonArtFair",
      "adventureTravelShow",
      "stampexInternational"
    ]
  },
  {
    "venue": "Kensington Town Hall",
    "id": "E09000020",
    "events": [
      "kensingtonAntiques",
      "frockMeKensington",
      "huggletsBearFest",
      "antiqueDollBearToy"
    ]
  },
  {
    "venue": "Chelsea Old Town Hall",
    "id": "E09000020",
    "events": [
      "cadaFair",
      "judysChelsea",
      "frockMeChelsea",
      "londonAntiqueTextile",
      "handmadeChelsea",
      "chelseaRareBookFair"
    ]
  },
  {
    "venue": "Alexandra Palace",
    "id": "E09000014",
    "events": [
      "freshArtFair",
      "mindBodySoulExperience",
      "londonFestivalRailwayModelling"
    ]
  },
  {
    "venue": "Southbank Centre",
    "id": "E09000022",
    "events": [
      "imagineSouthbankStoryNook",
      "imagineSouthbankChalkboard",
      "imagineSouthbankFamilyTrail",
      "southbankWinterLight",
      "wowLondonFestival",
      "southbankUnlimited"
    ]
  },
  {
    "venue": "Southbank Centre Winter Market",
    "id": "E09000022",
    "events": [
      "southbankWinterMarket"
    ]
  },
  {
    "venue": "Royal National Hotel",
    "id": "E09000007",
    "events": [
      "londonComicMart",
      "vipRecordRussellSquare",
      "londonFilmFair",
      "cardMarketLondon",
      "londonGamingMarket"
    ]
  },
  {
    "venue": "Copeland Park",
    "id": "E09000028",
    "events": [
      "bigSouthLondonFlea",
      "peckhamSalvageYard",
      "independentCeramicsPeckham",
      "diyArtMarketPeckham"
    ]
  }
];
test("shared venue evidence is scoped to the matching catalogue location",()=>{
 for(const {id,events} of groups){
  const filter=normaliseGeographyFilter({boroughIds:[id]});
  for(const eventId of events){
   const event=eventCatalog[eventId];
   expect(resolvedGeography(event).boroughId).toBe(id);
   expect(matchGeography(event,filter).matches).toBe(true);
   expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
   const independentlyVerifiedFree = ["imagineSouthbankStoryNook","imagineSouthbankChalkboard","imagineSouthbankFamilyTrail","southbankWinterLight"].includes(eventId);
   expect(matchAdmission(event.admission).status).toBe((independentlyVerifiedFree||eventId==="londonComicMart")?"free":["photographyVideoShow","idealHomeShow","freshArtFair","kensingtonAntiques","destinationsTravelShow","londonGamingMarket","diyArtMarketPeckham","independentCeramicsPeckham","mindBodySoulExperience","huggletsBearFest","antiqueDollBearToy","cadaFair"].includes(eventId)?"paid":"unknown");
  }
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});

test("Ideal Home Show advertised minimum is not an exact day tariff",()=>{
 const admission=eventCatalog.idealHomeShow.admission;
 expect(matchAdmission(admission).status).toBe("paid");
 expect(admission.options[0].price).toEqual({kind:"from",minPence:1400});
 expect(admission.options[0].mandatoryFeePence).toBeNull();
 expect(admission.options[1].price.amountPence).toBe(5000);
});
