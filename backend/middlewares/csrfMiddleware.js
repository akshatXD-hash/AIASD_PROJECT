import { timingSafeEqual } from "node:crypto";
import { csrfFor } from "../utils/generateToken.js";
import { origins } from "../config/cookieConfig.js";
import { problem } from "./errorMiddleware.js";

export function csrfMiddleware(req, res, next) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  if (!origins().includes(req.get("origin")))
    throw problem(403, "Origin rejected.");
  if (
    ["/api/auth/signup", "/api/auth/signin", "/api/auth/admin/signin"].includes(
      req.path,
    )
  )
    return next();
  const supplied = req.get("x-csrf-token") || "";
  if (!req.cookies.token) throw problem(401, "Please sign in.");
  if (
    !/^[a-f0-9]{64}$/.test(supplied) ||
    !timingSafeEqual(
      Buffer.from(supplied),
      Buffer.from(csrfFor(req.cookies.token)),
    )
  )
    throw problem(403, "Invalid CSRF token.");
  next();
}
