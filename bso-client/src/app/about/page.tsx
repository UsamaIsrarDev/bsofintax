import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { MessageIcon, PersonIcon, ScaleIcon } from "@/components/icons";
import { LedgerIllustration } from "@/components/illustrations";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const values = [
  {
    title: "Plain English",
    text: "You should never need a glossary to read our advice.",
    Icon: MessageIcon,
  },
  {
    title: "Named accountant",
    text: "One person who knows your business and picks up the phone.",
    Icon: PersonIcon,
  },
  {
    title: "Principled",
    text: "Careful, honest advice, including when it is not what you hoped to hear.",
    Icon: ScaleIcon,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-serif text-5xl tracking-tight">About {site.name}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            We are Chartered Certified Accountants based in {site.area}. This page uses placeholder
            copy, to be replaced with the firm&rsquo;s own story, credentials and team.
          </p>
        </div>
        <LedgerIllustration
          title="A ledger, bar chart and calculator on a desk"
          className="w-full rounded-sm"
        />
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <ul className="grid gap-10 md:grid-cols-3">
          {values.map(({ title, text, Icon }) => (
            <li key={title} className="border-t-2 border-teal pt-5">
              <Icon className="h-8 w-8 text-teal-deep" />
              <h2 className="mt-3 font-serif text-2xl">{title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaBanner />
    </>
  );
}
