// routes/siteRoutes.js   (mounted at /api/site-settings)
import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { getSiteSettings, updateSiteSettings } from "../controllers/siteController.js";

const router = Router();
router.get("/", getSiteSettings); // public
router.put("/", protect, updateSiteSettings);
export default router;
