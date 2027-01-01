import {mountFilterControls} from "../js/core/filterControls.js";
import {initialFilterState} from "../js/core/filterState.js";
import {lookupStaticPostcode} from "../js/core/staticPostcodeLookup.js";
import {createPostcodeController} from "../js/core/postcodeLookup.js";

test("static presentation identifies GB coverage and local unit matching",()=>{
 document.body.innerHTML='<div id="filters"></div>';
 const root=document.getElementById("filters");
 const adapter=mountFilterControls(root,{initialState:initialFilterState(2027),onChange:jest.fn(),postcodeEnabled:true,postcodeLookup:lookupStaticPostcode});
 try{
  expect(root.textContent).toContain("Great Britain postcode");
  expect(root.textContent).toContain("matched on your device");
  expect(root.textContent).not.toContain("sends it to Postcodes.io");
  expect(root.textContent).toContain("Royal Mail");
  expect(root.querySelector('a[href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"]')).not.toBeNull();
 }finally{adapter.dispose();}
});
test("an enabled control without an explicit lookup remains unavailable",()=>{
 document.body.innerHTML='<div id="filters"></div>';
 const root=document.getElementById("filters");
 const adapter=mountFilterControls(root,{initialState:initialFilterState(2027),onChange:jest.fn(),postcodeEnabled:true});
 try{
  expect(root.querySelector("#filter-postcode")).toBeNull();
  expect(root.textContent).toContain("Postcode lookup is not enabled yet");
 }finally{adapter.dispose();}
});
test("Northern Ireland is explicitly unsupported and never fetched",async()=>{
 const fetcher=jest.fn(),onState=jest.fn(),onRadius=jest.fn();
 const controller=createPostcodeController({onState,onRadius,lookup:(input,options)=>lookupStaticPostcode(input,{...options,fetcher})});
 try{
  await controller.submit("BT1 5GS",5);
  expect(onState).toHaveBeenLastCalledWith({status:"unsupported-region",message:expect.stringContaining("Northern Ireland")});
  expect(fetcher).not.toHaveBeenCalled();
  expect(onRadius).toHaveBeenLastCalledWith(null);
 }finally{controller.dispose();}
});
