import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware";
import { requireRole } from "../../middleware/requireRole";
import {
  getAllClasses,
  addClass,
  updateClass,
  deleteClass,
  assignTeachers,
} from "../../controllers/web-admin/ClassController";

const router = Router();

// Admin-only: every web-admin endpoint needs a signed-in admin
router.use(authMiddleware, requireRole(["admin"]));

// /api/classes
router.get("/", getAllClasses);
router.post("/", addClass);
router.put("/:id", updateClass);
router.delete("/:id", deleteClass);
router.post("/:id/assign-teachers", assignTeachers);

export default router;
