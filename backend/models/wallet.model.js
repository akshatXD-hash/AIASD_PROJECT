import mongoose from "mongoose";

const text = { type: String, required: true, trim: true };
const status = { ...text, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" };

const schema = new mongoose.Schema(
  {
    _id: text,
    wallet_id: { ...text, unique: true },
    student_id: { ...text, ref: "Student", unique: true },
    balance: {
      type: Number,
      default: 0,
      min: 0,
      validate: Number.isSafeInteger,
    },
    status: status,
  },
  { timestamps: true, versionKey: false },
);
schema.pre("validate", function () {
  this._id ??= this.wallet_id;
});

export const Wallet = mongoose.model("Wallet", schema);
