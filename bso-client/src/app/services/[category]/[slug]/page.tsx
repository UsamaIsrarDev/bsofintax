import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/cta-banner";
import { CategoryIcon } from "@/components/icons";
import { Faq } from "@/components/faq";
import { categories, getService } from "@/lib/services";

type Props = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  return categories.flatMap((c) => c.services.map((s) => ({ category: c.slug, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const found = getService(category, slug);
  return { title: found?.service.title ?? "Services", description: found?.service.summary };
}

export default async function ServicePage({ params }: Props) {
  const { category: categorySlug, slug } = await params;
  const found = getService(categorySlug, slug);
  if (!found) notFound();
  const { category, service } = found;
  const related = category.services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <article className="mx-auto max-w-6xl px-5 py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/services" className="hover:text-ink">
            Services
          </Link>{" "}
          /{" "}
          <Link href={`/services/${category.slug}`} className="hover:text-ink">
            {category.title}
          </Link>{" "}
          / {service.title}
        </nav>
        <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-sm bg-teal-deep text-white">
          <CategoryIcon slug={category.slug} className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-serif text-5xl tracking-tight">{service.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{service.summary}</p>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-serif text-2xl">How we help</h2>
            <ul className="mt-5 space-y-3 border-l-2 border-teal pl-5">
              {category.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted">
              Placeholder content for the demonstration. Final wording will be written with the
              firm.
            </p>
          </div>
          {related.length > 0 && (
            <aside>
              <h2 className="font-serif text-2xl">Related services</h2>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${category.slug}/${s.slug}`}
                      className="block py-3 hover:text-teal-deep"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        <div className="mt-16 max-w-3xl">
          <h2 className="mb-6 font-serif text-2xl">
            Questions about {service.title.toLowerCase()}
          </h2>
          <Faq
            items={[
              {
                q: `Who is ${service.title.toLowerCase()} support for?`,
                a: "Individuals and businesses at any stage. We start by understanding your situation.",
              },
              {
                q: "What do you need from me to start?",
                a: "Recent records and access to your accounting software or paperwork. We will send a short checklist.",
              },
              {
                q: "How is it priced?",
                a: "Placeholder copy. The firm will confirm whether it works on fixed fees or hourly rates.",
              },
            ]}
          />
        </div>
      </article>
      <CtaBanner />
    </>
  );
}
