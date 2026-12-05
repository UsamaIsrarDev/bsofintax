"use client";

import Link from "next/link";
import { CategoryIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { useHeaderMenus } from "@/hooks/use-header-menus";
import { serviceCategories } from "@/lib/header";
import { bookingHref, nav, site } from "@/lib/site";

const links = nav.filter((item) => item.label !== "Services");

/**
 * Moderate style: a sticky header with a soft shadow and a compact two-column services panel
 * that opens on click. No progress bar, glass blur or hover animation.
 */
export function ModerateHeader() {
  const { megaOpen, mobileOpen, headerRef, triggerRef, setMega, toggleMobile } = useHeaderMenus();

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-line bg-white shadow-[0_2px_10px_-6px_rgb(16_36_58/0.25)]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" aria-label={`${site.name} home`} className="flex shrink-0 items-center">
          <Logo priority className="h-8 sm:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 text-sm lg:flex">
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={megaOpen}
            aria-controls="services-menu-moderate"
            onClick={() => setMega(!megaOpen)}
            className={`flex items-center gap-1 hover:text-ink ${megaOpen ? "text-ink" : "text-muted"}`}
          >
            Services
            <span aria-hidden className="text-xs">
              {megaOpen ? "▴" : "▾"}
            </span>
          </button>
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="text-muted hover:text-ink">
              {item.label}
            </Link>
          ))}
          <Link
            href={bookingHref}
            className="rounded-sm bg-teal-deep px-4 py-2 font-medium text-white hover:bg-ink"
          >
            Book a consultation
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu-moderate"
          onClick={toggleMobile}
          className="rounded-sm border border-line px-3 py-2 text-sm lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {megaOpen && (
        <div
          id="services-menu-moderate"
          className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-md lg:block"
        >
          <ul className="mx-auto grid max-w-6xl grid-cols-3 gap-x-8 gap-y-2 px-5 py-6">
            {serviceCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/services/${c.slug}`}
                  className="flex items-start gap-3 rounded-sm p-3 hover:bg-paper"
                >
                  <CategoryIcon slug={c.slug} className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                  <span>
                    <span className="block font-serif text-lg">{c.title}</span>
                    <span className="block text-sm text-muted">{c.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {mobileOpen && (
        <nav
          id="mobile-menu-moderate"
          aria-label="Mobile"
          className="max-h-[80vh] overflow-y-auto border-t border-line bg-white p-4 text-sm lg:hidden"
        >
          <Link href="/services" className="block border-b border-line py-3 font-medium">
            All services
          </Link>
          {serviceCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/services/${c.slug}`}
              className="block border-b border-line py-2.5 pl-3 text-muted"
            >
              {c.title}
            </Link>
          ))}
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="block border-b border-line py-3">
              {item.label}
            </Link>
          ))}
          <Link
            href={bookingHref}
            className="mt-4 block rounded-sm bg-teal-deep px-4 py-3 text-center font-medium text-white"
          >
            Book a consultation
          </Link>
        </nav>
      )}
    </header>
  );
}
