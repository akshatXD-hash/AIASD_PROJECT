import { countStudents } from "../repositories/student.repository.js";
import { activeCount } from "../repositories/merchant.repository.js";
import { totals } from "../repositories/transaction.repository.js";
import {
  countAlerts,
  alertRows,
} from "../repositories/fraudAlert.repository.js";
export async function dashboard(req, res) {
  const [students, merchants, rows, unreviewed, recent] = await Promise.all([
    countStudents(),
    activeCount(),
    totals({}),
    countAlerts({ review_status: "Unreviewed" }),
    alertRows({}).sort({ createdAt: -1 }).limit(5),
  ]);
  const success = rows.find((r) => r._id === "SUCCESS");
  const failed = rows.find((r) => r._id === "FAILED")?.count || 0;
  res.json({
    students,
    merchants,
    transactions: (success?.count || 0) + failed,
    successful: success?.count || 0,
    failed,
    volume: (success?.volume || 0) / 100,
    unreviewed,
    recent,
  });
}
