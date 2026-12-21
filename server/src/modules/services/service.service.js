import Service from "../../models/Service.model.js";
import Category from "../../models/Category.model.js";
import VendorProfile from "../../models/VendorProfile.model.js";

import { AppError } from "../../utils/AppError.js";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function getApprovedVendor(userId) {
  const vendor = await VendorProfile.findOne({
    user: userId,
    verificationStatus: "approved",
    isAvailable: true,
  });

  if (!vendor) {
    throw new AppError(
      "Your vendor profile must be approved and available",
      403
    );
  }

  return vendor;
}

export async function createService(userId, data) {
  const vendor = await getApprovedVendor(userId);

  const category = await Category.findOne({
    _id: data.category,
    isActive: true,
  });

  if (!category) {
    throw new AppError("Active category not found", 404);
  }

  const service = await Service.create({
    vendor: vendor._id,
    category: category._id,
    title: data.title,
    description: data.description,
    price: data.price,
    priceType: data.priceType,
    estimatedDuration: data.estimatedDuration ?? null,
    images: data.images || [],
  });

  return service;
}

export async function updateService(userId, serviceId, data) {
  const vendor = await getApprovedVendor(userId);

  const service = await Service.findOne({
    _id: serviceId,
    vendor: vendor._id,
  });

  if (!service) {
    throw new AppError("Service not found", 404);
  }

  if (data.category) {
    const category = await Category.findOne({
      _id: data.category,
      isActive: true,
    });

    if (!category) {
      throw new AppError("Active category not found", 404);
    }
  }

  Object.assign(service, data);

  await service.save();

  return service;
}

export async function deleteService(userId, serviceId) {
  const vendor = await VendorProfile.findOne({
    user: userId,
  });

  if (!vendor) {
    throw new AppError("Vendor profile not found", 404);
  }

  const service = await Service.findOneAndUpdate(
    {
      _id: serviceId,
      vendor: vendor._id,
    },
    {
      $set: { isActive: false },
    },
    {
      new: true,
    }
  );

  if (!service) {
    throw new AppError("Service not found", 404);
  }

  return service;
}

export async function getMyServices(userId, query) {
  const vendor = await VendorProfile.findOne({ user: userId });

  if (!vendor) {
    throw new AppError("Vendor profile not found", 404);
  }

  const page = query.page || 1;
  const limit = query.limit || 10;

  const filter = { vendor: vendor._id };

  if (query.status === "active") filter.isActive = true;
  if (query.status === "inactive") filter.isActive = false;

  const [services, total] = await Promise.all([
    Service.find(filter)
      .populate("category", "name slug")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),

    Service.countDocuments(filter),
  ]);

  return {
    services,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

export async function getPublicServices(query) {
  const page = query.page || 1;
  const limit = query.limit || 10;

  const approvedVendorIds = await VendorProfile.distinct("_id", {
    verificationStatus: "approved",
    isAvailable: true,
  });

  const filter = {
    isActive: true,
    vendor: { $in: approvedVendorIds },
  };

  if (query.category) {
    filter.category = query.category;
  }

  if (query.search) {
    const search = escapeRegex(query.search);

    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  if (
    query.minPrice !== undefined ||
    query.maxPrice !== undefined
  ) {
    filter.price = {};

    if (query.minPrice !== undefined) {
      filter.price.$gte = query.minPrice;
    }

    if (query.maxPrice !== undefined) {
      filter.price.$lte = query.maxPrice;
    }
  }

  const [services, total] = await Promise.all([
    Service.find(filter)
      .populate({
        path: "vendor",
        select: "businessName address averageRating totalReviews",
      })
      .populate("category", "name slug")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    Service.countDocuments(filter),
  ]);

  return {
    services,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

export async function getServiceById(serviceId) {
  const service = await Service.findOne({
    _id: serviceId,
    isActive: true,
  })
    .populate({
      path: "vendor",
      match: {
        verificationStatus: "approved",
        isAvailable: true,
      },
      select: "businessName address averageRating totalReviews",
    })
    .populate("category", "name slug")
    .lean();

  if (!service || !service.vendor) {
    throw new AppError("Service not found", 404);
  }

  return service;
}