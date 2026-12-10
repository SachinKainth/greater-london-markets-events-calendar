import {categories,reduceFilters} from "./filterState.js";
import {boroughs} from "./boroughs.js";
import {parsePounds} from "./admissionFilter.js";
import {dateShortcuts,shortcutRange} from "./dateShortcuts.js";
import {createPostcodeController,postcodeDisclosure,postcodeAttribution} from "./postcodeLookup.js";
const categoryLabels={markets:"Markets","makers-artisan":"Makers & artisan markets","art-markets":"Art markets",fairs:"Fairs",exhibitions:"Exhibitions","pop-ups":"Pop-ups"};
export function mountFilterControls(root,{initialState,onChange,now=()=>new Date(),postcodeEnabled=false,postcodeLookup,postcodePresentation=null}){
  if(!root||typeof onChange!=="function")throw new TypeError("Filter root and change callback required");
  let state=initialState,disposed=false,radiusControls=null;
  const doc=root.ownerDocument,abort=new AbortController();
  const el=(tag,parent,text)=>{const node=doc.createElement(tag);if(text!==undefined)node.textContent=text;if(parent)parent.append(node);return node;};
  const listen=(node,type,handler)=>node.addEventListener(type,handler,{signal:abort.signal});
  const form=el("form");form.className="event-filters";form.setAttribute("aria-label","Search and filter events");
  listen(form,"submit",e=>e.preventDefault());
  const top=el("div",form);top.className="filter-toolbar";
  function input(parent,id,label,type){
    const wrapper=el("label",parent,label);wrapper.htmlFor=id;
    const field=el("input",wrapper);field.id=id;field.type=type;return field;
  }
  function button(parent,label,callback){
    const b=el("button",parent,label);b.type="button";listen(b,"click",callback);return b;
  }
  const query=input(top,"filter-query","Search events","search");query.maxLength=200;query.placeholder="Name, venue or location";
  const clear=button(top,"Clear all filters",()=>commit({type:"clear"}));
  const advanced=el("details",form);advanced.className="advanced-filters";
  el("summary",advanced,"More filters");
  const grid=el("div",advanced);grid.className="filter-grid";
  function group(label){const box=el("fieldset",grid);el("legend",box,label);return box;}
  function errorFor(parent,id){const p=el("p",parent);p.id=id;p.className="filter-error";p.setAttribute("role","status");return p;}
  const dateGroup=group("Date");
  const shortcuts=el("div",dateGroup);shortcuts.className="filter-actions";
  const from=input(dateGroup,"filter-from","From","date"),to=input(dateGroup,"filter-to","To","date");
  const dateError=errorFor(dateGroup,"filter-date-error");
  from.setAttribute("aria-describedby",dateError.id);to.setAttribute("aria-describedby",dateError.id);
  for(const shortcut of dateShortcuts)button(shortcuts,shortcut.label,()=>{
    const range=shortcutRange(state.year,shortcut.id,now());
    if(!range){dateError.textContent="This shortcut falls outside the displayed calendar year.";return;}
    commit({type:"dates",...range});
  });
  button(shortcuts,"Any date",()=>commit({type:"dates",from:null,to:null}));
  const categoryGroup=group("Categories");
  const boroughGroup=group("London boroughs");
  el("p",boroughGroup,"Choose any number. Events without a verified borough are excluded when a borough is selected.");
  function checkboxes(parent,items,prefix,action){
    const list=el("div",parent);list.className="filter-options";
    const nodes=items.map(({id,name})=>{
      const label=el("label",list);
      const field=el("input",label);field.type="checkbox";field.value=id;field.id=prefix+id;
      label.append(doc.createTextNode(" "+name));
      listen(field,"change",()=>action(nodes.filter(n=>n.checked).map(n=>n.value)));
      return field;
    });
    const actions=el("div",parent);actions.className="filter-actions";
    button(actions,"Select all",()=>action(items.map(i=>i.id)));
    button(actions,"Clear selection",()=>action([]));
    return nodes;
  }
  const categoryInputs=checkboxes(categoryGroup,categories.map(id=>({id,name:categoryLabels[id]})),"filter-category-",value=>commit({type:"categories",value}));
  const boroughInputs=checkboxes(boroughGroup,boroughs,"filter-borough-",boroughIds=>commit({type:"geography",value:{...state.geography,boroughIds}}));
  const priceGroup=group("Admission");
  const priceLabel=el("label",priceGroup,"Admission status");priceLabel.htmlFor="filter-admission";
  const status=el("select",priceLabel);status.id=priceLabel.htmlFor;
  for(const [id,label] of [["all","All prices"],["free","Free"],["paid","Paid"],["unknown","Price unknown / TBC"]]){
    const option=el("option",status,label);option.value=id;
  }
  const min=input(priceGroup,"filter-min-price","Minimum price (£)","text");
  const max=input(priceGroup,"filter-max-price","Maximum price (£)","text");
  for(const field of [min,max]){field.inputMode="decimal";field.placeholder="Any";}
  const unknownLabel=el("label",priceGroup),unknown=el("input",unknownLabel);unknown.type="checkbox";unknown.id="filter-include-unknown";
  unknownLabel.append(doc.createTextNode(" Include unknown totals in price ranges"));
  el("p",priceGroup,"Only verified general admission counts. Advertised ranges can be possible rather than exact matches. Missing prices are not free.");
  const priceError=errorFor(priceGroup,"filter-price-error");
  for(const field of [min,max,status])field.setAttribute("aria-describedby",priceError.id);
  const priceActions=el("div",priceGroup);priceActions.className="filter-actions";
  button(priceActions,"Up to £10",()=>commit({type:"admission",value:{status:"all",maxPence:1000}}));
  button(priceActions,"£10–£25",()=>commit({type:"admission",value:{status:"all",minPence:1000,maxPence:2500}}));
  const radiusGroup=group("Postcode radius");
  if(!postcodeEnabled){
    el("p",radiusGroup,"Postcode lookup is not enabled yet. Verified venue coordinates and public lookup checks are required before release.");
  }else{
    el("p",radiusGroup,(postcodePresentation?.disclosure??postcodeDisclosure)+" Events without a verified venue point cannot match a radius. Borough and radius filters must both match when selected.");
    el("p",radiusGroup,postcodePresentation?.attribution??postcodeAttribution);
    if(postcodePresentation?.licenceUrl){
      const licence=el("a",radiusGroup,"Open Government Licence");
      licence.href=postcodePresentation.licenceUrl;
    }
    const postcode=input(radiusGroup,"filter-postcode",postcodePresentation?.label??"UK postcode","text");
    postcode.autocomplete="off";postcode.spellcheck=false;postcode.maxLength=12;
    const milesLabel=el("label",radiusGroup,"Radius (miles)");milesLabel.htmlFor="filter-radius-miles";
    const miles=el("select",milesLabel);miles.id=milesLabel.htmlFor;
    for(const n of [0.25,0.5,1,2,3,5,10,15,20,25,50]){
      const opt=el("option",miles,String(n));opt.value=String(n);
    }
    miles.value="5";
    const actions=el("div",radiusGroup);actions.className="filter-actions";
    const apply=button(actions,"Apply postcode radius",()=>submit());
    const reset=button(actions,"Clear postcode radius",()=>resetRadius());
    const message=errorFor(radiusGroup,"filter-postcode-status");
    postcode.setAttribute("aria-describedby",message.id);
    let suppress=false,loading=false;
    const controller=createPostcodeController({
      ...(postcodeLookup?{lookup:postcodeLookup}:{}),
      onRadius(radius){
        if(!suppress)commit({type:"geography",value:{...state.geography,radius}});
      },
      onState(result){
        loading=result.status==="loading";apply.disabled=loading;miles.disabled=loading;
        message.textContent=result.message??(loading?"Looking up postcode…":result.status==="resolved"?"Radius applied.":"");
        if(["invalid","not-found"].includes(result.status))postcode.setAttribute("aria-invalid","true");
        else postcode.removeAttribute("aria-invalid");
        sync();
      }
    });
    function submit(){void controller.submit(postcode.value,Number(miles.value));}
    function resetRadius(silent=false){
      postcode.value="";miles.value="5";
      suppress=silent;
      try{controller.clear();}finally{suppress=false;}
    }
    listen(postcode,"input",()=>{controller.clear();});
    listen(postcode,"keydown",e=>{if(e.key==="Enter"){e.preventDefault();if(!loading)submit();}});
    listen(miles,"change",()=>controller.setMiles(Number(miles.value)));
    radiusControls={reset:resetRadius,dispose:()=>{controller.dispose();postcode.value="";},hasDraft:()=>Boolean(postcode.value||loading),sync(){reset.disabled=!postcode.value&&!loading&&!state.geography.radius;}};
  }
  const applied=el("p",form);applied.className="filter-applied";applied.setAttribute("role","status");
  function pounds(n){return n===null?"":(n/100).toFixed(2);}
  function sync(){
    if(query.value!==state.query)query.value=state.query;
    for(const field of [from,to]){field.min=state.year+"-01-01";field.max=state.year+"-12-31";}
    from.value=state.from??"";to.value=state.to??"";
    for(const node of categoryInputs)node.checked=state.categories.includes(node.value);
    for(const node of boroughInputs)node.checked=state.geography.boroughIds.includes(node.value);
    const a=state.admission;
    status.value=a.status;min.value=pounds(a.minPence);max.value=pounds(a.maxPence);unknown.checked=a.includeUnknown;
    min.disabled=max.disabled=unknown.disabled=a.status==="unknown";
    dateError.textContent="";priceError.textContent="";
    for(const field of [from,to,min,max,status])field.removeAttribute("aria-invalid");
    const count=Number(Boolean(state.query.trim()))+Number(Boolean(state.from||state.to))+Number(Boolean(state.categories.length))+Number(Boolean(state.geography.boroughIds.length))+Number(a.status!=="all"||a.minPence!==null||a.maxPence!==null||a.includeUnknown)+Number(Boolean(state.geography.radius));
    applied.textContent=count?count+" active filter groups":"No filters applied";
    clear.disabled=count===0&&!radiusControls?.hasDraft();
    radiusControls?.sync();
  }
  function commit(action){
    if(disposed)return false;
    if(action.type==="clear")radiusControls?.reset(true);
    state=reduceFilters(state,action);sync();onChange(state,action);return true;
  }
  function dates(){
    try{commit({type:"dates",from:from.value||null,to:to.value||null});}
    catch{dateError.textContent="Choose a valid date range in "+state.year+". The previous valid range is still applied.";from.setAttribute("aria-invalid","true");to.setAttribute("aria-invalid","true");}
  }
  function price(){
    try{
      const isUnknown=status.value==="unknown";
      commit({type:"admission",value:{status:status.value,minPence:isUnknown?null:parsePounds(min.value),maxPence:isUnknown?null:parsePounds(max.value),includeUnknown:!isUnknown&&unknown.checked}});
    }catch{priceError.textContent="Enter non-negative prices with up to two decimal places. Minimum must not exceed maximum. The previous valid range is still applied.";min.setAttribute("aria-invalid","true");max.setAttribute("aria-invalid","true");}
  }
  listen(query,"input",()=>commit({type:"query",value:query.value}));
  for(const field of [from,to])listen(field,"change",dates);
  for(const field of [min,max,status,unknown])listen(field,"change",price);
  root.append(form);sync();
  if(!clear.disabled)advanced.open=true;
  return Object.freeze({getState:()=>state,setState(next){if(!disposed){if(!next.geography.radius)radiusControls?.reset(true);state=next;sync();}},dispose(){disposed=true;radiusControls?.dispose();abort.abort();form.remove();}});
}
