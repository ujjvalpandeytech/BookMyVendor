import "dotenv/config";

import mongoose from "mongoose";

import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/database.js";

let server;

async function startServer() {
  try {
    await connectDB();

    server = app.listen(env.PORT, () => {
      console.log(
        `BookMyVendor API running on port ${env.PORT}`
      );
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down...`);

  if (server) {
    server.close(async () => {
      await mongoose.disconnect();
      console.log("Database disconnected.");
      process.exit(0);
    });
  } else {
    await mongoose.disconnect();
    process.exit(0);
  }
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

startServer();