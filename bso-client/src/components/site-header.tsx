import Link from "next/link";
import { nav, site } from "@/lib/site";

const cta = "rounded-sm bg-teal-deep px-4 py-2 text-sm font-medium text-white hover:bg-ink";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-muted hover:text-ink">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className={cta}>
            Book a consultation
          </Link>
        </nav>
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-sm border border-line px-3 py-2 text-sm">
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 z-10 mt-2 flex w-56 flex-col gap-1 rounded-sm border border-line bg-white p-3 text-sm shadow-lg"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-sm px-2 py-2 hover:bg-paper"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className={`${cta} mt-1 text-center`}>
              Book a consultation
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
