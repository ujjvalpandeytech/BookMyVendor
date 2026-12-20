import { Router } from "express";
import mongoose from "mongoose";

import authRoutes from "../modules/auth/auth.routes.js";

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

export default router;