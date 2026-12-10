import {
  BRASS,
  Frame,
  INK,
  LINE,
  type Illustration,
  type Props,
} from "@/components/section-illustrations";

/**
 * Illustrations for the VAT calculator page (/tools/vat-calculator).
 * Shares the frame and palette with section-illustrations.tsx.
 */

const MUTED = "#4a625b";
const BRASS_BRIGHT = "#e0b565";

const caption = (x: number, label: string) => (
  <text x={x} y="140" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fill={MUTED}>
    {label}
  </text>
);

/** Headline scene: a receipt with the VAT line picked out, next to a calculator. */
export function VatHeroIllustration(props: Props) {
  const teeth = Array.from({ length: 10 }, () => "l-9.5 -10 l-9.5 10").join(" ");
  return (
    <Frame
      w={480}
      h={360}
      title="A receipt with the VAT line highlighted next to a calculator"
      {...props}
    >
      <path d={`M50 40h190v270 ${teeth}z`} fill="#ffffff" stroke={LINE} />
      <rect x="70" y="62" width="90" height="10" rx="3" fill={INK} />
      {[92, 112, 132].map((y) => (
        <g key={y}>
          <rect x="70" y={y} width="80" height="6" rx="3" fill={LINE} />
          <rect x="190" y={y} width="36" height="6" rx="3" fill={LINE} />
        </g>
      ))}
      <rect x="62" y="150" width="166" height="28" rx="5" fill="var(--teal)" opacity="0.16" />
      <text
        x="72"
        y="169"
        fontFamily="Arial, sans-serif"
        fontSize="12"
        fontWeight="bold"
        fill="var(--teal-deep)"
      >
        VAT 20%
      </text>
      <rect x="190" y="160" width="36" height="8" rx="4" fill="var(--teal)" />
      <path d="M70 200h156" stroke={INK} strokeWidth="1.5" />
      <rect x="70" y="214" width="50" height="9" rx="3" fill={INK} />
      <rect x="180" y="214" width="46" height="9" rx="3" fill={INK} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <rect
          key={i}
          x={74 + i * 12}
          y="252"
          width={i % 3 === 0 ? 5 : 3}
          height="36"
          fill={INK}
          opacity="0.8"
        />
      ))}
      <rect x="270" y="70" width="160" height="250" rx="16" fill={INK} />
      <rect x="286" y="86" width="128" height="52" rx="6" fill="var(--glow)" />
      <text x="404" y="124" textAnchor="end" fontFamily="Georgia, serif" fontSize="32" fill={INK}>
        20%
      </text>
      {[0, 1, 2, 3].flatMap((r) =>
        [0, 1, 2].map((c) => (
          <circle
            key={`${r}${c}`}
            cx={312 + c * 44}
            cy={172 + r * 40}
            r="14"
            fill={r === 3 && c === 2 ? BRASS : "#346057"}
          />
        )),
      )}
      <text
        x="400"
        y="297"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="17"
        fill={INK}
      >
        %
      </text>
      <circle cx="255" cy="312" r="28" fill={BRASS} stroke="var(--tint)" strokeWidth="5" />
      <text
        x="255"
        y="322"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="30"
        fill={INK}
      >
        £
      </text>
    </Frame>
  );
}

/* ---------------------------- The three rates ---------------------------- */

function StandardRate(props: Props) {
  return (
    <Frame w={240} h={150} title="A shopping bag with a 20% tag" {...props}>
      <path
        d="M96 56v-8a24 24 0 0 1 48 0v8"
        fill="none"
        stroke={BRASS}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M70 56h100l8 76H62z" fill="var(--teal)" />
      <rect x="92" y="78" width="56" height="6" rx="3" fill="#ffffff" opacity="0.6" />
      <rect x="102" y="92" width="36" height="6" rx="3" fill="#ffffff" opacity="0.4" />
      <circle cx="176" cy="48" r="26" fill={BRASS} stroke="var(--tint)" strokeWidth="4" />
      <text x="176" y="54" textAnchor="middle" fontFamily="Georgia, serif" fontSize="16" fill={INK}>
        20%
      </text>
    </Frame>
  );
}

function ReducedRate(props: Props) {
  return (
    <Frame w={240} h={150} title="A home with a flame and a 5% badge" {...props}>
      <rect x="62" y="70" width="76" height="60" fill="var(--teal)" />
      <path d="M54 74l46-40 46 40z" fill={BRASS} />
      <path d="M100 122c-12-6-14-18-6-32 1 8 6 9 8 3 8 8 10 20-2 29z" fill={BRASS_BRIGHT} />
      <rect x="116" y="84" width="14" height="14" fill="var(--glow)" />
      <circle cx="178" cy="50" r="24" fill={INK} stroke="var(--tint)" strokeWidth="4" />
      <text
        x="178"
        y="56"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="17"
        fill="#ffffff"
      >
        5%
      </text>
    </Frame>
  );
}

