import { z } from "zod";
import { parse } from "../middlewares/errorMiddleware.js";
import { alertDetail, reviewAlert } from "../services/alertReviewService.js";
import {
  alertRows,
  countAlerts,
} from "../repositories/fraudAlert.repository.js";
import { paging } from "../utils/pagination.js";
export async function list(req, res) {
  const { page, limit, status, sort } = paging(req.query);
  const filter = status ? { review_status: status } : {};
  res.json({
    alerts: await alertRows(filter)
      .sort({ createdAt: sort === "asc" ? 1 : -1, _id: 1 })
      .skip((page - 1) * limit)
      .limit(limit),
    total: await countAlerts(filter),
  });
}
export const detail = async (req, res) =>
  res.json(await alertDetail(req.params.alertId));
export async function change(req, res) {
  const { review_outcome } = parse(
    z
      .object({ review_outcome: z.enum(["FRAUD_CONFIRMED", "FALSE_POSITIVE"]) })
      .strict(),
    req.body,
  );
  res.json({
    alert: await reviewAlert(req.params.alertId, req.user._id, review_outcome),
  });
}
