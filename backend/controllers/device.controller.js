import { z } from "zod";
import { parse } from "../middlewares/errorMiddleware.js";
import {
  listDevices,
  registerDevice,
} from "../repositories/device.repository.js";
const text = z.string().trim().min(1).max(120);
export const getDevices = async (req, res) =>
  res.json({ devices: await listDevices(req.user._id) });
export async function addDevice(req, res) {
  const fields = parse(
    z.object({ device_id: text, device_name: text }).strict(),
    req.body,
  );
  res
    .status(201)
    .json({
      device: await registerDevice({ ...fields, student_id: req.user._id }),
    });
}