function ZeroRate(props: Props) {
  return (
    <Frame w={240} h={150} title="A basket of bread and fruit with a 0% badge" {...props}>
      <path d="M84 72a36 36 0 0 1 72 0" fill="none" stroke={INK} strokeWidth="4" />
      <rect x="76" y="46" width="48" height="26" rx="13" fill={BRASS_BRIGHT} />
      <path d="M90 50l6 10M104 48l6 12" stroke={BRASS} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="144" cy="58" r="15" fill="var(--teal)" />
      <path d="M144 44c2-8 8-10 12-9-1 6-5 10-12 9z" fill={BRASS} />
      <path d="M64 78h112l-12 52H76z" fill={BRASS} />
      <path d="M92 90l4 32M120 90v32M148 90l-4 32" stroke={INK} strokeWidth="1.5" opacity="0.4" />
      <rect x="58" y="72" width="124" height="10" rx="5" fill={INK} />
      <circle cx="192" cy="40" r="24" fill="var(--teal)" stroke="var(--tint)" strokeWidth="4" />
      <text
        x="192"
        y="46"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="17"
        fill="#ffffff"
      >
        0%
      </text>
    </Frame>
  );
}

/** Same order as `vatRates` in lib/content.ts. */
export const vatRateIllustrations: Illustration[] = [StandardRate, ReducedRate, ZeroRate];

/* ------------------------- How the calculation works ------------------------- */

const arrowRight = (x1: number, x2: number, y: number) => (
  <>
    <path d={`M${x1} ${y}h${x2 - x1 - 8}`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <path d={`M${x2 - 12} ${y - 8}l12 8-12 8z`} fill={INK} />
  </>
);

function AddingVat(props: Props) {
  return (
    <Frame
      w={240}
      h={150}
      title="A net amount multiplied by 1.2 to give the gross amount"
      {...props}
    >
      <rect x="30" y="70" width="34" height="50" rx="3" fill="var(--teal)" />
      {arrowRight(78, 146, 92)}
      <text x="112" y="76" textAnchor="middle" fontFamily="Georgia, serif" fontSize="17" fill={INK}>
        ×1.2
      </text>
      <rect x="164" y="70" width="34" height="50" rx="3" fill="var(--teal)" />
      <rect x="164" y="58" width="34" height="12" rx="3" fill={BRASS} />
      {caption(47, "Net")}
      {caption(181, "Gross")}
    </Frame>
  );
}

function RemovingVat(props: Props) {
  return (
    <Frame w={240} h={150} title="A gross amount divided by 1.2 to give the net amount" {...props}>
      <rect x="30" y="70" width="34" height="50" rx="3" fill="var(--teal)" />
      <rect x="30" y="58" width="34" height="12" rx="3" fill={BRASS} />
      {arrowRight(78, 146, 92)}
      <text x="112" y="76" textAnchor="middle" fontFamily="Georgia, serif" fontSize="17" fill={INK}>
        ÷1.2
      </text>
      <rect x="164" y="70" width="34" height="50" rx="3" fill="var(--teal)" />
      <rect
        x="164"
        y="34"
        width="34"
        height="12"
        rx="3"
        fill="none"
        stroke={BRASS}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      {caption(47, "Gross")}
      {caption(181, "Net")}
    </Frame>
  );
}

function VatAmount(props: Props) {
  return (
    <Frame w={240} h={150} title="Gross minus net equals the VAT amount" {...props}>
      <rect x="24" y="72" width="28" height="48" rx="3" fill="var(--teal)" />
      <rect x="24" y="60" width="28" height="12" rx="3" fill={BRASS} />
      <text x="68" y="98" textAnchor="middle" fontFamily="Georgia, serif" fontSize="30" fill={INK}>
        −
      </text>
      <rect x="84" y="72" width="28" height="48" rx="3" fill="var(--teal)" />
      <text x="128" y="98" textAnchor="middle" fontFamily="Georgia, serif" fontSize="30" fill={INK}>
        =
      </text>
      <circle cx="178" cy="94" r="26" fill={BRASS} />
      <text
        x="178"
        y="99"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="14"
        fontWeight="bold"
        fill={INK}
      >
        VAT
      </text>
      {caption(38, "Gross")}
      {caption(98, "Net")}
      {caption(178, "VAT")}
    </Frame>
  );
}

/** Same order as `vatFormulas` in lib/content.ts. */
export const vatFormulaIllustrations: Illustration[] = [AddingVat, RemovingVat, VatAmount];

/* ------------------------------ Common mistakes ------------------------------ */

export function VatMistakesIllustration(props: Props) {
  return (
    <Frame w={240} h={150} title="A receipt with a warning sign over a wrong VAT figure" {...props}>
      <rect x="40" y="24" width="96" height="106" rx="5" fill="#ffffff" stroke={LINE} />
      <rect x="54" y="38" width="44" height="7" rx="3" fill={INK} />
      {[58, 72, 86].map((y) => (
        <rect key={y} x="54" y={y} width="68" height="5" rx="2.5" fill={LINE} />
      ))}
      <rect x="54" y="102" width="68" height="7" rx="3.5" fill={BRASS} opacity="0.85" />
      <path
        d="M170 46l34 60h-68z"
        fill={BRASS}
        stroke="var(--tint)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="167.5" y="68" width="5" height="20" rx="2.5" fill={INK} />
      <circle cx="170" cy="97" r="3.2" fill={INK} />
    </Frame>
  );
}
