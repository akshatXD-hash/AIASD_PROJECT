import { useState } from "react";
import { alerts } from "../services/api";
import { useResource } from "../lib/utils";
import { Resource } from "../components/LoadingSpinner";
import { FraudAlertCard } from "../components/FraudAlertCard";
export function FraudAlerts() {
  const [status, S] = useState("Unreviewed"),
    [page, P] = useState(1);
  const state = useResource(
    () => alerts({ page, limit: 15, ...(status ? { status } : {}) }),
    status + page,
  );
  return (
    <>
      <h1>Fraud alerts</h1>
      <label>
        Review status
        <select
          value={status}
          onChange={(e) => {
            S(e.target.value);
            P(1);
          }}
        >
          <option value="">All</option>
          <option>Unreviewed</option>
          <option>Reviewed</option>
        </select>
      </label>
      <Resource state={state}>
        {(d) => (
          <>
            {d.alerts.length ? (
              d.alerts.map((a) => <FraudAlertCard key={a._id} alert={a} />)
            ) : (
              <p>No matching alerts.</p>
            )}
            <footer>
              <button disabled={page === 1} onClick={() => P(page - 1)}>
                Previous
              </button>{" "}
              Page {page}{" "}
              <button
                disabled={page * 15 >= d.total}
                onClick={() => P(page + 1)}
              >
                Next
              </button>
            </footer>
          </>
        )}
      </Resource>
    </>
  );
}
