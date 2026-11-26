import { Wallet } from "../models/wallet.model.js";

export const createWallet = (record, session) =>
  Wallet.create([record], { session });
export const studentWallet = (student_id) =>
  Wallet.findOne({ student_id }).lean();
export const debitWallet = (student_id, amount, session) =>
  Wallet.updateOne(
    { student_id, status: "ACTIVE", balance: { $gte: amount } },
    { $inc: { balance: -amount } },
    { session },
  );
