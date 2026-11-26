import { z } from "zod";
import { signup } from "../services/accountService.js";
import { parse } from "../middlewares/errorMiddleware.js";
import { openSession } from "../utils/generateToken.js";
const text = z.string().trim().min(1).max(100);
const schema = z
  .object({
    student_id: text,
    college_id: text,
    name: text,
    phone: text,
    email: z.string().trim().email().toLowerCase(),
    password: z
      .string()
      .min(8)
      .refine((s) => Buffer.byteLength(s) <= 72),
  })
  .strict();
export async function signUp(req, res) {
  const id = await signup(parse(schema, req.body));
  res.status(201).json({ csrfToken: openSession(res, id, "student") });
}
