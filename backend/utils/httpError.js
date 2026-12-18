// utils/httpError.js – an error with an HTTP status code
export class HttpError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors; // optional { field: "message" }
  }
}
