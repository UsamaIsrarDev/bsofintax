"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CtaBanner } from "@/components/cta-banner";
import { ArrowIcon, CategoryIcon, CheckIcon } from "@/components/icons";
import { GeometricPattern } from "@/components/illustrations";
import {
  WhyIllustration,
  howWeWorkIllustrations,
  whyIllustrations,
} from "@/components/section-illustrations";
import { Faq } from "@/components/faq";
import { Reveal } from "@/components/reveal";
import { useCountUp } from "@/hooks/use-count-up";
import { useInView } from "@/hooks/use-in-view";
import { useSiteStyle } from "@/hooks/use-site-style";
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

const testimonials = [
  {
    quote:
      "They took over a messy set of books and had everything filed, on time, within three weeks.",
    name: "Placeholder client",
    role: "Director, construction company",
  },
  {
    quote:
      "Finally an accountant who explains things in plain English and actually picks up the phone.",
    name: "Placeholder client",
    role: "Landlord, Surrey",
  },
  {
    quote:
      "The zakat calculation was clear, well documented and something I could take to my scholar.",
    name: "Placeholder client",
    role: "Business owner",
  },
  {
    quote:
      "Moving to cloud accounting was painless. They set everything up and trained my team in an afternoon.",
    name: "Placeholder client",
    role: "Founder, online retailer",
  },
  {
    quote:
      "Setting up a UK company from overseas felt daunting until they walked us through every registration.",
    name: "Placeholder client",
    role: "Director, overseas-owned startup",
  },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Stat({ value, suffix, prefix = "", decimals = 0, label }: (typeof stats)[number]) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const n = useCountUp(value, inView);
  return (
    <div ref={ref} className="text-center md:text-left">
      <p className="font-serif text-4xl tracking-tight text-ink tabular-nums sm:text-5xl">
        {prefix}
        {n.toFixed(decimals)}
        <span className="text-teal">{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});
/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const heroVisuals = [
  {
    label: "Business accounting",
    eyebrow: "Clear numbers. Better decisions.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1500&q=85",
    alt: "Business professionals collaborating around a table",
  },
  {
    label: "Tax planning",
    eyebrow: "Confidence at every deadline.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1500&q=85",
    alt: "Financial documents and calculator on a desk",
  },
  {
    label: "Business advisory",
    eyebrow: "A trusted partner as you grow.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1500&q=85",
    alt: "Business advisers discussing plans in a modern office",
  },
];

function Hero() {
  const [activeVisual, setActiveVisual] = useState(0);
  const active = heroVisuals[activeVisual];

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width;
    const y = (e.clientY - bounds.top) / bounds.height;
    e.currentTarget.style.setProperty("--tilt-x", `${(x - 0.5) * 5}deg`);
    e.currentTarget.style.setProperty("--tilt-y", `${(0.5 - y) * 5}deg`);
    e.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
    e.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
  }

  function resetPointer(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.style.setProperty("--tilt-x", "0deg");
    e.currentTarget.style.setProperty("--tilt-y", "0deg");
    e.currentTarget.style.setProperty("--pointer-x", "50%");
    e.currentTarget.style.setProperty("--pointer-y", "50%");
  }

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

        <div className="mx-auto w-full max-w-[580px]">
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPointer}
            className="hero-image-frame group relative aspect-[4/4.2] overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/10"
            style={{
              transform:
                "perspective(1100px) rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg))",
              transition: "transform 220ms ease-out",
            }}
          >
            <div
              key={active.image}
              role="img"
              aria-label={active.alt}
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.04]"
              style={{ backgroundImage: `url("${active.image}")` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(360px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), rgba(255,255,255,.2), transparent 65%)",
              }}
            />

            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-white/75 uppercase">
                {active.label}
              </p>
              <p className="mt-2 max-w-sm font-serif text-2xl leading-tight md:text-3xl">
                {active.eyebrow}
              </p>
            </div>

            <div className="absolute top-5 right-5 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-xs font-medium text-ink shadow-sm backdrop-blur">
              {site.name}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">Explore how we can support you</p>
            <div className="flex gap-2" aria-label="Choose hero image">
              {heroVisuals.map((visual, index) => (
                <button
                  key={visual.label}
                  type="button"
                  onClick={() => setActiveVisual(index)}
                  aria-label={`Show ${visual.label}`}
                  aria-pressed={activeVisual === index}
                  className={`h-2.5 rounded-full transition-all ${
                    activeVisual === index ? "w-8 bg-teal-deep" : "w-2.5 bg-line hover:bg-teal"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services explorer                                                   */
/* ------------------------------------------------------------------ */

function ServicesExplorer() {
  const [active, setActive] = useState(categories[0].slug);
  const current = categories.find((c) => c.slug === active) ?? categories[0];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const dir = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + categories.length) % categories.length;
    setActive(categories[next].slug);
    tabs.current[next]?.focus();
  }

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[320px_1fr]">
      <div
        role="tablist"
        aria-label="Service lines"
        className="flex gap-2 overflow-x-auto lg:flex-col"
      >
        {categories.map((c, i) => {
          const on = c.slug === active;
          return (
            <button
              key={c.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${c.slug}`}
              aria-selected={on}
              aria-controls="service-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(c.slug)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`group flex shrink-0 items-center gap-3 rounded-lg border px-4 py-3.5 text-left transition ${
                on
                  ? "border-teal-deep bg-teal-deep text-white shadow-lg shadow-teal/20"
                  : "border-line bg-white hover:border-teal hover:bg-paper"
              }`}
            >
              <CategoryIcon
                slug={c.slug}
                className={`h-6 w-6 transition group-hover:scale-110 ${on ? "text-brass-bright" : "text-teal"}`}
              />
              <span className="font-serif text-lg whitespace-nowrap">{c.title}</span>
            </button>
          );
        })}
      </div>

      <div
        key={current.slug}
        id="service-panel"
        role="tabpanel"
        aria-labelledby={`tab-${current.slug}`}
        className="animate-fade-up rounded-2xl border border-line bg-white p-8 shadow-sm md:p-10"
      >
        <p className="font-serif text-3xl text-teal-deep">{current.tagline}</p>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">{current.summary}</p>
        <ul className="mt-6 space-y-2.5">
          {current.points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
              {p}
            </li>
          ))}
        </ul>
        {current.services.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {current.services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${current.slug}/${s.slug}`}
                className="rounded-full border border-line px-3.5 py-1.5 text-sm transition hover:border-teal hover:bg-teal hover:text-white"
              >
                {s.title}
              </Link>
            ))}
          </div>
        )}
        <Link
          href={`/services/${current.slug}`}
          className="group mt-8 inline-flex items-center gap-2 font-medium text-teal-deep hover:text-ink"
        >
          Explore {current.title.toLowerCase()}
          <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Quick zakat estimate                                                */
