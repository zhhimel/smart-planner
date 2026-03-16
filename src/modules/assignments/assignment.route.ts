import { Router } from "express";
import { authGuard } from "../../common/middlewares/auth.middleware";
import { validateRequest } from "../../common/middlewares/validate.middleware";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { AssignmentRepository } from "./assignment.repository";
import { AssignmentService } from "./assignment.service";
import { AssignmentController } from "./assignment.controller";
import {
  assignmentIdParamSchema,
  createAssignmentSchema,
  updateAssignmentSchema
} from "./assignment.validation";

const router = Router();
const assignmentRepository = new AssignmentRepository();
const assignmentService = new AssignmentService(assignmentRepository);
const assignmentController = new AssignmentController(assignmentService);

router.use(authGuard());
router.get("/", asyncHandler(assignmentController.listMine));
router.post("/", validateRequest(createAssignmentSchema), asyncHandler(assignmentController.create));
router.patch(
  "/:id",
  validateRequest(updateAssignmentSchema),
  asyncHandler(assignmentController.update)
);
router.delete(
  "/:id",
  validateRequest(assignmentIdParamSchema),
  asyncHandler(assignmentController.delete)
);

export const assignmentRouter = router;
