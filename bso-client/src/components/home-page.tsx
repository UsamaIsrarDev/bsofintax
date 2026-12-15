import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { GeometricPattern } from "@/components/illustrations";
import {
  WhyIllustration,
  howWeWorkIllustrations,
  whyIllustrations,
} from "@/components/section-illustrations";
import { Faq } from "@/components/faq";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { ServicesExplorer } from "@/components/services-explorer";
import { Stat } from "@/components/stat";
import { Testimonials } from "@/components/testimonials";
import { ZakatQuick } from "@/components/zakat-quick";
import { keyDates, sectors, trustPoints, whyUs } from "@/lib/content";
import { categories, faqs } from "@/lib/services";
import { bookingHref, site } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const stats = [
  { value: 10, suffix: "+", label: "Years of experience" },
  { value: 500, suffix: "+", label: "Clients supported" },
  { value: 2.4, suffix: "m", prefix: "£", decimals: 1, label: "Tax saved for clients" },
  { value: 98, suffix: "%", label: "Returns filed on time" },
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

/* ------------------------------------------------------------------ */
/* Why choose us, sectors and key dates                                */
/* ------------------------------------------------------------------ */

function WhyUs() {
  return (
    <section className="border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="text-sm font-medium tracking-widest text-teal uppercase">
              Why {site.name}
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight text-balance md:text-5xl">
              An accountant who feels like part of your team.
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted">
              Good accountancy is partly technical and partly about how it feels to work with. This
              is what you can expect from us from the first call onwards.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <WhyIllustration className="drift w-full rounded-sm" />
          </Reveal>
        </div>
        <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, n) => {
            const Spot = whyIllustrations[n];
            return (
              <li key={item.title}>
                <Reveal delay={(n % 3) * 100}>
                  <div className="lift border-t-2 border-teal pt-5">
                    {Spot ? <Spot className="mb-5 w-full rounded-sm" /> : null}
                    <h3 className="font-serif text-2xl">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Sectors() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <Reveal>
        <p className="text-sm font-medium tracking-widest text-teal uppercase">Who we help</p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight text-balance md:text-5xl">
          Experience in the sectors where the rules get complicated.
        </h2>
      </Reveal>
      <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {sectors.map((s, n) => (
          <li key={s.title}>
            <Reveal delay={(n % 3) * 90} className="h-full">
              <div className="lift h-full rounded-xl border border-line bg-white p-6">
                <h3 className="font-serif text-xl text-teal-deep">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function KeyDates() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-sm font-medium tracking-widest text-teal uppercase">Key dates</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-balance">
            The UK personal tax calendar at a glance.
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            These dates come around every year. We put the ones that apply to you into your calendar
            and contact you well before each one. Always confirm current dates on GOV.UK.
          </p>
          <Link
            href="/contact"
            className="group mt-6 inline-flex items-center gap-2 font-medium text-teal-deep hover:text-ink"
          >
            Ask us about your deadlines
            <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <Reveal delay={120}>
          <ol className="divide-y divide-line border-y border-line">
            {keyDates.map((d) => (
              <li key={d.date} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <p className="font-serif text-xl text-teal-deep">{d.date}</p>
                <div>
                  <p className="font-medium">{d.label}</p>
                  <p className="text-sm text-muted">{d.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1fr_1.05fr] md:gap-16 md:py-24">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-teal-deep">
            <span className="h-2 w-2 rounded-full bg-teal" />
            {site.tagline} · {site.area}
          </p>

          <h1 className="mt-6 max-w-xl font-serif text-4xl leading-[1.08] font-medium tracking-tight text-balance text-ink sm:text-5xl md:text-6xl lg:text-7xl">
            Accounting that helps your business move forward.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-muted md:text-lg">
            From day-to-day accounts to tax planning and business advice, we make the numbers
            clearer so you can focus on what comes next.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={bookingHref}
              className="group inline-flex items-center gap-2 rounded-md bg-teal-deep px-6 py-3.5 font-medium text-white transition hover:bg-teal"
            >
              Book a consultation
              <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-md border border-line bg-white px-6 py-3.5 font-medium text-ink transition hover:border-teal hover:text-teal-deep"
            >
              Explore our services
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {trustPoints.slice(0, 3).map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-teal" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

export function HomePage() {
  const marquee = categories
    .flatMap((c) => (c.services.length ? c.services : [c]))
    .map((s) => s.title);

  return (
    <>
      <Hero />

      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-14 md:grid-cols-4">
          {stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </section>

      <div className="marquee-strip overflow-hidden border-b border-line bg-paper py-5" aria-hidden>
        <div className="animate-marquee flex w-max gap-10 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((t, n) => (
            <span key={n} className="flex items-center gap-10 font-serif text-xl text-muted">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <p className="text-sm font-medium tracking-widest text-teal uppercase">What we do</p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight text-balance md:text-5xl">
            Six service lines, built around the questions clients actually ask.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <ServicesExplorer />
        </Reveal>
      </section>

      <WhyUs />

      <section className="relative overflow-hidden bg-ink text-white">
        <GeometricPattern
          id="home-geo"
          className="bg-drift absolute inset-0 h-full w-full text-brass opacity-[0.12]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
          <Reveal>
            <p className="text-sm font-medium tracking-widest text-brass-bright uppercase">
              Our difference
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-balance md:text-5xl">
              Islamic finance, treated as a specialism rather than an afterthought.
            </h2>
            <p className="mt-6 leading-relaxed text-white/80">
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
              className="mt-8 inline-block rounded-sm bg-brass px-6 py-3 font-medium text-ink transition hover:-translate-y-0.5 hover:bg-white"
            >
              Zakat calculation service
            </Link>
          </Reveal>
          <Reveal delay={150}>
            <ZakatQuick />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <p className="text-sm font-medium tracking-widest text-teal uppercase">How we work</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Three steps, no surprises.</h2>
        </Reveal>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3">
          <div
            aria-hidden
            className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-teal via-brass to-teal md:block"
          />
          {steps.map((s, n) => {
            const StepArt = howWeWorkIllustrations[n];
            return (
              <li key={s.title}>
                <Reveal delay={n * 150} className="text-center">
                  <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-deep font-serif text-2xl text-white shadow-lg ring-8 shadow-teal/30 ring-paper">
                    {n + 1}
                  </div>
                  <h3 className="mt-5 font-serif text-2xl">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs leading-relaxed text-muted">{s.text}</p>
                  {StepArt ? <StepArt className="mx-auto mt-6 w-full max-w-xs rounded-sm" /> : null}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>

      <Sectors />

      <KeyDates />

      <section className="border-y border-line bg-white px-5 py-24">
        <Testimonials />
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24">
        <Reveal>
          <h2 className="font-serif text-4xl">Common questions</h2>
          <p className="mt-3 mb-8 text-muted">
            Not here? Send us a message and we will answer it directly.
          </p>
          <Faq items={faqs} />
        </Reveal>
      </section>

      <CtaBanner />
    </>
  );
}
