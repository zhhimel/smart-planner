import { z } from "zod";

export const createAssignmentSchema = z.object({
  body: z.object({
    title: z.string().min(1, "title is required"),
    dueDate: z.string().date("dueDate must be in YYYY-MM-DD format")
  })
});

export const updateAssignmentSchema = z.object({
  body: z.object({
    title: z.string().min(1).optional(),
    dueDate: z.string().date().optional(),
    status: z.enum(["pending", "completed"]).optional()
  }),
  params: z.object({
    id: z.string().min(1, "id is required")
  })
});

export const assignmentIdParamSchema = z.object({
  params: z.object({
    id: z.string().min(1, "id is required")
  })
});
