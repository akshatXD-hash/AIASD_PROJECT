import { EventEmitter } from "node:events";
import jwt from "jsonwebtoken";
const events = new EventEmitter();
events.setMaxListeners(0);
export function subscribe(req, res) {
  const channel =
    req.user.role === "admin" ? "admins" : "student:" + req.user._id;
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-store",
    "X-Accel-Buffering": "no",
  });
  res.write(": connected\n\n");
  const send = (message) =>
    res.write("data: " + JSON.stringify(message) + "\n\n");
  events.on(channel, send);
  const heartbeat = setInterval(() => res.write(": ping\n\n"), 20000);
  const expiry = setTimeout(
    () => res.end(),
    Math.min(2147483647, jwt.decode(req.cookies.token).exp * 1000 - Date.now()),
  );
  res.on("close", () => {
    events.off(channel, send);
    clearInterval(heartbeat);
    clearTimeout(expiry);
  });
}
export function notifyPayment(result) {
  const t = result.transaction;
  events.emit("student:" + t.student_id, {
    id: t.transaction_id,
    text:
      "Payment " +
      (result.success ? "completed" : "failed") +
      " · INR " +
      t.amount.toFixed(2),
  });
  for (const alert of result.alerts)
    events.emit("admins", { id: alert.alert_id, text: alert.reason });
}
