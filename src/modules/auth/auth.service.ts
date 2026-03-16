import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import { env } from "../../config/env";
import { AppError } from "../../common/errors/AppError";
import { AuthRepository } from "./auth.repository";
import { JwtPayload, Role } from "./auth.types";

interface LoginInput {
  emailOrId: string;
  role: Role;
  paid?: boolean;
}

export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  public async login(payload: LoginInput): Promise<{ accessToken: string }> {
    const user = await this.authRepository.upsertUser(payload);

    const tokenPayload: JwtPayload = {
      userId: user._id.toString(),
      role: user.role
    };

    const accessToken = jwt.sign(tokenPayload, env.JWT_ACCESS_SECRET, {
      expiresIn: env.JWT_ACCESS_EXPIRES_IN
    });

    return { accessToken };
  }

  public verifyAccessToken(token: string): JwtPayload {
    try {
      return jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
    } catch {
      throw new AppError("Invalid or expired token", StatusCodes.UNAUTHORIZED);
    }
  }

  public async getCurrentUser(userId: string) {
    const user = await this.authRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found", StatusCodes.NOT_FOUND);
    }

    return {
      id: user._id.toString(),
      emailOrId: user.emailOrId,
      role: user.role,
      paid: user.paid
    };
  }
}
