import { InferSchemaType, Model, Schema, model } from "mongoose";

const assignmentSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    dueDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending"
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true }
  },
  {
    timestamps: true
  }
);

export type AssignmentDocument = InferSchemaType<typeof assignmentSchema> & {
  _id: Schema.Types.ObjectId;
};
export type AssignmentModel = Model<AssignmentDocument>;

export const Assignment = model<AssignmentDocument, AssignmentModel>("Assignment", assignmentSchema);
