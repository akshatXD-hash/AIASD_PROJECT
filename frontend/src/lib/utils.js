import { useEffect, useState } from "react";
export const inr = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(
    value,
  );
export const errorText = (e) =>
  e.response?.data?.reason || e.response?.data?.message || e.message;
export function useResource(load, key = "") {
  const [revision, refresh] = useState(0);
  const [state, set] = useState({ loading: true });
  useEffect(() => {
    let active = true;
    set({ loading: true });
    load()
      .then((data) => {
        if (active) set({ data });
      })
      .catch((e) => {
        if (active) set({ error: errorText(e) });
      });
    return () => {
      active = false;
    };
  }, [key, revision]);
  return { ...state, reload: () => refresh((v) => v + 1) };
}
