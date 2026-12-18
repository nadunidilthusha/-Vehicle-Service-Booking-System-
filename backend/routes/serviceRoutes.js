// routes/serviceRoutes.js   (mounted at /api/services)
import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { listServices, createService, updateService, deleteService } from "../controllers/serviceController.js";

const router = Router();
router.get("/", listServices); // public
router.post("/", protect, createService);
router.put("/:id", protect, updateService);
router.delete("/:id", protect, deleteService);
export default router;
