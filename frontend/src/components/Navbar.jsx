import { useEffect, useState } from "react";
import { Bell, Sun, Moon, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { stream } from "../services/api";
import { errorText } from "../lib/utils";
export function Navbar() {
  const { user, logout } = useAuth();
  const [dark, setDark] = useState(
    document.documentElement.classList.contains("dark"),
  );
  const [items, setItems] = useState([]),
    [open, setOpen] = useState(false),
    [message, setMessage] = useState("");
  useEffect(() => {
    const source = stream();
    source.onmessage = (e) => {
      const item = JSON.parse(e.data);
      setItems((list) =>
        [item, ...list.filter((v) => v.id !== item.id)].slice(0, 20),
      );
      setMessage(item.text);
    };
    return () => source.close();
  }, [user._id]);
  useEffect(() => {
    if (message) {
      const id = setTimeout(() => setMessage(""), 4500);
      return () => clearTimeout(id);
    }
  }, [message]);
  return (
    <header>
      <div className="avatar">{user.name.slice(0, 1)}</div>
      <b>
        {user.name}
        <small>{user.role}</small>
      </b>
      <button
        className="icon"
        aria-label="Toggle dark mode"
        onClick={() => {
          document.documentElement.classList.toggle("dark", !dark);
          localStorage.setItem("theme", dark ? "light" : "dark");
          setDark(!dark);
        }}
      >
        {dark ? <Sun /> : <Moon />}
      </button>
      <button
        className="icon"
        aria-label="Notifications"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <Bell />
        {items.length || ""}
      </button>
      <button
        className="icon"
        aria-label="Sign out"
        onClick={() => logout().catch((e) => setMessage(errorText(e)))}
      >
        <LogOut />
      </button>
      {open && (
        <article className="popover">
          <h2>Notifications</h2>
          {items.length ? (
            items.map((item) => <p key={item.id}>{item.text}</p>)
          ) : (
            <p>No new notifications this session.</p>
          )}
          <button onClick={() => setItems([])}>Clear</button>
        </article>
      )}
      {message && (
        <div role="status" className="toast">
          {message}
        </div>
      )}
    </header>
  );
}
