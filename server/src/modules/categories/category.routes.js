import { Router } from "express";

import {
  getCategories,
  addCategory,
  editCategory,
  removeCategory,
} from "./category.controller.js";

import {
  categorySchema,
} from "./category.validation.js";

import { validate } from "../../middleware/validate.middleware.js";

import {
  authenticate,
  authorize,
} from "../../middleware/auth.middleware.js";

const router = Router();

// Public categories
router.get("/", getCategories);

// Admin category management
router.post(
  "/",
  authenticate,
  authorize("admin"),
  validate(categorySchema),
  addCategory
);

router.patch(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(categorySchema),
  editCategory
);

router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  removeCategory
);

export default router;