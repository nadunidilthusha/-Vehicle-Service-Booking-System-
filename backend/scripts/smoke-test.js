// scripts/smoke-test.js – checks the running API end to end:   npm run smoke
// (start the API first with  npm run dev)  Uses ADMIN_USERNAME / ADMIN_PASSWORD from .env.
import "dotenv/config";

const BASE = process.env.API_URL || `http://localhost:${process.env.PORT || 5000}/api`;
const ADMIN = { username: process.env.ADMIN_USERNAME || "admin", password: process.env.ADMIN_PASSWORD || "admin123" };

let passed = 0, failed = 0, token = "";
const ok = (name, cond, extra = "") => { if (cond) { passed++; console.log(`  ✔ ${name}`); } else { failed++; console.log(`  ✘ ${name} ${extra}`); } };

async function call(method, path, body, auth = false) {
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json", ...(auth && token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { /* no body */ }
  return { status: res.status, data };
}

const nextWeekday = (plus = 3) => {
  const d = new Date(); d.setDate(d.getDate() + plus);
  if (d.getDay() === 0) d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const nextSunday = () => { const d = new Date(); d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7)); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

console.log(`Testing ${BASE}\n`);
let r;

console.log("Health");
r = await call("GET", "/health"); ok("API is up and the database is connected", r.status === 200 && r.data.database === "connected");

console.log("\nAdmin login");
r = await call("POST", "/auth/login", { username: ADMIN.username, password: "wrong-password" }); ok("wrong password is rejected (401)", r.status === 401);
r = await call("POST", "/auth/login", {}); ok("empty login is rejected (400)", r.status === 400);
r = await call("POST", "/auth/login", ADMIN); ok("correct login returns a token", r.status === 200 && !!r.data.token && r.data.user.username === ADMIN.username.toLowerCase());
token = r.data.token;
r = await call("GET", "/auth/me", null, true); ok("/auth/me works with the token", r.status === 200);
r = await call("GET", "/bookings"); ok("admin routes need a login (401)", r.status === 401);

console.log("\nServices");
r = await call("GET", "/services"); ok("public can list services", r.status === 200 && Array.isArray(r.data) && r.data.length >= 1);
const firstService = r.data[0];
r = await call("POST", "/services", { name: "Wheel balancing", description: "Smooth ride", duration: "1 hr" }); ok("creating a category needs a login", r.status === 401);
r = await call("POST", "/services", { name: "Wheel balancing", description: "Smooth ride", duration: "1 hr" }, true); ok("admin can add a category", r.status === 201 && !!r.data._id);
const svc = r.data;
r = await call("POST", "/services", { name: "wheel BALANCING" }, true); ok("duplicate name is rejected (409)", r.status === 409);
r = await call("PUT", `/services/${svc._id}`, { name: "Wheel balancing & alignment", description: "x", duration: "2 hrs" }, true); ok("admin can edit a category", r.status === 200 && r.data.name === "Wheel balancing & alignment");

console.log("\nWebsite settings");
r = await call("GET", "/site-settings"); ok("public can read site settings (with defaults)", r.status === 200 && !!r.data.heroTitle && !r.data._id);
const site = r.data;
r = await call("PUT", "/site-settings", { ...site, email: "bad" }, true); ok("invalid email is rejected (400)", r.status === 400);
r = await call("PUT", "/site-settings", { ...site, heroTitle: "Drive Safe, Drive", heroAccent: "Worry Free", annOn: true, annText: "10% off" }, true); ok("admin can save site settings", r.status === 200 && r.data.heroTitle === "Drive Safe, Drive");
r = await call("GET", "/site-settings"); ok("saved settings are public", r.data.heroAccent === "Worry Free" && r.data.annOn === true);

