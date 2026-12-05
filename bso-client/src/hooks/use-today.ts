"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** Today's date in UK time as "YYYY-MM-DD". */
const getSnapshot = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

// Empty on the server so the first client render matches the server HTML (no hydration mismatch).
const getServerSnapshot = () => "";

/**
 * Today's UK date key, or "" until mounted on the client. The value is a stable string, so unlike
 * a ticking clock it does not re-render the page every second.
 */
export function useToday() {
  return useSyncExternalStore(noopSubscribe, getSnapshot, getServerSnapshot);
}
