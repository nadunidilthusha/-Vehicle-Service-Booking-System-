// utils/validators.js – each function returns an object of error messages ({} = valid)
export function validateLogin({ username, password }) {
  const e = {};
  if (!username.trim()) e.username = "Username is required.";
  else if (username.trim().length < 3) e.username = "Username must be at least 3 characters.";
  if (!password) e.password = "Password is required.";
  else if (password.length < 6) e.password = "Password must be at least 6 characters.";
  return e;
}

export function validateCategory({ name }, existingNames = []) {
  const e = {};
  const n = name.trim();
  if (n.length < 2) e.name = "Enter a category name (at least 2 characters).";
  else if (existingNames.some((x) => x.toLowerCase() === n.toLowerCase()))
    e.name = "A category with this name already exists.";
  return e;
}

export function validateSite(s) {
  const e = {};
  if (!s.brandA.trim()) e.brandA = "Enter the brand name.";
  if (s.heroTitle.trim().length < 3) e.heroTitle = "Enter a headline.";
  if (s.heroSub.trim().length < 10) e.heroSub = "Enter a short sentence (at least 10 characters).";
  if (!s.heroBtn.trim()) e.heroBtn = "Enter a button label.";
  if (s.heroImage && !/^(data:image|https?:\/\/)/i.test(s.heroImage))
    e.heroImage = "Enter a valid image link (https://…).";
  if (!/^[+]?[0-9\s()-]{7,20}$/.test(s.phone.trim())) e.phone = "Enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim())) e.email = "Enter a valid email address.";
  if (!s.address.trim()) e.address = "Enter the address.";
  if (!s.hours.trim()) e.hours = "Enter the opening hours.";
  if (s.annOn && !s.annText.trim()) e.annText = "Enter the announcement text or turn the bar off.";
  return e;
}

// customer booking form (also used when a customer edits a booking)
export function validateBooking(v) {
  const e = {};
  if (v.customerName.trim().length < 2) e.customerName = "Enter your full name.";
  if (!/^[+]?[0-9\s-]{9,15}$/.test(v.phone.trim())) e.phone = "Enter a valid phone number, e.g. 0771234567.";
  if (!/^[A-Z0-9\s-]{4,10}$/.test(v.vehicleNumber.trim().toUpperCase())) e.vehicleNumber = "Enter a valid vehicle number, e.g. CAB-4821.";
  if (!v.serviceType) e.serviceType = "Select a service.";
  if (!v.date) e.date = "Choose a date.";
  else if (new Date(`${v.date}T00:00`).getDay() === 0) e.date = "We're closed on Sundays. Please choose another day.";
  else if (new Date(`${v.date}T23:59`) < new Date()) e.date = "Choose a date that is not in the past.";
  if (!v.time) e.time = "Choose a time slot.";
  return e;
}
