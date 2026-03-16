import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { AppError } from "../errors/AppError";
import { AuthRepository } from "../../modules/auth/auth.repository";
import { AuthService } from "../../modules/auth/auth.service";
import { Role } from "../../modules/auth/auth.types";

const authService = new AuthService(new AuthRepository());

export const authGuard =
  (allowedRoles?: Role[]) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : undefined;

    if (!token) {
      next(new AppError("Unauthorized", StatusCodes.UNAUTHORIZED));
      return;
    }

    const payload = authService.verifyAccessToken(token);
    req.user = payload;

    if (allowedRoles && !allowedRoles.includes(payload.role)) {
      next(new AppError("Forbidden", StatusCodes.FORBIDDEN));
      return;
    }

    next();
  };
