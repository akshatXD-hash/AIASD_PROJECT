import { useState } from "react";
import { analytics } from "../services/api";
import { inr, useResource } from "../lib/utils";
import { Resource } from "./LoadingSpinner";
const dateKey = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" });
export function Analytics({ admin = false }) {
  const state = useResource(analytics);
  const [period, setPeriod] = useState(7);
  const [fraud, setFraud] = useState(admin);
  return (
    <Resource state={state}>
      {(data) => {
        const days = Array.from({ length: period }, (_, i) =>
          dateKey.format(Date.now() - (period - 1 - i) * 86400000),
        );
        const series = fraud ? data.alerts : data.payments;
        const rows = series.filter((row) => days.includes(row.date));
        const format = fraud ? String : inr;
        const total = (items) =>
          items.reduce((sum, r) => sum + (fraud ? r.count : r.amount), 0);
        const buckets = period === 90 ? 10 : 1;
        const values = days
          .filter((_, i) => i % buckets === 0)
          .map((date, i) => {
            const dates = days.slice(i * buckets, (i + 1) * buckets);
            return {
              label: date.slice(5).split("-").reverse().join("/"),
              value: total(rows.filter((r) => dates.includes(r.date))),
            };
          });
        const max = Math.max(1, ...values.map((v) => v.value));
        const rank = (field) =>
          Array.from(new Set(rows.map((r) => r[field])))
            .map((name) => ({
              name,
              value: total(rows.filter((r) => r[field] === name)),
            }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 5);
        return (
          <section className="charts">
            <article>
              <div className="row">
                <h2>{fraud ? "Fraud alerts" : "Spending"}</h2>
                <select
                  aria-label="Chart period"
                  value={period}
                  onChange={(e) => setPeriod(Number(e.target.value))}
                >
                  {[7, 30, 90].map((n) => (
                    <option key={n} value={n}>
                      Last {n} days
                    </option>
                  ))}
                </select>
              </div>
              {admin && (
                <button className="light" onClick={() => setFraud(!fraud)}>
                  {fraud ? "Show payment volume" : "Show fraud alerts"}
                </button>
              )}
              <strong>{format(total(rows))}</strong>
              <small>
                {period === 90 ? "10-day intervals" : "Daily"} · India time
              </small>
              <div className="bars">
                {values.map(({ label, value }, i) => (
                  <div
                    key={label}
                    tabIndex={0}
                    aria-label={label + " " + format(value)}
                  >
                    <i
                      style={{ height: Math.max(1, (100 * value) / max) + "%" }}
                    />
                    <span>{period === 30 && i % 5 ? "" : label}</span>
                    <em>
                      {label} · {format(value)}
                    </em>
                  </div>
                ))}
              </div>
            </article>
            <article>
              <h2>{fraud ? "Alerts by merchant" : "Top merchants"}</h2>
              {!rows.length && (
                <p>
                  {fraud ? "No alerts" : "No successful payments"} in this
                  period.
                </p>
              )}
              {rank("name").map((r) => (
                <div key={r.name}>
                  <div className="row">
                    <b>{r.name}</b>
                    {format(r.value)}
                  </div>
                  <progress value={r.value} max={total(rows)} />
                </div>
              ))}
              {fraud && rows.length > 0 && (
                <>
                  <h2>Indicators</h2>
                  {rank("reason").map((r) => (
                    <p key={r.name}>
                      {r.name} · {r.value}
                    </p>
                  ))}
                  <p>
                    Pending review ·{" "}
                    {total(rows.filter((r) => r.status === "Unreviewed"))}
                  </p>
                </>
              )}
            </article>
          </section>
        );
      }}
    </Resource>
  );
}
