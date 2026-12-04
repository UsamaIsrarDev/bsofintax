export const STYLE_KEY = "bso-site-style";

export const styles = [
  { id: "simple", label: "Simple", hint: "Flat and still, no animation" },
  { id: "moderate", label: "Moderate", hint: "Gentle motion, softer effects" },
  { id: "advanced", label: "Advanced", hint: "Full glow, depth and motion" },
] as const;

export type SiteStyle = (typeof styles)[number]["id"];

/** The style a first-time visitor sees. Change this one line to start on another theme. */
export const DEFAULT_STYLE: SiteStyle = "advanced";

export const styleIds: SiteStyle[] = styles.map((s) => s.id);

export function isSiteStyle(value: unknown): value is SiteStyle {
  return typeof value === "string" && (styleIds as string[]).includes(value);
}
