import { FraudAlert } from "../models/fraudAlert.model.js";

export const saveAlerts = (records, session) =>
  FraudAlert.insertMany(records, { session });
export const alertsFor = (transaction_id) =>
  FraudAlert.find({ transaction_id }).lean();
export const alertRows = (filter) => FraudAlert.find(filter).lean();
export const alertById = (id) => FraudAlert.findById(id).lean();
export const countAlerts = (filter) => FraudAlert.countDocuments(filter);
export const review = (id, admin_id, review_outcome) =>
  FraudAlert.findOneAndUpdate(
    { _id: id, review_status: "Unreviewed" },
    {
      $set: {
        review_status: "Reviewed",
        admin_id,
        review_outcome,
        reviewed_at: new Date(),
      },
    },
    { new: true, runValidators: true },
  ).lean();
