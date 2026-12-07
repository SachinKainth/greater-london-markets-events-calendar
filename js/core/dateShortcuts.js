import {formatDate} from "./dateUtils.js";
export const dateShortcuts=Object.freeze([
  {id:"today",label:"Today"},{id:"weekend",label:"This weekend"},
  {id:"next7",label:"Next 7 days"},{id:"next30",label:"Next 30 days"}
].map(Object.freeze));
// Inclusive local calendar dates, clipped to the selected year.
export function shortcutRange(year,id,now=new Date()) {
  if(!Number.isInteger(year)||year<1900||year>9999||!(now instanceof Date)||!Number.isFinite(now.getTime()))throw new RangeError("Invalid calendar date");
  const start=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
  const end=new Date(start);
  switch(id){
    case "today":break;
    case "weekend":
      start.setDate(start.getDate()+(start.getDay()===0?-1:6-start.getDay()));
      end.setTime(start.getTime());end.setDate(end.getDate()+1);break;
    case "next7":end.setDate(end.getDate()+6);break;
    case "next30":end.setDate(end.getDate()+29);break;
    default:throw new RangeError("Unknown date shortcut");
  }
  const from=[formatDate(start),year+"-01-01"].sort().at(-1);
  const to=[formatDate(end),year+"-12-31"].sort()[0];
  return from<=to?{from,to}:null;
}
