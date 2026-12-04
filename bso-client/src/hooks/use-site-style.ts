"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_STYLE, isSiteStyle, STYLE_KEY, type SiteStyle } from "@/lib/site-style";

const CHANGE_EVENT = "bso-site-style-change";

function read(): SiteStyle {
  try {
    const value = localStorage.getItem(STYLE_KEY);
    return isSiteStyle(value) ? value : DEFAULT_STYLE;
  } catch {
    return DEFAULT_STYLE;
  }
}

function apply(style: SiteStyle) {
  document.documentElement.dataset.style = style;
}

/** Saves the choice, updates <html data-style> and notifies every subscriber. */
export function setSiteStyle(style: SiteStyle) {
  try {
    localStorage.setItem(STYLE_KEY, style);
  } catch {
    // Storage can be blocked (private mode); the style still applies for this visit.
  }
  apply(style);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  // Another tab changed the style: mirror it here too.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== null && e.key !== STYLE_KEY) return;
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

const getServerSnapshot = (): SiteStyle => DEFAULT_STYLE;

/** The active site style: the default on the server, the saved choice once on the client. */
export function useSiteStyle() {
  return useSyncExternalStore(subscribe, read, getServerSnapshot);
}
