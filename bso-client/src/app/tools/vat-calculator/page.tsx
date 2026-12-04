import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { Reveal } from "@/components/reveal";
import { VatCalculator } from "@/components/vat-calculator";
import { vatFaqs, vatFormulas, vatMistakes, vatRates } from "@/lib/content";

export const metadata: Metadata = {
  title: "VAT calculator",
  description:
    "Add VAT to a net amount or remove it from a gross amount at the UK standard, reduced and zero rates.",
};

export default function VatCalculatorPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-5 py-16">
        <h1 className="page-title animate-fade-up font-serif text-5xl tracking-tight">
          VAT calculator
        </h1>
        <p
          className="animate-fade-up mt-4 max-w-xl text-lg text-muted"
          style={{ animationDelay: "140ms" }}
        >
          Add VAT to a net amount or take it out of a gross one, at the UK rates.
        </p>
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
            {vatRates.map((r) => (
              <div key={r.rate} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-serif text-xl text-teal-deep">{r.rate}</dt>
                <dd className="text-muted">{r.text}</dd>
              </div>
            ))}
          </dl>

          <Reveal className="mt-14">
            <h2 className="font-serif text-3xl">How the calculation works</h2>
          </Reveal>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {vatFormulas.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={i * 90} className="h-full">
                  <div className="lift h-full border-t-2 border-teal pt-4">
                    <h3 className="font-serif text-xl">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <Reveal>
          <h2 className="font-serif text-3xl">Common VAT mistakes</h2>
          <ul className="mt-6 space-y-3 border-l-2 border-brass pl-5">
            {vatMistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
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
            <Link href="/contact" className="font-medium text-teal-deep underline">
              book a consultation
            </Link>
            .
          </p>
        </Reveal>
      </section>
    </>
  );
}
