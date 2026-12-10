"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CtaBanner } from "@/components/cta-banner";
import { ArrowIcon, CategoryIcon, CheckIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { servicesHelp, servicesIntro } from "@/lib/content";
import { categories } from "@/lib/services";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

// Where each "start with your goal" card sends the visitor.
const goalTarget: Record<string, string> = {
  "Running a business": "business-advisory",
  "Facing a deadline": "taxation",
  "Coming from overseas": "global",
};

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/** Marks the first match of the search text inside a label. */
function Highlight({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const at = text.toLowerCase().indexOf(q);
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-sm bg-brass-bright/40 px-0.5 text-inherit">
        {text.slice(at, at + q.length)}
      </mark>
      {text.slice(at + q.length)}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ServicesPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const q = query.trim().toLowerCase();

  // Press "/" anywhere on the page to jump into the search box.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null;
      const typing =
        !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // For every category: which of its services match the search (all of them if the
  // category itself matches, e.g. searching "tax" keeps the whole Taxation block).
  const groups = useMemo(
    () =>
      categories.map((category) => {
        const categoryHit =
          q !== "" &&
          [category.title, category.tagline, category.summary].some((t) =>
            t.toLowerCase().includes(q),
          );
        const services =
          q === "" || categoryHit
            ? category.services
            : category.services.filter((s) => `${s.title} ${s.summary}`.toLowerCase().includes(q));
        return { category, services, visible: q === "" || categoryHit || services.length > 0 };
      }),
    [q],
  );

  const shown = groups.filter((g) => g.visible && (active === "all" || g.category.slug === active));
  const totalShown = shown.reduce((sum, g) => sum + g.services.length, 0);
  const totalMatching = groups.reduce((sum, g) => sum + (g.visible ? g.services.length : 0), 0);

  const status = q
    ? shown.length === 0
      ? `No matches for “${query.trim()}”`
      : `${plural(totalShown, "service", "services")} in ${plural(shown.length, "area", "areas")} match “${query.trim()}”`
    : `${plural(totalShown, "service", "services")} across ${plural(shown.length, "area", "areas")}`;

  function reset() {
    setQuery("");
    setActive("all");
    inputRef.current?.focus();
  }

  function pickGoal(slug: string) {
    setQuery("");
    setActive(slug);
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.style === "simple";
    requestAnimationFrame(() =>
      resultsRef.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }),
    );
  }

  return (
    <>
      {/* ---------------------------- Hero ---------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h1 className="page-title animate-fade-up font-serif text-4xl tracking-tight sm:text-5xl md:text-6xl">
              Services
            </h1>
            <p
              className="animate-fade-up mt-4 max-w-xl text-lg text-muted"
              style={{ animationDelay: "140ms" }}
            >
              Everything we offer, grouped by what you are trying to achieve.
            </p>
            <p
              className="animate-fade-up mt-3 max-w-xl leading-relaxed text-muted"
              style={{ animationDelay: "220ms" }}
            >
              {servicesIntro}
            </p>

            <div
              className="animate-fade-up relative mt-8 max-w-xl"
              style={{ animationDelay: "300ms" }}
            >
              <label htmlFor="service-search" className="sr-only">
                Search services
              </label>
              <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted" />
              <input
                id="service-search"
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    if (query) setQuery("");
                    else e.currentTarget.blur();
                  }
                }}
                placeholder="Search services, e.g. VAT, payroll, company formation"
                autoComplete="off"
                className="form-field h-14 w-full rounded-xl border border-line bg-white pr-14 pl-12 text-base shadow-sm outline-none placeholder:text-muted/70 [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-paper hover:text-ink"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="absolute top-1/2 right-4 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md border border-line bg-paper font-sans text-sm text-muted sm:flex"
                >
                  /
                </kbd>
              )}
            </div>
          </div>

          <div
            className="animate-fade-up rounded-xl border border-line bg-white p-3 shadow-sm"
            style={{ animationDelay: "380ms" }}
          >
            <p className="px-3 pt-3 pb-2 font-serif text-xl">Not sure where to start?</p>
            <ul className="divide-y divide-line">
              {servicesHelp.map((h) => (
                <li key={h.title}>
                  <button
                    type="button"
                    onClick={() => pickGoal(goalTarget[h.title] ?? "all")}
                    className="row-hover group flex w-full items-center justify-between gap-4 rounded-lg px-3 py-3.5 text-left"
                  >
                    <span>
                      <span className="block font-medium group-hover:text-teal-deep">
                        {h.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-muted">
                        {h.text}
                      </span>
                    </span>
                    <ArrowIcon className="h-5 w-5 shrink-0 text-muted/50 transition group-hover:translate-x-1 group-hover:text-teal" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Category filter */}
        <div
          role="group"
          aria-label="Filter by area"
          className="animate-fade-up -mx-5 mt-10 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          style={{ animationDelay: "460ms" }}
        >
          <Chip on={active === "all"} onClick={() => setActive("all")} count={totalMatching}>
            All services
          </Chip>
          {groups.map(({ category: c, services, visible }) => (
            <Chip
              key={c.slug}
              on={active === c.slug}
              dim={!visible}
              onClick={() => setActive(c.slug)}
              count={visible ? services.length : 0}
              icon={<CategoryIcon slug={c.slug} className="h-5 w-5" />}
            >
              {c.title}
            </Chip>
          ))}
        </div>
      </section>

      {/* ---------------------------- Results ---------------------------- */}
      <div ref={resultsRef} className="mx-auto max-w-6xl scroll-mt-28 px-5 pb-20">
        <p aria-live="polite" className="border-b border-line pb-3 text-sm text-muted">
          {status}
        </p>

        {shown.length === 0 ? (
          <div className="animate-fade-in mx-auto max-w-md py-20 text-center">
            <SearchIcon className="mx-auto h-10 w-10 text-teal" />
            <p className="mt-5 font-serif text-2xl">Nothing matches that yet.</p>
            <p className="mt-2 text-muted">
              Try a shorter word, or tell us what you need and we will point you to the right
              service.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="rounded-sm bg-teal-deep px-5 py-2.5 font-medium text-white hover:bg-ink"
              >
                Show all services
              </button>
              <Link
                href="/contact"
                className="rounded-sm border border-line bg-white px-5 py-2.5 font-medium hover:border-teal"
              >
                Ask an accountant
              </Link>
            </div>
          </div>
        ) : (
          <div>
            {shown.map(({ category: c, services }) => (
              <Reveal key={c.slug}>
                <section
                  id={c.slug}
                  aria-labelledby={`${c.slug}-title`}
                  className="grid gap-8 border-b border-line py-12 last:border-b-0 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] md:gap-12"
                >
                  <div className="md:sticky md:top-28 md:self-start">
                    <span className="icon-tile flex h-12 w-12 items-center justify-center rounded-xl bg-teal-deep text-brass-bright">
                      <CategoryIcon slug={c.slug} className="h-6 w-6" />
                    </span>
                    <h2 id={`${c.slug}-title`} className="mt-5 font-serif text-3xl leading-tight">
                      <Link
                        href={`/services/${c.slug}`}
                        className="link-slide inline-block hover:text-teal-deep"
                      >
                        <Highlight text={c.title} q={q} />
                      </Link>
                    </h2>
                    <p className="mt-2 font-serif text-lg text-teal-deep">{c.tagline}</p>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{c.summary}</p>
                    <Link
                      href={`/services/${c.slug}`}
                      className="link-slide mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal-deep hover:text-ink"
                    >
                      {c.title} overview
                      <ArrowIcon className="h-4 w-4" />
                    </Link>
                  </div>

                  {services.length > 0 ? (
                    <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                      {services.map((s) => (
                        <li key={s.slug} className="bg-white">
                          <Link
                            href={`/services/${c.slug}/${s.slug}`}
                            className="row-hover group flex h-full items-start justify-between gap-4 p-5"
                          >
                            <span>
                              <span className="block font-serif text-xl group-hover:text-teal-deep">
                                <Highlight text={s.title} q={q} />
                              </span>
                              <span className="mt-1 block text-sm leading-relaxed text-muted">
                                <Highlight text={s.summary} q={q} />
                              </span>
                            </span>
                            <ArrowIcon className="mt-1.5 h-5 w-5 shrink-0 text-muted/40 transition group-hover:translate-x-1 group-hover:text-teal" />
                          </Link>
                        </li>
                      ))}
                      {services.length % 2 === 1 && (
                        <li aria-hidden="true" className="hidden bg-white sm:block" />
                      )}
                    </ul>
                  ) : (
                    <div className="rounded-xl border border-line bg-white p-6 md:p-8">
                      <p className="font-serif text-xl">What is included</p>
                      <ul className="mt-4 space-y-3">
                        {c.points.map((p) => (
                          <li key={p} className="flex items-start gap-3">
                            <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                            {p}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/services/${c.slug}`}
                        className="link-slide mt-6 inline-flex items-center gap-1.5 font-medium text-teal-deep hover:text-ink"
                      >
                        See the full {c.title.toLowerCase()} overview
                        <ArrowIcon className="h-4 w-4" />
                      </Link>
                    </div>
                  )}
                </section>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <CtaBanner />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Filter chip                                                         */
/* ------------------------------------------------------------------ */

function Chip({
  children,
  on,
  dim = false,
  count,
  icon,
  onClick,
}: {
  children: React.ReactNode;
  on: boolean;
  dim?: boolean;
  count: number;
  icon?: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`group flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
        on
          ? "border-teal-deep bg-teal-deep text-white shadow-md shadow-teal/20"
          : `border-line bg-white hover:border-teal ${dim ? "text-muted/60" : ""}`
      }`}
    >
      {icon && <span className={on ? "text-brass-bright" : "text-teal"}>{icon}</span>}
      {children}
      {count > 0 && (
        <span
          className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
            on ? "bg-white/15 text-white" : "bg-paper text-muted"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}
