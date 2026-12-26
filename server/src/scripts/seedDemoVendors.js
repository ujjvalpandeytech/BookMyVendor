
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "../models/User.model.js";
import VendorProfile from "../models/VendorProfile.model.js";
import Service from "../models/Service.model.js";
import Category from "../models/Category.model.js";

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------

const DEMO_PASSWORD = process.env.DEMO_VENDOR_PASSWORD;

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is missing from server/.env");
}

if (!DEMO_PASSWORD || DEMO_PASSWORD.length < 12) {
  throw new Error(
    "Set DEMO_VENDOR_PASSWORD in server/.env (minimum 12 characters)."
  );
}

const REWA_COORDINATES = [81.3042, 24.5362];

const demoVendors = [
  // ELECTRICIANS - 4
  {
    businessName: "Rewa Spark Electricals",
    name: "Demo Electrician One",
    email: "spark.electrician.demo@example.com",
    category: "electrician",
    street: "Saman Road",
    description:
      "Demo electrical service business offering household wiring, switchboard installation, lighting repairs and electrical maintenance.",
    serviceTitle: "Home Electrical Repair",
    serviceDescription:
      "Illustrative service listing for household electrical fault diagnosis, switchboard repairs and minor electrical maintenance.",
    price: 399,
    priceType: "starting_from",
    duration: 60,
  },
  {
    businessName: "BrightLine Electrical Services",
    name: "Demo Electrician Two",
    email: "brightline.electrician.demo@example.com",
    category: "electrician",
    street: "University Road",
    description:
      "Sample local electrical business providing wiring, fan installation and lighting maintenance services.",
    serviceTitle: "Fan and Lighting Installation",
    serviceDescription:
      "Illustrative installation service for ceiling fans, lights and basic electrical fixtures.",
    price: 499,
    priceType: "starting_from",
    duration: 90,
  },
  {
    businessName: "PowerCare Electric Solutions",
    name: "Demo Electrician Three",
    email: "powercare.electrician.demo@example.com",
    category: "electrician",
    street: "Civil Lines",
    description:
      "Demo business for residential electrical inspection, wiring support and power-related maintenance.",
    serviceTitle: "Electrical Safety Inspection",
    serviceDescription:
      "Sample electrical inspection listing covering visible wiring, switches and common household electrical concerns.",
    price: 599,
    priceType: "fixed",
    duration: 60,
  },
  {
    businessName: "Urban Volt Services",
    name: "Demo Electrician Four",
    email: "urbanvolt.electrician.demo@example.com",
    category: "electrician",
    street: "Ratahara",
    description:
      "Sample electrical service provider for household repairs, electrical fittings and maintenance.",
    serviceTitle: "Electrical Wiring Service",
    serviceDescription:
      "Illustrative wiring service for minor residential electrical work. Final pricing depends on the work required.",
    price: 799,
    priceType: "starting_from",
    duration: 120,
  },

  // PLUMBERS - 4
  {
    businessName: "Rewa PipeCare Plumbing",
    name: "Demo Plumber One",
    email: "pipecare.plumber.demo@example.com",
    category: "plumber",
    street: "Shilpi Plaza Area",
    description:
      "Demo plumbing business for tap repairs, leakage detection and household pipe maintenance.",
    serviceTitle: "Tap and Leakage Repair",
    serviceDescription:
      "Illustrative service for repairing leaking taps, minor pipe leaks and common plumbing problems.",
    price: 299,
    priceType: "starting_from",
    duration: 60,
  },
  {
    businessName: "AquaFlow Plumbing Solutions",
    name: "Demo Plumber Two",
    email: "aquaflow.plumber.demo@example.com",
    category: "plumber",
    street: "Sirmour Chowk",
    description:
      "Sample plumbing provider for bathroom fittings, water connections and pipe maintenance.",
    serviceTitle: "Bathroom Plumbing Service",
    serviceDescription:
      "Illustrative plumbing work covering common bathroom fittings and water connection issues.",
    price: 499,
    priceType: "starting_from",
    duration: 90,
  },
  {
    businessName: "QuickFix Water Services",
    name: "Demo Plumber Three",
    email: "quickfix.plumber.demo@example.com",
    category: "plumber",
    street: "Nehru Nagar",
    description:
      "Demo local plumbing business for household water supply and drainage maintenance.",
    serviceTitle: "Drainage Cleaning and Repair",
    serviceDescription:
      "Sample listing for minor drainage blockage inspection and household drainage repairs.",
    price: 399,
    priceType: "starting_from",
    duration: 60,
  },
  {
    businessName: "BlueDrop Plumbing Care",
    name: "Demo Plumber Four",
    email: "bluedrop.plumber.demo@example.com",
    category: "plumber",
    street: "University Road",
    description:
      "Illustrative plumbing business offering water tank connections and pipe installation.",
    serviceTitle: "Water Pipe Installation",
    serviceDescription:
      "Demo service listing for household water pipe installation and replacement.",
    price: 899,
    priceType: "starting_from",
    duration: 120,
  },

  // CARPENTERS - 3
  {
    businessName: "WoodCraft Rewa",
    name: "Demo Carpenter One",
    email: "woodcraft.carpenter.demo@example.com",
    category: "carpenter",
    street: "Civil Lines",
    description:
      "Sample carpentry business for furniture repair, wooden fittings and household woodwork.",
    serviceTitle: "Furniture Repair",
    serviceDescription:
      "Illustrative furniture repair service for minor repairs, hinges and wooden fittings.",
    price: 499,
    priceType: "starting_from",
    duration: 90,
  },
  {
    businessName: "Classic Wood Works",
    name: "Demo Carpenter Two",
    email: "classicwood.carpenter.demo@example.com",
    category: "carpenter",
    street: "Saman Road",
    description:
      "Demo carpentry provider for custom shelves, doors and furniture maintenance.",
    serviceTitle: "Custom Wooden Shelves",
    serviceDescription:
      "Sample listing for basic custom shelf installation and wooden fixture work.",
    price: 1199,
    priceType: "starting_from",
    duration: 180,
  },
  {
    businessName: "HomeWood Furniture Care",
    name: "Demo Carpenter Three",
    email: "homewood.carpenter.demo@example.com",
    category: "carpenter",
    street: "Ratahara",
    description:
      "Illustrative local business offering furniture assembly and wooden fixture maintenance.",
    serviceTitle: "Furniture Assembly",
    serviceDescription:
      "Demo service for assembling and adjusting common household furniture.",
    price: 599,
    priceType: "starting_from",
    duration: 120,
  },

  // CLEANING - 3
  {
    businessName: "FreshNest Cleaning Services",
    name: "Demo Cleaner One",
    email: "freshnest.cleaning.demo@example.com",
    category: "cleaning",
    street: "Nehru Nagar",
    description:
      "Sample cleaning business for residential cleaning, room cleaning and regular household maintenance.",
    serviceTitle: "Home Deep Cleaning",
    serviceDescription:
      "Illustrative home deep-cleaning service for common residential spaces.",
    price: 1499,
    priceType: "starting_from",
    duration: 180,
  },
  {
    businessName: "CleanSpace Rewa",
    name: "Demo Cleaner Two",
    email: "cleanspace.cleaning.demo@example.com",
    category: "cleaning",
    street: "University Road",
    description:
      "Demo cleaning provider for kitchen, bathroom and residential cleaning.",
    serviceTitle: "Kitchen and Bathroom Cleaning",
    serviceDescription:
      "Sample listing for kitchen surface and bathroom cleaning.",
    price: 799,
    priceType: "starting_from",
    duration: 120,
  },
  {
    businessName: "PureHome Cleaning Care",
    name: "Demo Cleaner Three",
    email: "purehome.cleaning.demo@example.com",
    category: "cleaning",
    street: "Saman Road",
    description:
      "Illustrative cleaning business for routine household cleaning and maintenance.",
    serviceTitle: "Regular Home Cleaning",
    serviceDescription:
      "Demo cleaning service covering common residential areas.",
    price: 599,
    priceType: "starting_from",
    duration: 120,
  },

  // PAINTERS - 3
  {
    businessName: "ColourCraft Painters",
    name: "Demo Painter One",
    email: "colourcraft.painter.demo@example.com",
    category: "painter",
    street: "Civil Lines",
    description:
      "Sample painting business for interior walls, repainting and residential paint maintenance.",
    serviceTitle: "Interior Wall Painting",
    serviceDescription:
      "Illustrative interior painting service. Final estimate depends on room size and paint selection.",
    price: 2499,
    priceType: "starting_from",
    duration: 240,
  },
  {
    businessName: "RoyalFinish Painting Works",
    name: "Demo Painter Two",
    email: "royalfinish.painter.demo@example.com",
    category: "painter",
    street: "Ratahara",
    description:
      "Demo painting business for wall preparation, residential painting and finishing.",
    serviceTitle: "Room Repainting",
    serviceDescription:
      "Sample room repainting service with illustrative starting pricing.",
    price: 1999,
    priceType: "starting_from",
    duration: 240,
  },
  {
    businessName: "FreshCoat Painters",
    name: "Demo Painter Three",
    email: "freshcoat.painter.demo@example.com",
    category: "painter",
    street: "Sirmour Chowk",
    description:
      "Illustrative painting provider for interior and exterior residential painting.",
    serviceTitle: "Exterior Wall Painting",
    serviceDescription:
      "Demo exterior painting service for residential walls. Final price depends on area and materials.",
    price: 2999,
    priceType: "starting_from",
    duration: 300,
  },

  // APPLIANCE REPAIR - 3
  {
    businessName: "Rewa Appliance Clinic",
    name: "Demo Technician One",
    email: "applianceclinic.demo@example.com",
    category: "appliance-repair",
    street: "Shilpi Plaza Area",
    description:
      "Sample appliance repair business for common household appliance inspection and maintenance.",
    serviceTitle: "Washing Machine Repair",
    serviceDescription:
      "Illustrative washing machine inspection and minor repair service.",
    price: 499,
    priceType: "starting_from",
    duration: 90,
  },
  {
    businessName: "HomeTech Repair Hub",
    name: "Demo Technician Two",
    email: "hometech.appliance.demo@example.com",
    category: "appliance-repair",
    street: "University Road",
    description:
      "Demo business for household appliance inspection and repair support.",
    serviceTitle: "Refrigerator Inspection",
    serviceDescription:
      "Sample refrigerator inspection service for common cooling and operational issues.",
    price: 399,
    priceType: "starting_from",
    duration: 60,
  },
  {
    businessName: "QuickCare Appliance Services",
    name: "Demo Technician Three",
    email: "quickcare.appliance.demo@example.com",
    category: "appliance-repair",
    street: "Nehru Nagar",
    description:
      "Illustrative appliance service provider for basic maintenance and repair.",
    serviceTitle: "Microwave Oven Repair",
    serviceDescription:
      "Demo microwave inspection and basic repair listing. Parts are not included in the illustrative price.",
    price: 499,
    priceType: "starting_from",
    duration: 90,
  },
];

