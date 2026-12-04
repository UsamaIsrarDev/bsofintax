import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { categories } from "@/lib/services";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-3 font-serif text-2xl">
            <LogoMark className="h-9 w-9" />
            {site.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {site.tagline}, serving clients in {site.area}.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium">Services</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/services/${c.slug}`} className="hover:text-white">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Company</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/tools/vat-calculator" className="hover:text-white">
                VAT calculator
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 px-5 py-5 text-center text-xs text-white/60">
        Demonstration website with placeholder content. Not a live service of BSO Fintax.
      </div>
    </footer>
  );
}
