import mongoose from "mongoose";

const text = { type: String, required: true, trim: true };
const email = { ...text, unique: true, lowercase: true };
const password = { type: String, required: true, select: false };

const schema = new mongoose.Schema(
  {
    _id: text,
    admin_id: { ...text, unique: true },
    name: text,
    email: email,
    password: password,
  },
  { timestamps: true, versionKey: false },
);
schema.pre("validate", function () {
  this._id ??= this.admin_id;
});

export const Admin = mongoose.model("Admin", schema);
