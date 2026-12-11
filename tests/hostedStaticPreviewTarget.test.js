/** @jest-environment node */
import {hostedStaticPreviewTarget} from "../scripts/metadata/hostedStaticPreviewTarget.js";
const base="https://abc123-greater-london-markets-events-calendar.sachinkainth.workers.dev/";
const sha="a".repeat(40);
test("accepts explicit non-production preview, full commit and expected gate",()=>{
 expect(hostedStaticPreviewTarget(base,sha,"enabled")).toEqual({url:base,sha,mode:"enabled"});
 expect(hostedStaticPreviewTarget(base,sha,"disabled").mode).toBe("disabled");
});
test.each(["https://greater-london-markets-events-calendar.sachinkainth.workers.dev/","https://sachinkainth.github.io/greater-london-markets-events-calendar/","https://abc123-greater-london-markets-events-calendar.sachinkainth.workers.dev.evil.example/","http://abc123-greater-london-markets-events-calendar.sachinkainth.workers.dev/",base+"other",base+"?x=1",base+"#x"])("rejects unapproved preview URL %s",url=>{
 expect(()=>hostedStaticPreviewTarget(url,sha,"enabled")).toThrow();
});
test("rejects ambiguous build or gate selection",()=>{
 expect(()=>hostedStaticPreviewTarget(base,"abcd","enabled")).toThrow();
 expect(()=>hostedStaticPreviewTarget(base,sha,"auto")).toThrow();
});
