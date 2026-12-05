import type { ComponentType, ReactNode, SVGProps } from "react";

/**
 * Illustrations for the home page sections "Why BSO Fintax" and "How we work".
 * Same palette as illustrations.tsx: ink and brass are fixed, teal / tint / glow follow the
 * visitor's chosen site colour through CSS variables.
 */

export type Props = SVGProps<SVGSVGElement>;
export type Illustration = ComponentType<Props>;

export const INK = "#10243a";
export const BRASS = "#b8893b";
export const LINE = "#d9dfdc";
export const SLATE = "#17324d";

export function Frame({
  w,
  h,
  title,
  children,
  ...props
}: Props & { w: number; h: number; title: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} {...props}>
      <rect width={w} height={h} rx="6" fill="var(--tint)" />
      {children}
    </svg>
  );
}

export const check = (x: number, y: number, s = 1) =>
  `M${x} ${y}l${6 * s} ${6 * s} ${11 * s}-${12 * s}`;

/* ------------------------------------------------------------------ */
/* Why BSO Fintax                                                      */
/* ------------------------------------------------------------------ */

/** Large scene beside the section heading: client and accountant at a shared dashboard. */
export function WhyIllustration(props: Props) {
  return (
    <Frame
      w={480}
      h={360}
      title="An accountant and a client reviewing a shared dashboard together"
      {...props}
    >
      <rect x="40" y="36" width="400" height="170" rx="10" fill="#ffffff" stroke={LINE} />
      <path d="M40 64V46a10 10 0 0 1 10-10h380a10 10 0 0 1 10 10v18z" fill={INK} />
      {[58, 74, 90].map((cx) => (
        <circle key={cx} cx={cx} cy="50" r="4" fill={cx === 58 ? BRASS : "#2a4a66"} />
      ))}
      <path d="M64 186h160" stroke={INK} strokeWidth="1.5" />
      {(
        [
          [68, 40, 0.5],
          [104, 64, 0.75],
          [140, 52, 0.6],
          [176, 92, 1],
        ] as const
      ).map(([x, h, o]) => (
        <rect
          key={x}
          x={x}
          y={186 - h}
          width="28"
          height={h}
          rx="3"
          fill="var(--teal)"
          opacity={o}
        />
      ))}
      <polyline
        points="82,128 118,104 154,114 190,80"
        fill="none"
        stroke={BRASS}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[96, 126, 156].map((y, i) => (
        <g key={y}>
          <circle cx="268" cy={y} r="10" fill="var(--teal)" />
          <path
            d={check(263, y, 0.75)}
            transform="translate(0 0)"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="290" y={y - 8} width={[120, 100, 112][i]} height="7" rx="3.5" fill={LINE} />
          <rect
            x="290"
            y={y + 3}
            width={[70, 80, 58][i]}
            height="5"
            rx="2.5"
            fill={LINE}
            opacity="0.6"
          />
        </g>
      ))}
      <rect x="40" y="312" width="400" height="12" rx="6" fill={INK} />
      <path d="M146 312c0-34 18-50 44-50s44 16 44 50z" fill="var(--teal)" />
      <circle cx="190" cy="238" r="22" fill={INK} />
      <rect x="196" y="282" width="16" height="10" rx="2" fill={BRASS} />
      <path d="M262 312c0-30 16-44 38-44s38 14 38 44z" fill={BRASS} />
      <circle cx="300" cy="248" r="19" fill={INK} />
      <circle cx="408" cy="236" r="26" fill={BRASS} />
      <circle cx="408" cy="236" r="20" fill="none" stroke={INK} strokeWidth="2" />
      <text
        x="408"
        y="246"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="28"
        fill={INK}
      >
        £
      </text>
    </Frame>
  );
}

