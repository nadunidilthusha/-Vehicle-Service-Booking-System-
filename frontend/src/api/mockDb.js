// api/mockDb.js – fake database (browser localStorage) used while the backend is not ready.
// It is only used when VITE_USE_MOCK is not "false". You can delete this file once the API works.
import { isoDate } from "../utils/formatDate";
import { TIME_SLOTS, DEFAULT_SITE } from "../utils/constants";

const KB = "gl_r_bookings", KS = "gl_r_services", KSITE = "gl_r_site";
export const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms));

function rnd(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const seedServices = () => [
  { _id: "s1", name: "Oil change", description: "Engine oil and filter replacement for smoother running.", duration: "45 min" },
  { _id: "s2", name: "Full service", description: "Complete inspection, fluids, filters and safety checks.", duration: "3 hrs" },
  { _id: "s3", name: "Brake service", description: "Pads, discs and brake fluid check for safe stopping.", duration: "1.5 hrs" },
  { _id: "s4", name: "Tyre rotation & alignment", description: "Even tyre wear and a straight, stable drive.", duration: "1 hr" },
  { _id: "s5", name: "Battery check", description: "Battery health test and replacement if needed.", duration: "30 min" },
  { _id: "s6", name: "AC service", description: "Cooling check, gas refill and cabin cleaning.", duration: "1.5 hrs" },
];

function seedBookings() {
  const r = rnd(11), out = [], used = {};
  const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const N = ["Nimal Perera", "Sanduni Rathnayake", "Kasun Wijesinghe", "Ayesha Fernando", "Tharindu Silva", "Malini Jayawardena", "Ruwan Gunasekara", "Dilani Peiris", "Chamara Herath", "Nadeesha Kumari", "Isuru Bandara", "Pavithra Senanayake"];
  const V = ["CAB-4821", "KP-3340", "WP BDG-7712", "NC-5590", "CBA-1208", "KV-9031", "WP CAR-2255", "SP-6104"];
  const NOTE = ["", "", "", "Customer reports a noise from the front brakes.", "Please check the AC filter as well.", "Vehicle due for yearly inspection.", ""];
  const S = seedServices().map((x) => x.name);
  for (let i = 0; i < 44; i++) {
    const d = new Date(t0);
    d.setDate(d.getDate() + Math.floor(r() * 26) - 18);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    const ds = isoDate(d), past = d < t0, x = r();
    const status = past ? (x < 0.62 ? "Completed" : x < 0.8 ? "Rejected" : "Approved") : x < 0.55 ? "Pending" : x < 0.9 ? "Approved" : "Rejected";
    const cr = new Date(d);
    cr.setDate(cr.getDate() - 1 - Math.floor(r() * 3));
    cr.setHours(9 + Math.floor(r() * 8), Math.floor(r() * 60));
    let ref;
    do { ref = `GL-${ds.replace(/-/g, "")}-${(46656 + Math.floor(r() * 1000000)).toString(36).toUpperCase().slice(0, 4)}`; } while (used[ref]);
    used[ref] = 1;
    const at = new Date(cr.getTime() + 36e5 * 3);
    const history = [{ status: "Pending", at: cr.toISOString(), note: "Booking submitted online", by: "Customer" }];
    if (status === "Approved" || status === "Completed") history.push({ status: "Approved", at: at.toISOString(), note: "Slot confirmed", by: "Admin" });
    if (status === "Completed") history.push({ status: "Completed", at: new Date(d.getTime() + 36e5 * 16).toISOString(), note: "Service finished and vehicle handed over", by: "Admin" });
    if (status === "Rejected") history.push({ status: "Rejected", at: at.toISOString(), note: "Requested slot unavailable", by: "Admin" });
    out.push({
      _id: `b${i + 1}`, reference: ref,
      customerName: N[Math.floor(r() * N.length)],
      phone: `07${10000000 + Math.floor(r() * 89999999)}`,
      vehicleNumber: V[Math.floor(r() * V.length)],
      serviceType: S[Math.floor(r() * S.length)],
      date: ds, time: TIME_SLOTS[Math.floor(r() * TIME_SLOTS.length)],
      status, createdAt: cr.toISOString(), notes: NOTE[Math.floor(r() * NOTE.length)], history,
    });
  }
  return out;
}

let cache = {};
function read(key, seed) {
  if (cache[key]) return cache[key];
  try { const v = JSON.parse(localStorage.getItem(key)); if (v) return (cache[key] = v); } catch { /* ignore */ }
  cache[key] = seed();
  write(key, cache[key]);
  return cache[key];
}
function write(key, value) {
  cache[key] = value;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
}

export const readBookings = () => read(KB, seedBookings);
export const writeBookings = (v) => write(KB, v);
export const readServices = () => read(KS, seedServices);
export const writeServices = (v) => write(KS, v);
export const readSite = () => ({ ...DEFAULT_SITE, ...(read(KSITE, () => ({}))) });
export const writeSite = (v) => write(KSITE, v);
export const clearSite = () => { cache[KSITE] = {}; try { localStorage.removeItem(KSITE); } catch { /* ignore */ } };
