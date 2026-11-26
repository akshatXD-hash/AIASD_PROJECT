import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { randomUUID } from "node:crypto";
import {
  createStudent,
  studentLogin,
} from "../repositories/student.repository.js";
import { createWallet } from "../repositories/wallet.repository.js";
import { adminLogin } from "../repositories/admin.repository.js";
import { problem } from "../middlewares/errorMiddleware.js";

export async function signup(data) {
  const password = await bcrypt.hash(data.password, 12);
  await mongoose.connection.transaction(async (session) => {
    await createStudent({ ...data, password }, session);
    await createWallet(
      { wallet_id: randomUUID(), student_id: data.student_id },
      session,
    );
  });
  return data.student_id;
}
export async function authenticate(role, { email, password }) {
  const account = await (role === "admin" ? adminLogin : studentLogin)(email);
  if (!account || !(await bcrypt.compare(password, account.password)))
    throw problem(401, "Invalid credentials.");
  return account._id;
}
