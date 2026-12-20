import { Router } from "express";
import rateLimit from "express-rate-limit";

import {
  register,
  login,
  refresh,
  logout,
  logoutAll,
  getMe,
} from "./auth.controller.js";

import {
  registerSchema,
  loginSchema,
} from "./auth.validation.js";

import { validate } from "../../middleware/validate.middleware.js";

import {
  authenticate,
} from "../../middleware/auth.middleware.js";

import {
  trustedOrigin,
} from "../../middleware/trusted-origin.middleware.js";

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Try again later.",
  },
});

const refreshLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
});

router.post(
  "/register",
  authLimiter,
  validate(registerSchema),
  register
);

router.post(
  "/login",
  authLimiter,
  validate(loginSchema),
  login
);

router.post(
  "/refresh",
  trustedOrigin,
  refreshLimiter,
  refresh
);

router.post(
  "/logout",
  trustedOrigin,
  logout
);

router.post(
  "/logout-all",
  trustedOrigin,
  authenticate,
  logoutAll
);

router.get(
  "/me",
  authenticate,
  getMe
);

export default router;