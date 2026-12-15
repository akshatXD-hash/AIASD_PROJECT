import bcrypt from "bcrypt";
import { z } from "zod";
import { rateLimit } from "express-rate-limit";
import { parse, problem } from "../middlewares/errorMiddleware.js";
import { Student } from "../models/student.model.js";
const pin = z.string().regex(/^\d{6}$/, "Enter a six-digit PIN.");
export const limitPin = rateLimit({
  windowMs: 900000,
  limit: 5,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => req.user._id,
  message: { message: "Too many attempts. Try again in 15 minutes." },
});
export async function setPin(req, res) {
  const fields = parse(
    z.object({ password: z.string().min(1).max(128), pin }).strict(),
    req.body,
  );
  const account = await Student.findById(req.user._id).select("+password");
  if (!(await bcrypt.compare(fields.password, account.password)))
    throw problem(403, "Incorrect account password.");
  await Student.updateOne(
    { _id: account._id },
    {
      $set: { paymentPin: await bcrypt.hash(fields.pin, 12), pinEnabled: true },
    },
  );
  res.json({ message: "Payment PIN saved." });
}
export async function checkPin(id, value) {
  const student = await Student.findById(id).select("+paymentPin");
  if (!student?.paymentPin)
    throw problem(403, "Set a payment PIN in Profile first.");
  if (!(await bcrypt.compare(parse(pin, value), student.paymentPin)))
    throw problem(403, "Incorrect payment PIN.");
}
