import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import * as controller from "../controllers/device.controller.js";
export const deviceRouter = Router();
deviceRouter.use(authMiddleware, requireRole("student"));
deviceRouter.post("/register", controller.addDevice);
deviceRouter.get("/getdevices", controller.getDevices);