// --------------------------------------------------
// SEED FUNCTION
// --------------------------------------------------

async function seedDemoVendors() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to MongoDB.");

    const categories = await Category.find({
      slug: {
        $in: [
          "electrician",
          "plumber",
          "carpenter",
          "cleaning",
          "painter",
          "appliance-repair",
        ],
      },
    });

    const categoryMap = new Map(
      categories.map((category) => [
        category.slug,
        category._id,
      ])
    );

    const requiredSlugs = [
      "electrician",
      "plumber",
      "carpenter",
      "cleaning",
      "painter",
      "appliance-repair",
    ];

    const missingCategories = requiredSlugs.filter(
      (slug) => !categoryMap.has(slug)
    );

    if (missingCategories.length > 0) {
      throw new Error(
        `Missing categories: ${missingCategories.join(", ")}`
      );
    }

    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);

    let createdUsers = 0;
    let createdProfiles = 0;
    let createdServices = 0;

    for (const item of demoVendors) {
      const categoryId = categoryMap.get(item.category);

      // 1. Create or update demo user
      let user = await User.findOne({
        email: item.email,
      });

      if (!user) {
        user = await User.create({
          name: item.name,
          email: item.email,
          passwordHash,
          role: "vendor",
          isActive: true,
          isEmailVerified: true,
        });

        createdUsers++;
      } else {
        if (user.role !== "vendor") {
          throw new Error(
            `Existing account ${item.email} is not a vendor.`
          );
        }

        user.name = item.name;
        user.isActive = true;
        user.passwordHash = passwordHash;
        await user.save();
      }

      // 2. Create or update vendor profile
      let profile = await VendorProfile.findOne({
        user: user._id,
      });

      const profileData = {
        businessName: item.businessName,
        description: item.description,
        address: {
          street: item.street,
          city: "Rewa",
          state: "Madhya Pradesh",
          postalCode: "486001",
          country: "India",
        },
        location: {
          type: "Point",
          coordinates: REWA_COORDINATES,
        },
        verificationStatus: "approved",
        verificationNote: "Approved sample profile for BookMyVendor demonstration.",
        isAvailable: true,
        isDemo: true,
        averageRating: 0,
        totalReviews: 0,
      };

      if (!profile) {
        profile = await VendorProfile.create({
          user: user._id,
          ...profileData,
        });

        createdProfiles++;
      } else {
        Object.assign(profile, profileData);
        await profile.save();
      }

      // 3. Create or update service
      const existingService = await Service.findOne({
        vendor: profile._id,
        title: item.serviceTitle,
      });

      const serviceData = {
        vendor: profile._id,
        category: categoryId,
        title: item.serviceTitle,
        description: item.serviceDescription,
        price: item.price,
        priceType: item.priceType,
        estimatedDuration: item.duration,
        isActive: true,
        images: [],
      };

      if (!existingService) {
        await Service.create(serviceData);
        createdServices++;
      } else {
        Object.assign(existingService, serviceData);
        await existingService.save();
      }

      console.log(`Seeded: ${item.businessName}`);
    }

    console.log("\n--------------------------------");
    console.log("DEMO VENDOR SEED COMPLETED");
    console.log("--------------------------------");
    console.log(`Demo vendors processed: ${demoVendors.length}`);
    console.log(`New users: ${createdUsers}`);
    console.log(`New profiles: ${createdProfiles}`);
    console.log(`New services: ${createdServices}`);
    console.log("--------------------------------\n");
  } catch (error) {
    console.error("Demo seed failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDemoVendors();
