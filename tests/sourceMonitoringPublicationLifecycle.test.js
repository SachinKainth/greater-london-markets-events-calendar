/** @jest-environment node */
import {executeMonitoringPublicationLifecycle} from "../scripts/evidence/sourceMonitoringPublicationLifecycle.js";
function fixture(...statuses){
 const controls={advance:jest.fn(),reader:{mainHead:async()=>"a".repeat(40)},makeAdapter:()=>({read:jest.fn(),append:jest.fn()})};
 for(const status of statuses)controls.advance.mockResolvedValueOnce({status});
 const run=jest.fn(async()=>({status:"finished"})),notify=jest.fn(async()=>({}));
 return {controls,run,notify,assertOwned:async()=>{}};
}
test("pending publication blocks retrieval and notification",async()=>{
 const f=fixture("pending");expect(await executeMonitoringPublicationLifecycle(f)).toEqual({status:"pending"});
 expect(f.run).not.toHaveBeenCalled();expect(f.notify).not.toHaveBeenCalled();
});
test("new pending proposal suppresses notification",async()=>{
 const f=fixture("ready","submitted");expect((await executeMonitoringPublicationLifecycle(f)).status).toBe("submitted");
 expect(f.run).toHaveBeenCalledTimes(1);expect(f.notify).not.toHaveBeenCalled();
});
test("confirmed publication permits notification without new retrieval",async()=>{
 const f=fixture("published");expect((await executeMonitoringPublicationLifecycle(f)).status).toBe("published");
 expect(f.run).not.toHaveBeenCalled();expect(f.notify).toHaveBeenCalledTimes(1);
});
test("finished run with no pending observations can notify",async()=>{
 const f=fixture("ready","ready");expect((await executeMonitoringPublicationLifecycle(f)).status).toBe("finished");expect(f.notify).toHaveBeenCalledTimes(1);
});
test.each(["ready","published"])("final drain of %s never invokes run or notify",async status=>{
 const f=fixture(status);
 expect((await executeMonitoringPublicationLifecycle({...f,finalDrainOnly:true})).status).toBe("drained");
 expect(f.controls.advance).toHaveBeenCalledTimes(1);
 expect(f.run).not.toHaveBeenCalled();expect(f.notify).not.toHaveBeenCalled();
});
test.each(["submitted","pending","held"])("unresolved final drain of %s fails rather than releasing",async status=>{
 const f=fixture(status);
 await expect(executeMonitoringPublicationLifecycle({...f,finalDrainOnly:true})).rejects.toThrow("Final drain requires reviewed publication recovery");
 expect(f.run).not.toHaveBeenCalled();expect(f.notify).not.toHaveBeenCalled();
});
