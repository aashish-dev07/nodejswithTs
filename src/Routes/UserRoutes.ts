import { Router } from "express";
import { listUsers, getUserById } from "../controllers/UserControllers";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

// Public routes
router.get("/listing", listUsers);

// Protected routes (require authentication)
router.get("/:id", authenticate, getUserById);

export default router;
