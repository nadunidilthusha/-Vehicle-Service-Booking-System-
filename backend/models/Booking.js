// models/Booking.js – a service booking
import mongoose from "mongoose";
import { STATUSES, TIME_SLOTS } from "../utils/constants.js";

const historySchema = new mongoose.Schema(
  {
    status: { type: String, enum: STATUSES, required: true },
    at: { type: Date, default: Date.now },
    note: { type: String, default: "", maxlength: 300 },
    by: { type: String, default: "Admin" }, // "Customer" or the admin's username
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    reference: { type: String, required: true, unique: true, index: true }, // e.g. GL-20261214-K7P2
    customerName: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    phone: { type: String, required: true, trim: true },
    vehicleNumber: { type: String, required: true, trim: true, uppercase: true },
    serviceType: { type: String, required: true, trim: true, maxlength: 80 },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ }, // YYYY-MM-DD
    time: { type: String, required: true, enum: TIME_SLOTS },
    status: { type: String, enum: STATUSES, default: "Pending", index: true },
    notes: { type: String, default: "", maxlength: 500 },
    history: { type: [historySchema], default: [] },
  },
  { timestamps: true }
);

bookingSchema.index({ date: 1, time: 1, status: 1 }); // used for the time-slot capacity check
bookingSchema.index({ createdAt: -1 });

bookingSchema.set("toJSON", {
  transform: (_doc, ret) => { delete ret.__v; return ret; },
});

export default mongoose.model("Booking", bookingSchema);
