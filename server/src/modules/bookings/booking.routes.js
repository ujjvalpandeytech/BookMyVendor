import { Router } from "express";

import {
  addBooking,
  customerBookings,
  vendorBookings,
  bookingDetails,
  acceptBooking,
  rejectBooking,
  finishBooking,
  cancelCustomerBooking,
  adminBookings,
} from "./booking.controller.js";

import {
  createBookingSchema,
  cancelBookingSchema,
  bookingQuerySchema,
} from "./booking.validation.js";

import { validate } from "../../middleware/validate.middleware.js";

import {
  validateQuery,
} from "../../middleware/validate-query.middleware.js";

import {
  authenticate,
  authorize,
} from "../../middleware/auth.middleware.js";

const router = Router();

// All booking endpoints require authentication.
router.use(authenticate);

// Customer booking operations
router.post(
  "/",
  authorize("customer"),
  validate(createBookingSchema),
  addBooking
);

router.get(
  "/my-bookings",
  authorize("customer"),
  validateQuery(bookingQuerySchema),
  customerBookings
);

router.patch(
  "/:id/cancel",
  authorize("customer"),
  validate(cancelBookingSchema),
  cancelCustomerBooking
);

// Vendor booking operations
router.get(
  "/vendor/my-bookings",
  authorize("vendor"),
  validateQuery(bookingQuerySchema),
  vendorBookings
);

router.patch(
  "/:id/accept",
  authorize("vendor"),
  acceptBooking
);

router.patch(
  "/:id/reject",
  authorize("vendor"),
  rejectBooking
);

router.patch(
  "/:id/complete",
  authorize("vendor"),
  finishBooking
);

// Admin operations
router.get(
  "/admin/all",
  authorize("admin"),
  validateQuery(bookingQuerySchema),
  adminBookings
);

// Customer, vendor and admin can view a booking
// only within the access rules enforced by the service.
router.get("/:id", bookingDetails);

export default router;