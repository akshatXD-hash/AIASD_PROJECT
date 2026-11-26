import mongoose from "mongoose";

const text = { type: String, required: true, trim: true };
const email = { ...text, unique: true, lowercase: true };
const password = { type: String, required: true, select: false };

const schema = new mongoose.Schema(
  {
    _id: text,
    student_id: { ...text, unique: true },
    college_id: text,
    name: text,
    email: email,
    phone: text,
    password: password,
  },
  { timestamps: true, versionKey: false },
);
schema.pre("validate", function () {
  this._id ??= this.student_id;
});

export const Student = mongoose.model("Student", schema);
