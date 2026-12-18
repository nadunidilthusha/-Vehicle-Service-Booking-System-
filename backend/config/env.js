// config/env.js – reads the .env file and checks the settings
import "dotenv/config";

const isProd = process.env.NODE_ENV === "production";

let jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || jwtSecret.length < 16 || jwtSecret.startsWith("change-this")) {
  if (isProd) {
    console.error("JWT_SECRET is missing or too weak. Set a long random JWT_SECRET in your environment.");
    process.exit(1);
  }
  console.warn("⚠  JWT_SECRET is not set (or too weak). Using a development secret. Set a real one in .env before going live.");
  jwtSecret = "dev-only-secret-do-not-use-in-production";
}

const list = (v) => (v || "").split(",").map((s) => s.trim()).filter(Boolean);

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  isProd,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/vehicle_service",
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientUrls: list(process.env.CLIENT_URLS || "http://localhost:5173,http://localhost:5174"),
  adminUsername: (process.env.ADMIN_USERNAME || "admin").trim().toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || "admin123",
  slotCapacity: process.env.SLOT_CAPACITY === undefined || process.env.SLOT_CAPACITY === "" ? 3 : Number(process.env.SLOT_CAPACITY),
  timezone: process.env.BUSINESS_TIMEZONE || "Asia/Colombo",
  trustProxy: process.env.TRUST_PROXY === "1",
};
