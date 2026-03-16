import { StatusCodes } from "http-status-codes";
import { AppError } from "../../common/errors/AppError";
import { AssignmentRepository } from "./assignment.repository";

interface CreateAssignmentInput {
  title: string;
  dueDate: string;
}

interface UpdateAssignmentInput {
  title?: string;
  dueDate?: string;
  status?: "pending" | "completed";
}

export class AssignmentService {
  constructor(private readonly assignmentRepository: AssignmentRepository) {}

  public async create(userId: string, payload: CreateAssignmentInput) {
    const assignment = await this.assignmentRepository.create({
      ...payload,
      createdBy: userId
    });

    return this.serialize(assignment);
  }

  public async listByUser(userId: string) {
    const assignments = await this.assignmentRepository.findByUser(userId);
    return assignments.map((item) => this.serialize(item));
  }

  public async update(userId: string, assignmentId: string, payload: UpdateAssignmentInput) {
    const assignment = await this.assignmentRepository.updateByIdAndUser(assignmentId, userId, payload);

    if (!assignment) {
      throw new AppError("Assignment not found", StatusCodes.NOT_FOUND);
    }

    return this.serialize(assignment);
  }

  public async delete(userId: string, assignmentId: string): Promise<void> {
    const deleted = await this.assignmentRepository.deleteByIdAndUser(assignmentId, userId);

    if (!deleted) {
      throw new AppError("Assignment not found", StatusCodes.NOT_FOUND);
    }
  }

  private serialize(assignment: {
    _id: { toString(): string };
    title: string;
    dueDate: Date;
    status: "pending" | "completed";
    createdAt?: Date;
    updatedAt?: Date;
  }) {
    return {
      id: assignment._id.toString(),
      title: assignment.title,
      dueDate: assignment.dueDate.toISOString().split("T")[0],
      status: assignment.status,
      createdAt: assignment.createdAt ?? null,
      updatedAt: assignment.updatedAt ?? null
    };
  }
}
