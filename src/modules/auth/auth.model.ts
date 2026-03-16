import { InferSchemaType, Model, Schema, model } from "mongoose";
import { Role } from "./auth.types";

const userSchema = new Schema(
  {
    emailOrId: { type: String, required: true, unique: true, trim: true },
    role: { type: String, enum: ["student", "parent", "teacher"], required: true },
    paid: { type: Boolean, default: false }
  },
  {
    timestamps: true
  }
);

export type UserDocument = InferSchemaType<typeof userSchema> & { _id: Schema.Types.ObjectId };
export type UserModel = Model<UserDocument>;
export type CreateUserInput = { emailOrId: string; role: Role; paid?: boolean };

export const User = model<UserDocument, UserModel>("User", userSchema);
