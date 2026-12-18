// utils/constants.js
export const STATUSES = ["Pending", "Approved", "Completed", "Rejected", "Cancelled"];

// a customer can only edit or cancel a booking in these statuses
export const CUSTOMER_EDITABLE = ["Pending", "Approved"];

// bookings in these statuses use up a time slot
export const SLOT_BLOCKING = ["Pending", "Approved"];

export const TIME_SLOTS = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
];
