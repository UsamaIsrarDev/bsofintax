export const COLOR_KEY = "bso-site-color";

export const colors = [
  { id: "emerald", label: "Emerald", hint: "Growth and trust", swatch: "#17806d" },
  { id: "blue", label: "Royal Blue", hint: "Classic and corporate", swatch: "#1d5fb0" },
  { id: "burgundy", label: "Burgundy", hint: "Premium and established", swatch: "#a02b4d" },
] as const;

export type SiteColor = (typeof colors)[number]["id"];

/** The colour a first-time visitor sees. Must match the :root values in globals.css. */
export const DEFAULT_COLOR: SiteColor = "emerald";

export const colorIds: SiteColor[] = colors.map((c) => c.id);

export function isSiteColor(value: unknown): value is SiteColor {
  return typeof value === "string" && (colorIds as string[]).includes(value);
}
