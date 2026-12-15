"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";

const heroVisuals = [
  {
    label: "Business accounting",
    eyebrow: "Clear numbers. Better decisions.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1500&q=85",
    alt: "Business professionals collaborating around a table",
  },
  {
    label: "Tax planning",
    eyebrow: "Confidence at every deadline.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1500&q=85",
    alt: "Financial documents and calculator on a desk",
  },
  {
    label: "Business advisory",
    eyebrow: "A trusted partner as you grow.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1500&q=85",
    alt: "Business advisers discussing plans in a modern office",
  },
];

/** The picture card next to the hero text: tilt on hover and the three-picture switcher. */
export function HeroVisual() {
  const [activeVisual, setActiveVisual] = useState(0);
  const active = heroVisuals[activeVisual];

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width;
    const y = (e.clientY - bounds.top) / bounds.height;
    e.currentTarget.style.setProperty("--tilt-x", `${(x - 0.5) * 5}deg`);
    e.currentTarget.style.setProperty("--tilt-y", `${(0.5 - y) * 5}deg`);
    e.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
    e.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
  }

  function resetPointer(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.style.setProperty("--tilt-x", "0deg");
    e.currentTarget.style.setProperty("--tilt-y", "0deg");
    e.currentTarget.style.setProperty("--pointer-x", "50%");
    e.currentTarget.style.setProperty("--pointer-y", "50%");
  }

  return (
    <div className="mx-auto w-full max-w-[580px]">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        className="hero-image-frame group relative aspect-[4/4.2] overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/10"
        style={{
          transform:
            "perspective(1100px) rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg))",
          transition: "transform 220ms ease-out",
        }}
      >
        {/* next/image serves AVIF/WebP at the right size and, with priority, preloads the first
                picture so it is found early. This is the LCP element of the home page. */}
        <Image
          key={active.image}
          src={active.image}
          alt={active.alt}
          fill
          priority={activeVisual === 0}
          quality={70}
          sizes="(min-width: 768px) 580px, 100vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(360px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), rgba(255,255,255,.2), transparent 65%)",
          }}
        />

        <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-white/75 uppercase">
            {active.label}
          </p>
          <p className="mt-2 max-w-sm font-serif text-2xl leading-tight md:text-3xl">
            {active.eyebrow}
          </p>
        </div>

        <div className="absolute top-5 right-5 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-xs font-medium text-ink shadow-sm backdrop-blur">
          {site.name}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">Explore how we can support you</p>
        <div className="flex gap-2" aria-label="Choose hero image">
          {heroVisuals.map((visual, index) => (
            <button
              key={visual.label}
              type="button"
              onClick={() => setActiveVisual(index)}
              aria-label={`Show ${visual.label}`}
              aria-pressed={activeVisual === index}
              className={`h-2.5 rounded-full transition-all ${
                activeVisual === index ? "w-8 bg-teal-deep" : "w-2.5 bg-line hover:bg-teal"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
