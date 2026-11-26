import { problem } from "./errorMiddleware.js";
export const requireRole = (role) => (req, res, next) => {
  if (req.user.role !== role) throw problem(403, "Access denied.");
  next();
};
