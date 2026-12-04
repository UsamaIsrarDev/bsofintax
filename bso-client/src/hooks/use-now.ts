"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

const getSnapshot = () => Math.floor(Date.now() / 1000) * 1000;
// 0 on the server, so the first client render matches the server HTML (no hydration mismatch).
const getServerSnapshot = () => 0;

/** Current time in ms, ticking every second. Returns 0 until mounted on the client. */
export function useNow() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
