import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/cta-banner";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { CategoryIcon, CheckIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { categories, faqs, getCategory } from "@/lib/services";
import { buildMetadata } from "@/lib/seo";
import { categorySeo } from "@/lib/seo-copy";
import { getCategoryDetail } from "@/lib/service-details";
import { breadcrumbJsonLd } from "@/lib/structured-data";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).category;
  const category = getCategory(slug);
  const copy = categorySeo[slug];
  return buildMetadata({
    title: copy?.title ?? category?.title ?? "Services",
    description: copy?.description ?? category?.summary ?? "",
    path: `/services/${slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const detail = getCategoryDetail(category.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: category.title, path: `/services/${category.slug}` },
        ])}
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <nav aria-label="Breadcrumb" className="animate-fade-up text-sm text-muted">
          <Link href="/services" className="hover:text-ink">
            Services
          </Link>{" "}
          / {category.title}
        </nav>
        <div className="icon-tile mt-6 flex h-14 w-14 items-center justify-center rounded-sm bg-teal-deep text-white">
          <CategoryIcon slug={category.slug} className="h-8 w-8" />
        </div>
        <h1
          className="page-title animate-fade-up mt-5 font-serif text-4xl tracking-tight sm:text-5xl"
          style={{ animationDelay: "120ms" }}
        >
          {category.title}
        </h1>
        <p
          className="animate-fade-up mt-3 font-serif text-2xl text-teal-deep"
          style={{ animationDelay: "220ms" }}
        >
          {category.tagline}
        </p>
        <p
          className="animate-fade-up mt-5 max-w-2xl text-lg leading-relaxed text-muted"
          style={{ animationDelay: "320ms" }}
        >
          {category.summary}
        </p>
        <p
          className="animate-fade-up mt-4 max-w-2xl leading-relaxed text-muted"
          style={{ animationDelay: "380ms" }}
        >
          {detail.intro}
        </p>

        <Reveal delay={100}>
          <ul className="mt-10 max-w-2xl space-y-3 border-l-2 border-teal pl-5">
            {category.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Reveal>

        {category.services.length > 0 && (
          <>
            <Reveal>
              <h2 className="mt-16 font-serif text-3xl">
                Our {category.title.toLowerCase()} services
              </h2>
            </Reveal>
            <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
              {category.services.map((s, i) => (
                <li key={s.slug} className="border-t border-line">
                  <Reveal delay={(i % 2) * 90}>
                    <Link
                      href={`/services/${category.slug}/${s.slug}`}
                      className="row-hover group block py-5"
                    >
                      <p className="font-serif text-xl group-hover:text-teal-deep">{s.title}</p>
                      <p className="mt-1 text-muted">{s.summary}</p>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <h2 className="font-serif text-3xl">What is included</h2>
            <ul className="mt-6 space-y-3">
              {detail.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-serif text-3xl">How it works</h2>
            <ol className="mt-6 space-y-5">
              {detail.process.map((s, n) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-deep font-serif text-white">
                    {n + 1}
                  </span>
                  <div>
                    <h3 className="font-medium">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20">
        <Reveal>
          <h2 className="mb-8 font-serif text-3xl">
            Questions about {category.title.toLowerCase()}
          </h2>
          <Faq items={faqs.slice(0, 4)} />
        </Reveal>
      </section>
      <CtaBanner />
    </>
  );
}
