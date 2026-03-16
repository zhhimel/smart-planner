import { CreateUserInput, User, UserDocument } from "./auth.model";

export class AuthRepository {
  public async findByEmailOrId(emailOrId: string): Promise<UserDocument | null> {
    return User.findOne({ emailOrId }).exec();
  }

  public async upsertUser(payload: CreateUserInput): Promise<UserDocument> {
    const update = {
      role: payload.role,
      paid: payload.role === "student" ? Boolean(payload.paid) : false
    };

    const user = await User.findOneAndUpdate(
      { emailOrId: payload.emailOrId },
      { $set: update, $setOnInsert: { emailOrId: payload.emailOrId } },
      { new: true, upsert: true }
    ).exec();

    return user;
  }

  public async findById(userId: string): Promise<UserDocument | null> {
    return User.findById(userId).exec();
  }
}
