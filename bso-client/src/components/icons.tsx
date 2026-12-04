import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const TaxIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 3h8l5 5v13H6z" />
    <path d="M14 3v5h5" />
    <path d="M9.5 17.5l5-6" />
    <circle cx="9.7" cy="12" r="1" />
    <circle cx="14.3" cy="17" r="1" />
  </Icon>
);

export const AdvisoryIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 21h18" />
    <rect x="5" y="12" width="3.5" height="9" rx="0.8" />
    <rect x="10.3" y="7" width="3.5" height="14" rx="0.8" />
    <rect x="15.6" y="3" width="3.5" height="18" rx="0.8" />
  </Icon>
);

export const IslamicIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20 14.5A8.5 8.5 0 1 1 10.5 4a6.8 6.8 0 0 0 9.5 10.5z" />
    <path d="M17.5 3.5l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" />
  </Icon>
);

export const ComplianceIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3l7.5 3v5.5c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V6z" />
    <path d="M8.8 12l2.2 2.2 4.2-4.4" />
  </Icon>
);

export const CorporateIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 21h18" />
    <path d="M5 21V5l8-2v18" />
    <path d="M13 9h6v12" />
    <path d="M8 8h2M8 12h2M8 16h2M15.5 13h1M15.5 17h1" />
  </Icon>
);

export const GlobalIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c3.2 3.2 3.2 14.8 0 18M12 3c-3.2 3.2-3.2 14.8 0 18" />
  </Icon>
);

export const CalculatorIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M8.5 7.5h7" />
    <path
      d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"
      strokeWidth={2.2}
    />
  </Icon>
);

export const CalendarIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="4" y="5" width="16" height="16" rx="2" />
    <path d="M4 10h16M9 3v4M15 3v4" />
  </Icon>
);

export const MessageIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 5h16v11H10l-4 4v-4H4z" />
    <path d="M8 9.5h8M8 12.5h5" />
  </Icon>
);

export const PersonIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 20c.5-3.8 3.2-6 7-6s6.5 2.2 7 6" />
  </Icon>
);

export const ScaleIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 4v16M7.5 20h9M5 7h14" />
    <path d="M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" />
  </Icon>
);

export const ArrowIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

export const CheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Icon>
);

const categoryIcons: Record<string, (p: IconProps) => ReactNode> = {
  taxation: TaxIcon,
  "business-advisory": AdvisoryIcon,
  "islamic-finance": IslamicIcon,
  compliance: ComplianceIcon,
  "corporate-services": CorporateIcon,
  global: GlobalIcon,
};

export function CategoryIcon({ slug, ...props }: IconProps & { slug: string }) {
  const Component = categoryIcons[slug] ?? TaxIcon;
  return <>{Component(props)}</>;
}
