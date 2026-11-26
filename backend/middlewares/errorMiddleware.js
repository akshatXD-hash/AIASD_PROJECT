export function problem(status, message) {
  return Object.assign(new Error(message), { status });
}
export function parse(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success) throw problem(400, result.error.issues[0].message);
  return result.data;
}
export function errorMiddleware(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.code === 11000)
    return res.status(409).json({ message: "Identifier already exists." });
  const status = error.status || 500;
  res
    .status(status)
    .json({
      message: status >= 500 ? "Internal server error." : error.message,
    });
}
