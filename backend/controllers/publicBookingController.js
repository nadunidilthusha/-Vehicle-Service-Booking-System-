// controllers/publicBookingController.js – what a CUSTOMER can do (no login needed)
import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import ServiceCategory from "../models/ServiceCategory.js";
import { env } from "../config/env.js";
import { CUSTOMER_EDITABLE, SLOT_BLOCKING } from "../utils/constants.js";
import { HttpError } from "../utils/httpError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { samePhone } from "../utils/phone.js";
import { generateReference } from "../utils/reference.js";
import { validateBookingInput, assertValid } from "../utils/validators.js";

// finds the booking AND checks the phone number (a wrong phone looks like "not found")
async function loadOwnBooking(id, phone) {
  const booking = mongoose.isValidObjectId(id) ? await Booking.findById(id) : null;
  if (!booking || !samePhone(booking.phone, phone)) throw new HttpError(404, "Booking not found");
  return booking;
}

async function assertServiceExists(name) {
  const found = await ServiceCategory.exists({ nameKey: name.toLowerCase() });
  if (!found) throw new HttpError(400, "Select a service from the list.", { serviceType: "Select a service from the list." });
}

// is the time slot already full?  (excludeId = the booking being edited)
async function assertSlotFree(date, time, excludeId = null) {
  if (!env.slotCapacity) return; // 0 = unlimited
  const filter = { date, time, status: { $in: SLOT_BLOCKING } };
  if (excludeId) filter._id = { $ne: excludeId };
  if ((await Booking.countDocuments(filter)) >= env.slotCapacity) {
    throw new HttpError(409, "That time slot is fully booked. Please choose another time.", { time: "That time slot is fully booked." });
  }
}

// POST /api/bookings  { customerName, phone, vehicleNumber, serviceType, date, time }  ->  booking (201)
export const createBooking = asyncHandler(async (req, res) => {
  const { errors, values } = validateBookingInput(req.body);
  assertValid(errors, HttpError);
  await assertServiceExists(values.serviceType);
  await assertSlotFree(values.date, values.time);

  const booking = await Booking.create({
    ...values,
    reference: await generateReference(values.date),
    status: "Pending",
    history: [{ status: "Pending", at: new Date(), note: "Booking submitted online", by: "Customer" }],
  });
  res.status(201).json(booking);
});

// GET /api/bookings/lookup?reference=GL-...&phone=0771234567  ->  booking
export const lookupBooking = asyncHandler(async (req, res) => {
  const reference = String(req.query.reference || "").trim().toUpperCase();
  const phone = String(req.query.phone || "");
  const booking = reference ? await Booking.findOne({ reference }) : null;
  if (!booking || !samePhone(booking.phone, phone)) {
    throw new HttpError(404, "No booking matches these details. Check the reference and phone number.");
  }
  res.json(booking);
});

// PUT /api/bookings/:id  { ...fields, verifyPhone }  ->  booking
// Only Pending / Approved bookings can be edited. Editing an Approved booking sends it back to Pending.
export const updateMyBooking = asyncHandler(async (req, res) => {
  const booking = await loadOwnBooking(req.params.id, req.body.verifyPhone);
  if (!CUSTOMER_EDITABLE.includes(booking.status)) throw new HttpError(400, "This booking can no longer be edited.");

  const { errors, values, dateChanged, timeChanged } = validateBookingInput(req.body, booking);
  assertValid(errors, HttpError);
  if (values.serviceType !== booking.serviceType) await assertServiceExists(values.serviceType);
  if (dateChanged || timeChanged) await assertSlotFree(values.date, values.time, booking._id);

  const changed = Object.keys(values).some((k) => booking[k] !== values[k]);
  if (!changed) return res.json(booking);

  const wasApproved = booking.status === "Approved";
  Object.assign(booking, values);
  if (wasApproved) booking.status = "Pending"; // the team has to approve the new details again
  booking.history.push({
    status: booking.status, at: new Date(), by: "Customer",
    note: wasApproved ? "Edited by customer – awaiting re-approval" : "Details updated by customer",
  });
  await booking.save();
  res.json(booking);
});

// PUT /api/bookings/:id/cancel  { phone }  ->  booking
export const cancelMyBooking = asyncHandler(async (req, res) => {
  const booking = await loadOwnBooking(req.params.id, req.body.phone);
  if (!CUSTOMER_EDITABLE.includes(booking.status)) throw new HttpError(400, "This booking can no longer be cancelled.");
  booking.status = "Cancelled";
  booking.history.push({ status: "Cancelled", at: new Date(), note: "Cancelled by customer", by: "Customer" });
  await booking.save();
  res.json(booking);
});
