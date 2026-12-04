"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { CategoryIcon } from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { useHeaderMenus } from "@/hooks/use-header-menus";
import { megaColumns as columns } from "@/lib/header";
import { getCategory } from "@/lib/services";
import { nav, site } from "@/lib/site";

const cta = "rounded-sm bg-teal-deep px-4 py-2 text-sm font-medium text-white hover:bg-ink";
const links = nav.filter((item) => item.label !== "Services");

// True once the page has scrolled a little, used to switch the header to its compact glass look.
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
// Hysteresis: the header changes height when it flips, which can nudge scrollY. Using two
// thresholds stops it flip-flopping around a single boundary (an infinite update loop).
let scrolledState = false;
const getScrolled = () => {
  const y = window.scrollY;
  if (y > 24) scrolledState = true;
  else if (y < 4) scrolledState = false;
  return scrolledState;
};
const getScrolledServer = () => false;

export function AdvancedHeader() {
  const { pathname, megaOpen, mobileOpen, headerRef, triggerRef, setMega, toggleMobile } =
    useHeaderMenus();
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getScrolledServer);
  const progressRef = useRef<HTMLDivElement>(null);
  const openedByHover = useRef(false);

  // Reading-progress bar: updates a CSS variable directly, so scrolling never re-renders.
  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      progressRef.current?.style.setProperty("transform", `scaleX(${ratio})`);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => {
        if (openedByHover.current) setMega(false);
      }}
      className={`sticky top-0 z-30 border-b transition-all duration-300 ${
        scrolled
          ? "border-line bg-paper/80 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-paper"
      }`}
    >
      <div
        ref={progressRef}
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-teal to-brass"
      />
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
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
                setMega(true);
              }
            }}
            onClick={() => {
              if (megaOpen && openedByHover.current) {
                openedByHover.current = false; // first click after hover keeps it open
                return;
              }
              openedByHover.current = false;
              setMega(!megaOpen);
            }}
            className={`flex items-center gap-1 hover:text-ink ${megaOpen ? "text-ink" : "text-muted"}`}
          >
            Services
            <span aria-hidden className={`text-xs transition ${megaOpen ? "rotate-180" : ""}`}>
              ▾
            </span>
          </button>
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-muted transition after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-teal after:transition-transform hover:text-ink hover:after:scale-x-100"
            >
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
          onClick={toggleMobile}
          className="rounded-sm border border-line px-3 py-2 text-sm lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {megaOpen && (
        <div
          id="services-menu"
          className="animate-menu absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-lg lg:block"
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
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
              <Link href="/services" className="font-medium text-teal-deep hover:text-ink">
                View all services
              </Link>
              <p className="text-muted">
                Not sure where to start?{" "}
                <Link href="/contact" className="font-medium text-teal-deep hover:text-ink">
                  Talk to an accountant
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="animate-menu absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-b border-line bg-white p-4 text-sm shadow-lg lg:hidden"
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
