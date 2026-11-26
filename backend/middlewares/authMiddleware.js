import jwt from "jsonwebtoken";
import { studentById } from "../repositories/student.repository.js";
import { adminById } from "../repositories/admin.repository.js";
import { problem } from "./errorMiddleware.js";

export async function authMiddleware(req, res, next) {
  let claims;
  try {
    claims = jwt.verify(req.cookies.token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    throw problem(401, "Please sign in.");
  }
  if (
    typeof claims.id !== "string" ||
    !["student", "admin"].includes(claims.role)
  )
    throw problem(401, "Invalid session.");
  const account = await (claims.role === "admin" ? adminById : studentById)(
    claims.id,
  );
  if (!account) throw problem(401, "Account unavailable.");
  req.user = { ...account, role: claims.role };
  next();
}
