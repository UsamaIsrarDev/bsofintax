import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import {
  ContactFaqIllustration,
  ContactHeroIllustration,
  nextStepIllustrations,
} from "@/components/contact-illustrations";
import { Faq } from "@/components/faq";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/social-links";
import { contactFaqs, nextSteps } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { contact } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us & Book a Consultation",
  description:
    "Tell us about your situation and we will suggest a sensible first step. We reply to every enquiry within one working day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-[1fr_1fr]">
        <div>
          <h1 className="page-title animate-fade-up font-serif text-4xl tracking-tight sm:text-5xl">
            Book a consultation
          </h1>
          <p
            className="animate-fade-up mt-5 max-w-md text-lg leading-relaxed text-muted"
            style={{ animationDelay: "140ms" }}
          >
            Tell us a little about your situation and we will come back to you with a sensible first
            step. {contact.responseTime}
          </p>

          <div className="animate-fade-up mt-8" style={{ animationDelay: "200ms" }}>
            <ContactHeroIllustration className="drift w-full rounded-sm" />
          </div>

          <dl
            className="animate-fade-up mt-10 space-y-6 border-t border-line pt-8"
            style={{ animationDelay: "260ms" }}
          >
            <div>
              <dt className="text-sm font-medium tracking-widest text-teal uppercase">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${contact.email}`} className="link-slide hover:text-teal-deep">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium tracking-widest text-teal uppercase">Phone</dt>
              <dd className="mt-1">
                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                  className="link-slide hover:text-teal-deep"
                >
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium tracking-widest text-teal uppercase">Office</dt>
              <dd className="mt-1">
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium tracking-widest text-teal uppercase">
                Opening hours
              </dt>
              <dd className="mt-1 space-y-0.5">
                {contact.hours.map((h) => (
                  <span key={h.days} className="flex justify-between gap-6 text-sm sm:max-w-xs">
                    <span className="text-muted">{h.days}</span>
                    <span>{h.time}</span>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium tracking-widest text-teal uppercase">Follow us</dt>
              <dd className="mt-3">
                <SocialLinks variant="light" />
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-sm text-muted">
            Contact details are placeholders to be confirmed by the firm.
          </p>
        </div>
        <Reveal delay={150}>
          <ContactForm />
        </Reveal>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <p className="text-sm font-medium tracking-widest text-teal uppercase">
              What happens next
            </p>
            <h2 className="mt-3 font-serif text-4xl">
              From message to first step in three stages.
            </h2>
          </Reveal>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {nextSteps.map((s, n) => {
              const Art = nextStepIllustrations[n];
              return (
                <li key={s.title}>
                  <Reveal delay={n * 120}>
                    {Art ? <Art className="mb-5 w-full rounded-sm" /> : null}
                    <p className="font-serif text-4xl text-brass">{n + 1}</p>
                    <h3 className="mt-2 font-serif text-xl">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20">
        <Reveal>
          <div className="mb-8 flex items-center justify-between gap-6">
            <h2 className="font-serif text-4xl">Before you get in touch</h2>
            <ContactFaqIllustration className="hidden w-44 shrink-0 rounded-sm sm:block" />
          </div>
          <Faq items={contactFaqs} />
        </Reveal>
      </section>
    </>
  );
}
