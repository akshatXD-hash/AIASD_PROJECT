import { Link } from "react-router-dom";
import { Landmark } from "lucide-react";
export function Landing() {
  return (
    <main className="public hero">
      <div className="brand">
        <Landmark /> EduVault
      </div>
      <h1>Your campus wallet.</h1>
      <p>
        Pay campus merchants, track your spending and manage your registered
        devices with simulated funds.
      </p>
      <Link className="action" to="/auth">
        Open EduVault
      </Link>
    </main>
  );
}
