import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Book a consultation" };

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-[1fr_1fr]">
      <div>
        <h1 className="font-serif text-5xl tracking-tight">Book a consultation</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
          Tell us a little about your situation and we will come back to you with a sensible first
          step.
        </p>
        <p className="mt-8 text-sm text-muted">Contact details to be confirmed by the firm.</p>
      </div>
      <ContactForm />
    </section>
  );
}
