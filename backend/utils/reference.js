// utils/reference.js – creates booking references like GL-20261214-K7P2
import crypto from "node:crypto";
import Booking from "../models/Booking.js";

export async function generateReference(date) {
  for (let i = 0; i < 8; i++) {
    const code = crypto.randomBytes(4).readUInt32BE(0).toString(36).toUpperCase().padStart(4, "0").slice(-4);
    const ref = `GL-${date.replace(/-/g, "")}-${code}`;
    if (!(await Booking.exists({ reference: ref }))) return ref;
  }
  return `GL-${date.replace(/-/g, "")}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}
