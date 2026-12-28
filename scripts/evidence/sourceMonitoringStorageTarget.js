// Fixed repository boundary for operational journals. Only a drill may
// opt in to the separate sandbox; production callers retain their old target.
export const MONITORING_PRIVATE_STATE_REPOSITORY="SachinKainth/greater-london-markets-events-calendar-monitoring-state";
export const CALENDAR_REPOSITORY="SachinKainth/greater-london-markets-events-calendar";
export const ISOLATED_MONITORING_DRILL_REPOSITORY="SachinKainth/greater-london-markets-events-calendar-monitoring-sandbox";

export function monitoringStorageApiRoot({drillBranch=null,drillRepository=null}={}){
 if(drillRepository!==null&&(drillRepository!==ISOLATED_MONITORING_DRILL_REPOSITORY||typeof drillBranch!=="string"||!/^ops\/source-monitoring-storage-drill-[1-9][0-9]*-[1-9][0-9]*$/.test(drillBranch)))throw Error("Invalid isolated monitoring repository or branch");
 return "https://api.github.com/repos/"+(drillRepository??CALENDAR_REPOSITORY);
}
