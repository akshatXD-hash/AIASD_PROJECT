import { inr } from "../lib/utils";
import { StatusBadge } from "./StatusBadge";
export function TransactionTable({ rows }) {
  if (!rows.length) return <p>No transactions found.</p>;
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {[
              "Transaction",
              "Merchant",
              "Amount",
              "Status",
              "Type",
              "Time",
              "Failure reason",
            ].map((s) => (
              <th key={s}>{s}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.transaction_id}>
              <td>{r.transaction_id}</td>
              <td>{r.merchant_id}</td>
              <td>{inr(r.amount)}</td>
              <td>
                <StatusBadge value={r.status} />
              </td>
              <td>{r.type}</td>
              <td>{new Date(r.timestamp).toLocaleString()}</td>
              <td>{r.failure_reason || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
