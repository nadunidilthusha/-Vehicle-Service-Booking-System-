// middleware/rateLimiters.js – slows down people who send too many requests
import rateLimit from "express-rate-limit";

const make = (limit, message) =>
  rateLimit({ windowMs: 15 * 60 * 1000, limit, standardHeaders: true, legacyHeaders: false, message: { message } });

export const apiLimiter = make(600, "Too many requests. Please try again in a few minutes.");
export const loginLimiter = make(10, "Too many login attempts. Please try again in 15 minutes.");
// booking / lookup / edit / cancel (open to everyone, so they are limited)
export const publicActionLimiter = make(60, "Too many requests. Please try again in a few minutes.");
