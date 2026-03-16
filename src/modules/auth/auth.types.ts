export type Role = "student" | "parent" | "teacher";

export interface JwtPayload {
  userId: string;
  role: Role;
}
