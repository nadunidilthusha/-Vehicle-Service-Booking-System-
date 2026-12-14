// utils/bookingStats.js – helpers used by the dashboard
import { STATUSES } from "./constants";
import { isoDate } from "./formatDate";

export function countByStatus(bookings) {
  const c = { All: bookings.length };
  STATUSES.forEach((s) => (c[s] = 0));
  bookings.forEach((b) => (c[b.status] = (c[b.status] || 0) + 1));
  return c;
}

// number of appointments for each of the last `days` days (oldest first)
export function bookingsPerDay(bookings, days) {
  const map = {};
  bookings.forEach((b) => (map[b.date] = (map[b.date] || 0) + 1));
  const out = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    out.push({ date: d, key: isoDate(d), count: map[isoDate(d)] || 0 });
  }
  return out;
}

// this week's appointments minus last week's
export function weekDelta(bookings) {
  let a = 0, b = 0;
  const now = new Date();
  bookings.forEach((x) => {
    const diff = (now - new Date(`${x.date}T00:00`)) / 864e5;
    if (diff >= 0 && diff < 7) a++;
    else if (diff >= 7 && diff < 14) b++;
  });
  return a - b;
}
