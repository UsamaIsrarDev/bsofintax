import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { CheckIcon, MessageIcon, PersonIcon, ScaleIcon } from "@/components/icons";
import { LedgerIllustration } from "@/components/illustrations";
import { Reveal } from "@/components/reveal";
import { valueIllustrations } from "@/components/section-illustrations";
import { aboutValues, commitments, credentials, story, team } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Our Accountancy Firm",
  description:
    "Chartered Certified Accountants serving Spelthorne and the wider UK, with a named accountant, fixed fees and plain-English advice.",
  path: "/about",
});

const valueIcons = [MessageIcon, PersonIcon, ScaleIcon];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="page-title animate-fade-up font-serif text-4xl tracking-tight sm:text-5xl">
            About {site.name}
          </h1>
          <p
            className="animate-fade-up mt-5 max-w-xl text-lg leading-relaxed text-muted"
            style={{ animationDelay: "140ms" }}
          >
            We are Chartered Certified Accountants based in {site.area}. Our aim is simple: clear
            advice, filings that are right and on time, and an accountant you can actually reach.
          </p>
          <p
            className="animate-fade-up mt-4 text-sm text-muted"
            style={{ animationDelay: "200ms" }}
          >
            Firm history, credentials and team details on this page are placeholders for the
            demonstration.
          </p>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "260ms" }}>
          <LedgerIllustration
            title="A ledger, bar chart and calculator on a desk"
            className="drift w-full rounded-sm"
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-20">
        <Reveal>
          <p className="text-sm font-medium tracking-widest text-teal uppercase">Our story</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-balance">
            Accountancy that stays personal as you grow.
          </h2>
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Reveal>
          <p className="text-sm font-medium tracking-widest text-teal uppercase">What we value</p>
          <h2 className="mt-3 font-serif text-4xl">Three principles behind every engagement.</h2>
        </Reveal>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {aboutValues.map(({ title, text }, i) => {
            const Icon = valueIcons[i] ?? MessageIcon;
            const Art = valueIllustrations[i];
            return (
              <li key={title}>
                <Reveal delay={i * 120}>
                  <div className="lift border-t-2 border-teal pt-5">
                    {Art ? <Art className="mb-5 w-full rounded-sm" /> : null}
                    <Icon className="h-8 w-8 text-teal-deep" />
                    <h3 className="mt-3 font-serif text-2xl">{title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="text-sm font-medium tracking-widest text-teal uppercase">
              Our commitments
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-balance">
              What you can hold us to.
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Promises are easy to write and harder to keep, so we keep them few and specific.
            </p>
          </Reveal>
          <ul className="grid gap-8 sm:grid-cols-2">
            {commitments.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={(i % 2) * 100}>
                  <h3 className="font-serif text-xl text-teal-deep">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <p className="text-sm font-medium tracking-widest text-teal uppercase">The team</p>
          <h2 className="mt-3 font-serif text-4xl">The people you will work with.</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Placeholder profiles. The firm will add its own team, credentials and photographs.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <li key={m.role}>
              <Reveal delay={i * 100}>
                <div className="lift rounded-xl border border-line bg-white p-6">
                  <div
                    aria-hidden
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-deep font-serif text-xl text-white"
                  >
                    {m.initials}
                  </div>
                  <h3 className="mt-4 font-serif text-xl">{m.name}</h3>
                  <p className="mt-1 text-sm text-muted">{m.role}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal className="rounded-2xl bg-ink p-8 text-white md:p-12">
          <h2 className="font-serif text-3xl">Credentials and regulation</h2>
          <p className="mt-3 max-w-2xl text-white/75">
            Choosing an accountant is a matter of trust. These are the standards we hold ourselves
            to, to be confirmed by the firm before launch.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {credentials.map((c) => (
              <li key={c} className="flex items-start gap-3 text-white/90">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-bright" />
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CtaBanner />
    </>
  );
}
