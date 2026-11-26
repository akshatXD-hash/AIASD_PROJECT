export const origins = () =>
  (process.env.FRONTEND_URL || "http://localhost:5173")
    .split(",")
    .map((s) => s.trim());
export function cookieOptions() {
  const secure = process.env.NODE_ENV === "production";
  return {
    path: "/",
    httpOnly: true,
    secure,
    sameSite:
      secure && process.env.COOKIE_CROSS_SITE === "true" ? "none" : "lax",
  };
}
