import { z } from "zod";

export const createBookingSchema = z.object({
  serviceId: z.string().regex(/^[0-9a-fA-F]{24}$/),

  scheduledAt: z.string().datetime({ offset: true }),

  address: z.object({
    street: z.string().trim().min(3).max(150),
    city: z.string().trim().min(2).max(80),
    state: z.string().trim().min(2).max(80),
    postalCode: z.string().trim().min(4).max(12),
  }),

  customerNote: z.string().trim().max(1000).optional(),
}).strict();

export const cancelBookingSchema = z.object({
  reason: z.string().trim().max(500).optional(),
}).strict();

export const bookingQuerySchema = z.object({
  status: z.enum([
    "pending",
    "accepted",
    "rejected",
    "cancelled",
    "completed",
  ]).optional(),

  page: z.coerce.number().int().positive().default(1),

  limit: z.coerce.number().int().positive().max(50).default(10),
}).strict();