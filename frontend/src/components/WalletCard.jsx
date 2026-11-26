import { inr } from "../lib/utils";
import { StatusBadge } from "./StatusBadge";
export function WalletCard({ wallet }) {
  return (
    <section className="wallet">
      <p>Simulated wallet balance</p>
      <strong>{inr(wallet.balance)}</strong>
      <div>
        <StatusBadge value={wallet.status} />
      </div>
    </section>
  );
}
