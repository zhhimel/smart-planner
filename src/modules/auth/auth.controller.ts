import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { AppError } from "../../common/errors/AppError";
import { AuthService } from "./auth.service";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  public login = async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.login(req.body);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Login successful",
      data: result
    });
  };

  public me = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Unauthorized", StatusCodes.UNAUTHORIZED);
    }

    const user = await this.authService.getCurrentUser(req.user.userId);

    res.status(StatusCodes.OK).json({
      success: true,
      data: user
    });
  };
}
