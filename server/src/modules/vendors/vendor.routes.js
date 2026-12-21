import { Router } from "express";

import {
  saveMyProfile,
  myProfile,
  vendorDirectory,
  vendorDetails,
  pendingVendors,
  reviewVendor,
} from "./vendor.controller.js";

import {
  vendorProfileSchema,
  verificationSchema,
} from "./vendor.validation.js";

import { validate } from "../../middleware/validate.middleware.js";

import {
  authenticate,
  authorize,
} from "../../middleware/auth.middleware.js";

const router = Router();

// Public vendor directory
router.get("/", vendorDirectory);

// Public approved vendor details
router.get("/:id", vendorDetails);

// Vendor creates or updates own profile
router.put(
  "/me/profile",
  authenticate,
  authorize("vendor"),
  validate(vendorProfileSchema),
  saveMyProfile
);

// Vendor views own profile
router.get(
  "/me/profile",
  authenticate,
  authorize("vendor"),
  myProfile
);

// Admin sees pending vendors
router.get(
  "/admin/pending",
  authenticate,
  authorize("admin"),
  pendingVendors
);

// Admin approves or rejects vendor
router.patch(
  "/admin/:id/verification",
  authenticate,
  authorize("admin"),
  validate(verificationSchema),
  reviewVendor
);

export default router;