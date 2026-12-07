import {buildYear,derive,fromUrl,toUrl,summary,initial} from "./model.js";
import {monthNames,controls,caution,updateUrl,today} from "./shared.js";
import "./style.css";
const t0=performance.now(),days=buildYear(),modelMs=performance.now()-t0;
let state=fromUrl(location.search);
const root=document.getElementById("root");
function el(tag,text,parent){const e=document.createElement(tag);if(text!==null)e.textContent=text;if(parent)parent.append(e);return e;}
el("h1","2027 calendar — Vanilla experiment",root);el("p",caution,root);
const filter=el("div",null,root);filter.className="filters";
const inputs=new Map();
for(const c of controls){
 const label=el("label",c.label,filter),input=el(c.options?"select":"input",null,label);input.id=c.key;
 if(c.options){input.multiple=Boolean(c.multiple);for(const v of c.options){const o=el("option",v||"All",input);o.value=v;}}
 else input.type=c.type;
 inputs.set(c.key,input);
 input.addEventListener(c.options?"change":"input",()=>{state={...state,[c.key]:c.multiple?[...input.selectedOptions].map(o=>o.value):input.value};render();});
}
function sync(){for(const c of controls){const input=inputs.get(c.key);if(c.multiple){for(const o of input.options)o.selected=state[c.key].includes(o.value);}else input.value=state[c.key];}}
el("button","Clear",filter).addEventListener("click",()=>{state={...initial};sync();render();});
const status=el("p",null,root);status.id="result";status.setAttribute("role","status");status.setAttribute("aria-live","polite");
const nav=el("nav",null,root);nav.setAttribute("aria-label","Months");for(const [i,m] of monthNames.entries())el("a",m.slice(0,3),nav).href="#month"+i;
el("a","Today",nav).href="#today";
const main=el("main",null,root);
function event(e,list){const item=el("li",null,list);if(e.link)el("a",e.name,item).href=e.link;else item.append(e.name);item.append(" | "+e.location+(e.time?" | "+e.time:""));}
function render(){
 const result=derive(days,state),counts=summary(result);
 status.textContent=counts.explicit+" explicit / "+counts.normal+" regular";
 // Preserve open date groups across filters, keeping parity with React.
 const open=new Set([...main.querySelectorAll("details[data-date][open]")].map(e=>e.dataset.date));
 const fragment=document.createDocumentFragment();
 for(const [i,m] of monthNames.entries()){
  const month=el("section",null,fragment);month.className="month";month.id="month"+i;el("h2",m,month);
  for(const d of result.filter(d=>d.month===i&&(d.events.length||d.reviews.length||d.date===today))){
   const day=el("section",null,month);day.className="day";if(d.date===today)day.id="today";el("h3",d.date,day);
   const list=el("ul",null,day);d.events.filter(e=>e.scheduleStatus!=="normal").forEach(e=>event(e,list));
   const normal=d.events.filter(e=>e.scheduleStatus==="normal");
   if(normal.length){const details=el("details",null,day);details.dataset.date=d.date;el("summary","Regular markets ("+normal.length+") — check before travel",details);
    const renderGroup=()=>{if(details.open&&!details.querySelector("ul")){const l=el("ul",null,details);normal.forEach(e=>event(e,l));}else if(!details.open)details.querySelector("ul")?.remove();};
    details.open=open.has(d.date);renderGroup();details.addEventListener("toggle",renderGroup);}
   if(d.reviews.length){const details=el("details",null,day);el("summary","Schedule exceptions under review — not event listings",details);const l=el("ul",null,details);d.reviews.forEach(e=>el("li",e.name,l));}
  }
 }
 main.replaceChildren(fragment);updateUrl(state,toUrl);document.documentElement.dataset.ready="true";document.documentElement.dataset.modelMs=String(modelMs);
}
sync();render();
