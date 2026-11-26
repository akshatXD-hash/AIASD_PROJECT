import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import * as controller from "../controllers/admin.controller.js";
import { history } from "../controllers/transaction.controller.js";
export const adminRouter = Router();
adminRouter.use(authMiddleware, requireRole("admin"));
adminRouter.get("/dashboard", controller.dashboard);
adminRouter.get("/transactions", history);
