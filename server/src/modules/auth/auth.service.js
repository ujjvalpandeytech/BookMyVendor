import bcrypt from "bcryptjs";

import User from "../../models/User.model.js";
import RefreshSession from "../../models/RefreshSession.model.js";

import { AppError } from "../../utils/AppError.js";

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  hashToken,
  generateFamilyId,
} from "../../utils/token.js";

const SALT_ROUNDS = 12;

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    avatar: user.avatar,
    isEmailVerified: user.isEmailVerified,
  };
}

async function createSession(user, familyId = generateFamilyId()) {
  const refreshToken = generateRefreshToken(user, familyId);

  const tokenHash = hashToken(refreshToken);

  await RefreshSession.create({
    user: user._id,
    tokenHash,
    familyId,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return {
    accessToken: generateAccessToken(user),
    refreshToken,
    user: publicUser(user),
  };
}

export async function registerUser(data) {
  const normalizedEmail = data.email.toLowerCase();

  const existingUser = await User.exists({
    email: normalizedEmail,
  });

  if (existingUser) {
    throw new AppError("Email is already registered", 409);
  }

  if (data.password.length > 72 ||
      Buffer.byteLength(data.password, "utf8") > 72) {
    throw new AppError("Password exceeds bcrypt's 72-byte limit", 400);
  }

  const passwordHash = await bcrypt.hash(
    data.password,
    SALT_ROUNDS
  );

  let user;

  try {
    user = await User.create({
      name: data.name,
      email: normalizedEmail,
      phone: data.phone || null,
      passwordHash,
      role: data.role,
    });
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("Email is already registered", 409);
    }

    throw error;
  }

  return createSession(user);
}

export async function loginUser(data) {
  const user = await User.findOne({
    email: data.email.toLowerCase(),
  }).select("+passwordHash");

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  if (!user.isActive) {
    throw new AppError("Your account is inactive", 403);
  }

  user.lastLoginAt = new Date();
  await user.save();

  return createSession(user);
}

export async function refreshUserSession(rawToken) {
  if (!rawToken) {
    throw new AppError("Refresh token is missing", 401);
  }

  let payload;

  try {
    payload = verifyRefreshToken(rawToken);
  } catch {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  if (payload.type !== "refresh" || !payload.familyId) {
    throw new AppError("Invalid refresh token", 401);
  }

  const oldHash = hashToken(rawToken);

  const session = await RefreshSession.findOne({
    tokenHash: oldHash,
    user: payload.sub,
    familyId: payload.familyId,
  });

  if (!session) {
    throw new AppError("Refresh session not found", 401);
  }

  if (session.revokedAt) {
    // A previously rotated token was reused.
    // Revoke all sessions in that token family.
    await RefreshSession.updateMany(
      { familyId: session.familyId },
      { $set: { revokedAt: new Date() } }
    );

    throw new AppError(
      "Refresh token reuse detected. Please log in again.",
      401
    );
  }

  if (session.expiresAt <= new Date()) {
    throw new AppError("Refresh session expired", 401);
  }

  const user = await User.findById(payload.sub);

  if (!user || !user.isActive) {
    await RefreshSession.updateMany(
      { familyId: session.familyId },
      { $set: { revokedAt: new Date() } }
    );

    throw new AppError("Account unavailable", 401);
  }

  // Atomic one-time rotation: only one concurrent request can
  // claim an active refresh session.
  const claimedSession = await RefreshSession.findOneAndUpdate(
    {
      _id: session._id,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    },
    {
      $set: { revokedAt: new Date() },
    },
    { new: true }
  );

  if (!claimedSession) {
    throw new AppError(
      "Refresh token already used. Please log in again.",
      401
    );
  }

  const result = await createSession(user, session.familyId);

  await RefreshSession.updateOne(
    { _id: session._id },
    { $set: { replacedByHash: hashToken(result.refreshToken) } }
  );

  return result;
}

export async function logoutUser(rawToken) {
  if (!rawToken) return;

  try {
    const payload = verifyRefreshToken(rawToken);

    if (payload.type !== "refresh") return;

    await RefreshSession.updateOne(
      {
        tokenHash: hashToken(rawToken),
        user: payload.sub,
        familyId: payload.familyId,
        revokedAt: null,
      },
      {
        $set: { revokedAt: new Date() },
      }
    );
  } catch {
    // Logout should still clear the cookie when a token is invalid.
  }
}

export async function logoutAllSessions(userId) {
  await RefreshSession.updateMany(
    { user: userId, revokedAt: null },
    { $set: { revokedAt: new Date() } }
  );
}