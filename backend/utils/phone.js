// utils/phone.js – compares phone numbers by their last 9 digits (0771234567 = +94 77 123 4567)
export const digits = (s) => String(s || "").replace(/\D/g, "").slice(-9);
export const samePhone = (a, b) => digits(a) !== "" && digits(a) === digits(b);
