import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="bg-teal-deep text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="font-serif text-3xl">Talk to an accountant this week.</h2>
          <p className="mt-2 text-white/80">
            Tell us what you need and we will suggest a sensible first step.
          </p>
        </div>
        <Link
          href="/contact"
          className="rounded-sm bg-white px-6 py-3 font-medium text-ink hover:bg-paper"
        >
          Book a consultation
        </Link>
      </div>
    </section>
  );
}
