import { Merchant } from "../models/merchant.model.js";

export const merchants = (filter) =>
  Merchant.find(filter).sort({ name: 1 }).lean();
export const merchantById = (id) => Merchant.findById(id).lean();
export const addMerchant = (record) => Merchant.create(record);
export const updateMerchant = (id, changes) =>
  Merchant.findByIdAndUpdate(
    id,
    { $set: changes },
    { new: true, runValidators: true },
  ).lean();
export const activeCount = () => Merchant.countDocuments({ status: "ACTIVE" });
