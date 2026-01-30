import { Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { requireRole } from "../middleware/requireRole";
import { UserRole } from "@prisma/client";

const router = Router();

/**
 * Admin-only route
 */
router.get(
  "/only",
  authMiddleware,
  requireRole([UserRole.ORG_ADMIN]),
  (req: Request, res: Response) => {
    res.json({
      message: "Welcome Admin",
      user: req.user,
    });
  }
);


export default router;
