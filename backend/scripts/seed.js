// scripts/seed.js – fills the database with starting data
//   npm run seed         -> admin account + default services (only what is missing)
//   npm run seed:demo    -> the same + about 40 sample bookings (only if there are no bookings yet)
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { connectDB } from "../config/db.js";
import { ensureDefaults } from "../config/bootstrap.js";
import Booking from "../models/Booking.js";
import { makeDemoBookings } from "./demoData.js";

const demo = process.argv.includes("--demo");

try {
  await connectDB(env.mongoUri);
  await ensureDefaults();
  if (demo) {
    if ((await Booking.countDocuments()) > 0) {
      console.log("Bookings already exist – demo bookings were not added.");
    } else {
      const list = makeDemoBookings(40);
      await Booking.insertMany(list, { timestamps: false });
      console.log(`✔ ${list.length} demo bookings created`);
    }
  }
  console.log("Seed finished.");
} catch (err) {
  console.error("Seed failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
