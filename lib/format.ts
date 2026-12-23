const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthsLong = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-03-19" -> "19 Mar 2026" (no time zone involved). */
export function formatDay(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

export function formatRange(start: string, end?: string) {
  return end ? `${formatDay(start)} – ${formatDay(end)}` : formatDay(start);
}

/** "2026-03-19" -> "March 2026" */
export function monthKey(iso: string) {
  const [y, m] = iso.split("-").map(Number);
  return `${monthsLong[m - 1]} ${y}`;
}
