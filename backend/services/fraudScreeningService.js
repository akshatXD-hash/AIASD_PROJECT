import { randomUUID } from "node:crypto";

const HIGH_VALUE_RUPEES = 10000;
const WINDOW_MS = 5 * 60 * 1000;
const PRIOR_PAYMENT_COUNT = 3;

export function screenPayment(payment, history) {
  const reasons = [];
  if (payment.amount > HIGH_VALUE_RUPEES)
    reasons.push("High-value transaction");
  const recent = history.filter(
    (row) =>
      row?.student_id === payment.student_id &&
      row.status === "SUCCESS" &&
      row.transaction_id !== payment.transaction_id &&
      Number.isFinite(row.timestamp) &&
      row.timestamp < payment.timestamp &&
      row.timestamp >= payment.timestamp - WINDOW_MS,
  );
  if (recent.length >= PRIOR_PAYMENT_COUNT)
    reasons.push("Rapid repeated transactions");
  return reasons.map((reason) => ({
    alert_id: randomUUID(),
    transaction_id: payment.transaction_id,
    reason,
    review_status: "Unreviewed",
  }));
}
