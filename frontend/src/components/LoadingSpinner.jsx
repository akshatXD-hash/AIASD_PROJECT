export function LoadingSpinner() {
  return <p role="status">Loading…</p>;
}
export function Resource({ state, children }) {
  if (state.loading) return <LoadingSpinner />;
  if (state.error)
    return (
      <p role="alert">
        {state.error} <button onClick={state.reload}>Retry</button>
      </p>
    );
  return children(state.data);
}
