import { cookieOptions } from "../config/cookieConfig.js";
export function logOut(req, res) {
  res.clearCookie("token", cookieOptions()).json({ message: "Signed out." });
}
