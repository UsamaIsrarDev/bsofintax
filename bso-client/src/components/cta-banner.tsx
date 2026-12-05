import Link from "next/link";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { GeometricPattern } from "@/components/illustrations";
import { Reveal } from "@/components/reveal";
import { bookingHref, contact } from "@/lib/site";

const reassurances = ["Reply within one working day", "No obligation", "Fixed-fee proposals"];

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-teal-deep text-white">
      <GeometricPattern
        id="cta-geo"
        className="bg-drift absolute inset-0 h-full w-full text-white opacity-[0.07]"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-14">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-3xl">Talk to an accountant this week.</h2>
            <p className="mt-2 max-w-xl text-white/80">
              Tell us what you need and we will suggest a sensible first step. A short call is
              usually enough to tell you what is involved and what it costs.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-white/85">
              {reassurances.map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-teal-bright" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Link
              href={bookingHref}
              className="inline-flex items-center gap-2 rounded-sm bg-white px-6 py-3 font-medium text-ink hover:bg-paper"
            >
              Book a consultation
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <p className="text-sm text-white/80">
              Or call{" "}
              <a
                href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                className="font-medium underline"
              >
                {contact.phone}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
