import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { connectDb } from "../config/db.js";
import { Student } from "../models/student.model.js";
import { Wallet } from "../models/wallet.model.js";
import { Device } from "../models/device.model.js";
import { Merchant } from "../models/merchant.model.js";
import { submitPayment } from "../services/paymentProcessingService.js";
if (
  process.env.NODE_ENV === "production" ||
  process.env.SEED_DEMO !== "yes" ||
  !process.env.DEMO_PASSWORD ||
  process.env.DEMO_PASSWORD.length < 12
)
  throw new Error(
    "Set SEED_DEMO=yes and DEMO_PASSWORD on a development database.",
  );
await connectDb();
try {
  if (!mongoose.connection.name.endsWith("_demo"))
    throw new Error("Use a database ending in _demo.");
  const password = await bcrypt.hash(process.env.DEMO_PASSWORD, 12);
  await mongoose.connection.transaction(async (session) => {
    for (const index of [1, 2]) {
      const id = "demo-student-" + index;
      const email = "student" + index + "@demo.example";
      const existing = await Student.findById(id).session(session);
      if (existing && existing.email !== email)
        throw new Error("Demo identifier collision.");
      if (!existing) {
        await Student.create(
          [
            {
              student_id: id,
              name: "Demo Student " + index,
              college_id: "DEMO",
              email,
              phone: "0000000000",
              password,
            },
          ],
          { session },
        );
        await Wallet.create(
          [
            {
              wallet_id: "demo-wallet-" + index,
              student_id: id,
              balance: 5000000,
            },
          ],
          { session },
        );
        await Device.create(
          [
            {
              device_id: "demo-device-" + index,
              student_id: id,
              device_name: "Demo browser",
            },
          ],
          { session },
        );
      }
    }
    for (const [id, name, status] of [
      ["demo-cafe", "Campus café", "ACTIVE"],
      ["demo-store", "Bookshop", "ACTIVE"],
      ["demo-kiosk", "Old kiosk", "INACTIVE"],
    ]) {
      await Merchant.updateOne(
        { _id: id },
        {
          $setOnInsert: {
            merchant_id: id,
            name,
            status,
            merchant_type: "Campus demo",
          },
        },
        { session, upsert: true },
      );
    }
  });
  await submitPayment("demo-student-1", {
    device_id: "demo-device-1",
    merchant_id: "demo-store",
    amount: 10001,
    reference_id: "demo-opening-payment",
  });
} finally {
  await mongoose.disconnect();
}
