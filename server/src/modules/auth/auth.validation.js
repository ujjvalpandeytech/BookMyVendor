import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),

  email: z.string().trim().email().max(254),

  password: z
    .string()
    .min(8)
    .max(72)
    .regex(/[A-Z]/, "Password must contain an uppercase letter")
    .regex(/[a-z]/, "Password must contain a lowercase letter")
    .regex(/[0-9]/, "Password must contain a number"),

  phone: z.string().trim().max(20).optional(),

  role: z.enum(["customer", "vendor"]).default("customer"),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(254),

  password: z.string().min(1).max(72),
});