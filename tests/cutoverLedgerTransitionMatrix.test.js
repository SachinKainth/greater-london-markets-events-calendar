import {newLedger,nextLedger} from "../scripts/ci/cutoverLedger.js";
const a="a".repeat(40),b="b".repeat(40),c="c".repeat(40),d="d".repeat(40),e="e".repeat(40);
const at="2027-01-01T00:00:00.000Z";
const evidence=["production","privacy"].map((kind,i)=>({kind,runId:i+1,runAttempt:1,artifactId:i+3,workflowSha:a,digest:"sha256:"+"f".repeat(64)}));
const events={
 "baseline-verified":{sha:a,evidence},"activation-pr-opened":{pr:1,headSha:b},
 "activation-merged":{pr:1,sha:c},"activation-verified":{sha:c},
 "premerge-failed":{},"rollback-pr-opened":{pr:2,headSha:d},
 "rollback-merged":{pr:2,sha:e},"rollback-verified":{sha:e},
 "rollback-failed":{},"blocked":{},"notification-failed":{},"notification-sent":{}
};
const event=(type)=>({type,at,runId:"123",...events[type]});
const apply=(l,type)=>nextLedger(l,event(type),l.revision);
const planned=newLedger(),baseline=apply(planned,"baseline-verified"),open=apply(baseline,"activation-pr-opened"),merged=apply(open,"activation-merged"),rollback=apply(merged,"rollback-pr-opened"),restored=apply(rollback,"rollback-merged");
const terminals=[apply(merged,"activation-verified"),apply(planned,"premerge-failed"),apply(restored,"rollback-verified"),apply(restored,"rollback-failed"),apply(planned,"blocked")];
const rows=[
 [planned,["baseline-verified","premerge-failed","blocked"]],
 [baseline,["activation-pr-opened","premerge-failed","blocked"]],
 [open,["activation-merged","premerge-failed","blocked"]],
 [merged,["activation-verified","rollback-pr-opened","rollback-failed","blocked"]],
 [rollback,["rollback-merged","rollback-failed","blocked"]],
 [restored,["rollback-verified","rollback-failed","blocked"]],
 ...terminals.flatMap(l=>[[l,["notification-failed","notification-sent"]],[apply(l,"notification-failed"),["notification-failed","notification-sent"]],[apply(l,"notification-sent"),[]]])
];
const cases=rows.flatMap(([l,allowed])=>Object.keys(events).map(type=>[l.state,l.notification,type,allowed.includes(type),l]));
test.each(cases)("%s (%s): %s allowed=%s",(_state,_notification,type,allowed,l)=>{
 const before=JSON.stringify(l);
 if(allowed){
  const next=apply(l,type);
  expect(next.revision).toBe(l.revision+1);
  expect(next.history.slice(0,-1)).toEqual(l.history);
  expect(next.history.at(-1).type).toBe(type);
 }else expect(()=>apply(l,type)).toThrow();
 expect(JSON.stringify(l)).toBe(before);
});
