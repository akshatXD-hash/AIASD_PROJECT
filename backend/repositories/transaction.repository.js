import { Transaction } from "../models/transaction.model.js";

export const priorPayments = (student_id, since) =>
  Transaction.find({
    student_id,
    status: "SUCCESS",
    timestamp: { $gte: since },
  }).lean();
export const byReference = (student_id, reference_id) =>
  Transaction.findOne({ student_id, reference_id }).lean();
export const savePayment = (record, session) =>
  Transaction.create([record], { session });
export const findTransaction = (filter) => Transaction.findOne(filter).lean();
export const transactionRows = (filter) => Transaction.find(filter).lean();
export const countTransactions = (filter) => Transaction.countDocuments(filter);
export const totals = (filter) =>
  Transaction.aggregate([
    { $match: filter },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
        volume: { $sum: "$amount" },
      },
    },
  ]);
