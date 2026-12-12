// backend/routes/web-admin/usersRoutes.ts
import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware";
import { requireRole } from "../../middleware/requireRole";
import { getTeacherCandidates, getTeachers } from "../../controllers/web-admin/ClassController";

const router = Router();

// Admin-only: every web-admin endpoint needs a signed-in admin
router.use(authMiddleware, requireRole(["admin"]));

router.get("/teacher-candidates", getTeacherCandidates);
router.get("/teachers", getTeachers);

export default router;