/** A named accountant who answers when you call. */
function NamedAccountantSpot(props: Props) {
  return (
    <Frame w={240} h={150} title="An accountant with a name tag, talking to you" {...props}>
      <rect x="30" y="112" width="180" height="8" rx="4" fill={INK} />
      <path d="M62 112c0-26 12-38 32-38s32 12 32 38z" fill="var(--teal)" />
      <circle cx="94" cy="56" r="16" fill={INK} />
      <rect x="104" y="90" width="14" height="8" rx="2" fill={BRASS} />
      <rect x="128" y="22" width="86" height="46" rx="9" fill="#ffffff" />
      <path d="M140 66l-4 14 18-14z" fill="#ffffff" />
      <rect x="140" y="34" width="60" height="5" rx="2.5" fill={LINE} />
      <rect x="140" y="46" width="42" height="5" rx="2.5" fill="var(--teal)" opacity="0.7" />
    </Frame>
  );
}

/** Scope and price agreed before work starts. */
function FixedFeesSpot(props: Props) {
  return (
    <Frame w={240} h={150} title="An invoice with an agreed fixed price" {...props}>
      <rect x="70" y="18" width="100" height="114" rx="6" fill="#ffffff" stroke={LINE} />
      <rect x="84" y="32" width="40" height="8" rx="3" fill={INK} />
      <rect x="84" y="54" width="72" height="5" rx="2.5" fill={LINE} />
      <rect x="84" y="68" width="58" height="5" rx="2.5" fill={LINE} />
      <rect x="84" y="82" width="66" height="5" rx="2.5" fill={LINE} />
      <path d="M84 100h72" stroke={INK} strokeWidth="1.5" />
      <rect x="84" y="110" width="30" height="8" rx="3" fill="var(--teal)" opacity="0.8" />
      <circle cx="142" cy="114" r="12" fill={BRASS} />
      <text
        x="142"
        y="119"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="15"
        fill={INK}
      >
        £
      </text>
      <circle cx="170" cy="36" r="18" fill="var(--teal)" />
      <path
        d={check(161, 36, 0.85)}
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

/** Jargon in, plain English out. */
function PlainEnglishSpot(props: Props) {
  return (
    <Frame w={240} h={150} title="A jargon-filled message turned into a clear answer" {...props}>
      <rect x="24" y="22" width="96" height="54" rx="9" fill="#ffffff" />
      <path d="M40 74l-6 16 22-16z" fill="#ffffff" />
      <path
        d="M36 48l8-9 8 18 8-18 8 18 8-18 8 18 8-18"
        fill="none"
        stroke="#9aa7b0"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="122" y="76" width="96" height="54" rx="9" fill="var(--teal)" />
      <path d="M198 130l8 12-22-12z" fill="var(--teal)" />
      <rect x="136" y="90" width="66" height="6" rx="3" fill="#ffffff" />
      <rect x="136" y="104" width="44" height="6" rx="3" fill="#ffffff" opacity="0.7" />
      <circle cx="214" cy="76" r="13" fill={BRASS} />
      <path
        d={check(208, 76, 0.55)}
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

/** Every filing and payment date is on a calendar someone watches. */
function DeadlinesSpot(props: Props) {
  return (
    <Frame w={240} h={150} title="A calendar with a deadline marked and a clock" {...props}>
      <rect x="50" y="22" width="120" height="108" rx="6" fill="#ffffff" stroke={LINE} />
      <path d="M50 46V28a6 6 0 0 1 6-6h108a6 6 0 0 1 6 6v18z" fill="var(--teal)" />
      <rect x="76" y="14" width="6" height="16" rx="3" fill={INK} />
      <rect x="138" y="14" width="6" height="16" rx="3" fill={INK} />
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2, 3].map((c) => {
          const hot = c === 2 && r === 1;
          const soft = c === 1 && r === 0;
          return (
            <rect
              key={`${r}${c}`}
              x={62 + c * 26}
              y={58 + r * 22}
              width="16"
              height="12"
              rx="3"
              fill={hot ? BRASS : soft ? "var(--teal)" : LINE}
              opacity={soft ? 0.6 : 1}
            />
          );
        }),
      )}
      <circle cx="172" cy="112" r="21" fill={INK} stroke="var(--tint)" strokeWidth="4" />
      <path
        d="M172 99v13l9 5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

/** Cloud accounting with secure sharing. */
function ToolsSpot(props: Props) {
  return (
    <Frame
      w={240}
      h={150}
      title="A laptop showing a chart, a cloud and a security shield"
      {...props}
    >
      <rect x="40" y="38" width="120" height="70" rx="6" fill={INK} />
      <rect x="48" y="46" width="104" height="54" rx="3" fill={SLATE} />
      {(
        [
          [58, 16],
          [76, 26],
          [94, 20],
          [112, 36],
        ] as const
      ).map(([x, h]) => (
        <rect key={x} x={x} y={94 - h} width="12" height={h} rx="2" fill="var(--teal)" />
      ))}
      <path d="M26 108h148l-10 12H36z" fill="#2a4a66" />
      <g fill="#ffffff">
        <circle cx="162" cy="38" r="10" />
        <circle cx="176" cy="32" r="13" />
        <circle cx="192" cy="40" r="9" />
        <rect x="152" y="38" width="48" height="10" rx="5" />
      </g>
      <path d="M186 80l22 8v18c0 14-10 24-22 28-12-4-22-14-22-28V88z" fill="var(--teal)" />
      <path
        d={check(177, 106, 0.75)}
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

/** Property, construction, overseas founders and Islamic finance. */
function SpecialistSpot(props: Props) {
  return (
    <Frame w={240} h={150} title="A house, an office building and a globe" {...props}>
      <rect y="118" width="240" height="32" fill={LINE} opacity="0.55" />
      <rect x="28" y="76" width="56" height="42" fill="var(--teal)" />
      <path d="M22 78l34-30 34 30z" fill={BRASS} />
      <rect x="50" y="96" width="12" height="22" fill={INK} />
      <rect x="68" y="88" width="10" height="10" fill="var(--glow)" />
      <rect x="92" y="30" width="46" height="88" fill={INK} />
      {[0, 1, 2, 3].flatMap((r) =>
        [0, 1].map((c) => (
          <rect
            key={`${r}${c}`}
            x={100 + c * 20}
            y={40 + r * 19}
            width="10"
            height="8"
            fill="var(--glow)"
            opacity="0.75"
          />
        )),
      )}
      <circle cx="188" cy="76" r="28" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <ellipse cx="188" cy="76" rx="12" ry="28" fill="none" stroke={INK} strokeWidth="1.5" />
      <path d="M160 76h56M165 60h46M165 92h46" stroke={INK} strokeWidth="1.5" fill="none" />
      <circle cx="188" cy="76" r="4" fill={BRASS} />
    </Frame>
  );
}

/** Same order as `whyUs` in lib/content.ts. */
export const whyIllustrations: Illustration[] = [
  NamedAccountantSpot,
  FixedFeesSpot,
  PlainEnglishSpot,
  DeadlinesSpot,
  ToolsSpot,
  SpecialistSpot,
];

/* ------------------------------------------------------------------ */
/* How we work                                                         */
/* ------------------------------------------------------------------ */

/** Step 1: a call, then a look at your records. */
function ReviewStep(props: Props) {
  return (
    <Frame w={280} h={180} title="A magnifying glass over your financial records" {...props}>
      <rect
        x="56"
        y="26"
        width="100"
        height="126"
        rx="5"
        fill="#ffffff"
        stroke={LINE}
        transform="rotate(-6 106 89)"
      />
      <rect x="80" y="22" width="100" height="126" rx="5" fill="#ffffff" stroke={LINE} />
      <rect x="94" y="38" width="50" height="7" rx="3" fill={INK} />
      {[58, 72, 86].map((y) => (
        <rect key={y} x="94" y={y} width="72" height="5" rx="2.5" fill={LINE} />
      ))}
      <rect x="94" y="100" width="40" height="5" rx="2.5" fill={LINE} />
      <circle
        cx="172"
        cy="108"
        r="28"
        fill="#ffffff"
        fillOpacity="0.55"
        stroke={BRASS}
        strokeWidth="6"
      />
      <rect x="156" y="100" width="30" height="6" rx="3" fill="var(--teal)" />
      <rect x="156" y="112" width="20" height="5" rx="2.5" fill="var(--teal)" opacity="0.5" />
      <path d="M193 130l26 26" stroke={BRASS} strokeWidth="9" strokeLinecap="round" />
      <circle cx="44" cy="44" r="20" fill="var(--teal)" />
      {[35, 44, 53].map((cx) => (
        <circle key={cx} cx={cx} cy="44" r="2.8" fill="#ffffff" />
      ))}
    </Frame>
  );
}

/** Step 2: a fixed scope, a price and the deadlines. */
function PlanStep(props: Props) {
  return (
    <Frame w={280} h={180} title="A checklist with a price tag and a deadline flag" {...props}>
      <rect x="70" y="22" width="120" height="144" rx="8" fill="#ffffff" stroke={LINE} />
      <rect x="108" y="14" width="44" height="16" rx="5" fill={INK} />
      {[50, 84, 118].map((y, i) => (
        <g key={y}>
          {i < 2 ? (
            <>
              <rect x="86" y={y} width="18" height="18" rx="4" fill="var(--teal)" />
              <path
                d={check(90, y + 9, 0.6)}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          ) : (
            <rect
              x="87"
              y={y + 1}
              width="16"
              height="16"
              rx="4"
              fill="none"
              stroke={BRASS}
              strokeWidth="2.5"
            />
          )}
          <rect x="114" y={y + 2} width="60" height="6" rx="3" fill={LINE} />
          <rect x="114" y={y + 12} width="40" height="5" rx="2.5" fill={LINE} opacity="0.6" />
        </g>
      ))}
      <path d="M198 108h44l20 18-20 18h-44z" fill={BRASS} />
      <circle cx="210" cy="126" r="3.5" fill="var(--tint)" />
      <text
        x="231"
        y="133"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="20"
        fill="#ffffff"
      >
        £
      </text>
      <path d="M38 52v62" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M40 52h26l-7 9 7 9H40z" fill="var(--teal)" />
    </Frame>
  );
}

/** Step 3: ongoing support that keeps improving. */
function RunningStep(props: Props) {
  return (
    <Frame w={280} h={180} title="A cycle of ongoing support around a rising chart" {...props}>
      <circle cx="140" cy="90" r="40" fill="#ffffff" stroke={LINE} />
      <path d="M116 118h48" stroke={INK} strokeWidth="1.5" />
      <rect x="120" y="102" width="10" height="16" rx="2" fill="var(--teal)" opacity="0.5" />
      <rect x="135" y="90" width="10" height="28" rx="2" fill="var(--teal)" opacity="0.75" />
      <rect x="150" y="74" width="10" height="44" rx="2" fill="var(--teal)" />
      <g fill="none" strokeWidth="5" strokeLinecap="round">
        <path d="M140 26A64 64 0 0 1 195 58" stroke="var(--teal)" />
        <g transform="rotate(180 140 90)">
          <path d="M140 26A64 64 0 0 1 195 58" stroke={BRASS} />
        </g>
      </g>
      <path d="M199 66L188 62L201 54z" fill="var(--teal)" />
      <g transform="rotate(180 140 90)">
        <path d="M199 66L188 62L201 54z" fill={BRASS} />
      </g>
      <circle cx="52" cy="128" r="12" fill={INK} />
      <path d="M32 166c0-16 9-24 20-24s20 8 20 24z" fill="var(--teal)" />
      <circle cx="226" cy="140" r="17" fill="var(--teal)" />
      <path
        d={check(217, 140, 0.8)}
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

/** Same order as `steps` in app/page.tsx. */
export const howWeWorkIllustrations: Illustration[] = [ReviewStep, PlanStep, RunningStep];

/* ------------------------------------------------------------------ */
/* About page: What we value                                           */
/* ------------------------------------------------------------------ */

/** Value 1: no glossary needed, the advice is clear on its own. */
function PlainEnglishValue(props: Props) {
  return (
    <Frame w={240} h={150} title="A glossary crossed out next to a clearly written page" {...props}>
      <rect x="26" y="44" width="64" height="80" rx="4" fill="#2a4a66" />
      <rect x="26" y="44" width="10" height="80" rx="4" fill={INK} />
      <rect x="46" y="62" width="34" height="8" rx="3" fill={BRASS} />
      <rect x="46" y="78" width="26" height="5" rx="2.5" fill="#ffffff" opacity="0.4" />
      <circle cx="90" cy="50" r="15" fill="#ffffff" stroke={BRASS} strokeWidth="3.5" />
      <path d="M80 60L100 40" stroke={BRASS} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="112" y="28" width="100" height="104" rx="6" fill="#ffffff" stroke={LINE} />
      <text x="126" y="64" fontFamily="Georgia, serif" fontSize="30" fill={INK}>
        Aa
      </text>
      {[80, 94, 108].map((y, i) => (
        <rect key={y} x="126" y={y} width={[72, 60, 44][i]} height="6" rx="3" fill={LINE} />
      ))}
      <circle cx="204" cy="34" r="13" fill="var(--teal)" />
      <path
        d={check(197, 34, 0.6)}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

/** Value 2: one person, with a name and a direct line. */
function NamedAccountantValue(props: Props) {
  return (
    <Frame w={240} h={150} title="A personal contact card and a phone call" {...props}>
      <rect x="40" y="34" width="136" height="82" rx="8" fill="#ffffff" stroke={LINE} />
      <path d="M40 104h136v4a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z" fill={BRASS} />
      <circle cx="74" cy="64" r="19" fill="var(--teal)" />
      <circle cx="74" cy="59" r="7" fill="#ffffff" />
      <path d="M61 75c0-8 6-12 13-12s13 4 13 12z" fill="#ffffff" />
      <rect x="104" y="52" width="58" height="7" rx="3.5" fill={INK} />
      <rect x="104" y="68" width="42" height="5" rx="2.5" fill={LINE} />
      <rect x="104" y="80" width="50" height="5" rx="2.5" fill={LINE} />
      <circle cx="186" cy="42" r="24" fill="var(--teal)" stroke="var(--tint)" strokeWidth="4" />
      <path
        d="M175 33c0 14 9 23 23 23"
        fill="none"
        stroke="#ffffff"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M190 30a10 10 0 0 1 8 8"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.8"
      />
    </Frame>
  );
}

/** Value 3: balanced, honest advice. */
function PrincipledValue(props: Props) {
  return (
    <Frame w={240} h={150} title="Balanced scales weighing a coin against a document" {...props}>
      <rect x="116" y="34" width="8" height="84" rx="3" fill={INK} />
      <rect x="82" y="114" width="76" height="10" rx="5" fill={INK} />
      <rect x="48" y="38" width="144" height="7" rx="3.5" fill={BRASS} />
      <circle cx="120" cy="36" r="9" fill={BRASS} stroke={INK} strokeWidth="2" />
      <path
        d="M62 45L38 94M62 45L86 94M178 45L154 94M178 45L202 94"
        stroke={INK}
        strokeWidth="1.5"
      />
      <path d="M32 94h60a30 30 0 0 1-60 0z" fill="var(--teal)" />
      <path d="M148 94h60a30 30 0 0 1-60 0z" fill="var(--teal)" />
      <circle cx="62" cy="80" r="12" fill={BRASS} />
      <text x="62" y="85" textAnchor="middle" fontFamily="Georgia, serif" fontSize="15" fill={INK}>
        £
      </text>
      <rect x="168" y="66" width="22" height="28" rx="3" fill="#ffffff" />
      <rect x="173" y="72" width="12" height="3" rx="1.5" fill={LINE} />
      <rect x="173" y="79" width="12" height="3" rx="1.5" fill={LINE} />
      <path
        d={check(174, 88, 0.4)}
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

/** Same order as `aboutValues` in lib/content.ts. */
export const valueIllustrations: Illustration[] = [
  PlainEnglishValue,
  NamedAccountantValue,
  PrincipledValue,
];
