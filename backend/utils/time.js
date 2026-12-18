// utils/time.js – date helpers that use the workshop's time zone
import { env } from "../config/env.js";

// "2026-12-14"
export function todayInTz() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: env.timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

// minutes since midnight in the workshop's time zone
export function nowMinutes() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: env.timezone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour").value) % 24;
  const m = Number(parts.find((p) => p.type === "minute").value);
  return h * 60 + m;
}

// "10:00 AM" -> 600
export function timeToMinutes(t) {
  let h = parseInt(t, 10);
  const m = Number(t.slice(3, 5));
  const pm = /PM/.test(t);
  if (pm && h !== 12) h += 12;
  if (!pm && h === 12) h = 0;
  return h * 60 + m;
}

export function isRealDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

export const isSunday = (s) => new Date(`${s}T00:00:00Z`).getUTCDay() === 0;
