import mongoose from "mongoose";

const text = { type: String, required: true, trim: true };

const schema = new mongoose.Schema(
  {
    _id: text,
    transaction_id: { ...text, unique: true },
    student_id: { ...text, ref: "Student" },
    merchant_id: { ...text, ref: "Merchant" },
    amount: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isSafeInteger,
    },
    type: { type: String, enum: ["PAYMENT"], default: "PAYMENT" },
    status: { ...text, enum: ["SUCCESS", "FAILED"] },
    timestamp: { type: Date, required: true },
    failure_reason: String,
    reference_id: text,
    request_digest: text,
    balance_after: Number,
  },
  { timestamps: true, versionKey: false },
);
schema.pre("validate", function () {
  this._id ??= this.transaction_id;
});
schema.index({ student_id: 1, reference_id: 1 }, { unique: true });
schema.index({ student_id: 1, timestamp: -1 });
schema.index({ merchant_id: 1, timestamp: -1 });
export const Transaction = mongoose.model("Transaction", schema);
