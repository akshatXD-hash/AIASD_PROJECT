import { Link } from "react-router-dom";
import {
  Landmark,
  ArrowUpRight,
  ScanLine,
  ChartNoAxesCombined,
  ShieldCheck,
  Wifi,
} from "lucide-react";
export function Landing() {
  return (
    <main className="landing">
      <div className="row">
        <div className="brand">
          <Landmark />
          EduVault
        </div>
        <Link to="/auth">Sign in ↗</Link>
      </div>
      <section className="hero">
        <div>
          <small>STUDENT WALLET</small>
          <h1>
            Campus spending,
            <br />
            <span>in your hands.</span>
          </h1>
          <p>
            Pay campus merchants with simulated funds. Track every purchase and
            keep your receipts together.
          </p>
          <Link className="action" to="/auth">
            Open EduVault <ArrowUpRight />
          </Link>
        </div>
        <div className="stage" aria-hidden="true">
          <div className="plastic">
            <div className="row">
              <Landmark />
              EduVault
              <Wifi />
            </div>
            <div className="chip" />
            <div>••••　••••　••••　••••</div>
            <small>CAMPUS PASS</small>
          </div>
        </div>
      </section>
      <div className="metrics">
        {[
          [
            ScanLine,
            "Pay by QR",
            "Choose a shop from its code and confirm with your PIN.",
          ],
          [
            ChartNoAxesCombined,
            "Spending insights",
            "See daily totals and your top merchants by spending.",
          ],
          [
            ShieldCheck,
            "Payment protection",
            "Review each payment from a registered device.",
          ],
        ].map(([Icon, title, copy]) => (
          <article key={title}>
            <Icon />
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
