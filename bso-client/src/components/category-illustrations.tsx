import type { ReactNode, SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { title: string };

const NAVY = "#10243a";
const NAVY_DEEP = "#0b1b2c";
const TEAL = "var(--teal)";
const BRASS = "#b8893b";
const MINT = "var(--tint)";
const LINE = "#d9dfdc";
const GLOW = "var(--glow)";

function Frame({ title, children, ...props }: Props & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={title} {...props}>
      {children}
    </svg>
  );
}

function starPoints(cx: number, cy: number, outer: number, inner: number, n = 8) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / n - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

export function TaxationIllustration({ title, ...props }: Props) {
  return (
    <Frame title={title} {...props}>
      <rect width="480" height="320" rx="6" fill={MINT} />
      <rect x="110" y="36" width="190" height="248" rx="8" fill="#fff" stroke={LINE} />
      <rect x="130" y="58" width="80" height="10" rx="3" fill={NAVY} />
      {[86, 104, 122].map((y) => (
        <rect key={y} x="130" y={y} width="150" height="6" rx="3" fill={LINE} />
      ))}
      <circle cx="205" cy="200" r="50" fill={TEAL} />
      <circle cx="189" cy="184" r="9" fill="none" stroke="#fff" strokeWidth="5" />
      <circle cx="221" cy="216" r="9" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M225 177L185 223" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="322" y={246 - i * 16} width="86" height="14" fill="#9a7230" />
          <ellipse cx="365" cy={246 - i * 16} rx="43" ry="11" fill={BRASS} />
        </g>
      ))}
      <rect x="332" y="44" width="96" height="80" rx="8" fill={NAVY} />
      <rect x="332" y="44" width="96" height="20" rx="8" fill={TEAL} />
      {[0, 1, 2, 3].flatMap((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle
            key={`${r}${c}`}
            cx={346 + c * 22}
            cy={78 + r * 14}
            r="3"
            fill={r === 1 && c === 2 ? BRASS : "#fff"}
            opacity={r === 1 && c === 2 ? 1 : 0.55}
          />
        )),
      )}
    </Frame>
  );
}

export function AdvisoryIllustration({ title, ...props }: Props) {
  return (
    <Frame title={title} {...props}>
      <rect width="480" height="320" rx="6" fill={NAVY} />
      <rect x="50" y="44" width="260" height="232" rx="10" fill="#fff" />
      <rect x="74" y="66" width="90" height="10" rx="3" fill={NAVY} />
      <path d="M74 246h212" stroke={LINE} />
      {[
        [90, 40],
        [130, 68],
        [170, 56],
        [210, 100],
        [250, 132],
      ].map(([x, h]) => (
        <rect key={x} x={x} y={246 - h} width="26" height={h} rx="3" fill={TEAL} />
      ))}
      <polyline
        points="103,196 143,170 183,178 223,134 263,100"
        fill="none"
        stroke={BRASS}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="263" cy="100" r="6" fill="#fff" stroke={BRASS} strokeWidth="3.5" />
      <circle cx="390" cy="112" r="54" fill={TEAL} />
      <path d="M390 112V58A54 54 0 0 1 437 139Z" fill={BRASS} />
      <circle cx="390" cy="112" r="24" fill={NAVY} />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={340 + i * 34}
          y={250 - (i + 1) * 20}
          width="24"
          height={(i + 1) * 20}
          rx="3"
          fill={GLOW}
          opacity={0.45 + i * 0.2}
        />
      ))}
    </Frame>
  );
}

export function IslamicIllustration({ title, ...props }: Props) {
  return (
    <Frame title={title} {...props}>
      <rect width="480" height="320" rx="6" fill={NAVY} />
      {[60, 120, 360, 420].map((x) => (
        <polygon
          key={x}
          points={starPoints(x, 60, 16, 8)}
          fill="none"
          stroke={BRASS}
          strokeWidth="1.5"
          opacity="0.6"
        />
      ))}
      <path
        d="M150 300V150Q150 80 240 36Q330 80 330 150V300Z"
        fill={NAVY_DEEP}
        stroke={BRASS}
        strokeWidth="3"
      />
      <path
        d="M168 300V152Q168 92 240 58Q312 92 312 152V300Z"
        fill="none"
        stroke={BRASS}
        strokeWidth="1.2"
        opacity="0.55"
      />
      <circle cx="240" cy="150" r="46" fill={BRASS} />
      <circle cx="258" cy="140" r="40" fill={NAVY_DEEP} />
      <polygon points={starPoints(272, 118, 16, 7)} fill={BRASS} />
      <path d="M20 320V272Q20 242 52 242Q84 242 84 272V320Z" fill={TEAL} opacity="0.85" />
      <rect x="48" y="214" width="8" height="30" fill={TEAL} opacity="0.85" />
      <path d="M396 320V272Q396 242 428 242Q460 242 460 272V320Z" fill={TEAL} opacity="0.85" />
      <rect x="424" y="214" width="8" height="30" fill={TEAL} opacity="0.85" />
      <rect x="150" y="270" width="180" height="30" fill={BRASS} opacity="0.18" />
    </Frame>
  );
}

