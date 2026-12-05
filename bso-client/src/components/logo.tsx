import Image from "next/image";
import type { SVGProps } from "react";

/**
 * Full BSO Fintax logo (mark + wordmark + "Chartered Certified Accountants").
 * Size it by height only (e.g. `h-9 sm:h-11`): width follows the 1024:227 ratio automatically,
 * so it scales cleanly at every breakpoint without distortion.
 */
export function Logo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/bso-fintax-logo.png"
      alt="BSO Fintax, Chartered Certified Accountants"
      width={1024}
      height={227}
      priority={priority}
      sizes="(min-width: 1024px) 200px, 160px"
      className={`w-auto select-none ${className}`}
    />
  );
}

export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <rect width="48" height="48" rx="10" fill="var(--teal-deep)" />
      <rect x="10" y="26" width="8" height="12" rx="2" fill="#ffffff" opacity="0.55" />
      <rect x="20" y="19" width="8" height="19" rx="2" fill="#ffffff" />
      <rect x="30" y="10" width="8" height="28" rx="2" fill="#b8893b" />
      <rect x="8" y="40" width="32" height="2" rx="1" fill="#ffffff" opacity="0.35" />
    </svg>
  );
}
