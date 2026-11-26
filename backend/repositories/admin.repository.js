import { Admin } from "../models/admin.model.js";

export const adminById = (id) => Admin.findById(id).lean();
export const adminLogin = (email) =>
  Admin.findOne({ email }).select("+password").lean();
