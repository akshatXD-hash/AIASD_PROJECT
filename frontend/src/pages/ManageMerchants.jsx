import { useState } from "react";
import { merchants, addMerchant, editMerchant } from "../services/api";
import { useResource, errorText } from "../lib/utils";
import { Resource } from "../components/LoadingSpinner";
import { QRCodeSVG } from "qrcode.react";
export function ManageMerchants() {
  const state = useResource(() => merchants(true)),
    [edit, E] = useState(null),
    [error, F] = useState(""),
    [busy, B] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    B(true);
    try {
      if (edit) await editMerchant(edit._id, body);
      else await addMerchant(body);
      E(null);
      form.reset();
      F("");
      state.reload();
    } catch (err) {
      F(errorText(err));
    } finally {
      B(false);
    }
  }
  return (
    <>
      <h1>Merchants</h1>
      <form key={edit?._id || "new"} onSubmit={submit}>
        <h2>{edit ? "Edit merchant" : "Add merchant"}</h2>
        <label>
          Name
          <input required name="name" defaultValue={edit?.name} />
        </label>
        <label>
          Merchant type
          <input
            required
            name="merchant_type"
            defaultValue={edit?.merchant_type}
          />
        </label>
        <label>
          Status
          <select name="status" defaultValue={edit?.status}>
            <option>ACTIVE</option>
            <option>INACTIVE</option>
          </select>
        </label>
        <button disabled={busy}>Save merchant</button>
        {edit && (
          <button type="button" onClick={() => E(null)}>
            Cancel
          </button>
        )}
      </form>
      <p role="alert">{error}</p>
      <Resource state={state}>
        {(d) =>
          d.merchants.length ? (
            d.merchants.map((m) => (
              <article key={m._id}>
                <b>{m.name}</b>
                {m.status === "ACTIVE" && (
                  <details>
                    <summary>Show payment QR</summary>
                    <QRCodeSVG
                      size={200}
                      marginSize={4}
                      value={"eduvault:merchant:" + m._id}
                    />
                  </details>
                )}
                <p>
                  {m.merchant_type} · {m.status}
                </p>
                <button onClick={() => E(m)}>Edit {m.name}</button>
              </article>
            ))
          ) : (
            <p>No merchants yet.</p>
          )
        }
      </Resource>
    </>
  );
}
