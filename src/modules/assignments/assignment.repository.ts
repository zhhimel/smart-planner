import { Assignment, AssignmentDocument } from "./assignment.model";

interface CreateAssignmentInput {
  title: string;
  dueDate: string;
  createdBy: string;
}

interface UpdateAssignmentInput {
  title?: string;
  dueDate?: string;
  status?: "pending" | "completed";
}

export class AssignmentRepository {
  public async create(payload: CreateAssignmentInput): Promise<AssignmentDocument> {
    const assignment = await Assignment.create({
      title: payload.title,
      dueDate: payload.dueDate,
      createdBy: payload.createdBy
    });

    return assignment;
  }

  public async findByUser(userId: string): Promise<AssignmentDocument[]> {
    return Assignment.find({ createdBy: userId }).sort({ dueDate: 1 }).exec();
  }

  public async findByIdAndUser(assignmentId: string, userId: string): Promise<AssignmentDocument | null> {
    return Assignment.findOne({ _id: assignmentId, createdBy: userId }).exec();
  }

  public async updateByIdAndUser(
    assignmentId: string,
    userId: string,
    payload: UpdateAssignmentInput
  ): Promise<AssignmentDocument | null> {
    return Assignment.findOneAndUpdate({ _id: assignmentId, createdBy: userId }, payload, {
      new: true
    }).exec();
  }

  public async deleteByIdAndUser(assignmentId: string, userId: string): Promise<AssignmentDocument | null> {
    return Assignment.findOneAndDelete({ _id: assignmentId, createdBy: userId }).exec();
  }
}
