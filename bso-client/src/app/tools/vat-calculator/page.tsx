import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { Reveal } from "@/components/reveal";
import {
  VatHeroIllustration,
  VatMistakesIllustration,
  vatFormulaIllustrations,
  vatRateIllustrations,
} from "@/components/tool-illustrations";
import { VatCalculator } from "@/components/vat-calculator";
import { vatFaqs, vatFormulas, vatMistakes, vatRates } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { bookingHref } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "UK VAT Calculator: Add or Remove VAT",
  description:
    "Free UK VAT calculator. Add VAT to a net amount or remove it from a gross amount at the standard, reduced and zero rates.",
  path: "/tools/vat-calculator",
});

export default function VatCalculatorPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="page-title animate-fade-up font-serif text-4xl tracking-tight sm:text-5xl">
              VAT calculator
            </h1>
            <p
              className="animate-fade-up mt-4 max-w-xl text-lg text-muted"
              style={{ animationDelay: "140ms" }}
            >
              Add VAT to a net amount or take it out of a gross one, at the UK rates.
            </p>
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "260ms" }}>
            <VatHeroIllustration className="drift w-full rounded-sm" />
          </div>
        </div>
        <Reveal className="mt-10" delay={120}>
          <VatCalculator />
        </Reveal>
        <p className="mt-8 text-sm text-muted">
          For guidance only. The right rate depends on what you supply, so check with your
          accountant before relying on the result.
        </p>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <Reveal>
            <h2 className="font-serif text-3xl">The three UK VAT rates</h2>
          </Reveal>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {vatRates.map((r, i) => {
              const Art = vatRateIllustrations[i];
              return (
                <div
                  key={r.rate}
                  className="grid items-center gap-3 py-5 sm:grid-cols-[20rem_1fr] sm:gap-6"
                >
                  <dt className="flex items-center gap-4 font-serif text-xl text-teal-deep">
                    {Art ? <Art className="w-32 shrink-0 rounded-sm" /> : null}
                    {r.rate}
                  </dt>
                  <dd className="text-muted">{r.text}</dd>
                </div>
              );
            })}
          </dl>

          <Reveal className="mt-14">
            <h2 className="font-serif text-3xl">How the calculation works</h2>
          </Reveal>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {vatFormulas.map((f, i) => {
              const Art = vatFormulaIllustrations[i];
              return (
                <li key={f.title}>
                  <Reveal delay={i * 90} className="h-full">
                    <div className="lift h-full border-t-2 border-teal pt-4">
                      {Art ? <Art className="mb-4 w-full rounded-sm" /> : null}
                      <h3 className="font-serif text-xl">{f.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <Reveal>
          <h2 className="font-serif text-3xl">Common VAT mistakes</h2>
          <div className="mt-6 grid items-center gap-8 md:grid-cols-[1fr_16rem]">
            <ul className="space-y-3 border-l-2 border-brass pl-5">
              {vatMistakes.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <VatMistakesIllustration className="w-full rounded-sm" />
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="mb-6 font-serif text-3xl">VAT questions</h2>
          <Faq items={vatFaqs} />
          <p className="mt-8 text-muted">
            Want VAT handled for you?{" "}
            <Link href="/services/taxation/vat" className="font-medium text-teal-deep underline">
              See our VAT service
            </Link>{" "}
            or{" "}
            <Link href={bookingHref} className="font-medium text-teal-deep underline">
              book a consultation
            </Link>
            .
          </p>
        </Reveal>
      </section>
    </>
  );
}
