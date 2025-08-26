import { z } from "zod";

export const UpdateProfileSchema = z.object({
  title: z.string().min(2),
  department: z.string().min(2),
  skills: z.string().default(""),
  bio: z.string().default(""),
  phone: z.string().optional(),
  address: z.string().optional(),
  salary: z.number().int().optional(),
  dob: z.string().datetime().optional(),
});

export const FeedbackSchema = z.object({
  employeeId: z.number().int(),
  content: z.string().min(5),
  polish: z.boolean().optional().default(false),
});

export const AbsenceSchema = z.object({
  employeeId: z.number().int(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  kind: z.enum(["vacation","sick","unpaid"]).default("vacation"),
  reason: z.string().optional(),
});
