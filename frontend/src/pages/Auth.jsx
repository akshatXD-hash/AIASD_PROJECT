import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { signIn } from "../services/api";
import { errorText } from "../lib/utils";
export function Auth() {
  const [mode, setMode] = useState("signin"),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const { login } = useAuth();
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await signIn(mode, Object.fromEntries(new FormData(e.currentTarget)));
      await login();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }
  const fields =
    mode === "signup"
      ? ["student_id", "college_id", "name", "phone", "email", "password"]
      : ["email", "password"];
  return (
    <main className="public">
      <h1>EduVault access</h1>
      <label>
        Account access
        <select
          value={mode}
          onChange={(e) => {
            setMode(e.target.value);
            setError("");
          }}
        >
          <option value="signin">Student sign in</option>
          <option value="signup">Create student account</option>
          <option value="admin/signin">Administrator sign in</option>
        </select>
      </label>
      <form key={mode} onSubmit={submit}>
        {fields.map((k) => (
          <label key={k}>
            {k.replace("_", " ")}
            <input
              name={k}
              required
              type={["email", "password"].includes(k) ? k : "text"}
            />
          </label>
        ))}
        <button disabled={busy}>
          {busy
            ? "Submitting…"
            : mode === "signup"
              ? "Create account"
              : "Sign in"}
        </button>
      </form>
      <p role="alert">{error}</p>
    </main>
  );
}
