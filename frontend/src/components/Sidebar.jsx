import { NavLink } from "react-router-dom";
import { Landmark } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export function Sidebar() {
  const { role } = useAuth();
  const links =
    role === "admin"
      ? [
          ["/admin", "Overview"],
          ["/admin/merchants", "Merchants"],
          ["/admin/transactions", "Transactions"],
          ["/admin/alerts", "Fraud alerts"],
        ]
      : [
          ["/dashboard", "Overview"],
          ["/wallet", "Wallet"],
          ["/payment", "Make a payment"],
          ["/transactions", "Transactions"],
          ["/devices", "Devices"],
          ["/profile", "Profile"],
        ];
  return (
    <aside>
      <div className="brand">
        <Landmark /> EduVault
      </div>
      <nav>
        {links.map(([url, label]) => (
          <NavLink end key={url} to={url}>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
