// Cap rupees at one billion to preserve cent-level precision at the API boundary.
export function toPaise(value) {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value < 0 ||
    value > 1e9
  )
    return null;
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(String(value));
  return match
    ? Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0"))
    : null;
}
