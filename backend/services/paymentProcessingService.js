import mongoose from "mongoose";
import { createHash } from "node:crypto";
import { processPayment } from "./transactionService.js";
import { problem } from "../middlewares/errorMiddleware.js";
import { studentById } from "../repositories/student.repository.js";
import { merchantById } from "../repositories/merchant.repository.js";
import { findDevice } from "../repositories/device.repository.js";
import {
  studentWallet,
  debitWallet,
} from "../repositories/wallet.repository.js";
import {
  priorPayments,
  byReference,
  savePayment,
} from "../repositories/transaction.repository.js";
import {
  saveAlerts,
  alertsFor,
} from "../repositories/fraudAlert.repository.js";
import { toPaise } from "../utils/money.js";

export async function submitPayment(student_id, fields) {
  const { merchant_id, device_id, amount, reference_id } = fields;
  const digest = createHash("sha256")
    .update(JSON.stringify([merchant_id, device_id, amount]))
    .digest("hex");
  async function replay(record, session) {
    if (record.request_digest !== digest)
      throw problem(409, "Reference already used for another payment.");
    const { request_digest, balance_after, ...transaction } = record;
    return {
      success: record.status === "SUCCESS",
      transaction: { ...transaction, amount, device_id },
      alerts: await alertsFor(record._id).session(session),
      wallet:
        balance_after == null
          ? null
          : { student_id, balance: balance_after / 100 },
      reason: record.failure_reason || "Payment successful.",
    };
  }
  const previous = await byReference(student_id, reference_id);
  if (previous) return replay(previous, null);
  try {
    let attempts = 0;
    return await mongoose.connection.transaction(async (session) => {
      if (++attempts > 5)
        throw problem(
          409,
          "Concurrent payment. Retry with the same reference.",
        );
      const existing = await byReference(student_id, reference_id).session(
        session,
      );
      if (existing) return replay(existing, session);
      const student = await studentById(student_id).session(session);
      const merchant = await merchantById(merchant_id).session(session);
      const device = await findDevice(student_id, device_id).session(session);
      const wallet = await studentWallet(student_id).session(session);
      const timestamp = Date.now();
      const recent = await priorPayments(
        student_id,
        new Date(timestamp - 300000),
      ).session(session);
      const result = processPayment({
        student_id,
        device_id,
        merchant_id,
        amount,
        timestamp,
        students: [student],
        merchants: [merchant],
        devices: [device],
        wallets: wallet ? [{ ...wallet, balance: wallet.balance / 100 }] : [],
        recent_transactions: recent.map((row) => ({
          ...row,
          timestamp: row.timestamp.getTime(),
        })),
      });
      if (!result.transaction) throw problem(400, result.reason);
      if (result.success) {
        const debit = await debitWallet(student_id, toPaise(amount), session);
        if (!debit.modifiedCount)
          throw problem(409, "Wallet changed. Retry with the same reference.");
      }
      const { device_id: transientDevice, ...record } = result.transaction;
      await savePayment(
        {
          ...record,
          amount: toPaise(amount),
          reference_id,
          request_digest: digest,
          balance_after: result.wallet ? toPaise(result.wallet.balance) : null,
        },
        session,
      );
      if (result.alerts.length)
        await saveAlerts(
          result.alerts.map((alert) => ({ ...alert, _id: alert.alert_id })),
          session,
        );
      result.transaction.reference_id = reference_id;
      return result;
    });
  } catch (error) {
    if (error.code !== 11000) throw error;
    const committed = await byReference(student_id, reference_id);
    if (!committed) throw error;
    return replay(committed, null);
  }
}
