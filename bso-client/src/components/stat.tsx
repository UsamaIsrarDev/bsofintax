"use client";

import { useCountUp } from "@/hooks/use-count-up";
import { useInView } from "@/hooks/use-in-view";

export type StatProps = {
  value: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
  label: string;
};

/** One figure that counts up from 0 when it scrolls into view. */
export function Stat({ value, suffix, prefix = "", decimals = 0, label }: StatProps) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const n = useCountUp(value, inView);
  return (
    <div ref={ref} className="text-center md:text-left">
      <p className="font-serif text-4xl tracking-tight text-ink tabular-nums sm:text-5xl">
        {prefix}
        {n.toFixed(decimals)}
        <span className="text-teal">{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}
