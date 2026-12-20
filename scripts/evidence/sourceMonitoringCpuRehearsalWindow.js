// Shared slot mapping for the sandbox workload and offline evidence gate.
export const CPU_REHEARSAL_INTERVAL_MS=15*60*1000;
export const CPU_REHEARSAL_SCHEDULE_GRACE_MS=60*1000;

// Cloudflare scheduled controllers use epoch milliseconds. Allow the first
// minute of the quarter-hour, not arbitrary times within the slot.
export function cpuRehearsalSlotStart(scheduledTime){
 if(!Number.isSafeInteger(scheduledTime)||scheduledTime<0)return null;
 const offset=scheduledTime%CPU_REHEARSAL_INTERVAL_MS;
 return offset<CPU_REHEARSAL_SCHEDULE_GRACE_MS?scheduledTime-offset:null;
}
