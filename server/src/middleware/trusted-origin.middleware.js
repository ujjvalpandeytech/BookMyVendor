import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

export function trustedOrigin(req, res, next) {
  const origin = req.get("origin");

  // Requests without Origin are allowed for tools such as Postman.
  // Browser requests with an Origin must match the configured frontend.
  if (origin && origin !== env.CLIENT_URL) {
    return next(new AppError("Untrusted request origin", 403));
  }

  next();
}