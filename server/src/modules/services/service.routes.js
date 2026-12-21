import { Router } from "express";

import {
  addService,
  editService,
  removeService,
  myServices,
  serviceDirectory,
  serviceDetails,
} from "./service.controller.js";

import {
  createServiceSchema,
  updateServiceSchema,
  serviceQuerySchema,
} from "./service.validation.js";

import { validate } from "../../middleware/validate.middleware.js";

import {
  validateQuery,
} from "../../middleware/validate-query.middleware.js";

import {
  authenticate,
  authorize,
} from "../../middleware/auth.middleware.js";

const router = Router();

// Public marketplace
router.get(
  "/",
  validateQuery(serviceQuerySchema),
  serviceDirectory
);

router.get("/:id", serviceDetails);

// Vendor dashboard
router.get(
  "/vendor/my-services",
  authenticate,
  authorize("vendor"),
  myServices
);

// Create service
router.post(
  "/",
  authenticate,
  authorize("vendor"),
  validate(createServiceSchema),
  addService
);

// Update service
router.patch(
  "/:id",
  authenticate,
  authorize("vendor"),
  validate(updateServiceSchema),
  editService
);

// Deactivate service
router.delete(
  "/:id",
  authenticate,
  authorize("vendor"),
  removeService
);

export default router;