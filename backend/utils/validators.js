// utils/validators.js – checks the data sent by the websites (same rules as the frontend forms)
import { TIME_SLOTS, STATUSES } from "./constants.js";
import { isRealDate, isSunday, nowMinutes, timeToMinutes } from "./time.js";
import { todayInTz } from "./time.js";

const str = (v) => (typeof v === "string" ? v.trim() : "");

export function validateLogin(body) {
  const errors = {};
  const username = str(body.username);
  const password = typeof body.password === "string" ? body.password : "";
  if (!username) errors.username = "Username is required.";
  if (!password) errors.password = "Password is required.";
  return { errors, values: { username, password } };
}

// Booking fields.  `existing` = the saved booking when a customer edits it (unchanged date/time/service are not re-checked)
export function validateBookingInput(body, existing = null) {
  const errors = {};
  const v = {
    customerName: str(body.customerName),
    phone: str(body.phone),
    vehicleNumber: str(body.vehicleNumber).toUpperCase(),
    serviceType: str(body.serviceType),
    date: str(body.date),
    time: str(body.time),
  };

  if (v.customerName.length < 2) errors.customerName = "Enter your full name.";
  else if (v.customerName.length > 80) errors.customerName = "The name is too long.";
  if (!/^[+]?[0-9\s-]{9,15}$/.test(v.phone)) errors.phone = "Enter a valid phone number, e.g. 0771234567.";
  if (!/^[A-Z0-9\s-]{4,10}$/.test(v.vehicleNumber)) errors.vehicleNumber = "Enter a valid vehicle number, e.g. CAB-4821.";
  if (!v.serviceType) errors.serviceType = "Select a service.";

  const dateChanged = !existing || existing.date !== v.date;
  const timeChanged = !existing || existing.time !== v.time;

  if (!v.date) errors.date = "Choose a date.";
  else if (!isRealDate(v.date)) errors.date = "Enter a valid date.";
  else if (isSunday(v.date)) errors.date = "We're closed on Sundays. Please choose another day.";
  else if (dateChanged && v.date < todayInTz()) errors.date = "Choose a date that is not in the past.";

  if (!v.time) errors.time = "Choose a time slot.";
  else if (!TIME_SLOTS.includes(v.time)) errors.time = "Choose one of the available time slots.";
  else if (!errors.date && (dateChanged || timeChanged) && v.date === todayInTz() && timeToMinutes(v.time) <= nowMinutes()) {
    errors.time = "That time has already passed. Please choose a later time.";
  }
  return { errors, values: v, dateChanged, timeChanged };
}

export function validateStatusInput(body) {
  const errors = {};
  const status = str(body.status);
  const note = str(body.note);
  if (!STATUSES.includes(status)) errors.status = `Status must be one of: ${STATUSES.join(", ")}.`;
  if (note.length > 300) errors.note = "The note is too long (300 characters at most).";
  return { errors, values: { status, note } };
}

export function validateServiceInput(body) {
  const errors = {};
  const v = { name: str(body.name), description: str(body.description), duration: str(body.duration) };
  if (v.name.length < 2) errors.name = "Enter a category name (at least 2 characters).";
  else if (v.name.length > 80) errors.name = "The category name is too long.";
  if (v.description.length > 300) errors.description = "The description is too long (300 characters at most).";
  if (v.duration.length > 40) errors.duration = "The duration is too long.";
  return { errors, values: v };
}

export function validateSiteInput(body) {
  const errors = {};
  const v = {
    brandA: str(body.brandA), brandB: str(body.brandB),
    heroTitle: str(body.heroTitle), heroAccent: str(body.heroAccent), heroSub: str(body.heroSub), heroBtn: str(body.heroBtn),
    heroImage: str(body.heroImage),
    phone: str(body.phone), email: str(body.email), address: str(body.address), hours: str(body.hours),
    annOn: body.annOn === true, annText: str(body.annText),
  };
  if (!v.brandA) errors.brandA = "Enter the brand name.";
  if (v.heroTitle.length < 3) errors.heroTitle = "Enter a headline.";
  if (v.heroSub.length < 10) errors.heroSub = "Enter a short sentence (at least 10 characters).";
  if (!v.heroBtn) errors.heroBtn = "Enter a button label.";
  if (v.heroImage && !/^(data:image\/|https?:\/\/)/i.test(v.heroImage)) errors.heroImage = "Enter a valid image link (https://…).";
  if (v.heroImage.length > 5_000_000) errors.heroImage = "The photo is too large. Use a smaller photo or an image link.";
  if (!/^[+]?[0-9\s()-]{7,20}$/.test(v.phone)) errors.phone = "Enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "Enter a valid email address.";
  if (!v.address) errors.address = "Enter the address.";
  if (!v.hours) errors.hours = "Enter the opening hours.";
  if (v.annOn && !v.annText) errors.annText = "Enter the announcement text or turn the bar off.";
  return { errors, values: v };
}

// throws a 400 whose message is the first problem (the website shows it in a toast)
export function assertValid(errors, HttpError) {
  const keys = Object.keys(errors);
  if (keys.length) throw new HttpError(400, errors[keys[0]], errors);
}
