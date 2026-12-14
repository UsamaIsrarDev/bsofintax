import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/cta-banner";
import { CategoryIcon, CheckIcon } from "@/components/icons";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { categories, getService } from "@/lib/services";
import { buildMetadata } from "@/lib/seo";
import { serviceSeo } from "@/lib/seo-copy";
import { bookingHref } from "@/lib/site";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";
import {
  commonServiceFaqs,
  getCategoryDetail,
  getServiceDetail,
  inSentence,
} from "@/lib/service-details";

type Props = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  return categories.flatMap((c) => c.services.map((s) => ({ category: c.slug, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const found = getService(category, slug);
  const copy = serviceSeo[`${category}/${slug}`];
  return buildMetadata({
    title: copy?.title ?? found?.service.title ?? "Services",
    description: copy?.description ?? found?.service.summary ?? "",
    path: `/services/${category}/${slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { category: categorySlug, slug } = await params;
  const found = getService(categorySlug, slug);
  if (!found) notFound();
  const { category, service } = found;
  const detail = getServiceDetail(category.slug, service.slug);
  const steps = getCategoryDetail(category.slug).process;
  const related = category.services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const faqs = [...detail.faqs, ...commonServiceFaqs(service.title)];
  const path = `/services/${category.slug}/${service.slug}`;
  const copy = serviceSeo[`${category.slug}/${service.slug}`];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: category.title, path: `/services/${category.slug}` },
          { name: service.title, path },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: service.title,
          description: copy?.description ?? service.summary,
          path,
        })}
      />
      <article className="mx-auto max-w-6xl px-5 py-16">
        <nav aria-label="Breadcrumb" className="animate-fade-up text-sm text-muted">
          <Link href="/services" className="hover:text-ink">
            Services
          </Link>{" "}
          /{" "}
          <Link href={`/services/${category.slug}`} className="hover:text-ink">
            {category.title}
          </Link>{" "}
          / {service.title}
        </nav>
        <div className="icon-tile mt-6 flex h-14 w-14 items-center justify-center rounded-sm bg-teal-deep text-white">
          <CategoryIcon slug={category.slug} className="h-8 w-8" />
        </div>
        <h1
          className="page-title animate-fade-up mt-5 font-serif text-4xl tracking-tight sm:text-5xl"
          style={{ animationDelay: "120ms" }}
        >
          {service.title}
        </h1>
        <p
          className="animate-fade-up mt-5 max-w-2xl text-lg leading-relaxed text-muted"
          style={{ animationDelay: "240ms" }}
        >
          {service.summary}
        </p>
        <p
          className="animate-fade-up mt-4 max-w-2xl leading-relaxed text-muted"
          style={{ animationDelay: "300ms" }}
        >
          {detail.intro}
        </p>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-12">
            <Reveal>
              <h2 className="font-serif text-2xl">What we do</h2>
              <ul className="mt-5 space-y-3">
                {detail.whatWeDo.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h2 className="font-serif text-2xl">Who it is for</h2>
              <ul className="mt-5 space-y-3 border-l-2 border-teal pl-5">
                {detail.whoFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h2 className="font-serif text-2xl">How we help</h2>
              <ul className="mt-5 space-y-3 border-l-2 border-teal pl-5">
                {category.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-muted">
                General information only, not personal advice. Final wording will be written with
                the firm.
              </p>
            </Reveal>
          </div>
          <div className="space-y-10">
            <Reveal delay={140}>
              <aside className="rounded-xl bg-ink p-6 text-white">
                <h2 className="font-serif text-2xl">
                  Talk to us about {inSentence(service.title)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  A short call is usually enough to tell you what is involved, how long it takes and
                  what it costs.
                </p>
                <Link
                  href={bookingHref}
                  className="mt-5 inline-block rounded-sm bg-teal-bright px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-white"
                >
                  Book a consultation
                </Link>
              </aside>
            </Reveal>
            {related.length > 0 && (
              <Reveal delay={200}>
                <aside>
                  <h2 className="font-serif text-2xl">Related services</h2>
                  <ul className="mt-5 divide-y divide-line border-y border-line">
                    {related.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${category.slug}/${s.slug}`}
                          className="link-slide block py-3 hover:text-teal-deep"
                        >
                          <span className="block font-medium">{s.title}</span>
                          <span className="block text-sm text-muted">{s.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>
              </Reveal>
            )}
          </div>
        </div>

        <Reveal className="mt-16">
          <h2 className="font-serif text-2xl">How it works</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-4">
            {steps.map((s, n) => (
              <li key={s.title} className="border-t-2 border-teal pt-4">
                <p className="font-serif text-3xl text-brass">{n + 1}</p>
                <h3 className="mt-1 font-medium">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-16 max-w-3xl">
          <h2 className="mb-6 font-serif text-2xl">Questions about {inSentence(service.title)}</h2>
          <Faq items={faqs} />
        </Reveal>
      </article>
      <CtaBanner />
    </>
  );
}
