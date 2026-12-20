import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { env } from "../config/env.js";

const ACCESS_EXPIRES_IN = "15m";
const REFRESH_EXPIRES_IN = "7d";

export function generateAccessToken(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      role: user.role,
      type: "access",
    },
    env.JWT_SECRET,
    {
      expiresIn: ACCESS_EXPIRES_IN,
      issuer: "bookmyvendor",
      audience: "bookmyvendor-client",
    }
  );
}

export function generateRefreshToken(user, familyId) {
  const token = jwt.sign(
    {
      sub: user._id.toString(),
      familyId,
      type: "refresh",
    },
    env.JWT_REFRESH_SECRET,
    {
      expiresIn: REFRESH_EXPIRES_IN,
      issuer: "bookmyvendor",
      audience: "bookmyvendor-client",
    }
  );

  return token;
}

export function verifyAccessToken(token) {
  return jwt.verify(token, env.JWT_SECRET, {
    issuer: "bookmyvendor",
    audience: "bookmyvendor-client",
  });
}

export function verifyRefreshToken(token) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET, {
    issuer: "bookmyvendor",
    audience: "bookmyvendor-client",
  });
}

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function generateFamilyId() {
  return crypto.randomUUID();
}

export const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000;