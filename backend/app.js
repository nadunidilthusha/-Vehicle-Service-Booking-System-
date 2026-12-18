// app.js – builds the Express app (kept separate from server.js so it is easy to test)
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import mongoose from "mongoose";
import { env } from "./config/env.js";
import { apiLimiter } from "./middleware/rateLimiters.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import siteRoutes from "./routes/siteRoutes.js";

const app = express();
if (env.trustProxy) app.set("trust proxy", 1);

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(
  cors({
    origin(origin, cb) {
      // allow the customer site, the admin site and tools without an origin (Postman, curl)
      if (!origin || env.clientUrls.includes(origin)) return cb(null, true);
      return cb(new Error(`Origin ${origin} is not allowed by CORS`));
    },
  })
);
app.use(express.json({ limit: "6mb" })); // 6 MB so an uploaded hero photo fits
if (!env.isProd) app.use(morgan("dev"));
app.use("/api", apiLimiter);

app.get("/api/health", (_req, res) =>
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected", time: new Date().toISOString() })
);

app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/site-settings", siteRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
