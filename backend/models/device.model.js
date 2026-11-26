import mongoose from "mongoose";

const text = { type: String, required: true, trim: true };

const schema = new mongoose.Schema(
  {
    _id: text,
    device_id: { ...text, unique: true },
    student_id: { ...text, ref: "Student", index: true },
    device_name: text,
    registered_on: { type: Date, default: Date.now },
  },
  { timestamps: true, versionKey: false },
);
schema.pre("validate", function () {
  this._id ??= this.device_id;
});

export const Device = mongoose.model("Device", schema);
