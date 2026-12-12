// Express router for teacher endpoints.
// This router should be mounted in server.ts like:
//   app.use("/api/teachers", TeacherRoutes);

import { Router } from "express";
import {
  getAllTeachers,
  addTeacher,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
  assignTeacherToClass,
} from "../../controllers/web-admin/TeacherController";
import { authMiddleware } from "../../middleware/authMiddleware";
import { requireRole } from "../../middleware/requireRole";

const router = Router();

// Global auth guard for this router
router.use(authMiddleware, requireRole(["admin"]));

// Create
router.post("/", addTeacher);

// Read (list)
router.get("/", getAllTeachers);

// Read (detail)
router.get("/:id", getTeacherById);

// Update
router.put("/:id", updateTeacher);

// Delete
router.delete("/:id", deleteTeacher);

// Assign class
router.post("/:id/assign", assignTeacherToClass);

export default router;
