import type { Metadata } from "next";
import { FreeConsultationWizard } from "@/components/booking/free-consultation-wizard";
import { buildMetadata } from "@/lib/seo";
import { contact } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Book a Free Consultation",
  description: "Book a free 30-minute consultation with our team of specialised accountants.",
  path: "/book-free-consultation",
  index: false,
});

export default function BookFreeConsultationPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <p className="animate-fade-up text-xs font-medium tracking-widest text-teal uppercase">
        Free &middot; 30 minutes &middot; No obligation
      </p>
      <h1 className="page-title animate-fade-up mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
        Book your free consultation.
      </h1>
      <p
        className="animate-fade-up mt-5 max-w-xl text-lg leading-relaxed text-muted"
        style={{ animationDelay: "140ms" }}
      >
        Pick a time that suits you and tell us how to reach you. There is nothing to pay.{" "}
        {contact.responseTime}
      </p>
      <div className="animate-fade-up mt-10" style={{ animationDelay: "260ms" }}>
        <FreeConsultationWizard />
      </div>
    </section>
  );
}
