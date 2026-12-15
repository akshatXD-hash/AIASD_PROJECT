import { inr } from "../lib/utils";
import { StatusBadge } from "./StatusBadge";
export function WalletCard({ wallet }) {
  return (
    <section className="wallet">
      <small>•••• {wallet.wallet_id.slice(-4)}</small>
      <p>Simulated wallet balance</p>
      <strong>{inr(wallet.balance)}</strong>
      <div>
        <StatusBadge value={wallet.status} />
      </div>
    </section>
  );
}
