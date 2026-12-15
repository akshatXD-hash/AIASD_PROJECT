import { NavLink } from "react-router-dom";
import { useState } from "react";
import {
  Landmark,
  LayoutDashboard,
  Wallet,
  Send,
  History,
  Smartphone,
  User,
  Store,
  ShieldAlert,
  PanelLeft,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
const adminLinks = [
  ["/admin", "Overview", LayoutDashboard],
  ["/admin/merchants", "Merchants", Store],
  ["/admin/transactions", "Transactions", History],
  ["/admin/alerts", "Fraud alerts", ShieldAlert],
];
const studentLinks = [
  ["/dashboard", "Overview", LayoutDashboard],
  ["/wallet", "Wallet", Wallet],
  ["/payment", "Make a payment", Send],
  ["/transactions", "Transactions", History],
  ["/devices", "Devices", Smartphone],
  ["/profile", "Profile", User],
];
export function Sidebar() {
  const { role } = useAuth();
  const [compact, setCompact] = useState(false);
  return (
    <aside className={compact ? "compact" : ""}>
      <div className="brand">
        <Landmark />
        <span>EduVault</span>
        <button
          className="collapseNav"
          aria-label="Toggle navigation labels"
          aria-expanded={!compact}
          onClick={() => setCompact(!compact)}
        >
          <PanelLeft size={18} />
        </button>
      </div>
      <nav>
        {(role === "admin" ? adminLinks : studentLinks).map(
          ([url, label, Icon]) => (
            <NavLink end key={url} to={url} aria-label={label} title={label}>
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ),
        )}
      </nav>
    </aside>
  );
}
