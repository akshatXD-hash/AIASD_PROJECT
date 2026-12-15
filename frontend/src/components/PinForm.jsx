import { useState } from "react";
import { savePin } from "../services/api";
import { errorText } from "../lib/utils";
export function PinForm() {
  const [message, set] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const { password, pin, repeat } = Object.fromEntries(new FormData(form));
    if (pin !== repeat) return set("The PINs do not match.");
    setBusy(true);
    try {
      await savePin({ password, pin });
      form.reset();
      set("Payment PIN saved.");
    } catch (err) {
      set(errorText(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit}>
      <h2>Set or change payment PIN</h2>
      <label>
        Account password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </label>
      {["pin", "repeat"].map((k) => (
        <label key={k}>
          {k === "pin" ? "New six-digit PIN" : "Confirm PIN"}
          <input
            name={k}
            type="password"
            inputMode="numeric"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            autoComplete="off"
          />
        </label>
      ))}
      <button disabled={busy}>Save PIN</button>
      <p role="status">{message}</p>
    </form>
  );
}
