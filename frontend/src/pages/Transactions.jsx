import { useState } from "react";
import { transactions } from "../services/api";
import { useResource } from "../lib/utils";
import { Resource } from "../components/LoadingSpinner";
import { TransactionTable } from "../components/TransactionTable";
export function Transactions({ admin = false }) {
  const [page, P] = useState(1),
    [status, S] = useState(""),
    [sort, O] = useState("desc"),
    [search, Q] = useState("");
  const params = {
    page,
    limit: 15,
    sort,
    search,
    ...(status ? { status } : {}),
  };
  const state = useResource(
    () => transactions(admin, params),
    JSON.stringify(params),
  );
  return (
    <>
      <h1>{admin ? "All transactions" : "Transaction history"}</h1>
      <div className="filters">
        <label>
          Transaction, reference or merchant ID
          <input
            value={search}
            onChange={(e) => {
              Q(e.target.value);
              P(1);
            }}
          />
        </label>
        <label>
          Status
          <select
            value={status}
            onChange={(e) => {
              S(e.target.value);
              P(1);
            }}
          >
            <option value="">All</option>
            <option>SUCCESS</option>
            <option>FAILED</option>
          </select>
        </label>
        <label>
          Order
          <select
            value={sort}
            onChange={(e) => {
              O(e.target.value);
              P(1);
            }}
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </label>
      </div>
      <Resource state={state}>
        {(d) => (
          <>
            <TransactionTable rows={d.transactions} />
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
