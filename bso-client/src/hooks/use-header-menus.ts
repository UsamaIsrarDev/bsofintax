"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Open/closed state shared by every header style. Menus are stored against the path they were
 * opened on, so navigating to another page closes them without an effect. Escape and clicks
 * outside the header also close them.
 */
export function useHeaderMenus() {
  const pathname = usePathname();
  const [megaPath, setMegaPath] = useState<string | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const megaOpen = megaPath === pathname;
  const mobileOpen = mobilePath === pathname;

  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (megaOpen) triggerRef.current?.focus();
      setMegaPath(null);
      setMobilePath(null);
    }
    function onMouseDown(e: MouseEvent) {
      if (!headerRef.current?.contains(e.target as Node)) {
        setMegaPath(null);
        setMobilePath(null);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [megaOpen]);

  return {
    pathname,
    megaOpen,
    mobileOpen,
    headerRef,
    triggerRef,
    setMega: (open: boolean) => setMegaPath(open ? pathname : null),
    toggleMobile: () => setMobilePath(mobileOpen ? null : pathname),
  };
}
