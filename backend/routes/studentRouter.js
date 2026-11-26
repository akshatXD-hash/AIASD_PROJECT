import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import * as controller from "../controllers/student.controller.js";
export const studentRouter = Router();
studentRouter.use(authMiddleware, requireRole("student"));
studentRouter.get("/profile", controller.getProfile);
