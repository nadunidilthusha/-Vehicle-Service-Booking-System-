// middleware/errorHandler.js – turns every error into a clean JSON answer: { message, errors? }
import { HttpError } from "../utils/httpError.js";
import { env } from "../config/env.js";

export function notFound(req, _res, next) {
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  let status = err.status || 500;
  let message = err.message || "Something went wrong.";
  let errors = err.errors;

  if (err.name === "ValidationError" && err.errors) { // Mongoose validation
    status = 400;
    errors = Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v.message]));
    message = Object.values(errors)[0];
  } else if (err.name === "CastError") {
    status = 404;
    message = "Not found.";
  } else if (err.code === 11000) { // duplicate key
    status = 409;
    message = "That value already exists.";
  } else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "The request body is not valid JSON.";
  } else if (err.type === "entity.too.large") {
    status = 413;
    message = "The request is too large. If you uploaded a photo, use a smaller one or an image link.";
  }

  if (status >= 500) {
    console.error(err);
    if (env.isProd) message = "Something went wrong on the server.";
  }
  res.status(status).json({ message, ...(errors ? { errors } : {}) });
}
