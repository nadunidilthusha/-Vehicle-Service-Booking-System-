// utils/asyncHandler.js – lets controllers use async/await without try/catch
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
