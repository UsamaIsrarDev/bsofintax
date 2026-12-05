import Link from "next/link";
import { ColorSwitcher } from "@/components/color-switcher";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { StyleSwitcher } from "@/components/style-switcher";
import { footerBlurb } from "@/lib/content";
import { categories } from "@/lib/services";
import { contact, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          {/* White plate keeps the logo's dark text and brand colours readable on the dark footer. */}
          <p className="inline-block rounded-lg bg-white px-4 py-3">
            <Logo className="h-8 sm:h-9" />
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {site.tagline}, serving clients in {site.area}.
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">{footerBlurb}</p>
          <StyleSwitcher />
          <ColorSwitcher />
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
              <Link href="/services" className="hover:text-white">
                All services
              </Link>
            </li>
            <li>
              <Link href="/tools/vat-calculator" className="hover:text-white">
                VAT calculator
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Get in touch</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-white">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="hover:text-white">
                {contact.phone}
              </a>
            </li>
            <li>{contact.address.join(", ")}</li>
            {contact.hours.map((h) => (
              <li key={h.days}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm font-medium">Follow us</p>
          <SocialLinks variant="dark" className="mt-3" />
        </div>
      </div>
      <div className="border-t border-white/15 px-5 py-5 text-center text-xs text-white/60">
        Demonstration website with placeholder content. Not a live service of BSO Fintax. Content is
        general information and not personal advice.
      </div>
    </footer>
  );
}
