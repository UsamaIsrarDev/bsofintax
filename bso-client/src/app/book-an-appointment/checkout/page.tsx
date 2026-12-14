import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutView } from "@/components/booking/checkout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Checkout",
  description: "Pay securely to confirm your appointment with BSO Fintax.",
  path: "/book-an-appointment/checkout",
  index: false,
});

export default function CheckoutPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <Link
        href="/book-an-appointment"
        className="text-sm font-medium text-teal-deep underline underline-offset-4 hover:text-ink"
      >
        Back to booking
      </Link>
      <h1 className="page-title animate-fade-up mt-4 font-serif text-4xl tracking-tight sm:text-5xl">
        Checkout
      </h1>
      <p
        className="animate-fade-up mt-5 max-w-xl text-lg text-muted"
        style={{ animationDelay: "140ms" }}
      >
        Check your booking, then pay to confirm your appointment.
      </p>
      <div className="animate-fade-up mt-10" style={{ animationDelay: "260ms" }}>
        <CheckoutView />
      </div>
    </section>
  );
}
