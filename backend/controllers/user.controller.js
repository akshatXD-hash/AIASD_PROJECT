import { csrfFor } from "../utils/generateToken.js";
export function getUser(req, res) {
  res
    .set("Cache-Control", "no-store")
    .json({ user: req.user, csrfToken: csrfFor(req.cookies.token) });
}
