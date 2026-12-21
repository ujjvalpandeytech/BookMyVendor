import VendorProfile from "../../models/VendorProfile.model.js";
import User from "../../models/User.model.js";

import { AppError } from "../../utils/AppError.js";

export async function createOrUpdateVendorProfile(userId, data) {
  const user = await User.findById(userId);

  if (!user || user.role !== "vendor" || !user.isActive) {
    throw new AppError("Vendor account not found or inactive", 403);
  }

  const updateData = {
    businessName: data.businessName,
    description: data.description || "",
    businessPhone: data.businessPhone || "",
    address: data.address,
  };

  if (data.location) {
    updateData.location = {
      type: "Point",
      coordinates: [
        data.location.longitude,
        data.location.latitude,
      ],
    };
  }

  const profile = await VendorProfile.findOneAndUpdate(
    { user: userId },
    {
      $set: updateData,
      $setOnInsert: {
        user: userId,
        verificationStatus: "pending",
      },
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    }
  );

  return profile;
}

export async function getMyVendorProfile(userId) {
  const profile = await VendorProfile.findOne({ user: userId })
    .populate("user", "name email phone avatar");

  if (!profile) {
    throw new AppError("Vendor profile not found", 404);
  }

  return profile;
}

export async function getVendorById(vendorId) {
  const profile = await VendorProfile.findOne({
    _id: vendorId,
    verificationStatus: "approved",
    isAvailable: true,
  }).populate("user", "name avatar");

  if (!profile) {
    throw new AppError("Vendor not found", 404);
  }

  return profile;
}

export async function getVendorDirectory(query) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));

  const filter = {
    verificationStatus: "approved",
    isAvailable: true,
  };

  if (query.city) {
    filter["address.city"] = {
      $regex: escapeRegex(query.city),
      $options: "i",
    };
  }

  const [vendors, total] = await Promise.all([
    VendorProfile.find(filter)
      .populate("user", "name avatar")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),

    VendorProfile.countDocuments(filter),
  ]);

  return {
    vendors,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

export async function getPendingVendors(query) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));

  const filter = { verificationStatus: "pending" };

  const [vendors, total] = await Promise.all([
    VendorProfile.find(filter)
      .populate("user", "name email phone")
      .sort({ createdAt: 1 })
      .skip((page - 1) * limit)
      .limit(limit),

    VendorProfile.countDocuments(filter),
  ]);

  return {
    vendors,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

export async function verifyVendor(vendorId, data) {
  const vendor = await VendorProfile.findById(vendorId);

  if (!vendor) {
    throw new AppError("Vendor profile not found", 404);
  }

  if (vendor.verificationStatus !== "pending") {
    throw new AppError(
      "Only pending vendor profiles can be reviewed",
      409
    );
  }

  vendor.verificationStatus = data.status;
  vendor.verificationNote = data.note || "";

  await vendor.save();

  return vendor;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}