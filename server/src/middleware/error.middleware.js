export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";

  if (err.code === 11000) {
    statusCode = 409;
    message = "A record with this value already exists.";
  }

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource identifier.";
  }

  if (statusCode >= 500) {
    console.error({
      requestId: req.id,
      message: err.message,
      stack: err.stack,
    });

    message = "Internal server error";
  }

  res.status(statusCode).json({
    success: false,
    message,
    requestId: req.id,
  });
}