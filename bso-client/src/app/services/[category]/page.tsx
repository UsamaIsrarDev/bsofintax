import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/cta-banner";
import { CategoryIcon } from "@/components/icons";
import { categories, getCategory } from "@/lib/services";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  return { title: category?.title ?? "Services", description: category?.summary };
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/services" className="hover:text-ink">
            Services
          </Link>{" "}
          / {category.title}
        </nav>
        <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-sm bg-teal-deep text-white">
          <CategoryIcon slug={category.slug} className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-serif text-5xl tracking-tight">{category.title}</h1>
        <p className="mt-3 font-serif text-2xl text-teal-deep">{category.tagline}</p>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{category.summary}</p>

        <ul className="mt-10 max-w-2xl space-y-3 border-l-2 border-teal pl-5">
          {category.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        {category.services.length > 0 && (
          <ul className="mt-14 grid gap-x-12 md:grid-cols-2">
            {category.services.map((s) => (
              <li key={s.slug} className="border-t border-line">
                <Link href={`/services/${category.slug}/${s.slug}`} className="group block py-5">
                  <p className="font-serif text-xl group-hover:text-teal-deep">{s.title}</p>
                  <p className="mt-1 text-muted">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <CtaBanner />
    </>
  );
}
