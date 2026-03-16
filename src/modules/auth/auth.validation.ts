import { z } from "zod";

export const loginSchema = z.object({
  body: z.object({
    emailOrId: z.string().min(1, "emailOrId is required"),
    role: z.enum(["student", "parent", "teacher"]),
    paid: z.boolean().optional()
  })
});
