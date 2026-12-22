import {
  createBooking,
  getCustomerBookings,
  getVendorBookings,
  getBookingDetails,
  respondToBooking,
  completeBooking,
  cancelBooking,
  getAllBookings,
} from "./booking.service.js";

import { asyncHandler } from "../../utils/asyncHandler.js";

export const addBooking = asyncHandler(async (req, res) => {
  const idempotencyKey = req.get("Idempotency-Key");

  if (
    idempotencyKey &&
    (idempotencyKey.length > 128 || !/^[a-zA-Z0-9_-]+$/.test(idempotencyKey))
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid Idempotency-Key header",
    });
  }

  const result = await createBooking(
    req.user._id,
    req.validatedBody,
    idempotencyKey
  );

  res.status(result.duplicate ? 200 : 201).json({
    success: true,
    message: result.duplicate
      ? "Existing booking returned"
      : "Booking created successfully",
    data: {
      booking: result.booking,
      duplicate: result.duplicate,
    },
  });
});

export const customerBookings = asyncHandler(async (req, res) => {
  const result = await getCustomerBookings(
    req.user._id,
    req.validatedQuery
  );

  res.status(200).json({
    success: true,
    data: result,
  });
});

export const vendorBookings = asyncHandler(async (req, res) => {
  const result = await getVendorBookings(
    req.user._id,
    req.validatedQuery
  );

  res.status(200).json({
    success: true,
    data: result,
  });
});

export const bookingDetails = asyncHandler(async (req, res) => {
  const booking = await getBookingDetails(
    req.user,
    req.params.id
  );

  res.status(200).json({
    success: true,
    data: { booking },
  });
});

export const acceptBooking = asyncHandler(async (req, res) => {
  const booking = await respondToBooking(
    req.user._id,
    req.params.id,
    "accepted"
  );

  res.status(200).json({
    success: true,
    message: "Booking accepted successfully",
    data: { booking },
  });
});

export const rejectBooking = asyncHandler(async (req, res) => {
  const booking = await respondToBooking(
    req.user._id,
    req.params.id,
    "rejected"
  );

  res.status(200).json({
    success: true,
    message: "Booking rejected successfully",
    data: { booking },
  });
});

export const finishBooking = asyncHandler(async (req, res) => {
  const booking = await completeBooking(
    req.user._id,
    req.params.id
  );

  res.status(200).json({
    success: true,
    message: "Booking marked as completed",
    data: { booking },
  });
});

export const cancelCustomerBooking = asyncHandler(
  async (req, res) => {
    const booking = await cancelBooking(
      req.user._id,
      req.params.id,
      req.validatedBody.reason
    );

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: { booking },
    });
  }
);

export const adminBookings = asyncHandler(async (req, res) => {
  const result = await getAllBookings(req.validatedQuery);

  res.status(200).json({
    success: true,
    data: result,
  });
});