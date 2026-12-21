import { z } from "zod";

export const createServiceSchema = z.object({
  category: z.string().regex(/^[0-9a-fA-F]{24}$/),

  title: z.string().trim().min(3).max(120),

  description: z.string().trim().min(10).max(2000),

  price: z.number().min(0),

  priceType: z.enum([
    "fixed",
    "hourly",
    "starting_from",
  ]).default("fixed"),

  estimatedDuration: z.number().int().positive().optional(),

  images: z.array(z.string().url()).max(5).optional(),
}).strict();

export const updateServiceSchema = createServiceSchema.partial();

export const serviceQuerySchema = z.object({
  search: z.string().trim().max(100).optional(),
  category: z.string().regex(/^[0-9a-fA-F]{24}$/).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(10),
}).refine(
  (data) =>
    data.minPrice === undefined ||
    data.maxPrice === undefined ||
    data.minPrice <= data.maxPrice,
  {
    message: "Minimum price cannot exceed maximum price",
    path: ["minPrice"],
  }
);