import { Link } from "react-router-dom";
import { wallet } from "../services/api";
import { useResource } from "../lib/utils";
import { Resource } from "../components/LoadingSpinner";
import { WalletCard } from "../components/WalletCard";
export function Wallet() {
  const state = useResource(wallet);
  return (
    <>
      <h1>My wallet</h1>
      <Resource state={state}>
        {(d) => (
          <>
            <WalletCard wallet={d.wallet} />
            <p>Wallet ID · {d.wallet.wallet_id}</p>
            <Link to="/payment">Make a payment</Link>
          </>
        )}
      </Resource>
    </>
  );
}
