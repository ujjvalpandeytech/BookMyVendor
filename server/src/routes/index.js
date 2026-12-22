import { Router } from "express";
import mongoose from "mongoose";

import authRoutes from "../modules/auth/auth.routes.js";
import vendorRoutes from "../modules/vendors/vendor.routes.js";
import serviceRoutes from "../modules/services/service.routes.js";
import categoryRoutes from "../modules/categories/category.routes.js";
import bookingRoutes from "../modules/bookings/booking.routes.js";

const router = Router();

router.get("/health", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    message: databaseConnected
      ? "BookMyVendor API is running"
      : "Database connection unavailable",
    data: {
      api: "healthy",
      database: databaseConnected ? "connected" : "disconnected",
      timestamp: new Date().toISOString(),
    },
  });
});

router.use("/auth", authRoutes);
router.use("/vendors", vendorRoutes);
router.use("/services", serviceRoutes);
router.use("/categories", categoryRoutes);
router.use("/bookings", bookingRoutes);

export default router;