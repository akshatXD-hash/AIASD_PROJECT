import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import * as controller from "../controllers/student.controller.js";
export const studentRouter = Router();
studentRouter.use(authMiddleware, requireRole("student"));
import { setPin, limitPin } from "../services/paymentPin.js";
studentRouter.post("/pin", limitPin, setPin);
studentRouter.get("/profile", controller.getProfile);
