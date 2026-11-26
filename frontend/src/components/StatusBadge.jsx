export function StatusBadge({ value }) {
  return (
    <span
      className={
        "badge " +
        (["FAILED", "INACTIVE", "Unreviewed"].includes(value)
          ? "attention"
          : "")
      }
    >
      {value}
    </span>
  );
}
