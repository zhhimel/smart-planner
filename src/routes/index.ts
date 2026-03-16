import { Router } from "express";
import { healthRouter } from "../modules/health/health.route";
import { authRouter } from "../modules/auth/auth.route";
import { assignmentRouter } from "../modules/assignments/assignment.route";

const router = Router();

router.use("/health", healthRouter);
router.use("/auth", authRouter);
router.use("/assignments", assignmentRouter);

export const apiRouter = router;
