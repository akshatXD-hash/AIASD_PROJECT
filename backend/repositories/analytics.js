import { Transaction } from "../models/transaction.model.js";
import { FraudAlert } from "../models/fraudAlert.model.js";
const day = (field) => ({
  $dateToString: { date: field, timezone: "Asia/Kolkata", format: "%Y-%m-%d" },
});
export async function analytics(req, res) {
  const admin = req.user.role === "admin";
  const scope = admin ? {} : { student_id: req.user._id };
  const since = new Date(Date.now() - 91 * 86400000);
  const payments = await Transaction.aggregate([
    { $match: { ...scope, status: "SUCCESS", timestamp: { $gte: since } } },
    {
      $group: {
        _id: { date: day("$timestamp"), merchant: "$merchant_id" },
        amount: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: "merchants",
        localField: "_id.merchant",
        foreignField: "_id",
        as: "shop",
      },
    },
    {
      $project: {
        _id: 0,
        date: "$_id.date",
        name: { $first: "$shop.name" },
        amount: { $divide: ["$amount", 100] },
        count: 1,
      },
    },
  ]);
  const alerts = admin
    ? await FraudAlert.aggregate([
        { $match: { createdAt: { $gte: since } } },
        {
          $lookup: {
            from: "transactions",
            localField: "transaction_id",
            foreignField: "_id",
            as: "payment",
          },
        },
        {
          $lookup: {
            from: "merchants",
            localField: "payment.merchant_id",
            foreignField: "_id",
            as: "shop",
          },
        },
        {
          $group: {
            _id: {
              date: day("$createdAt"),
              name: { $first: "$shop.name" },
              reason: "$reason",
              status: "$review_status",
            },
            count: { $sum: 1 },
          },
        },
        {
          $project: {
            _id: 0,
            date: "$_id.date",
            name: "$_id.name",
            reason: "$_id.reason",
            status: "$_id.status",
            count: 1,
          },
        },
      ])
    : [];
  res.json({ payments, alerts });
}
