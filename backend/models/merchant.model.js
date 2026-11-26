import mongoose from "mongoose";

const text = { type: String, required: true, trim: true };
const status = { ...text, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" };

const schema = new mongoose.Schema(
  {
    _id: text,
    merchant_id: { ...text, unique: true },
    name: text,
    merchant_type: text,
    status: status,
  },
  { timestamps: true, versionKey: false },
);
schema.pre("validate", function () {
  this._id ??= this.merchant_id;
});

export const Merchant = mongoose.model("Merchant", schema);
