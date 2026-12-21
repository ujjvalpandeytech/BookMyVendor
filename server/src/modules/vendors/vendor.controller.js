import {
  createOrUpdateVendorProfile,
  getMyVendorProfile,
  getVendorById,
  getVendorDirectory,
  getPendingVendors,
  verifyVendor,
} from "./vendor.service.js";

import { asyncHandler } from "../../utils/asyncHandler.js";

export const saveMyProfile = asyncHandler(async (req, res) => {
  const profile = await createOrUpdateVendorProfile(
    req.user._id,
    req.validatedBody
  );

  res.status(200).json({
    success: true,
    message: "Vendor profile saved successfully",
    data: { vendor: profile },
  });
});

export const myProfile = asyncHandler(async (req, res) => {
  const profile = await getMyVendorProfile(req.user._id);

  res.status(200).json({
    success: true,
    data: { vendor: profile },
  });
});

export const vendorDirectory = asyncHandler(async (req, res) => {
  const result = await getVendorDirectory(req.query);

  res.status(200).json({
    success: true,
    data: result,
  });
});

export const vendorDetails = asyncHandler(async (req, res) => {
  const vendor = await getVendorById(req.params.id);

  res.status(200).json({
    success: true,
    data: { vendor },
  });
});

export const pendingVendors = asyncHandler(async (req, res) => {
  const result = await getPendingVendors(req.query);

  res.status(200).json({
    success: true,
    data: result,
  });
});

export const reviewVendor = asyncHandler(async (req, res) => {
  const vendor = await verifyVendor(
    req.params.id,
    req.validatedBody
  );

  res.status(200).json({
    success: true,
    message: `Vendor ${req.validatedBody.status} successfully`,
    data: { vendor },
  });
});