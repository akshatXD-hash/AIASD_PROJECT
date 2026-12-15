import { z } from "zod";
import { parse, problem } from "../middlewares/errorMiddleware.js";
import { submitPayment } from "../services/paymentProcessingService.js";
import {
  transactionRows,
  countTransactions,
  findTransaction,
  totals,
} from "../repositories/transaction.repository.js";
import { paging } from "../utils/pagination.js";
import { toPaise } from "../utils/money.js";
import { checkPin } from "../services/paymentPin.js";
import { notifyPayment } from "../services/notifications.js";
const id = z.string().trim().min(1).max(120);
const schema = z
  .object({
    device_id: id,
    merchant_id: id,
    reference_id: id,
    amount: z.number().refine((v) => toPaise(v) > 0),
  })
  .strict();
export async function pay(req, res) {
  const { pin, ...fields } = parse(
    schema.extend({ pin: z.string().optional() }),
    req.body,
  );
  await checkPin(req.user._id, pin);
  const result = await submitPayment(req.user._id, fields);
  notifyPayment(result);
  res.status(result.success ? 200 : 422).json(result);
}
function display({ request_digest, balance_after, ...row }) {
  return { ...row, amount: row.amount / 100 };
}
export async function history(req, res) {
  const { page, limit, sort, status, search } = paging(req.query);
  const scope = req.user.role === "student" ? { student_id: req.user._id } : {};
  const filter = { ...scope };
  if (status) filter.status = status;
  if (search)
    filter.$or = [
      { transaction_id: search },
      { merchant_id: search },
      { reference_id: search },
    ];
  const rows = await transactionRows(filter)
    .sort({ timestamp: sort === "asc" ? 1 : -1, _id: 1 })
    .skip((page - 1) * limit)
    .limit(limit);
  const summary = await totals({ ...scope, status: "SUCCESS" });
  res.json({
    transactions: rows.map(display),
    total: await countTransactions(filter),
    spending: (summary[0]?.volume || 0) / 100,
  });
}
export async function detail(req, res) {
  const filter = { transaction_id: req.params.transactionId };
  if (req.user.role === "student") filter.student_id = req.user._id;
  const row = await findTransaction(filter);
  if (!row) throw problem(404, "Transaction unavailable.");
  res.json({ transaction: display(row) });
}