export function ComplianceIllustration({ title, ...props }: Props) {
  return (
    <Frame title={title} {...props}>
      <rect width="480" height="320" rx="6" fill={MINT} />
      <rect x="36" y="86" width="104" height="140" rx="8" fill="#fff" stroke={LINE} />
      {[110, 140, 170, 200].map((y, i) => (
        <g key={y}>
          <circle cx="56" cy={y} r="7" fill={i < 3 ? TEAL : LINE} />
          <rect x="72" y={y - 3} width="54" height="6" rx="3" fill={LINE} />
        </g>
      ))}
      <path
        d="M240 34L332 70V150C332 220 292 264 240 288C188 264 148 220 148 150V70Z"
        fill={NAVY}
      />
      <path
        d="M240 52L316 82V150C316 208 284 246 240 268C196 246 164 208 164 150V82Z"
        fill="none"
        stroke={GLOW}
        strokeWidth="1.5"
        opacity="0.4"
      />
      <polyline
        points="196,160 230,194 288,126"
        fill="none"
        stroke={GLOW}
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="412" cy="124" r="46" fill="#fff" stroke={LINE} />
      <path d="M412 124V94M412 124l20 12" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <circle cx="412" cy="124" r="5" fill={BRASS} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 12;
        return (
          <line
            key={i}
            x1={412 + 38 * Math.sin(a)}
            y1={124 - 38 * Math.cos(a)}
            x2={412 + 42 * Math.sin(a)}
            y2={124 - 42 * Math.cos(a)}
            stroke={LINE}
            strokeWidth="2"
          />
        );
      })}
    </Frame>
  );
}

export function CorporateIllustration({ title, ...props }: Props) {
  return (
    <Frame title={title} {...props}>
      <rect width="480" height="320" rx="6" fill={MINT} />
      <rect x="120" y="60" width="116" height="224" fill={NAVY} />
      {Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 3 }, (_, c) => (
          <rect
            key={`${r}${c}`}
            x={136 + c * 34}
            y={80 + r * 32}
            width="18"
            height="18"
            fill={GLOW}
            opacity={(r + c) % 4 === 0 ? 0.9 : 0.35}
          />
        )),
      )}
      <rect x="246" y="116" width="92" height="168" fill={TEAL} />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 2 }, (_, c) => (
          <rect
            key={`${r}${c}`}
            x={262 + c * 38}
            y={134 + r * 32}
            width="18"
            height="18"
            fill="#fff"
            opacity="0.5"
          />
        )),
      )}
      <rect x="90" y="284" width="300" height="6" rx="3" fill={NAVY} />
      <rect
        x="346"
        y="176"
        width="110"
        height="96"
        rx="6"
        fill="#fff"
        stroke={LINE}
        transform="rotate(5 401 224)"
      />
      <g transform="rotate(5 401 224)">
        <rect x="362" y="192" width="58" height="8" rx="3" fill={NAVY} />
        <rect x="362" y="210" width="78" height="5" rx="2.5" fill={LINE} />
        <rect x="362" y="222" width="64" height="5" rx="2.5" fill={LINE} />
        <circle cx="425" cy="254" r="13" fill={BRASS} />
        <circle cx="425" cy="254" r="7" fill="none" stroke="#fff" strokeWidth="2" />
      </g>
    </Frame>
  );
}

export function GlobalIllustration({ title, ...props }: Props) {
  return (
    <Frame title={title} {...props}>
      <defs>
        <clipPath id="global-globe">
          <circle cx="240" cy="160" r="112" />
        </clipPath>
      </defs>
      <rect width="480" height="320" rx="6" fill={NAVY} />
      <circle cx="240" cy="160" r="112" fill="#17324d" />
      <g clipPath="url(#global-globe)">
        <path
          d="M150 112q22-34 62-22q30 10 12 38q-16 28-52 22q-34-6-22-38z"
          fill={TEAL}
          opacity="0.85"
        />
        <path
          d="M252 170q34-16 62 6q18 28-6 56q-28 22-52-6q-16-28-4-56z"
          fill={TEAL}
          opacity="0.85"
        />
        <path d="M196 232q16-6 28 10q6 24-18 30q-24-6-10-40z" fill={TEAL} opacity="0.6" />
        <path d="M300 96q20-8 38 6q8 18-12 26q-22 2-26-16z" fill={TEAL} opacity="0.6" />
      </g>
      <g fill="none" stroke="#fff" opacity="0.22">
        <ellipse cx="240" cy="160" rx="112" ry="112" />
        <ellipse cx="240" cy="160" rx="56" ry="112" />
        <ellipse cx="240" cy="160" rx="112" ry="40" />
        <path d="M128 160h224M240 48v224" />
      </g>
      <path
        d="M104 214Q240 30 384 112"
        fill="none"
        stroke={BRASS}
        strokeWidth="3"
        strokeDasharray="2 9"
        strokeLinecap="round"
      />
      {[
        [104, 214],
        [384, 112],
        [250, 76],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="14" fill={BRASS} opacity="0.3" />
          <circle cx={x} cy={y} r="6" fill={BRASS} stroke="#fff" strokeWidth="2" />
        </g>
      ))}
    </Frame>
  );
}

const byCategory = {
  taxation: TaxationIllustration,
  "business-advisory": AdvisoryIllustration,
  "islamic-finance": IslamicIllustration,
  compliance: ComplianceIllustration,
  "corporate-services": CorporateIllustration,
  global: GlobalIllustration,
} as const;

export function CategoryIllustration({ slug, ...props }: Props & { slug: string }) {
  const Component = byCategory[slug as keyof typeof byCategory] ?? TaxationIllustration;
  return Component(props);
}
