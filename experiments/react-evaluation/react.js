import React,{useMemo,useState,useEffect} from "react";
import {createRoot} from "react-dom/client";
import {buildYear,derive,fromUrl,toUrl,summary,initial} from "./model.js";
import {monthNames,controls,caution,updateUrl,today} from "./shared.js";
import "./style.css";
const h=React.createElement;
const t0=performance.now(),days=buildYear();
const modelMs=performance.now()-t0;
function Filter({control,state,setState}){
 const {key,label,options,multiple,type}=control;
 const change=e=>setState(old=>({...old,[key]:multiple?[...e.target.selectedOptions].map(o=>o.value):e.target.value}));
 return h("label",null,label,options?
   h("select",{id:key,value:state[key],multiple,onChange:change},...options.map(v=>h("option",{key:v,value:v},v||"All"))):
   h("input",{id:key,type,value:state[key],onChange:change}));
}
function Event({event:e}){
 return h("li",null,e.link?h("a",{href:e.link},e.name):e.name," | "+e.location+(e.time?" | "+e.time:""));
}
function Day({day}){
 const [open,setOpen]=useState(false);
 const normal=day.events.filter(e=>e.scheduleStatus==="normal"),explicit=day.events.filter(e=>e.scheduleStatus!=="normal");
 return h("section",{className:"day",id:day.date===today?"today":undefined},h("h3",null,day.date),
   h("ul",null,...explicit.map(e=>h(Event,{key:e.id,event:e}))),
   normal.length?h("details",{onToggle:e=>setOpen(e.currentTarget.open)},h("summary",null,"Regular markets ("+normal.length+") — check before travel"),open?h("ul",null,...normal.map(e=>h(Event,{key:e.id,event:e}))):null):null,
   day.reviews.length?h("details",null,h("summary",null,"Schedule exceptions under review — not event listings"),h("ul",null,...day.reviews.map((e,i)=>h("li",{key:i},e.name)))):null);
}
function App(){
 const [state,setState]=useState(()=>fromUrl(location.search));
 const result=useMemo(()=>derive(days,state),[state]),counts=summary(result);
 useEffect(()=>{updateUrl(state,toUrl);document.documentElement.dataset.ready="true";document.documentElement.dataset.modelMs=String(modelMs);},[state]);
 return h(React.Fragment,null,h("h1",null,"2027 calendar — React experiment"),h("p",null,caution),
 h("div",{className:"filters"},...controls.map(control=>h(Filter,{key:control.key,control,state,setState})),h("button",{onClick:()=>setState({...initial})},"Clear")),
 h("p",{id:"result",role:"status","aria-live":"polite"},counts.explicit+" explicit / "+counts.normal+" regular"),
 h("nav",{"aria-label":"Months"},...monthNames.map((m,i)=>h("a",{key:m,href:"#month"+i},m.slice(0,3))),h("a",{href:"#today"},"Today")),
 h("main",null,...monthNames.map((m,i)=>h("section",{className:"month",id:"month"+i,key:m},h("h2",null,m),...result.filter(d=>d.month===i&&(d.events.length||d.reviews.length||d.date===today)).map(day=>h(Day,{key:day.date,day}))))));
}
createRoot(document.getElementById("root")).render(h(App));
