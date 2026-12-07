import {formatDate} from "../../js/core/dateUtils.js";
import {categories,boroughs} from "./model.js";
export const monthNames=["January","February","March","April","May","June","July","August","September","October","November","December"];
export function updateUrl(state,toUrl){
 const query=toUrl(state);
 history.replaceState(null,"",location.pathname+(query?"?"+query:"")+location.hash);
}
export const controls=[
 {key:"query",label:"Search",type:"search"},
 {key:"category",label:"Category",options:["",...categories]},
 {key:"boroughs",label:"Example boroughs (multiple)",options:boroughs,multiple:true},
 {key:"maxPrice",label:"Example maximum price (£)",options:["","0","10","25"]},
 {key:"radius",label:"Example radius (miles)",options:["","3","6","10"]}
];
export const caution="Architecture experiment — prices, boroughs and distances are synthetic test fixtures, not visitor information. Regular schedules are usual patterns, not confirmed dates.";

export const today = formatDate(new Date());
