import Link from "next/link";
import { popularLinks } from "@/lib/content";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="page-title animate-fade-up font-serif text-4xl sm:text-5xl">Page not found</h1>
      <p className="animate-fade-up mt-4 text-lg text-muted" style={{ animationDelay: "140ms" }}>
        That page does not exist or has moved. It may have been renamed when the site was
        reorganised, or the address may have a typo.
      </p>
      <Link
        href="/services"
        className="mt-8 inline-block rounded-sm bg-teal-deep px-6 py-3 text-white"
      >
        Browse services
      </Link>
      <div className="animate-fade-up mt-14" style={{ animationDelay: "260ms" }}>
        <h2 className="font-serif text-2xl">Popular pages</h2>
        <ul className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
          {popularLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="link-slide block py-1 hover:text-teal-deep">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
