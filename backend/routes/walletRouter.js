import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import * as controller from "../controllers/wallet.controller.js";
export const walletRouter = Router();
walletRouter.use(authMiddleware, requireRole("student"));
walletRouter.get("/getwallet", controller.getWallet);
