"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import { useHeaderMenus } from "@/hooks/use-header-menus";
import { classicNav, serviceCategories, topBar } from "@/lib/header";
import { freeConsultationHref, site } from "@/lib/site";

/**
 * Simple style: a classic brochure-site header. A thin contact bar sits above a plain white row
 * with the logo on the left and a single line of menus on the right. Dropdowns open with CSS
 * only (hover or keyboard focus), and nothing sticks or animates.
 */
export function SimpleHeader() {
  const { pathname, mobileOpen, headerRef, toggleMobile } = useHeaderMenus();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header ref={headerRef} className="relative z-30">
      <div className="bg-teal-deep text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2 text-xs">
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <a href={topBar.phoneHref} className="hover:underline">
              Call: {topBar.phone}
            </a>
            <a href={`mailto:${topBar.email}`} className="hover:underline">
              {topBar.email}
            </a>
          </p>
          <p className="hidden text-white/80 sm:block">
            {topBar.hours.days}: {topBar.hours.time}
          </p>
        </div>
      </div>

      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" aria-label={`${site.name} home`} className="flex shrink-0 items-center">
            <Logo priority className="h-9 sm:h-11" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-sm font-medium">
              {classicNav.map((item) => (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex items-center gap-1 border-b-2 px-3 py-2 hover:text-teal-deep ${
                      isActive(item.href)
                        ? "border-teal text-teal-deep"
                        : "border-transparent text-ink"
                    }`}
                  >
                    {item.label}
                    {item.dropdown && (
                      <span aria-hidden className="text-[10px]">
                        ▾
                      </span>
                    )}
                  </Link>
                  {item.dropdown && (
                    <ul className="absolute top-full left-0 z-40 hidden min-w-64 border border-line bg-white py-2 shadow-none group-focus-within:block group-hover:block">
                      {serviceCategories.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/services/${c.slug}`}
                            className="block px-4 py-2 font-normal text-ink hover:bg-paper hover:text-teal-deep"
                          >
                            {c.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href={freeConsultationHref}
            className="hidden rounded-sm bg-brass px-5 py-2.5 text-sm font-medium text-ink hover:bg-ink hover:text-white lg:inline-block"
          >
            {topBar.note}
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu-simple"
            onClick={toggleMobile}
            className="rounded-sm border border-line px-3 py-2 text-sm lg:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-menu-simple"
            aria-label="Mobile"
            className="border-t border-line bg-white px-5 pb-4 text-sm lg:hidden"
          >
            <ul>
              {classicNav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link href={item.href} className="block py-3 font-medium">
                    {item.label}
                  </Link>
                  {item.dropdown && (
                    <ul className="pb-2 pl-4">
                      {serviceCategories.map((c) => (
                        <li key={c.slug}>
                          <Link href={`/services/${c.slug}`} className="block py-1.5 text-muted">
                            {c.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Link
              href={freeConsultationHref}
              className="mt-4 block rounded-sm bg-brass px-4 py-3 text-center font-medium text-ink"
            >
              {topBar.note}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
