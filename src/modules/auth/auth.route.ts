import { Router } from "express";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { validateRequest } from "../../common/middlewares/validate.middleware";
import { authGuard } from "../../common/middlewares/auth.middleware";
import { AuthRepository } from "./auth.repository";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { loginSchema } from "./auth.validation";

const router = Router();

const authRepository = new AuthRepository();
const authService = new AuthService(authRepository);
const authController = new AuthController(authService);

router.post("/login", validateRequest(loginSchema), asyncHandler(authController.login));
router.get("/me", authGuard(), asyncHandler(authController.me));

export const authRouter = router;
