import { dashboard } from "../services/api";
import { useResource, inr } from "../lib/utils";
import { Resource } from "../components/LoadingSpinner";
import { FraudAlertCard } from "../components/FraudAlertCard";
import { Analytics } from "../components/Analytics";
export function AdminDashboard() {
  const state = useResource(dashboard);
  return (
    <>
      <h1>Campus overview</h1>
      <Resource state={state}>
        {(d) => (
          <>
            <div className="metrics">
              {Object.entries({
                Students: d.students,
                "Active merchants": d.merchants,
                Transactions: d.transactions,
                Successful: d.successful,
                Failed: d.failed,
                "Simulated payment volume": inr(d.volume),
                "Unreviewed alerts": d.unreviewed,
              }).map(([k, v]) => (
                <article key={k}>
                  {k}
                  <strong>{v}</strong>
                </article>
              ))}
            </div>
            <Analytics admin />
            <h2>Recently flagged payments</h2>
            {d.recent.length ? (
              d.recent.map((a) => <FraudAlertCard key={a._id} alert={a} />)
            ) : (
              <p>No flagged payments.</p>
            )}
          </>
        )}
      </Resource>
    </>
  );
}