console.log("\nCustomer booking");
const good = { customerName: "Nimal Perera", phone: "0771234567", vehicleNumber: "cab-4821", serviceType: firstService.name, date: nextWeekday(3), time: "10:00 AM" };
r = await call("POST", "/bookings", { ...good, customerName: "N" }); ok("short name is rejected (400)", r.status === 400);
r = await call("POST", "/bookings", { ...good, date: nextSunday() }); ok("Sunday is rejected (400)", r.status === 400 && /Sunday/.test(r.data.message));
r = await call("POST", "/bookings", { ...good, date: "2020-01-06" }); ok("past date is rejected (400)", r.status === 400);
r = await call("POST", "/bookings", { ...good, serviceType: "Moon landing" }); ok("unknown service is rejected (400)", r.status === 400);
r = await call("POST", "/bookings", { ...good, time: "03:30 AM" }); ok("invalid time slot is rejected (400)", r.status === 400);
r = await call("POST", "/bookings", good); ok("valid booking is created (201) with a reference", r.status === 201 && /^GL-\d{8}-[A-Z0-9]{4,6}$/.test(r.data.reference) && r.data.status === "Pending");
const booking = r.data;
ok("vehicle number is saved in capitals", booking.vehicleNumber === "CAB-4821");
ok("history starts with 'Booking submitted online'", booking.history.length === 1 && booking.history[0].by === "Customer");

console.log("\nFind, edit and cancel (customer)");
r = await call("GET", `/bookings/lookup?reference=${booking.reference.toLowerCase()}&phone=0000000000`); ok("wrong phone is not found (404)", r.status === 404);
r = await call("GET", `/bookings/lookup?reference=${booking.reference.toLowerCase()}&phone=%2B94%2077%20123%204567`); ok("reference + phone (different format) finds the booking", r.status === 200 && r.data._id === booking._id);
r = await call("PUT", `/bookings/${booking._id}`, { ...good, customerName: "Hacker", verifyPhone: "0000000000" }); ok("editing with a wrong phone is refused (404)", r.status === 404);
r = await call("PUT", `/bookings/${booking._id}`, { ...good, customerName: "Nimal P. Perera", verifyPhone: "0771234567" }); ok("customer can edit a Pending booking", r.status === 200 && r.data.customerName === "Nimal P. Perera" && r.data.history.length === 2);

console.log("\nAdmin manages the booking");
r = await call("GET", "/bookings", null, true); ok("admin lists bookings (array)", r.status === 200 && Array.isArray(r.data) && r.data.some((b) => b._id === booking._id));
r = await call("GET", `/bookings/${booking._id}`, null, true); ok("admin opens one booking", r.status === 200 && r.data.reference === booking.reference);
r = await call("GET", "/bookings/not-an-id", null, true); ok("bad id gives 404", r.status === 404);
r = await call("PUT", `/bookings/${booking._id}/status`, { status: "Flying" }, true); ok("unknown status is rejected (400)", r.status === 400);
r = await call("PUT", `/bookings/${booking._id}/status`, { status: "Approved", note: "Slot confirmed" }, true); ok("admin approves the booking", r.status === 200 && r.data.status === "Approved" && r.data.history.at(-1).by === ADMIN.username.toLowerCase());
r = await call("PUT", `/bookings/${booking._id}`, { ...good, time: "11:00 AM", customerName: "Nimal P. Perera", verifyPhone: "0771234567" }); ok("editing an Approved booking sends it back to Pending", r.status === 200 && r.data.status === "Pending" && r.data.time === "11:00 AM");
r = await call("PUT", `/bookings/${booking._id}/cancel`, { phone: "0000000000" }); ok("cancel with a wrong phone is refused (404)", r.status === 404);
r = await call("PUT", `/bookings/${booking._id}/cancel`, { phone: "0771234567" }); ok("customer can cancel", r.status === 200 && r.data.status === "Cancelled");
r = await call("PUT", `/bookings/${booking._id}`, { ...good, verifyPhone: "0771234567" }); ok("a cancelled booking cannot be edited (400)", r.status === 400);
r = await call("GET", "/bookings?status=Cancelled", null, true); ok("admin can filter by status", r.status === 200 && r.data.some((b) => b._id === booking._id));

console.log("\nCleanup");
r = await call("DELETE", `/bookings/${booking._id}`, null, true); ok("admin deletes the booking", r.status === 200);
r = await call("GET", `/bookings/${booking._id}`, null, true); ok("deleted booking is gone (404)", r.status === 404);
r = await call("DELETE", `/services/${svc._id}`, null, true); ok("admin deletes the test category", r.status === 200);
r = await call("PUT", "/site-settings", { ...site }, true); ok("site settings restored", r.status === 200);

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
