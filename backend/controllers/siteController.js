// controllers/siteController.js – website settings (brand, hero text, contact details, announcement bar)
import SiteSettings from "../models/SiteSettings.js";
import { DEFAULT_SITE } from "../config/defaults.js";
import { HttpError } from "../utils/httpError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validateSiteInput, assertValid } from "../utils/validators.js";

const withDefaults = (doc) => ({ ...DEFAULT_SITE, ...(doc ? doc.toJSON() : {}) });

// GET /api/site-settings   (public)
export const getSiteSettings = asyncHandler(async (_req, res) => {
  res.json(withDefaults(await SiteSettings.findOne({ key: "main" })));
});

// PUT /api/site-settings   (admin)
export const updateSiteSettings = asyncHandler(async (req, res) => {
  const { errors, values } = validateSiteInput(req.body);
  assertValid(errors, HttpError);
  const doc = await SiteSettings.findOneAndUpdate({ key: "main" }, { $set: values, $setOnInsert: { key: "main" } }, { new: true, upsert: true });
  res.json(withDefaults(doc));
});
