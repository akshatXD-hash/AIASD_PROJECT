import { Link } from "react-router-dom";
import { StatusBadge } from "./StatusBadge";
export function FraudAlertCard({ alert }) {
  return (
    <article>
      <Link to={"/admin/alerts/" + alert.alert_id}>{alert.reason}</Link>
      <p>Transaction {alert.transaction_id}</p>
      <StatusBadge value={alert.review_status} />
    </article>
  );
}
