import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { categories } from "@/lib/services";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h1 className="font-serif text-5xl tracking-tight">Services</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Everything we offer, grouped by what you are trying to achieve.
        </p>
        <div className="mt-12 space-y-14">
          {categories.map((c) => (
            <div
              key={c.slug}
              className="grid gap-6 border-t border-line pt-8 md:grid-cols-[1fr_2fr]"
            >
              <div>
                <h2 className="font-serif text-2xl">
                  <Link href={`/services/${c.slug}`} className="hover:text-teal-deep">
                    {c.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-muted">{c.summary}</p>
              </div>
              {c.services.length > 0 ? (
                <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {c.services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${c.slug}/${s.slug}`}
                        className="block py-1 hover:text-teal-deep"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">See the {c.title.toLowerCase()} overview.</p>
              )}
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
