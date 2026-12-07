import {parseStrictJson} from "../scripts/validation/strictJson.js";
import {data} from "./fixtures/json-compatibility/probe.js";
test("native JSON import retains nested values and null/false",()=>{
 expect(data).toEqual({schemaVersion:1,year:2027,records:[{eventId:"fixture",exclude:{dates:["2027-12-25"]},overrides:{admission:null,appendDateToLink:false},name:"Café – test"}]});
});
test.each([
 '{"name":"first","name":"second"}',
 '{"nested":[{"id":1,"id":2}]}',
 '{"a":1,"\\u0061":2}',
 '{"__proto__":1,"__proto__":2}',
 '{"":1,"":2}'
])("duplicate decoded object keys fail: %s",source=>{
 expect(()=>parseStrictJson(source,"fixture.json")).toThrow(/fixture\.json: duplicate JSON key/);
});
test.each(['{"bad":1,}','[1,]','{"bad":NaN}','{"bad":undefined}','// comment\n{}'])("invalid JSON fails: %s",source=>{
 expect(()=>parseStrictJson(source,"fixture.json")).toThrow(SyntaxError);
});
test("same key in separate objects, escaped quotes and brackets inside text are legal",()=>{
 const source=JSON.stringify([{id:1,value:'{"id":2}'},{id:2,nested:{id:3},name:'a"b\\c'}]);
 expect(parseStrictJson(source)).toEqual(JSON.parse(source));
});
test("accepts standard JSON primitives and preserves special own keys",()=>{
 for(const source of ["null","true","false","-1.25e2",'"hello"','{"__proto__":null}'])expect(parseStrictJson(source)).toEqual(JSON.parse(source));
 expect(Object.hasOwn(parseStrictJson('{"__proto__":null}'),"__proto__")).toBe(true);
});
