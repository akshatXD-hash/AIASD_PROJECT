import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { randomUUID } from "node:crypto";
import { Admin } from "../models/admin.model.js";
import { connectDb } from "../config/db.js";
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const secret = process.env.ADMIN_PASSWORD || "";
if (
  !email?.includes("@") ||
  secret.length < 12 ||
  Buffer.byteLength(secret) > 72
)
  throw new Error("Provide an admin email and a 12–72 byte password.");
await connectDb();
try {
  if (!(await Admin.exists({ email })))
    await Admin.create({
      admin_id: randomUUID(),
      name: process.env.ADMIN_NAME || "Administrator",
      email,
      password: await bcrypt.hash(secret, 12),
    });
} finally {
  await mongoose.disconnect();
}
