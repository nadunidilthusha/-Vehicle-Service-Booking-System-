// controllers/bookingController.js – bookings managed by the ADMIN (all routes need a login)
import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import { HttpError } from "../utils/httpError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validateStatusInput, assertValid } from "../utils/validators.js";

const loadBooking = async (id) => {
  const booking = mongoose.isValidObjectId(id) ? await Booking.findById(id) : null;
  if (!booking) throw new HttpError(404, "Booking not found");
  return booking;
};

// GET /api/bookings   (optional ?status=Pending&date=2026-12-14&q=text)  ->  [booking, ...]
export const listBookings = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = String(req.query.status);
  if (req.query.date) filter.date = String(req.query.date);
  if (req.query.q) {
    const q = String(req.query.q).trim().slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(q, "i");
    filter.$or = [{ reference: rx }, { customerName: rx }, { phone: rx }, { vehicleNumber: rx }, { serviceType: rx }];
  }
  res.json(await Booking.find(filter).sort({ createdAt: -1 }));
});

// GET /api/bookings/:id
export const getBooking = asyncHandler(async (req, res) => {
  res.json(await loadBooking(req.params.id));
});

// PUT /api/bookings/:id/status   { status, note }
export const updateStatus = asyncHandler(async (req, res) => {
  const { errors, values } = validateStatusInput(req.body);
  assertValid(errors, HttpError);
  const booking = await loadBooking(req.params.id);
  booking.status = values.status;
  booking.history.push({ status: values.status, at: new Date(), note: values.note || `Status changed to ${values.status}`, by: req.user.username });
  await booking.save();
  res.json(booking);
});

// DELETE /api/bookings/:id
export const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await loadBooking(req.params.id);
  await booking.deleteOne();
  res.json({ message: "Booking deleted" });
});
