import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { devices, transactions, wallet } from "../services/api";
import { inr, useResource } from "../lib/utils";
import { Resource } from "../components/LoadingSpinner";
import { WalletCard } from "../components/WalletCard";
import { TransactionTable } from "../components/TransactionTable";
import { Analytics } from "../components/Analytics";
export function Dashboard() {
  const { user } = useAuth();
  const state = useResource(() =>
    Promise.all([wallet(), transactions(false, { limit: 5 }), devices()]),
  );
  return (
    <>
      <h1>Welcome, {user.name}</h1>
      <Resource state={state}>
        {([w, h, d]) => (
          <>
            <WalletCard wallet={w.wallet} />
            <div className="metrics">
              <article>
                Total successful spending<strong>{inr(h.spending)}</strong>
              </article>
              <article>
                Registered devices<strong>{d.devices.length}</strong>
              </article>
            </div>
            <Link className="action" to="/payment">
              Make a payment
            </Link>
            <Analytics />
            <h2>Recent transactions</h2>
            <TransactionTable rows={h.transactions} />
            <Link to="/transactions">View all transactions</Link>
          </>
        )}
      </Resource>
    </>
  );
}
