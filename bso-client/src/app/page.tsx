import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { CategoryIcon } from "@/components/icons";
import { GeometricPattern, HeroIllustration } from "@/components/illustrations";
import { Faq } from "@/components/faq";
import { categories, faqs } from "@/lib/services";
import { site } from "@/lib/site";

const dates = [
  {
    day: "31",
    month: "Jan 2027",
    text: "Self Assessment return for 2025/26 and balancing payment are due.",
  },
  {
    day: "5",
    month: "Apr 2027",
    text: "The tax year ends. Last day to use this year's allowances.",
  },
  { day: "6", month: "Apr 2027", text: "The 2027/28 tax year begins." },
];

const steps = [
  {
    title: "We review",
    text: "A short call and a look at your current records, so we understand where you are.",
  },
  {
    title: "We agree a plan",
    text: "A fixed scope and price, with the deadlines that matter to you laid out.",
  },
  {
    title: "We keep it running",
    text: "Ongoing support from a named accountant who knows your business.",
  },
];

export default function HomePage() {
  const lead = categories.filter((c) => c.slug !== "islamic-finance");

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.25fr_1fr] md:py-24">
        <div>
          <h1 className="font-serif text-4xl leading-[1.1] font-medium tracking-tight text-balance md:text-6xl">
            Accounts, tax and compliance, handled by chartered accountants.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {site.name} supports owner-managed businesses, landlords and contractors across{" "}
            {site.area}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-sm bg-teal-deep px-6 py-3 font-medium text-white hover:bg-ink"
            >
              Book a consultation
            </Link>
            <Link
              href="/services"
              className="rounded-sm border border-ink px-6 py-3 font-medium hover:bg-white"
            >
              Explore services
            </Link>
          </div>
        </div>
        <div className="self-center">
          <HeroIllustration
            title="City skyline with a rising bar chart"
            className="w-full rounded-sm"
          />
          <aside
            aria-labelledby="dates-heading"
            className="relative mx-4 -mt-6 rounded-sm border border-line bg-white p-6 shadow-lg"
          >
            <h2 id="dates-heading" className="font-serif text-xl">
              Coming up on the tax calendar
            </h2>
            <ol className="mt-4 divide-y divide-line">
              {dates.map((d) => (
                <li key={d.month + d.day} className="flex gap-4 py-4">
                  <div className="w-16 shrink-0 text-center">
                    <p className="font-serif text-3xl leading-none">{d.day}</p>
                    <p className="mt-1 text-xs text-muted">{d.month}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{d.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-2 text-xs text-muted">Illustrative dates. Always check GOV.UK.</p>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-3xl">What we do</h2>
          <p className="mt-2 max-w-xl text-muted">
            Five service lines, organised around the questions clients actually ask.
          </p>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {lead.map((c) => (
              <li key={c.slug} className="border-t border-line">
                <Link href={`/services/${c.slug}`} className="group block py-6">
                  <p className="flex items-center justify-between font-serif text-2xl group-hover:text-teal-deep">
                    <span className="flex items-center gap-3">
                      <CategoryIcon slug={c.slug} className="h-7 w-7 text-teal" />
                      {c.title}
                    </span>
                    {c.services.length > 0 && (
                      <span className="font-sans text-xs text-muted">
                        {c.services.length} services
                      </span>
                    )}
                  </p>
                  <p className="mt-2 leading-relaxed text-muted">{c.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-white">
        <GeometricPattern
          id="home-geo"
          className="absolute inset-0 h-full w-full text-brass opacity-[0.12]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm text-brass">Our difference</p>
            <h2 className="mt-2 font-serif text-4xl leading-tight text-balance">
              Islamic finance, treated as a specialism rather than an afterthought.
            </h2>
          </div>
          <div>
            <p className="leading-relaxed text-white/80">
              Many Muslim clients and business owners want their finances to reflect their values.
              We help you calculate zakat accurately, keep clear records, and structure your affairs
              with Sharia principles in mind.
            </p>
            <ul className="mt-6 space-y-3 border-l-2 border-brass pl-5 text-white/90">
              <li>Zakat on savings, business assets and investments</li>
              <li>Records you can take to your own scholar</li>
              <li>Guidance that works alongside religious advice, never in place of it</li>
            </ul>
            <Link
              href="/services/islamic-finance/zakat"
              className="mt-8 inline-block rounded-sm bg-brass px-6 py-3 font-medium text-ink hover:bg-white"
            >
              Zakat calculation service
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-serif text-3xl">How we work</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <p className="font-serif text-4xl text-teal">{i + 1}</p>
              <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-20">
        <h2 className="mb-6 font-serif text-3xl">Common questions</h2>
        <Faq items={faqs} />
      </section>

      <CtaBanner />
    </>
  );
}
