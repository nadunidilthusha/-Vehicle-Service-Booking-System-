// utils/lastBooking.js – remembers the booking the customer just made (so a page refresh still works)
import { LAST_BOOKING_KEY } from "./constants";

export function saveLastBooking(booking) {
  try { sessionStorage.setItem(LAST_BOOKING_KEY, JSON.stringify(booking)); } catch { /* ignore */ }
}

export function loadLastBooking() {
  try { return JSON.parse(sessionStorage.getItem(LAST_BOOKING_KEY) || "null"); } catch { return null; }
}
