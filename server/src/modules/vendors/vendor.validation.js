import { z } from "zod";

export const vendorProfileSchema = z.object({
  businessName: z.string().trim().min(2).max(120),

  description: z.string().trim().max(1000).optional(),

  businessPhone: z.string().trim().max(20).optional(),

  address: z.object({
    street: z.string().trim().min(2).max(150),
    city: z.string().trim().min(2).max(80),
    state: z.string().trim().min(2).max(80),
    postalCode: z.string().trim().min(4).max(12),
    country: z.string().trim().default("India"),
  }),

  location: z.object({
    longitude: z.number().min(-180).max(180),
    latitude: z.number().min(-90).max(90),
  }).optional(),
}).strict();

export const verificationSchema = z.object({
  status: z.enum(["approved", "rejected"]),
  note: z.string().trim().max(500).optional().default(""),
}).strict();