/* ------------------------------------------------------------------ */

const num = (s: string) => {
  const v = Number.parseFloat(s.replace(/,/g, ""));
  return Number.isFinite(v) && v > 0 ? v : 0;
};

function ZakatQuick() {
  const [cash, setCash] = useState("12000");
  const [gold, setGold] = useState("3000");
  const [invest, setInvest] = useState("5000");
  const [debts, setDebts] = useState("1500");
  const [nisab, setNisab] = useState("5000");

  const net = Math.max(num(cash) + num(gold) + num(invest) - num(debts), 0);
  const threshold = Math.max(num(nisab), 1);
  const due = net >= threshold;
  const zakat = due ? net * 0.025 : 0;
  const meter = Math.min(net / threshold, 1) * 100;

  const field =
    "mt-1 w-full rounded-md border border-white/20 bg-white/10 px-3 py-2 text-white outline-none placeholder:text-white/40 focus:border-brass-bright";

  return (
    <div className="glass rounded-2xl p-6 md:p-8">
      <p className="font-serif text-2xl">Quick zakat estimate</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {(
          [
            ["Cash & savings (£)", cash, setCash],
            ["Gold & silver (£)", gold, setGold],
            ["Investments (£)", invest, setInvest],
            ["Debts due (£)", debts, setDebts],
          ] as const
        ).map(([label, value, set]) => (
          <label key={label} className="block text-sm">
            {label}
            <input
              inputMode="decimal"
              value={value}
              onChange={(e) => set(e.target.value)}
              className={field}
            />
          </label>
        ))}
        <label className="block text-sm sm:col-span-2">
          Nisab threshold (£), update to the current figure
          <input
            inputMode="decimal"
            value={nisab}
            onChange={(e) => setNisab(e.target.value)}
            className={field}
          />
        </label>
      </div>

      <div className="mt-6" aria-live="polite">
        <div className="flex items-end justify-between">
          <p className="text-sm text-white/70">Zakat due at 2.5%</p>
          <p className="font-serif text-4xl text-brass-bright tabular-nums">{gbp.format(zakat)}</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-bright to-brass-bright transition-all duration-500"
            style={{ width: `${meter}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-white/60">
          {due
            ? `Your net wealth of ${gbp.format(net)} is above the nisab.`
            : `Net wealth of ${gbp.format(net)} is below the nisab, so no zakat is due on these figures.`}
        </p>
      </div>
      <p className="mt-4 text-xs text-white/50">
        Estimate only. Please confirm with your scholar and accountant.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const style = useSiteStyle();

  useEffect(() => {
    if (paused || style === "simple") return;
    const id = setInterval(() => setI((x) => (x + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, [paused, style]);

  const t = testimonials[i];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="mx-auto max-w-3xl text-center"
    >
      <p aria-hidden className="font-serif text-7xl leading-none text-brass">
        &ldquo;
      </p>
      <figure key={i} className="animate-fade-up min-h-48">
        <blockquote className="font-serif text-2xl leading-snug text-balance md:text-3xl">
          {t.quote}
        </blockquote>
        <figcaption className="mt-6 text-sm text-muted">
          <span className="font-medium text-ink">{t.name}</span> · {t.role}
        </figcaption>
      </figure>
      <div className="mt-6 flex items-center justify-center gap-2">
        {testimonials.map((_, n) => (
          <button
            key={n}
            type="button"
            aria-label={`Show testimonial ${n + 1}`}
            aria-current={n === i}
            onClick={() => setI(n)}
            className={`h-2 rounded-full transition-all ${n === i ? "w-8 bg-teal" : "w-2 bg-line hover:bg-teal/50"}`}
          />
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Placeholder testimonials for the demonstration.</p>
    </div>
  );
}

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

export default function HomePage() {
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
