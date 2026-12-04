"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { CheckIcon } from "@/components/icons";
import { setSiteStyle, useSiteStyle } from "@/hooks/use-site-style";
import { styles } from "@/lib/site-style";

// Rough height of the open list, used to decide whether it fits below the button.
const LIST_HEIGHT = styles.length * 60 + 8;
const EDGE_GAP = 12;

type Placement = { up: boolean; maxHeight: number };

export function StyleSwitcher() {
  const current = useSiteStyle();
  const uid = useId();
  const labelId = `${uid}-label`;
  const valueId = `${uid}-value`;
  const listId = `${uid}-list`;

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState<Placement>({ up: false, maxHeight: LIST_HEIGHT });
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const currentIndex = Math.max(
    styles.findIndex((s) => s.id === current),
    0,
  );

  // Open downwards when there is room, otherwise upwards. If neither side fits the whole
  // list, use the larger side and let the list scroll inside it, so the page never breaks.
  function measure() {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const below = window.innerHeight - rect.bottom - EDGE_GAP;
    const above = rect.top - EDGE_GAP;
    const up = below < LIST_HEIGHT && above > below;
    const room = Math.max(up ? above : below, 120);
    setPlacement({ up, maxHeight: Math.floor(room) });
  }

  function openMenu(index = currentIndex) {
    measure();
    setActive(index);
    setOpen(true);
  }

  function closeMenu(returnFocus = true) {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }

  function choose(index: number) {
    setSiteStyle(styles[index].id);
    closeMenu();
  }

  // Move focus into the list when it opens, and close on outside click.
  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    function onMouseDown(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onMouseDown);
    // Keep the placement right if the window is resized or scrolled while open.
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
    };
  }, [open]);

  // Advanced style: a soft light follows the pointer. Skipped on touch and reduced motion.
  useEffect(() => {
    if (current !== "advanced") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const root = document.documentElement;
    let frame = 0;
    function onMove(e: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--cx", `${e.clientX}px`);
        root.style.setProperty("--cy", `${e.clientY}px`);
      });
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      root.style.removeProperty("--cx");
      root.style.removeProperty("--cy");
    };
  }, [current]);

  function onButtonKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openMenu();
    }
  }

  function onListKeyDown(e: KeyboardEvent) {
    const last = styles.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => (i >= last ? 0 : i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => (i <= 0 ? last : i - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        closeMenu();
        break;
      case "Tab":
        closeMenu(false);
        break;
    }
  }

  return (
    <div ref={rootRef} className="relative mt-6 w-56">
      <p id={labelId} className="text-xs tracking-widest text-white/60 uppercase">
        Site style
      </p>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-labelledby={`${labelId} ${valueId}`}
        onClick={() => (open ? closeMenu(false) : openMenu())}
        onKeyDown={onButtonKeyDown}
        className="mt-2 flex w-full items-center justify-between gap-3 rounded-sm border border-white/25 bg-white/5 px-3.5 py-2.5 text-sm text-white transition hover:border-teal-bright hover:bg-white/10"
      >
        <span id={valueId}>{styles[currentIndex].label}</span>
        <span
          aria-hidden
          className={`text-xs text-white/70 transition ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={`${uid}-opt-${active}`}
          onKeyDown={onListKeyDown}
          style={{ maxHeight: placement.maxHeight }}
          className={`animate-menu absolute left-0 z-20 w-72 max-w-[calc(100vw-2.5rem)] min-w-full overflow-y-auto overscroll-contain rounded-md border border-line bg-white py-1 text-ink shadow-lg outline-none ${
            placement.up ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {styles.map((s, i) => {
            const selected = s.id === current;
            return (
              <li
                key={s.id}
                id={`${uid}-opt-${i}`}
                role="option"
                aria-selected={selected}
                onClick={() => choose(i)}
                onMouseEnter={() => setActive(i)}
                className={`flex cursor-pointer items-start gap-3 px-3.5 py-2.5 ${
                  i === active ? "bg-paper" : ""
                }`}
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center text-teal-deep">
                  {selected && <CheckIcon className="h-4 w-4" />}
                </span>
                <span>
                  <span className={`block text-sm ${selected ? "font-medium" : ""}`}>
                    {s.label}
                  </span>
                  <span className="block text-xs text-muted">{s.hint}</span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
