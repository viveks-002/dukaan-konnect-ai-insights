export default function errorHandler(err, req, res, next) {
  console.error(err);
  const status =
    err.name === "ValidationError" || err.name === "CastError"
      ? 400
      : err.status || 500;
  res.status(status).json({ message: err.message || "Server error" });
}