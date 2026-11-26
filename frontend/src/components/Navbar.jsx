import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { errorText } from "../lib/utils";
export function Navbar() {
  const { user, logout } = useAuth();
  const [error, setError] = useState("");
  return (
    <header>
      <span>
        {user.name} · {user.role}
      </span>
      <button onClick={() => logout().catch((e) => setError(errorText(e)))}>
        Sign out
      </button>
      {error && <span role="alert">{error}</span>}
    </header>
  );
}
