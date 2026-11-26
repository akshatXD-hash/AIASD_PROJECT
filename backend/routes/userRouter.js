import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import * as controller from "../controllers/user.controller.js";
export const userRouter = Router();
userRouter.use(authMiddleware);
userRouter.get("/getuser", controller.getUser);
