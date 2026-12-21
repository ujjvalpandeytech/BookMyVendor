import Category from "../../models/Category.model.js";

import { AppError } from "../../utils/AppError.js";

export async function listCategories() {
  return Category.find({ isActive: true })
    .sort({ name: 1 })
    .select("name slug description icon");
}

export async function createCategory(data) {
  try {
    return await Category.create(data);
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("Category name or slug already exists", 409);
    }

    throw error;
  }
}

export async function updateCategory(categoryId, data) {
  const category = await Category.findByIdAndUpdate(
    categoryId,
    { $set: data },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return category;
}

export async function deactivateCategory(categoryId) {
  const category = await Category.findByIdAndUpdate(
    categoryId,
    { $set: { isActive: false } },
    { new: true }
  );

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return category;
}