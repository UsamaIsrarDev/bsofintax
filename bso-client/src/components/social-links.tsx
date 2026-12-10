import type { ReactNode, SVGProps } from "react";
import { site, socials } from "@/lib/site";

type GlyphProps = SVGProps<SVGSVGElement>;
type SocialId = (typeof socials)[number]["id"];

function Glyph({ children, ...props }: GlyphProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

const glyphs: Record<SocialId, (p: GlyphProps) => ReactNode> = {
  linkedin: (p) => (
    <Glyph {...p}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </Glyph>
  ),
  facebook: (p) => (
    <Glyph {...p}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </Glyph>
  ),
  x: (p) => (
    <Glyph {...p}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </Glyph>
  ),
  instagram: (p) => (
    <Glyph {...p}>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1.2" />
    </Glyph>
  ),
};

const tones = {
  // For the dark footer.
  dark: "border-white/25 text-white/80 hover:border-white hover:bg-white hover:text-teal-deep",
  // For light page sections.
  light: "border-line text-ink hover:border-teal-deep hover:bg-teal-deep hover:text-white",
};

export function SocialLinks({
  variant = "light",
  className = "",
}: {
  variant?: keyof typeof tones;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map((s) => (
        <li key={s.id}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on ${s.name}`}
            title={s.name}
            className={`inline-flex size-10 items-center justify-center rounded-sm border transition-colors ${tones[variant]}`}
          >
            {glyphs[s.id]({ className: "size-[18px]" })}
          </a>
        </li>
      ))}
    </ul>
  );
}
