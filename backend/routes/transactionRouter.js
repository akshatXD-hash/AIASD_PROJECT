import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import * as controller from "../controllers/transaction.controller.js";
export const transactionRouter = Router();
transactionRouter.use(authMiddleware);
import { limitPin } from "../services/paymentPin.js";
transactionRouter.post(
  "/pay",
  requireRole("student"),
  limitPin,
  controller.pay,
);
transactionRouter.get("/history", requireRole("student"), controller.history);
transactionRouter.get("/:transactionId", controller.detail);
