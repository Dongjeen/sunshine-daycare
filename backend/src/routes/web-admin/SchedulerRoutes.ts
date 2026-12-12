import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware";
import { requireRole } from "../../middleware/requireRole";
import {
  getSchedules,
  createSchedule,
  deleteSchedule,
} from "../../controllers/web-admin/SchedulerController";

const router = Router();

// Admin-only: every web-admin endpoint needs a signed-in admin
router.use(authMiddleware, requireRole(["admin"]));

router.get("/", getSchedules);
router.post("/", createSchedule);
router.delete("/:id", deleteSchedule);

export default router;
