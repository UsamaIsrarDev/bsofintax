import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { title: string };

const buildings: [number, number, number, number][] = [
  [30, 170, 70, 180],
  [110, 220, 60, 130],
  [180, 130, 80, 220],
  [270, 200, 64, 150],
  [345, 150, 76, 200],
  [430, 235, 60, 115],
  [495, 190, 50, 160],
];

const bars: [number, number][] = [
  [70, 40],
  [150, 62],
  [230, 55],
  [310, 95],
  [390, 130],
];

export function HeroIllustration({ title, ...props }: Props) {
  return (
    <svg viewBox="0 0 560 440" role="img" aria-label={title} {...props}>
      <defs>
        <pattern id="hero-win" width="14" height="18" patternUnits="userSpaceOnUse">
          <rect x="4" y="5" width="6" height="8" fill="var(--glow)" opacity="0.28" />
        </pattern>
      </defs>
      <rect width="560" height="440" rx="6" fill="#10243a" />
      <circle cx="470" cy="92" r="40" fill="#b8893b" />
      <circle cx="470" cy="92" r="31" fill="none" stroke="#10243a" strokeWidth="2" />
      <text
        x="470"
        y="105"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="38"
        fill="#10243a"
      >
        £
      </text>
      {buildings.map(([x, y, w, h]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={h} fill="#17324d" />
          <rect x={x} y={y} width={w} height={h} fill="url(#hero-win)" />
        </g>
      ))}
      <rect y="350" width="560" height="90" fill="#0b1b2c" />
      {bars.map(([x, h]) => (
        <rect key={x} x={x} y={420 - h} width="44" height={h} rx="4" fill="var(--teal)" />
      ))}
      <polyline
        points="92,365 172,343 252,350 332,312 412,276 486,226"
        fill="none"
        stroke="#b8893b"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {(
        [
          [92, 365],
          [172, 343],
          [252, 350],
          [332, 312],
          [412, 276],
        ] as const
      ).map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="5.5" fill="#10243a" stroke="#b8893b" strokeWidth="3" />
      ))}
      <path d="M476 224l14-2-5 13z" fill="#b8893b" />
    </svg>
  );
}

export function LedgerIllustration({ title, ...props }: Props) {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label={title} {...props}>
      <rect width="480" height="360" rx="6" fill="var(--tint)" />
      <rect
        x="92"
        y="46"
        width="236"
        height="276"
        rx="6"
        fill="#ffffff"
        stroke="#d9dfdc"
        transform="rotate(-6 210 184)"
      />
      <rect x="130" y="38" width="236" height="284" rx="6" fill="#ffffff" stroke="#d9dfdc" />
      <rect x="150" y="62" width="90" height="10" rx="3" fill="#10243a" />
      {[96, 118, 140].map((y) => (
        <g key={y}>
          <rect x="150" y={y} width="120" height="6" rx="3" fill="#d9dfdc" />
          <rect x="300" y={y} width="48" height="6" rx="3" fill="var(--teal)" opacity="0.7" />
        </g>
      ))}
      <path d="M150 262V176" stroke="#d9dfdc" />
      <rect x="156" y="226" width="26" height="36" rx="3" fill="var(--teal)" opacity="0.5" />
      <rect x="190" y="204" width="26" height="58" rx="3" fill="var(--teal)" opacity="0.75" />
      <rect x="224" y="188" width="26" height="74" rx="3" fill="var(--teal)" />
      <rect x="258" y="212" width="26" height="50" rx="3" fill="#b8893b" />
      <path d="M150 262h196" stroke="#10243a" strokeWidth="1.5" />
      <rect x="150" y="284" width="196" height="6" rx="3" fill="#d9dfdc" />
      <rect x="326" y="168" width="112" height="152" rx="12" fill="#10243a" />
      <rect x="340" y="182" width="84" height="30" rx="5" fill="var(--glow)" />
      <rect x="388" y="192" width="26" height="6" rx="3" fill="#10243a" />
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => (
          <circle
            key={`${r}${c}`}
            cx={352 + c * 28}
            cy={236 + r * 24}
            r="7"
            fill={c === 2 && r === 2 ? "#b8893b" : "#2a4a66"}
          />
        )),
      )}
      <g transform="rotate(38 90 300)">
        <rect x="40" y="290" width="110" height="12" rx="6" fill="#b8893b" />
        <path d="M150 290l16 6-16 6z" fill="#10243a" />
      </g>
    </svg>
  );
}

export function GeometricPattern({ id, ...props }: SVGProps<SVGSVGElement> & { id: string }) {
  return (
    <svg aria-hidden="true" {...props}>
      <defs>
        <pattern id={id} width="80" height="80" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="16" y="16" width="48" height="48" />
            <rect x="16" y="16" width="48" height="48" transform="rotate(45 40 40)" />
            <circle cx="40" cy="40" r="9" />
            <path d="M0 0l16 16M80 0L64 16M0 80l16-16M80 80L64 64" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
