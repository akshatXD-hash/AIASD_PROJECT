import { Download } from "lucide-react";
import { useState } from "react";
export function Receipt({ row }) {
  const [error, setError] = useState("");
  async function save() {
    try {
      const { jsPDF } = await import("jspdf");
      const pdf = new jsPDF();
      pdf.setFillColor(14, 70, 64);
      pdf.rect(0, 0, 210, 50, "F");
      pdf.setTextColor(255);
      pdf.setFontSize(22);
      pdf.text("EduVault   /   Payment receipt", 18, 30);
      pdf.setTextColor(20, 50, 50);
      pdf.setFontSize(16);
      pdf.text("INR " + row.amount.toFixed(2) + "    SUCCESS", 18, 70);
      pdf.setFontSize(11);
      let y = 85;
      for (const [label, value] of Object.entries({
        "Transaction ID": row.transaction_id,
        "Merchant ID": row.merchant_id,
        Reference: row.reference_id,
        "Paid at": new Date(row.timestamp).toISOString(),
      })) {
        const lines = pdf.splitTextToSize(label + "   " + value, 170);
        pdf.text(lines, 18, y);
        y += 8 + lines.length * 5;
      }
      pdf.text("Simulated campus wallet payment", 18, y + 10);
      pdf.save("EduVault-" + row.transaction_id + ".pdf");
    } catch {
      setError("Receipt download failed. Please retry.");
    }
  }
  return row.status === "SUCCESS" ? (
    <>
      <button className="light" onClick={save}>
        <Download size={15} /> PDF
      </button>
      {error}
    </>
  ) : null;
}
