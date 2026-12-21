import {
  listCategories,
  createCategory,
  updateCategory,
  deactivateCategory,
} from "./category.service.js";

import { asyncHandler } from "../../utils/asyncHandler.js";

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await listCategories();

  res.status(200).json({
    success: true,
    data: { categories },
  });
});

export const addCategory = asyncHandler(async (req, res) => {
  const category = await createCategory(req.validatedBody);

  res.status(201).json({
    success: true,
    message: "Category created successfully",
    data: { category },
  });
});

export const editCategory = asyncHandler(async (req, res) => {
  const category = await updateCategory(
    req.params.id,
    req.validatedBody
  );

  res.status(200).json({
    success: true,
    message: "Category updated successfully",
    data: { category },
  });
});

export const removeCategory = asyncHandler(async (req, res) => {
  const category = await deactivateCategory(req.params.id);

  res.status(200).json({
    success: true,
    message: "Category deactivated successfully",
    data: { category },
  });
});