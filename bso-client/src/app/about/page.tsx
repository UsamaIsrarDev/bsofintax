import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const values = [
  { title: "Plain English", text: "You should never need a glossary to read our advice." },
  { title: "Named accountant", text: "One person who knows your business and picks up the phone." },
  {
    title: "Principled",
    text: "Careful, honest advice, including when it is not what you hoped to hear.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h1 className="font-serif text-5xl tracking-tight">About {site.name}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          We are Chartered Certified Accountants based in {site.area}. This page uses placeholder
          copy, to be replaced with the firm&rsquo;s own story, credentials and team.
        </p>
        <ul className="mt-14 grid gap-10 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="border-t-2 border-teal pt-4">
              <h2 className="font-serif text-2xl">{v.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaBanner />
    </>
  );
}
