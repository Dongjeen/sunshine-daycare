// Express router for Parent endpoints.
// This router should be mounted in server.ts like:
//   app.use("/api/parents", ParentRoutes);

import { Router } from "express";
import {
  getAllParents,
  // addParent,
  getParentById,
  updateParent,
  deleteParent,
  assignParentToChild,
} from "../../controllers/web-admin/ParentController"
import { authMiddleware } from "../../middleware/authMiddleware";
import { requireRole } from "../../middleware/requireRole";

const router = Router();

// Global auth guard for this router
router.use(authMiddleware, requireRole(["admin"]));

// Create
// router.post("/", addParent);

// Read (list)
router.get("/", getAllParents);

// Read (detail)
router.get("/:id", getParentById);

// Update
router.put("/:id", updateParent);

// Delete
router.delete("/:id", deleteParent);

// Assign class
router.post("/:id/assign", assignParentToChild);

export default router;
