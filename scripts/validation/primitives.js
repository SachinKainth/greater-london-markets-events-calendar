const nonblank = value => typeof value === "string" && value.trim().length > 0;
const integer = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;

export function validDate(value, year) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y,m,d] = value.split("-").map(Number);
  if (!integer(y,1900,9999) || (year !== undefined && y !== year) || !integer(m,1,12)) return false;
  const leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
  return integer(d,1,[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][m-1]);
}
export function validUrl(value) {
  if (!nonblank(value) || !/^https?:\/\//i.test(value) || /\s/.test(value)) return false;
  try { const parsed = new URL(value); return Boolean(parsed.hostname) && !parsed.username && !parsed.password; }
  catch { return false; }
}
