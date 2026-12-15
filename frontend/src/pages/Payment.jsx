import { useState, useRef } from "react";
import { merchants, devices, wallet, pay } from "../services/api";
import { inr, errorText, useResource } from "../lib/utils";
import { Resource } from "../components/LoadingSpinner";
import { Scan } from "../components/Scan";
import { Receipt } from "../components/Receipt";
import { Link } from "react-router-dom";
export function Payment() {
  const [merchant, select] = useState("");
  const [receipt, setReceipt] = useState(null);
  const state = useResource(() =>
    Promise.all([merchants(false), devices(), wallet()]),
  );
  const [draft, setDraft] = useState(null),
    [msg, setMsg] = useState(""),
    [busy, setBusy] = useState(false);
  const lock = useRef(false);
  function prepare(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setReceipt(null);
    setDraft({
      ...data,
      amount: Number(data.amount),
      reference_id: crypto.randomUUID(),
    });
    setMsg("");
  }
  async function confirm(e) {
    e.preventDefault();
    const pin = new FormData(e.currentTarget).get("pin");
    e.currentTarget.reset();
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      const r = await pay({ ...draft, pin });
      setReceipt(r.transaction);
      setMsg(r.reason + " Reference " + draft.reference_id);
      setDraft(null);
      state.reload();
    } catch (e) {
      setMsg(errorText(e) + " · Reference " + draft.reference_id);
      if (e.response?.status === 422) {
        setDraft(null);
        state.reload();
      }
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <>
      <h1>Make a payment</h1>
      <Link to="/profile">Set or change payment PIN</Link>
      {receipt && (
        <article>
          Payment receipt <Receipt row={receipt} />
        </article>
      )}
      <Resource state={state}>
        {([m, d, w]) => (
          <>
            <p>Simulated funds available · {inr(w.wallet.balance)}</p>
            {draft ? (
              <form onSubmit={confirm}>
                <h2>Confirm {inr(draft.amount)}</h2>
                <p>
                  {
                    m.merchants.find((r) => r.merchant_id === draft.merchant_id)
                      ?.name
                  }
                </p>
                <label>
                  Six-digit payment PIN
                  <input
                    type="password"
                    required
                    autoComplete="off"
                    inputMode="numeric"
                    name="pin"
                    pattern="[0-9]{6}"
                    maxLength={6}
                  />
                </label>
                <button disabled={busy}>
                  {busy ? "Submitting…" : "Confirm payment"}
                </button>{" "}
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setDraft(null)}
                >
                  Cancel
                </button>
              </form>
            ) : (
              <form onSubmit={prepare}>
                <Scan shops={m.merchants} select={select} />
                <label>
                  Merchant
                  <select
                    required
                    name="merchant_id"
                    value={merchant}
                    onChange={(e) => select(e.target.value)}
                  >
                    <option value="">Choose a merchant</option>
                    {m.merchants.map((r) => (
                      <option key={r._id} value={r._id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Registered device
                  <select required name="device_id">
                    {d.devices.map((r) => (
                      <option key={r._id} value={r._id}>
                        {r.device_name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Amount in INR
                  <input
                    required
                    name="amount"
                    type="number"
                    min=".01"
                    max="1000000000"
                    step=".01"
                  />
                </label>
                <button disabled={!m.merchants.length || !d.devices.length}>
                  Review payment
                </button>
                {!d.devices.length && <p>Register a device before paying.</p>}
                {!m.merchants.length && <p>No active merchants available.</p>}
              </form>
            )}
          </>
        )}
      </Resource>
      <p role="status">{msg}</p>
    </>
  );
}
