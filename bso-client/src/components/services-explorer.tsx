"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowIcon, CategoryIcon, CheckIcon } from "@/components/icons";
import { categories } from "@/lib/services";

/** Service line tabs with a detail panel. Arrow keys move between tabs. */
export function ServicesExplorer() {
  const [active, setActive] = useState(categories[0].slug);
  const current = categories.find((c) => c.slug === active) ?? categories[0];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const dir = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + categories.length) % categories.length;
    setActive(categories[next].slug);
    tabs.current[next]?.focus();
  }

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[320px_1fr]">
      <div
        role="tablist"
        aria-label="Service lines"
        className="flex gap-2 overflow-x-auto lg:flex-col"
      >
        {categories.map((c, i) => {
          const on = c.slug === active;
          return (
            <button
              key={c.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${c.slug}`}
              aria-selected={on}
              aria-controls="service-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(c.slug)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`group flex shrink-0 items-center gap-3 rounded-lg border px-4 py-3.5 text-left transition ${
                on
                  ? "border-teal-deep bg-teal-deep text-white shadow-lg shadow-teal/20"
                  : "border-line bg-white hover:border-teal hover:bg-paper"
              }`}
            >
              <CategoryIcon
                slug={c.slug}
                className={`h-6 w-6 transition group-hover:scale-110 ${on ? "text-brass-bright" : "text-teal"}`}
              />
              <span className="font-serif text-lg whitespace-nowrap">{c.title}</span>
            </button>
          );
        })}
      </div>

      <div
        key={current.slug}
        id="service-panel"
        role="tabpanel"
        aria-labelledby={`tab-${current.slug}`}
        className="animate-fade-up rounded-2xl border border-line bg-white p-8 shadow-sm md:p-10"
      >
        <p className="font-serif text-3xl text-teal-deep">{current.tagline}</p>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">{current.summary}</p>
        <ul className="mt-6 space-y-2.5">
          {current.points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
              {p}
            </li>
          ))}
        </ul>
        {current.services.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {current.services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${current.slug}/${s.slug}`}
                className="rounded-full border border-line px-3.5 py-1.5 text-sm transition hover:border-teal hover:bg-teal hover:text-white"
              >
                {s.title}
              </Link>
            ))}
          </div>
        )}
        <Link
          href={`/services/${current.slug}`}
          className="group mt-8 inline-flex items-center gap-2 font-medium text-teal-deep hover:text-ink"
        >
          Explore {current.title.toLowerCase()}
          <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
