// routes/bookingRoutes.js   (mounted at /api/bookings)
import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { publicActionLimiter } from "../middleware/rateLimiters.js";
import { listBookings, getBooking, updateStatus, deleteBooking } from "../controllers/bookingController.js";
import { createBooking, lookupBooking, updateMyBooking, cancelMyBooking } from "../controllers/publicBookingController.js";

const router = Router();

// ----- customer (no login) -----
router.post("/", publicActionLimiter, createBooking);
router.get("/lookup", publicActionLimiter, lookupBooking); // must stay above "/:id"
router.put("/:id/cancel", publicActionLimiter, cancelMyBooking);

// ----- admin (login required) -----
router.get("/", protect, listBookings);
router.get("/:id", protect, getBooking);
router.put("/:id/status", protect, updateStatus);
router.delete("/:id", protect, deleteBooking);

// ----- customer edit (verified with the phone number) -----
router.put("/:id", publicActionLimiter, updateMyBooking);

export default router;
