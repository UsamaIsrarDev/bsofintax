"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CategoryIcon } from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { getCategory } from "@/lib/services";
import { nav, site } from "@/lib/site";

const cta = "rounded-sm bg-teal-deep px-4 py-2 text-sm font-medium text-white hover:bg-ink";
const links = nav.filter((item) => item.label !== "Services");

// Columns of the mega menu, balanced by number of services.
const columns = [
  ["taxation"],
  ["business-advisory"],
  ["corporate-services"],
  ["islamic-finance", "compliance", "global"],
];

export function SiteHeader() {
  const pathname = usePathname();
  // Menus are stored against the path they were opened on, so navigating closes them.
  const [megaPath, setMegaPath] = useState<string | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const megaOpen = megaPath === pathname;
  const mobileOpen = mobilePath === pathname;

  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openedByHover = useRef(false);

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

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => {
        if (openedByHover.current) setMegaPath(null);
      }}
      className="relative z-20 border-b border-line bg-paper"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-serif text-xl font-semibold tracking-tight"
        >
          <LogoMark className="h-8 w-8" />
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm lg:flex">
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={megaOpen}
            aria-controls="services-menu"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                openedByHover.current = true;
                setMegaPath(pathname);
              }
            }}
            onClick={() => {
              if (megaOpen && openedByHover.current) {
                openedByHover.current = false; // first click after hover keeps it open
                return;
              }
              openedByHover.current = false;
              setMegaPath(megaOpen ? null : pathname);
            }}
            className={`flex items-center gap-1 hover:text-ink ${megaOpen ? "text-ink" : "text-muted"}`}
          >
            Services
            <span aria-hidden className={`text-xs transition ${megaOpen ? "rotate-180" : ""}`}>
              ▾
            </span>
          </button>
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="text-muted hover:text-ink">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className={cta}>
            Book a consultation
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobilePath(mobileOpen ? null : pathname)}
          className="rounded-sm border border-line px-3 py-2 text-sm lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {megaOpen && (
        <div
          id="services-menu"
          className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-lg lg:block"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-4 gap-x-8 px-5 py-8">
            {columns.map((slugs) => (
              <div key={slugs.join()} className="space-y-6">
                {slugs.map((slug) => {
                  const c = getCategory(slug);
                  if (!c) return null;
                  return (
                    <div key={c.slug}>
                      <Link
                        href={`/services/${c.slug}`}
                        className="flex items-center gap-2 font-serif text-lg hover:text-teal-deep"
                      >
                        <CategoryIcon slug={c.slug} className="h-5 w-5 text-teal" />
                        {c.title}
                      </Link>
                      {c.services.length > 0 ? (
                        <ul className="mt-2 space-y-0.5 text-sm">
                          {c.services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${c.slug}/${s.slug}`}
                                className="block py-1 text-muted hover:text-teal-deep"
                              >
                                {s.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm leading-relaxed text-muted">{c.summary}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="border-t border-line bg-paper">
            <div className="mx-auto max-w-6xl px-5 py-3 text-sm">
              <Link href="/services" className="font-medium text-teal-deep hover:text-ink">
                View all services
              </Link>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-b border-line bg-white p-4 text-sm shadow-lg lg:hidden"
        >
          <details className="group border-b border-line">
            <summary className="flex cursor-pointer items-center justify-between py-3 font-medium">
              Services
              <span aria-hidden className="text-xs transition group-open:rotate-180">
                ▾
              </span>
            </summary>
            <div className="pb-3 pl-3">
              <Link href="/services" className="block py-2 text-teal-deep">
                All services
              </Link>
              {columns.flat().map((slug) => {
                const c = getCategory(slug);
                if (!c) return null;
                return (
                  <details key={c.slug} className="group/cat">
                    <summary className="flex cursor-pointer items-center justify-between py-2">
                      {c.title}
                      <span aria-hidden className="text-xs transition group-open/cat:rotate-180">
                        ▾
                      </span>
                    </summary>
                    <ul className="pb-2 pl-3">
                      <li>
                        <Link href={`/services/${c.slug}`} className="block py-2 text-teal-deep">
                          {c.title} overview
                        </Link>
                      </li>
                      {c.services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${c.slug}/${s.slug}`}
                            className="block py-2 text-muted"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                );
              })}
            </div>
          </details>
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="block border-b border-line py-3">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className={`${cta} mt-4 block text-center`}>
            Book a consultation
          </Link>
        </nav>
      )}
    </header>
  );
}
