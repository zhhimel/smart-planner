import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { AppError } from "../../common/errors/AppError";
import { AssignmentService } from "./assignment.service";

export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  public create = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Unauthorized", StatusCodes.UNAUTHORIZED);
    }

    const assignment = await this.assignmentService.create(req.user.userId, req.body);

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Assignment created",
      data: assignment
    });
  };

  public listMine = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Unauthorized", StatusCodes.UNAUTHORIZED);
    }

    const assignments = await this.assignmentService.listByUser(req.user.userId);

    res.status(StatusCodes.OK).json({
      success: true,
      data: assignments
    });
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Unauthorized", StatusCodes.UNAUTHORIZED);
    }

    const assignment = await this.assignmentService.update(req.user.userId, req.params.id, req.body);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Assignment updated",
      data: assignment
    });
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Unauthorized", StatusCodes.UNAUTHORIZED);
    }

    await this.assignmentService.delete(req.user.userId, req.params.id);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Assignment deleted"
    });
  };
}
