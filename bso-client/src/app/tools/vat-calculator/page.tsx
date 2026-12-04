import type { Metadata } from "next";
import { VatCalculator } from "@/components/vat-calculator";

export const metadata: Metadata = { title: "VAT calculator" };

export default function VatCalculatorPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <h1 className="font-serif text-5xl tracking-tight">VAT calculator</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Add VAT to a net amount or take it out of a gross one, at the UK rates.
      </p>
      <div className="mt-10">
        <VatCalculator />
      </div>
      <p className="mt-8 text-sm text-muted">
        For guidance only. The right rate depends on what you supply, so check with your accountant
        before relying on the result.
      </p>
    </section>
  );
}
