import {calendarData} from "../../js/data/2027/calendar.js";
import {getEventsForDate,getScheduleExceptionReviews} from "../../js/core/eventEngine.js";
import {formatDate} from "../../js/core/dateUtils.js";

// Real 2027 event data; synthetic geography/prices ONLY to stress the planned
// filters, never exported or used by production. Identity is the source rule
// name+location for this prototype; production should expose stable event IDs.
export const categories=["markets","makers-artisan","art-markets","fairs","exhibitions","pop-ups"];
export const boroughs=["Ealing","Camden","Southwark"];
export const initial={query:"",category:"",boroughs:[],maxPrice:"",radius:""};
const fixture=[{borough:"Ealing",distance:2,price:0},{borough:"Camden",distance:5,price:1000},{borough:"Southwark",distance:9,price:2500},{}];
const hash=s=>[...s].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0);
export function buildYear(){
 const days=[];
 for(let d=new Date(2027,0,1,12);d.getFullYear()===2027;d=new Date(2027,d.getMonth(),d.getDate()+1,12)){
  const date=formatDate(d);
  const events=getEventsForDate(d,calendarData).map((e,i)=>({...e,id:date+"-"+i,fixture:fixture[hash(e.name+"|"+e.location)%4]}));
  days.push({date,month:d.getMonth(),events,reviews:getScheduleExceptionReviews(d,calendarData)});
 }
 return days;
}
export function matches(event,state){
 const q=state.query.trim().toLowerCase();
 const f=event.fixture;
 if(q && !(event.name+" "+event.location).toLowerCase().includes(q))return false;
 if(state.category && event.category!==state.category)return false;
 if(state.boroughs.length && !state.boroughs.includes(f.borough))return false;
 if(state.maxPrice!=="" && (!Number.isFinite(f.price)||f.price>Number(state.maxPrice)*100))return false;
 if(state.radius!=="" && (!Number.isFinite(f.distance)||f.distance>Number(state.radius)))return false;
 return true;
}
export function derive(days,state){
 return days.map(day=>({...day,events:day.events.filter(e=>matches(e,state))}));
}
export function fromUrl(search){
 const p=new URLSearchParams(search);
 const valid=(s,limit)=>s!==null&&s!==""&&Number.isFinite(Number(s))&&Number(s)>=0&&Number(s)<=limit?s:"";
 return {query:p.get("q")??"",category:categories.includes(p.get("cat"))?p.get("cat"):"",boroughs:p.getAll("borough").filter(b=>boroughs.includes(b)),maxPrice:valid(p.get("max"),1000),radius:valid(p.get("radius"),100)};
}
export function toUrl(state){
 const p=new URLSearchParams();
 if(state.query)p.set("q",state.query);
 if(state.category)p.set("cat",state.category);
 for(const b of state.boroughs)p.append("borough",b);
 if(state.maxPrice!=="")p.set("max",state.maxPrice);
 if(state.radius!=="")p.set("radius",state.radius);
 return p.toString();
}
export function summary(days){
 return days.reduce((a,d)=>({explicit:a.explicit+d.events.filter(e=>e.scheduleStatus!=="normal").length,normal:a.normal+d.events.filter(e=>e.scheduleStatus==="normal").length}),{explicit:0,normal:0});
}
