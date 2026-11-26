import { Device } from "../models/device.model.js";

export const registerDevice = (record) => Device.create(record);
export const listDevices = (student_id) =>
  Device.find({ student_id }).sort({ registered_on: -1 }).lean();
export const findDevice = (student_id, device_id) =>
  Device.findOne({ student_id, device_id }).lean();
