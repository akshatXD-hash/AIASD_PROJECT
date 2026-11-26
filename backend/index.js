import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDb } from "./config/db.js";
import { origins } from "./config/cookieConfig.js";
import { csrfMiddleware } from "./middlewares/csrfMiddleware.js";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";
import { authRouter } from "./routes/authRouter.js";
import { userRouter } from "./routes/userRouter.js";
import { studentRouter } from "./routes/studentRouter.js";
import { deviceRouter } from "./routes/deviceRouter.js";
import { walletRouter } from "./routes/walletRouter.js";
import { merchantRouter } from "./routes/merchantRouter.js";
import { transactionRouter } from "./routes/transactionRouter.js";
import { fraudAlertRouter } from "./routes/fraudAlertRouter.js";
import { adminRouter } from "./routes/adminRouter.js";
if (Buffer.byteLength(process.env.JWT_SECRET || "") < 32)
  throw new Error("JWT_SECRET requires at least 32 bytes.");
const app = express();
app.disable("x-powered-by");
app.use(
  cors({ origin: origins(), credentials: true }),
  express.json({ limit: "16kb" }),
  cookieParser(),
  csrfMiddleware,
);
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/student", studentRouter);
app.use("/api/device", deviceRouter);
app.use("/api/wallet", walletRouter);
app.use("/api/merchant", merchantRouter);
app.use("/api/transaction", transactionRouter);
app.use("/api/fraud-alert", fraudAlertRouter);
app.use("/api/admin", adminRouter);
app.use(errorMiddleware);
await connectDb();
app.listen(process.env.PORT || 5000);
