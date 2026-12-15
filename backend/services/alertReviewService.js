import { alertById, review } from "../repositories/fraudAlert.repository.js";
import { findTransaction } from "../repositories/transaction.repository.js";
import { studentById } from "../repositories/student.repository.js";
import { merchantById } from "../repositories/merchant.repository.js";
import { problem } from "../middlewares/errorMiddleware.js";
export async function alertDetail(id) {
  const alert = await alertById(id);
  if (!alert) throw problem(404, "Alert unavailable.");
  const row = await findTransaction({ transaction_id: alert.transaction_id });
  const { request_digest, balance_after, ...transaction } = row;
  return {
    alert,
    transaction: { ...transaction, amount: row.amount / 100 },
    student: await studentById(row.student_id).select("student_id name -_id"),
    merchant: await merchantById(row.merchant_id),
  };
}
export async function reviewAlert(id, admin, outcome) {
  const updated = await review(id, admin, outcome);
  if (updated) return updated;
  if (!(await alertById(id))) throw problem(404, "Alert unavailable.");
  throw problem(409, "This alert has already been reviewed.");
}
