// Pure, read-only cutover planner. No GitHub, filesystem, network or deployment writes.
export const CUTOVER = Object.freeze({
  targetYear: 2027,
  previousYear: 2026,
  start: "2027-01-01T00:00:00Z",
  end: "2027-01-02T00:00:00Z",
  snapshot: "11d19f773545f20128b62648ca200b9e860ea070f7c7275882ae2572ee1b296c",
  releaseId: 477335493
});
const shaPattern = /^[a-f0-9]{40}$/;
const digestPattern = /^[a-f0-9]{64}$/;
const paths = Object.freeze(["config/calendar.config.js", "config/postcode.config.js"]);
function validLock(lock) {
  return lock?.schemaVersion === 1 && lock.status === "approved-published" &&
    lock.scope === "GB" && lock.releaseId === CUTOVER.releaseId &&
    lock.provenanceSha256 === CUTOVER.snapshot &&
    lock.tag === "postcode-gb-" + CUTOVER.snapshot &&
    digestPattern.test(lock.archiveSha256 ?? "") &&
    Number.isInteger(lock.archiveBytes) && lock.archiveBytes > 0 &&
    Number.isInteger(lock.independentVerificationRun) &&
    Number.isInteger(lock.independentVerificationArtifact);
}
function validData(data) {
  return data?.year === CUTOVER.targetYear &&
    Array.isArray(data.individualEvents) && data.individualEvents.length > 0;
}
export function planCutover({now, baseSha, year, postcode, lock, data}) {
  const result = (status, reason, changes = []) => ({
    status, reason, targetYear: CUTOVER.targetYear, baseSha: shaPattern.test(baseSha ?? "") ? baseSha : null,
    changes
  });
  if (!shaPattern.test(baseSha ?? "")) return result("blocked", "missing-exact-base");
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) return result("blocked", "invalid-clock");
  if (!validLock(lock)) return result("blocked", "unapproved-snapshot");
  if (!validData(data)) return result("blocked", "invalid-target-data");
  if (year === CUTOVER.targetYear && postcode?.enabled === true && postcode.snapshotSha256 === CUTOVER.snapshot)
    return result("noop", "target-already-configured");
  if (year !== CUTOVER.previousYear || postcode?.enabled !== false || postcode.snapshotSha256 !== null)
    return result("blocked", "unexpected-base-configuration");
  if (now.getTime() < Date.parse(CUTOVER.start)) return result("not-due", "before-approved-window");
  if (now.getTime() >= Date.parse(CUTOVER.end)) return result("blocked", "approved-window-expired");
  return result("ready", "approved-window", [
    {path: paths[0], before: CUTOVER.previousYear, after: CUTOVER.targetYear},
    {path: paths[1], before: {enabled:false,snapshotSha256:null}, after: {enabled:true,snapshotSha256:CUTOVER.snapshot}}
  ]);
}
