// controllers/serviceController.js – service categories
import mongoose from "mongoose";
import ServiceCategory from "../models/ServiceCategory.js";
import Booking from "../models/Booking.js";
import { HttpError } from "../utils/httpError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validateServiceInput, assertValid } from "../utils/validators.js";

const loadService = async (id) => {
  const s = mongoose.isValidObjectId(id) ? await ServiceCategory.findById(id) : null;
  if (!s) throw new HttpError(404, "Category not found");
  return s;
};

const assertNameFree = async (name, exceptId = null) => {
  const filter = { nameKey: name.toLowerCase() };
  if (exceptId) filter._id = { $ne: exceptId };
  if (await ServiceCategory.exists(filter)) {
    throw new HttpError(409, "A category with this name already exists.", { name: "A category with this name already exists." });
  }
};

// GET /api/services  (public – the booking form uses it)
export const listServices = asyncHandler(async (_req, res) => {
  res.json(await ServiceCategory.find().sort({ createdAt: 1 }));
});

// POST /api/services  { name, description, duration }   (admin)
export const createService = asyncHandler(async (req, res) => {
  const { errors, values } = validateServiceInput(req.body);
  assertValid(errors, HttpError);
  await assertNameFree(values.name);
  res.status(201).json(await ServiceCategory.create(values));
});

// PUT /api/services/:id   (admin) – a new name is copied to the existing bookings too
export const updateService = asyncHandler(async (req, res) => {
  const { errors, values } = validateServiceInput(req.body);
  assertValid(errors, HttpError);
  const service = await loadService(req.params.id);
  await assertNameFree(values.name, service._id);

  const oldName = service.name;
  Object.assign(service, values);
  await service.save();
  if (oldName !== service.name) await Booking.updateMany({ serviceType: oldName }, { $set: { serviceType: service.name } });
  res.json(service);
});

// DELETE /api/services/:id   (admin) – old bookings keep the service name
export const deleteService = asyncHandler(async (req, res) => {
  const service = await loadService(req.params.id);
  await service.deleteOne();
  res.json({ message: "Category deleted" });
});
