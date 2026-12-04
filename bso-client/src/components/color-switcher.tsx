"use client";

import { useId } from "react";
import { setSiteColor, useSiteColor } from "@/hooks/use-site-color";
import { colors, isSiteColor } from "@/lib/site-color";

/**
 * Theme colour picker: three radio buttons shown as colour swatches.
 * Native radios give us arrow-key navigation and screen-reader support for free;
 * the swatch is drawn on top of the visually hidden input.
 */
export function ColorSwitcher() {
  const current = useSiteColor();
  const uid = useId();
  const labelId = `${uid}-label`;
  const name = `${uid}-color`;

  return (
    <div role="radiogroup" aria-labelledby={labelId} className="mt-5">
      <p id={labelId} className="text-xs tracking-widest text-white/60 uppercase">
        Site colour
      </p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
        {colors.map((c) => (
          <label key={c.id} className="group flex cursor-pointer flex-col items-center gap-2">
            <input
              type="radio"
              name={name}
              value={c.id}
              checked={current === c.id}
              onChange={(e) => {
                if (isSiteColor(e.target.value)) setSiteColor(e.target.value);
              }}
              className="peer sr-only"
            />
            <span
              aria-hidden
              style={{ backgroundColor: c.swatch }}
              className="block h-9 w-9 rounded-full border border-white/30 transition group-hover:scale-110 peer-checked:ring-2 peer-checked:ring-white peer-checked:ring-offset-2 peer-checked:ring-offset-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-white"
            />
            <span className="text-xs text-white/70 transition peer-checked:font-medium peer-checked:text-white">
              {c.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
