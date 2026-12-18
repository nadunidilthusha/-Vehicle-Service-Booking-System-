// scripts/demoData.js – makes ~40 sample bookings around today (for demos)
import { TIME_SLOTS } from "../utils/constants.js";
import { DEFAULT_SERVICES } from "../config/defaults.js";

function rnd(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function makeDemoBookings(count = 40) {
  const r = rnd(11), used = new Set(), out = [];
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const names = ["Nimal Perera", "Sanduni Rathnayake", "Kasun Wijesinghe", "Ayesha Fernando", "Tharindu Silva", "Malini Jayawardena", "Ruwan Gunasekara", "Dilani Peiris", "Chamara Herath", "Nadeesha Kumari", "Isuru Bandara", "Pavithra Senanayake"];
  const vehicles = ["CAB-4821", "KP-3340", "WP BDG-7712", "NC-5590", "CBA-1208", "KV-9031", "WP CAR-2255", "SP-6104"];
  const notes = ["", "", "", "Customer reports a noise from the front brakes.", "Please check the AC filter as well.", "Vehicle due for yearly inspection.", ""];
  const services = DEFAULT_SERVICES.map((s) => s.name);

  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + Math.floor(r() * 26) - 18);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    const date = iso(d), past = d < today, x = r();
    const status = past ? (x < 0.62 ? "Completed" : x < 0.8 ? "Rejected" : "Approved") : x < 0.55 ? "Pending" : x < 0.9 ? "Approved" : "Rejected";
    const created = new Date(d);
    created.setDate(created.getDate() - 1 - Math.floor(r() * 3));
    created.setHours(9 + Math.floor(r() * 8), Math.floor(r() * 60));
    let reference;
    do { reference = `GL-${date.replace(/-/g, "")}-${(46656 + Math.floor(r() * 1000000)).toString(36).toUpperCase().slice(0, 4)}`; } while (used.has(reference));
    used.add(reference);
    const decided = new Date(created.getTime() + 36e5 * 3);
    const history = [{ status: "Pending", at: created, note: "Booking submitted online", by: "Customer" }];
    if (status === "Approved" || status === "Completed") history.push({ status: "Approved", at: decided, note: "Slot confirmed", by: "admin" });
    if (status === "Completed") history.push({ status: "Completed", at: new Date(d.getTime() + 36e5 * 16), note: "Service finished and vehicle handed over", by: "admin" });
    if (status === "Rejected") history.push({ status: "Rejected", at: decided, note: "Requested slot unavailable", by: "admin" });
    out.push({
      reference, status, history, date, createdAt: created,
      customerName: names[Math.floor(r() * names.length)],
      phone: `07${10000000 + Math.floor(r() * 89999999)}`,
      vehicleNumber: vehicles[Math.floor(r() * vehicles.length)],
      serviceType: services[Math.floor(r() * services.length)],
      time: TIME_SLOTS[Math.floor(r() * TIME_SLOTS.length)],
      notes: notes[Math.floor(r() * notes.length)],
    });
  }
  return out;
}
