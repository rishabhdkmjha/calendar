export function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isToday(d: Date) {
  return isSameDay(d, new Date());
}

export function clampRange(start: Date | null, end: Date | null) {
  if (!start || !end) return { start, end };
  return start <= end ? { start, end } : { start: end, end: start };
}

export function daysBetween(a: Date, b: Date) {
  return Math.round(Math.abs(b.getTime() - a.getTime()) / 86400000) + 1;
}

export function formatDate(d: Date) {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function formatShort(d: Date) {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function monthKey(year: number, month: number) {
  return `${year}-${month}`;
}

export function rangeKey(start: Date, end: Date) {
  const { start: a, end: b } = clampRange(start, end);
  return `range_${a!.toISOString().slice(0, 10)}_${b!.toISOString().slice(0, 10)}`;
}
