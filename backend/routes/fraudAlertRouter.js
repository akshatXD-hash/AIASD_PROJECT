import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import * as controller from "../controllers/fraudAlert.controller.js";
export const fraudAlertRouter = Router();
fraudAlertRouter.use(authMiddleware, requireRole("admin"));
fraudAlertRouter.get("/getalerts", controller.list);
fraudAlertRouter.get("/:alertId", controller.detail);
fraudAlertRouter.patch("/:alertId/review", controller.change);
