import { useState } from "react";
import { useParams } from "react-router-dom";
import { alertDetail, review } from "../services/api";
import { useResource, errorText, inr } from "../lib/utils";
import { Resource } from "../components/LoadingSpinner";
export function AlertDetails() {
  const { id } = useParams();
  const state = useResource(() => alertDetail(id), id),
    [msg, M] = useState(""),
    [busy, B] = useState(false);
  async function submit(e) {
    e.preventDefault();
    B(true);
    try {
      await review(id, new FormData(e.currentTarget).get("outcome"));
      M("Review recorded.");
      state.reload();
    } catch (err) {
      M(errorText(err));
      state.reload();
    } finally {
      B(false);
    }
  }
  return (
    <>
      <h1>Alert review</h1>
      <Resource state={state}>
        {({ alert: a, transaction: t, merchant: m, student: s }) => (
          <>
            <h2>{a.reason}</h2>
            <dl>
              {Object.entries({
                Alert: a.alert_id,
                Transaction: t.transaction_id,
                Student: s.name,
                Merchant: m.name,
                Amount: inr(t.amount),
                Status: a.review_status,
                Reviewer: a.admin_id,
                Outcome: a.review_outcome,
                "Review time":
                  a.reviewed_at && new Date(a.reviewed_at).toLocaleString(),
              }).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v || "—"}</dd>
                </div>
              ))}
            </dl>
            {a.review_status === "Unreviewed" && (
              <form onSubmit={submit}>
                <label>
                  Review outcome
                  <select name="outcome">
                    <option value="FALSE_POSITIVE">False positive</option>
                    <option value="FRAUD_CONFIRMED">Fraud confirmed</option>
                  </select>
                </label>
                <button disabled={busy}>Record review</button>
              </form>
            )}
          </>
        )}
      </Resource>
      <p role="status">{msg}</p>
    </>
  );
}
