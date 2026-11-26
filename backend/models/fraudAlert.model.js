import mongoose from "mongoose";

const text = { type: String, required: true, trim: true };
function reviewed() {
  return this.review_status === "Reviewed";
}

const schema = new mongoose.Schema(
  {
    _id: text,
    alert_id: { ...text, unique: true },
    transaction_id: { ...text, ref: "Transaction" },
    reason: text,
    review_status: {
      ...text,
      enum: ["Reviewed", "Unreviewed"],
      default: "Unreviewed",
    },
    review_outcome: {
      type: String,
      enum: ["FRAUD_CONFIRMED", "FALSE_POSITIVE"],
      required: reviewed,
    },
    reviewed_at: { type: Date, required: reviewed },
    admin_id: { type: String, ref: "Admin", required: reviewed },
  },
  { timestamps: true, versionKey: false },
);
schema.pre("validate", function () {
  this._id ??= this.alert_id;
});
schema.index({ transaction_id: 1, reason: 1 }, { unique: true });
export const FraudAlert = mongoose.model("FraudAlert", schema);
