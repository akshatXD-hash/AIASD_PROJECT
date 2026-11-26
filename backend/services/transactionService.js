import { randomUUID } from "node:crypto";
import { validatePayment } from "./validationService.js";
import { screenPayment } from "./fraudScreeningService.js";
import { toPaise } from "../utils/money.js";

export function processPayment(request) {
  const reject = (reason) => ({
    success: false,
    transaction: null,
    alerts: [],
    wallet: null,
    reason,
  });
  const invalid = validatePayment(request);
  if (invalid) return reject(invalid);
  const {
    student_id,
    merchant_id,
    device_id,
    amount,
    timestamp = Date.now(),
  } = request;
  if (!request.students.some((row) => row?.student_id === student_id))
    return reject("Student is not registered.");
  const merchant = request.merchants.find(
    (row) => row?.merchant_id === merchant_id,
  );
  if (!merchant) return reject("Merchant is not registered.");
  const wallet = request.wallets.find((row) => row?.student_id === student_id);
  const ownedDevice = request.devices.some(
    (row) => row?.device_id === device_id && row.student_id === student_id,
  );
  const balance = toPaise(wallet?.balance);
  const debit = toPaise(amount);
  let reason = "";
  if (!ownedDevice) reason = "Device is not registered to this student.";
  else if (merchant.status !== "ACTIVE") reason = "Merchant is inactive.";
  else if (wallet?.status !== "ACTIVE" || balance === null)
    reason = "Wallet is unavailable.";
  else if (balance < debit) reason = "Insufficient balance.";
  const transaction = {
    transaction_id: randomUUID(),
    student_id,
    merchant_id,
    device_id,
    amount,
    type: "PAYMENT",
    status: reason ? "FAILED" : "SUCCESS",
    timestamp,
    failure_reason: reason || null,
  };
  if (reason)
    return {
      success: false,
      transaction,
      alerts: [],
      wallet: wallet ? { ...wallet } : null,
      reason,
    };
  const updatedWallet = { ...wallet, balance: (balance - debit) / 100 };
  const alerts = screenPayment(transaction, request.recent_transactions || []);
  return {
    success: true,
    transaction,
    alerts,
    wallet: updatedWallet,
    reason: "Payment successful.",
  };
}
