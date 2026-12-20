import {
  registerUser,
  loginUser,
  refreshUserSession,
  logoutUser,
  logoutAllSessions,
} from "./auth.service.js";

import {
  setRefreshCookie,
  clearRefreshCookie,
} from "../../utils/cookieOptions.js";

import { asyncHandler } from "../../utils/asyncHandler.js";

export const register = asyncHandler(async (req, res) => {
  const result = await registerUser(req.validatedBody);

  setRefreshCookie(res, result.refreshToken);

  res.status(201).json({
    success: true,
    message: "Account registered successfully",
    data: {
      accessToken: result.accessToken,
      user: result.user,
    },
  });
});

export const login = asyncHandler(async (req, res) => {
  const result = await loginUser(req.validatedBody);

  setRefreshCookie(res, result.refreshToken);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      accessToken: result.accessToken,
      user: result.user,
    },
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const result = await refreshUserSession(
    req.cookies.refreshToken
  );

  setRefreshCookie(res, result.refreshToken);

  res.status(200).json({
    success: true,
    message: "Access token refreshed",
    data: {
      accessToken: result.accessToken,
      user: result.user,
    },
  });
});

export const logout = asyncHandler(async (req, res) => {
  await logoutUser(req.cookies.refreshToken);

  clearRefreshCookie(res);

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

export const logoutAll = asyncHandler(async (req, res) => {
  await logoutAllSessions(req.user._id);

  clearRefreshCookie(res);

  res.status(200).json({
    success: true,
    message: "All sessions logged out successfully",
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone,
        role: req.user.role,
        avatar: req.user.avatar,
        isEmailVerified: req.user.isEmailVerified,
      },
    },
  });
});