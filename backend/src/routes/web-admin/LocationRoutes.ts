// backend/src/routes/web-admin/LocationRoutes.ts
import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware";
import { requireRole } from "../../middleware/requireRole";
import { getLocations } from "../../controllers/web-admin/LocationController";

const router = Router();

// Admin-only: every web-admin endpoint needs a signed-in admin
router.use(authMiddleware, requireRole(["admin"]));
router.get("/", getLocations);
export default router;
