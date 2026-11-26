import { randomUUID } from "node:crypto";
import { z } from "zod";
import {
  merchants,
  merchantById,
  addMerchant,
  updateMerchant,
} from "../repositories/merchant.repository.js";
import { parse, problem } from "../middlewares/errorMiddleware.js";
const field = z.string().trim().min(1).max(120);
const schema = z
  .object({
    name: field,
    merchant_type: field,
    status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
  })
  .strict();
export const active = async (req, res) =>
  res.json({ merchants: await merchants({ status: "ACTIVE" }) });
export const list = async (req, res) =>
  res.json({ merchants: await merchants({}) });
export const create = async (req, res) =>
  res
    .status(201)
    .json({
      merchant: await addMerchant({
        ...parse(schema, req.body),
        merchant_id: randomUUID(),
      }),
    });
export async function detail(req, res) {
  const merchant = await merchantById(req.params.merchantId);
  if (!merchant) throw problem(404, "Merchant unavailable.");
  res.json({ merchant });
}
export async function change(req, res) {
  const merchant = await updateMerchant(
    req.params.merchantId,
    parse(schema.partial(), req.body),
  );
  if (!merchant) throw problem(404, "Merchant unavailable.");
  res.json({ merchant });
}
