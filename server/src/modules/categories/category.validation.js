import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),

  slug: z.string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(80),

  description: z.string().trim().max(500).optional(),

  icon: z.string().trim().max(100).optional(),
}).strict();