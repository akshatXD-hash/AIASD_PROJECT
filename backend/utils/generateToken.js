import jwt from "jsonwebtoken";
import { randomUUID, createHmac } from "node:crypto";
import { cookieOptions } from "../config/cookieConfig.js";

export const csrfFor = (token) =>
  createHmac("sha256", process.env.JWT_SECRET)
    .update("csrf:" + token)
    .digest("hex");
export function openSession(res, id, role) {
  const token = jwt.sign({ id, role }, process.env.JWT_SECRET, {
    algorithm: "HS256",
    jwtid: randomUUID(),
    expiresIn: process.env.JWT_EXPIRES_IN || "3d",
  });
  res.cookie("token", token, {
    ...cookieOptions(),
    expires: new Date(jwt.decode(token).exp * 1000),
  });
  return csrfFor(token);
}
