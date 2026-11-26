import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { devices, register } from "../services/api";
import { errorText, useResource } from "../lib/utils";
import { Resource } from "../components/LoadingSpinner";
export function Devices() {
  const { user } = useAuth();
  const state = useResource(devices),
    [msg, setMsg] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const key = "eduvault-device:" + user._id;
      const id = localStorage.getItem(key) || crypto.randomUUID();
      localStorage.setItem(key, id);
      await register({
        device_id: id,
        device_name: new FormData(e.currentTarget).get("name"),
      });
      state.reload();
      setMsg("Device registered.");
    } catch (err) {
      setMsg(errorText(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <h1>Registered devices</h1>
      <Resource state={state}>
        {(d) =>
          d.devices.length ? (
            d.devices.map((r) => (
              <article key={r.device_id}>
                {r.device_name}
                <p>{new Date(r.registered_on).toLocaleDateString()}</p>
              </article>
            ))
          ) : (
            <p>No devices registered.</p>
          )
        }
      </Resource>
      <form onSubmit={submit}>
        <label>
          Browser device name
          <input name="name" required maxLength="120" />
        </label>
        <button disabled={busy}>Register this browser</button>
      </form>
      <p role="status">{msg}</p>
    </>
  );
}
