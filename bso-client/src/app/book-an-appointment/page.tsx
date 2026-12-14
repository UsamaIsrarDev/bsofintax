import type { Metadata } from "next";
import { BookingWizard } from "@/components/booking/booking-wizard";
import { buildMetadata } from "@/lib/seo";
import { contact } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Book an Appointment",
  description: "Book an appointment to easily connect with our team of specialised accountants.",
  path: "/book-an-appointment",
  index: false,
});

export default function BookAnAppointmentPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="page-title animate-fade-up font-serif text-4xl tracking-tight sm:text-5xl">
        Transforming Challenges into Opportunities.
      </h1>
      <p
        className="animate-fade-up mt-5 max-w-xl text-lg leading-relaxed text-muted"
        style={{ animationDelay: "140ms" }}
      >
        Choose a service, pick a time that suits you and tell us how to reach you.{" "}
        {contact.responseTime}
      </p>
      <div className="animate-fade-up mt-10" style={{ animationDelay: "260ms" }}>
        <BookingWizard />
      </div>
    </section>
  );
}
