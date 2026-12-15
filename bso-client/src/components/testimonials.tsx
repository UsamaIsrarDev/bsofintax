"use client";

import { useState } from "react";

const testimonials = [
  {
    quote:
      "They took over a messy set of books and had everything filed, on time, within three weeks.",
    name: "Placeholder client",
    role: "Director, construction company",
  },
  {
    quote:
      "Finally an accountant who explains things in plain English and actually picks up the phone.",
    name: "Placeholder client",
    role: "Landlord, Surrey",
  },
  {
    quote:
      "The zakat calculation was clear, well documented and something I could take to my scholar.",
    name: "Placeholder client",
    role: "Business owner",
  },
  {
    quote:
      "Moving to cloud accounting was painless. They set everything up and trained my team in an afternoon.",
    name: "Placeholder client",
    role: "Founder, online retailer",
  },
  {
    quote:
      "Setting up a UK company from overseas felt daunting until they walked us through every registration.",
    name: "Placeholder client",
    role: "Director, overseas-owned startup",
  },
];

/** Testimonial slider with dot buttons. */
export function Testimonials() {
  const [i, setI] = useState(0);

  const t = testimonials[i];

  return (
    <div className="mx-auto max-w-3xl text-center">
      <p aria-hidden className="font-serif text-7xl leading-none text-brass">
        &ldquo;
      </p>
      <figure key={i} className="animate-fade-up min-h-48">
        <blockquote className="font-serif text-2xl leading-snug text-balance md:text-3xl">
          {t.quote}
        </blockquote>
        <figcaption className="mt-6 text-sm text-muted">
          <span className="font-medium text-ink">{t.name}</span> · {t.role}
        </figcaption>
      </figure>
      <div className="mt-6 flex items-center justify-center gap-2">
        {testimonials.map((_, n) => (
          <button
            key={n}
            type="button"
            aria-label={`Show testimonial ${n + 1}`}
            aria-current={n === i}
            onClick={() => setI(n)}
            className={`h-2 rounded-full transition-all ${n === i ? "w-8 bg-teal" : "w-2 bg-line hover:bg-teal/50"}`}
          />
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Placeholder testimonials for the demonstration.</p>
    </div>
  );
}
