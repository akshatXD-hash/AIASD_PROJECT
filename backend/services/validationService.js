import { toPaise } from "../utils/money.js";

export function validatePayment(request) {
  if (!request || typeof request !== "object" || Array.isArray(request))
    return "Payment request is required.";
  for (const [field, label] of [
    ["student_id", "Student"],
    ["device_id", "Device"],
    ["merchant_id", "Merchant"],
  ]) {
    if (typeof request[field] !== "string" || !request[field].trim())
      return label + " ID is required.";
  }
  if (!(toPaise(request.amount) > 0))
    return "Amount must be a positive number.";
  for (const field of ["students", "devices", "merchants", "wallets"]) {
    if (!Array.isArray(request[field])) return field + " must be an array.";
  }
  if (
    request.recent_transactions !== undefined &&
    !Array.isArray(request.recent_transactions)
  )
    return "Recent transactions must be an array.";
  if (request.timestamp !== undefined && !Number.isFinite(request.timestamp))
    return "Timestamp must be a finite number.";
  return null;
}
