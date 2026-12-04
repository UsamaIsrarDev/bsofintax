"use client";

import { useSyncExternalStore } from "react";
import { COLOR_KEY, DEFAULT_COLOR, isSiteColor, type SiteColor } from "@/lib/site-color";

const CHANGE_EVENT = "bso-site-color-change";

function read(): SiteColor {
  try {
    const value = localStorage.getItem(COLOR_KEY);
    return isSiteColor(value) ? value : DEFAULT_COLOR;
  } catch {
    return DEFAULT_COLOR;
  }
}

function apply(color: SiteColor) {
  document.documentElement.dataset.color = color;
}

/** Saves the choice, updates <html data-color> and notifies every subscriber. */
export function setSiteColor(color: SiteColor) {
  try {
    localStorage.setItem(COLOR_KEY, color);
  } catch {
    // Storage can be blocked (private mode); the colour still applies for this visit.
  }
  apply(color);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  // Another tab changed the colour: mirror it here too.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== null && e.key !== COLOR_KEY) return;
    apply(read());
    onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerSnapshot = (): SiteColor => DEFAULT_COLOR;

/** The active colour theme: the default on the server, the saved choice once on the client. */
export function useSiteColor() {
  return useSyncExternalStore(subscribe, read, getServerSnapshot);
}
