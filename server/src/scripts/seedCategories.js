import "dotenv/config";

import mongoose from "mongoose";
import { connectDB } from "../config/database.js";
import Category from "../models/Category.model.js";

const categories = [
  {
    name: "Electrician",
    slug: "electrician",
    description: "Electrical installation and repair services",
    icon: "zap",
  },
  {
    name: "Plumber",
    slug: "plumber",
    description: "Plumbing installation and repair services",
    icon: "wrench",
  },
  {
    name: "Carpenter",
    slug: "carpenter",
    description: "Furniture and woodwork services",
    icon: "hammer",
  },
  {
    name: "Cleaning",
    slug: "cleaning",
    description: "Home and office cleaning services",
    icon: "sparkles",
  },
  {
    name: "Painter",
    slug: "painter",
    description: "Interior and exterior painting services",
    icon: "paintbrush",
  },
  {
    name: "Appliance Repair",
    slug: "appliance-repair",
    description: "Home appliance repair and maintenance",
    icon: "settings",
  },
];

async function seedCategories() {
  try {
    await connectDB();

    for (const category of categories) {
      await Category.updateOne(
        { slug: category.slug },
        { $set: category },
        { upsert: true, runValidators: true }
      );
    }

    console.log("Categories seeded successfully.");

  } catch (error) {
    console.error("Category seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedCategories();