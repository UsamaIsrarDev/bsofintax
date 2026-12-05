import {
  BRASS,
  Frame,
  INK,
  LINE,
  check,
  type Illustration,
  type Props,
} from "@/components/section-illustrations";

/** Illustrations for the contact page. Shares the frame and palette with section-illustrations.tsx. */

/** Headline scene: a letter, a phone conversation and an office location. */
export function ContactHeroIllustration(props: Props) {
  return (
    <Frame
      w={480}
      h={300}
      title="A letter, a phone showing a conversation and a map pin for the office"
      {...props}
    >
      {/* letter peeking out of the envelope */}
      <rect x="64" y="44" width="150" height="120" rx="5" fill="#ffffff" stroke={LINE} />
      <rect x="82" y="62" width="64" height="8" rx="3" fill={INK} />
      {[84, 98, 112].map((y) => (
        <rect key={y} x="82" y={y} width="112" height="6" rx="3" fill={LINE} />
      ))}
      <rect x="82" y="128" width="50" height="6" rx="3" fill="var(--teal)" opacity="0.7" />
      <rect x="40" y="110" width="198" height="140" rx="10" fill="var(--teal)" />
      <path d="M40 120a10 10 0 0 1 10-10h178a10 10 0 0 1 10 10l-99 70z" fill="var(--teal-deep)" />
      <circle cx="139" cy="196" r="13" fill={BRASS} />
      <path
        d={check(133, 196, 0.55)}
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* phone with a conversation */}
      <rect x="290" y="30" width="112" height="224" rx="18" fill={INK} />
      <rect x="300" y="46" width="92" height="192" rx="8" fill="#ffffff" />
      <circle cx="318" cy="64" r="8" fill="var(--teal)" />
      <rect x="332" y="60" width="44" height="7" rx="3.5" fill={LINE} />
      <rect x="308" y="84" width="62" height="26" rx="8" fill={LINE} />
      <rect x="320" y="124" width="64" height="26" rx="8" fill="var(--teal)" />
      <rect x="308" y="164" width="50" height="26" rx="8" fill={LINE} />
      <rect x="320" y="204" width="58" height="22" rx="8" fill="var(--teal)" opacity="0.7" />

      {/* office location */}
      <path
        d="M430 270c-20-24-30-38-30-52a30 30 0 0 1 60 0c0 14-10 28-30 52z"
        fill={BRASS}
        stroke="var(--tint)"
        strokeWidth="5"
      />
      <circle cx="430" cy="218" r="11" fill="var(--tint)" />
      <ellipse cx="430" cy="276" rx="26" ry="5" fill={INK} opacity="0.18" />
    </Frame>
  );
}

/** Step 1: a member of the team reads your message. */
function ReadMessage(props: Props) {
  return (
    <Frame w={240} h={150} title="An opened envelope with a message that has been read" {...props}>
      <rect x="76" y="30" width="88" height="70" rx="4" fill="#ffffff" stroke={LINE} />
      <rect x="88" y="42" width="40" height="6" rx="3" fill={INK} />
      <rect x="88" y="56" width="62" height="5" rx="2.5" fill={LINE} />
      <rect x="88" y="68" width="54" height="5" rx="2.5" fill={LINE} />
      <rect x="60" y="62" width="120" height="68" rx="8" fill="var(--teal)" />
      <path d="M60 70a8 8 0 0 1 8-8h104a8 8 0 0 1 8 8l-60 40z" fill="var(--teal-deep)" />
      <circle cx="178" cy="38" r="17" fill={BRASS} stroke="var(--tint)" strokeWidth="4" />
      <path
        d={check(170, 38, 0.65)}
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

/** Step 2: we call or email you back with a few questions. */
function CallBack(props: Props) {
  return (
    <Frame
      w={240}
      h={150}
      title="A phone call and an email coming back to you with a question"
      {...props}
    >
      <circle cx="78" cy="78" r="32" fill={INK} />
      <path
        d="M64 64c0 16 10 26 26 26"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M86 52a22 22 0 0 1 22 22M86 40a34 34 0 0 1 34 34"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect x="132" y="84" width="76" height="52" rx="6" fill="#ffffff" stroke={LINE} />
      <path
        d="M134 88l36 28 36-28"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="196" cy="42" r="19" fill={BRASS} stroke="var(--tint)" strokeWidth="4" />
      <text x="196" y="50" textAnchor="middle" fontFamily="Georgia, serif" fontSize="24" fill={INK}>
        ?
      </text>
    </Frame>
  );
}

/** Step 3: a suggested first step. */
function FirstStep(props: Props) {
  return (
    <Frame w={240} h={150} title="Steps leading up to a flag marking your first step" {...props}>
      <rect x="50" y="98" width="46" height="26" rx="3" fill="var(--teal)" opacity="0.5" />
      <rect x="96" y="78" width="46" height="46" rx="3" fill="var(--teal)" opacity="0.75" />
      <rect x="142" y="58" width="46" height="66" rx="3" fill="var(--teal)" />
      <path d="M174 58V24" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M176 24h28l-7 9 7 9h-28z" fill={BRASS} />
      <path
        d="M73 88c14-26 40-34 62-34"
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />
      <circle cx="73" cy="86" r="6" fill={INK} />
    </Frame>
  );
}

/** Same order as `nextSteps` in lib/content.ts. */
export const nextStepIllustrations: Illustration[] = [ReadMessage, CallBack, FirstStep];

/** Beside the "Before you get in touch" heading: a question and its answer. */
export function ContactFaqIllustration(props: Props) {
  return (
    <Frame w={240} h={150} title="A question and an answer in two speech bubbles" {...props}>
      <rect x="30" y="22" width="100" height="58" rx="10" fill="#ffffff" />
      <path d="M52 76l-8 20 26-20z" fill="#ffffff" />
      <text x="80" y="64" textAnchor="middle" fontFamily="Georgia, serif" fontSize="40" fill={INK}>
        Q
      </text>
      <rect x="110" y="72" width="100" height="58" rx="10" fill="var(--teal)" />
      <path d="M188 130l8 14-24-14z" fill="var(--teal)" />
      <text
        x="160"
        y="116"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="40"
        fill="#ffffff"
      >
        A
      </text>
      <circle cx="206" cy="36" r="13" fill={BRASS} />
      <path
        d={check(200, 36, 0.55)}
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}
