import { z } from "zod";
import { authenticate } from "../services/accountService.js";
import { parse } from "../middlewares/errorMiddleware.js";
import { openSession } from "../utils/generateToken.js";
const schema = z
  .object({
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(1).max(256),
  })
  .strict();
export const signIn = (role) => async (req, res) => {
  const id = await authenticate(role, parse(schema, req.body));
  res.json({ csrfToken: openSession(res, id, role) });
};
