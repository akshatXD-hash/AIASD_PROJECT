import { useState } from "react";
export function Scan({ shops, select }) {
  const [msg, set] = useState("");
  async function scan(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    set("Reading code…");
    try {
      const { BrowserQRCodeReader } = await import("@zxing/browser");
      const result = await new BrowserQRCodeReader().decodeFromImageUrl(url);
      const shop = shops.find(
        (s) => "eduvault:merchant:" + s._id === result.getText(),
      );
      if (!shop) throw Error();
      select(shop._id);
      set("Selected " + shop.name + ". Check the merchant before paying.");
    } catch {
      set("Use a clear EduVault QR image for an active merchant.");
    } finally {
      URL.revokeObjectURL(url);
      e.target.value = "";
    }
  }
  return (
    <details>
      <summary>Scan merchant QR</summary>
      <label>
        Take or upload a QR photo
        <input type="file" accept="image/*" onChange={scan} />
      </label>
      <p role="status">{msg}</p>
    </details>
  );
}
