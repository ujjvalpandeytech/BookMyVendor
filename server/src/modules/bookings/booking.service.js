import crypto from "node:crypto";

import Booking from "../../models/Booking.model.js";
import Service from "../../models/Service.model.js";
import VendorProfile from "../../models/VendorProfile.model.js";

import { AppError } from "../../utils/AppError.js";

const BOOKING_STATUSES = [
  "pending",
  "accepted",
  "rejected",
  "cancelled",
  "completed",
];

function generateBookingNumber() {
  return `BMV-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

function getPagination(query) {
  const page = query.page || 1;
  const limit = query.limit || 10;

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
}

// Customer creates a booking
export async function createBooking(userId, data, idempotencyKey) {
  const scheduledAt = new Date(data.scheduledAt);

  if (Number.isNaN(scheduledAt.getTime())) {
    throw new AppError("Invalid booking date", 400);
  }

  if (scheduledAt <= new Date()) {
    throw new AppError("Booking date must be in the future", 400);
  }

  // Return the original booking if the client retries the same request.
  if (idempotencyKey) {
    const existingBooking = await Booking.findOne({
      customer: userId,
      idempotencyKey,
    });

    if (existingBooking) {
      return {
        booking: existingBooking,
        duplicate: true,
      };
    }
  }

  const service = await Service.findOne({
    _id: data.serviceId,
    isActive: true,
  });

  if (!service) {
    throw new AppError("Service not found or unavailable", 404);
  }

  const vendor = await VendorProfile.findOne({
    _id: service.vendor,
    verificationStatus: "approved",
    isAvailable: true,
  });

  if (!vendor) {
    throw new AppError("Vendor is currently unavailable", 409);
  }

  const bookingData = {
    bookingNumber: generateBookingNumber(),
    customer: userId,
    vendor: vendor._id,
    service: service._id,

    serviceSnapshot: {
      title: service.title,
      price: service.price,
      priceType: service.priceType,
    },

    scheduledAt,
    address: data.address,
    customerNote: data.customerNote || "",
  };

  if (idempotencyKey) {
    bookingData.idempotencyKey = idempotencyKey;
  }

  try {
    const booking = await Booking.create(bookingData);

    return {
      booking,
      duplicate: false,
    };
  } catch (error) {
    // Handles simultaneous requests with the same idempotency key.
    if (error.code === 11000 && idempotencyKey) {
      const existingBooking = await Booking.findOne({
        customer: userId,
        idempotencyKey,
      });

      if (existingBooking) {
        return {
          booking: existingBooking,
          duplicate: true,
        };
      }
    }

    throw error;
  }
}

// Customer views own bookings
export async function getCustomerBookings(userId, query) {
  const { page, limit, skip } = getPagination(query);

  const filter = { customer: userId };

  if (query.status) {
    filter.status = query.status;
  }

  const [bookings, total] = await Promise.all([
    Booking.find(filter)
      .populate("vendor", "businessName address averageRating")
      .populate("service", "title")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Booking.countDocuments(filter),
  ]);

  return {
    bookings,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

// Vendor views incoming bookings
export async function getVendorBookings(userId, query) {
  const vendor = await VendorProfile.findOne({
    user: userId,
  });

  if (!vendor) {
    throw new AppError("Vendor profile not found", 404);
  }

  const { page, limit, skip } = getPagination(query);

  const filter = { vendor: vendor._id };

  if (query.status) {
    filter.status = query.status;
  }

  const [bookings, total] = await Promise.all([
    Booking.find(filter)
      .populate("customer", "name email phone")
      .populate("service", "title")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Booking.countDocuments(filter),
  ]);

  return {
    bookings,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

// Customer or vendor views a specific booking
export async function getBookingDetails(user, bookingId) {
  let filter;

  if (user.role === "customer") {
    filter = {
      _id: bookingId,
      customer: user._id,
    };
  } else if (user.role === "vendor") {
    const vendor = await VendorProfile.findOne({
      user: user._id,
    });

    if (!vendor) {
      throw new AppError("Vendor profile not found", 404);
    }

    filter = {
      _id: bookingId,
      vendor: vendor._id,
    };
  } else {
    filter = { _id: bookingId };
  }

  const booking = await Booking.findOne(filter)
    .populate("customer", "name email phone")
    .populate("vendor", "businessName address")
    .populate("service", "title description");

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  return booking;
}

// Vendor accepts or rejects a pending booking
export async function respondToBooking(userId, bookingId, status) {
  const vendor = await VendorProfile.findOne({
    user: userId,
  });

  if (!vendor) {
    throw new AppError("Vendor profile not found", 404);
  }

  const booking = await Booking.findOneAndUpdate(
    {
      _id: bookingId,
      vendor: vendor._id,
      status: "pending",
    },
    {
      $set: { status },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!booking) {
    throw new AppError(
      "Booking not found or is no longer pending",
      409
    );
  }

  return booking;
}

// Vendor marks an accepted booking as completed
export async function completeBooking(userId, bookingId) {
  const vendor = await VendorProfile.findOne({
    user: userId,
  });

  if (!vendor) {
    throw new AppError("Vendor profile not found", 404);
  }

  const booking = await Booking.findOneAndUpdate(
    {
      _id: bookingId,
      vendor: vendor._id,
      status: "accepted",
    },
    {
      $set: { status: "completed" },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!booking) {
    throw new AppError(
      "Booking not found or is not accepted",
      409
    );
  }

  return booking;
}

// Customer cancels a pending booking
export async function cancelBooking(userId, bookingId, reason = "") {
  const booking = await Booking.findOneAndUpdate(
    {
      _id: bookingId,
      customer: userId,
      status: "pending",
    },
    {
      $set: {
        status: "cancelled",
        cancellationReason: reason,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!booking) {
    throw new AppError(
      "Booking not found or cannot be cancelled in its current status",
      409
    );
  }

  return booking;
}

// Admin views all bookings
export async function getAllBookings(query) {
  const { page, limit, skip } = getPagination(query);

  const filter = {};

  if (query.status) {
    filter.status = query.status;
  }

  const [bookings, total] = await Promise.all([
    Booking.find(filter)
      .populate("customer", "name email")
      .populate("vendor", "businessName")
      .populate("service", "title")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Booking.countDocuments(filter),
  ]);

  return {
    bookings,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}