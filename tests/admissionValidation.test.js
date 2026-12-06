/** @jest-environment node */
import {validateAdmission} from "../scripts/validation/admission.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const evidence={url:"https://example.com/tickets",reviewedOn:"2026-12-06",verification:"verified"};
const opt=(changes={})=>({label:"General admission",audience:"general",purpose:"admission",status:"paid",price:{kind:"fixed",amountPence:1000},mandatoryFeePence:0,...changes});
const admission=(changes={})=>({status:"paid",currency:"GBP",evidence,options:[opt()],...changes});
const free=()=>opt({status:"free",price:{kind:"fixed",amountPence:0}});
const fields=value=>validateAdmission(value).map(e=>e.field);

test.each([undefined,null,{status:"unknown"},{status:"tbc"}])("allows absent or unknown prices without inventing zero: %p",v=>expect(validateAdmission(v)).toEqual([]));
test("accepts verified paid, free, range, from and up-to options",()=>{
  expect(validateAdmission(admission())).toEqual([]);
  expect(validateAdmission(admission({status:"free",options:[free(),opt({session:"Priority entry"})]}))).toEqual([]);
  for(const price of [{kind:"range",minPence:500,maxPence:1500},{kind:"from",minPence:500},{kind:"up-to",maxPence:1500}])
    expect(validateAdmission(admission({options:[opt({price})]}))).toEqual([]);
});
test.each([
  {kind:"fixed",amountPence:-1},{kind:"fixed",amountPence:1.5},{kind:"fixed",amountPence:"500"},
  {kind:"range",minPence:1200,maxPence:1000},{kind:"from"},{kind:"up-to",maxPence:Infinity},
  {kind:"range",minPence:0,maxPence:500}
])("rejects malformed or contradictory price %p",price=>expect(validateAdmission(admission({options:[opt({price})]})).length).toBeGreaterThan(0));
test("free admission requires known zero fee; paid can be fee-only",()=>{
  expect(fields(admission({status:"free",options:[{...free(),mandatoryFeePence:100}]}))).toContain(".options[0].status");
  expect(fields(admission({status:"free",options:[{...free(),mandatoryFeePence:null}]}))).toContain(".options[0].status");
  expect(validateAdmission(admission({options:[opt({price:{kind:"fixed",amountPence:0},mandatoryFeePence:100})]}))).toEqual([]);
  expect(validateAdmission(admission({options:[opt({mandatoryFeePence:null})]}))).toEqual([]);
});
test("children and concessions do not make general entry free",()=>{
  const options=[opt(),{...free(),audience:"child",label:"Child"}];
  expect(validateAdmission(admission({options}))).toEqual([]);
  expect(fields(admission({status:"free",options}))).toContain(".status");
  expect(validateAdmission(admission({status:"unknown",options:[{...free(),audience:"member"}]}))).toEqual([]);
});
test("voluntary donations and optional extras do not determine entry status",()=>{
  const {mandatoryFeePence,...extra}=opt();
  expect(mandatoryFeePence).toBe(0);
  const options=[free(),{...extra,purpose:"voluntary-donation",label:"Suggested donation"},{...extra,purpose:"optional-extra",label:"Workshop"}];
  expect(validateAdmission(admission({status:"free",options}))).toEqual([]);
  expect(validateAdmission(admission({status:"unknown",options:options.slice(1)}))).toEqual([]);
});
test("rejects missing or unverified evidence and invalid dates or URLs",()=>{
  expect(fields(admission({evidence:undefined}))).toContain(".options[0].inheritedEvidence");
  expect(fields(admission({evidence:{...evidence,verification:"unverified"}}))).toContain(".options[0].inheritedEvidence.verification");
  expect(fields(admission({evidence:{...evidence,reviewedOn:"2026-02-30",url:"javascript:alert(1)"}}))).toEqual(expect.arrayContaining([".evidence.reviewedOn",".evidence.url"]));
  expect(fields(admission({evidence:{...evidence,sourceId:"source:wrong"}}))).toContain(".evidence.sourceId");
});
test("checks currency, unknown fields and known-status evidence scope",()=>{
  expect(fields(admission({currency:"USD",extra:true}))).toEqual(expect.arrayContaining([".currency",".extra"]));
  expect(fields(admission({status:"unknown"}))).toContain(".status");
  expect(fields(admission({options:[]}))).toContain(".status");
});
test("catalogue, dated and monthly overrides validate independently",()=>{
  const catalog={sample:{name:"Sample",location:"Venue",category:"markets",class:"markets",admission:admission()}};
  const calendar={year:2027,status:"provisional",individualEvents:[{eventId:"sample",date:"2027-01-01",overrides:{admission:{status:"tbc"}}}],monthlyEvents:[],weeklyEvents:[{eventId:"sample",overridesByDate:{"2027-01-10":{admission:admission({options:[opt({price:{kind:"fixed",amountPence:-10}})]})}}}]};
  const result=validateEventData(catalog,[calendar]);
  expect(result.errors).toEqual([expect.objectContaining({year:2027,eventId:"sample",field:"weeklyEvents[0].overridesByDate.2027-01-10.admission.options[0].price.amountPence"})]);
});
