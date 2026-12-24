"use client";

// 📖 Docs: obsidian/frontend/find-therapist.md → "Card designs (review)"
//
// The pieces every candidate card is built from, so all twelve carry the same
// points as mendify.in's own card, in the same order, and share one rhythm:
//
//   Identity  name · "Psychologist · 1 yr exp." · qualification and languages
//   Services  the focus areas, sliding (`motion.tsx`)
//   Footer    voice intro + View profile, then a hairline, then
//             "₹999 · 60 min" over "Next: today 10:00 am" + Book a session
//
// One padding (16 px phone, 20 px from lg), one gap (12 / 16 px). Layout
// switches at lg (769 px), where the grid goes to two columns.

import Image from "next/image";

import { expertsData } from "@/data/mocks/experts";
import { findTherapistData } from "@/data/mocks/find-therapist";
import type { Therapist, TherapistKind } from "@/data/mocks/therapists";

import { type ChipTone, PressLink, Services as SlidingServices, Voice as VoicePlayer, type VoiceTone } from "./motion";

export const L = expertsData.card;
export const C = findTherapistData.card;
export const EASE = "duration-[var(--duration-fast)] ease-entrance";

/** The kind's colour as a ground, with the text colour that reads on it. */
export const KIND_BG: Record<TherapistKind, string> = {
  psychologist: "bg-pink text-foreground",
  counsellor: "bg-blue text-inverse",
  psychiatrist: "bg-tomato text-inverse",
};

/** Cards in a 1 / 2 / 3 column grid (lg 769, xl 1025): the photo is never wider than this. */
const SIZES = "(min-width: 1025px) 33vw, (min-width: 769px) 50vw, 30vw";

export interface CardProps {
  therapist: Therapist;
}

export type Tone = "light" | "dark" | "glass";

/** The facts every design reads, split out of the data's display strings. */
export const facts = (t: Therapist) => {
  const [title] = t.role.split(" · ");
  const [qualification] = t.fact.split(" · ");
  const [price, length] = t.fee.split(" · ");
  return {
    title,
    /** "1 yr exp." */
    exp: `${t.years} ${C.years(t.years)} exp.`,
    /** "MSC Clinical Psychology · Malayalam, English" (languages when listed). */
    about: [qualification, t.languages.join(", ")].filter(Boolean).join(" · "),
    price,
    length,
  };
};

/** The therapist's photo, filling its (positioned) box. Decorative: the link around it names the person. */
export const Photo = ({ t, className = "" }: { t: Therapist; className?: string }) => (
  <Image
    src={t.src}
    alt=""
    fill
    sizes={SIZES}
    className={`object-cover object-[50%_22%] transition-transform ${EASE} group-hover:scale-[1.03] ${className}`}
  />
);

/** A photo that links to the profile (out of the tab order: the name is the same link). `className` sets its box. */
export const PhotoLink = ({ t, className = "" }: { t: Therapist; className?: string }) => (
  <a
    href={t.profileHref}
    aria-label={t.name}
    tabIndex={-1}
    className={`relative block shrink-0 overflow-hidden bg-surface ${className}`}
  >
    <Photo t={t} />
  </a>
);

/**
 * Name; "Psychologist · 1 yr exp." in the brand colour (the domain truncates,
 * the experience never does); qualification and languages, muted, one line.
 */
export const Identity = ({
  t,
  tone = "light",
  large = false,
  center = false,
  className = "",
}: {
  t: Therapist;
  tone?: Tone;
  large?: boolean;
  center?: boolean;
  className?: string;
}) => {
  const f = facts(t);
  const dark = tone === "dark";
  return (
    <div className={`min-w-0 ${center ? "lg:text-center" : ""} ${className}`}>
      <h3 className={`m-0 truncate font-sans font-semibold ${large ? "text-title-m lg:text-title-l" : "text-title-m"}`}>
        <a href={t.profileHref} className="focus-ring rounded-sm text-current no-underline">
          {t.name}
        </a>
      </h3>
      <p
        className={`m-0 mt-0.5 flex min-w-0 font-sans text-body-s font-medium ${center ? "lg:justify-center" : ""} ${dark ? "text-pink" : "text-tomato"}`}
      >
        <span className="truncate">{f.title}</span>
        <span className="shrink-0 whitespace-pre">{` · ${f.exp}`}</span>
      </p>
      <p className={`m-0 mt-0.5 truncate font-sans text-body-s ${dark ? "text-inverse/70" : "text-muted"}`}>{f.about}</p>
    </div>
  );
};

/** The focus areas, sliding. */
export const Services = ({
  t,
  tone = "light",
  reverse = false,
  className = "",
}: {
  t: Therapist;
  tone?: ChipTone;
  reverse?: boolean;
  className?: string;
}) => <SlidingServices items={t.focuses} label={C.helps} tone={tone} reverse={reverse} className={className} />;

/** The voice intro with moving bars. */
export const Voice = ({ t, tone = "light", className = "" }: { t: Therapist; tone?: VoiceTone; className?: string }) => (
  <VoicePlayer name={t.name} label={L.voice} playLabel={L.play} pauseLabel={L.pause} tone={tone} className={className} />
);

/** "₹999 · 60 min" over "Next: today 10:00 am". */
export const Price = ({ t, tone = "light", className = "" }: { t: Therapist; tone?: Tone; className?: string }) => {
  const f = facts(t);
  return (
    <div className={`min-w-0 font-sans ${className}`}>
      <p className="m-0 text-body-s font-semibold whitespace-nowrap lg:text-body-m">
        {f.price} <span className="font-normal opacity-70">· {f.length}</span>
      </p>
      <p className={`m-0 truncate text-body-s ${tone === "dark" ? "text-inverse/70" : "text-muted"}`}>
        {t.next ? `${L.next} ${t.next}` : L.noSlot}
      </p>
    </div>
  );
};

const BUTTON = `focus-ring inline-flex h-9 min-w-0 items-center justify-center gap-1.5 rounded-full border px-4 font-sans text-body-s font-semibold whitespace-nowrap no-underline transition-colors ${EASE} lg:h-10`;
const BOOK_TONE = {
  primary: "border-transparent bg-tomato text-inverse hover:bg-foreground",
  inverse: "border-transparent bg-background text-tomato hover:bg-pink hover:text-foreground",
  ink: "border-transparent bg-foreground text-inverse hover:bg-tomato",
} as const;
const PROFILE_TONE = {
  light: "border-line bg-background text-foreground hover:border-foreground",
  dark: "border-inverse/30 bg-transparent text-inverse hover:border-inverse",
  glass: "border-background/60 bg-background/70 text-foreground backdrop-blur-[16px] hover:bg-background",
} as const;

export type BookTone = keyof typeof BOOK_TONE;

/** View profile — an outline pill that dips when pressed. */
export const ViewProfile = ({ t, tone = "light", className = "" }: { t: Therapist; tone?: Tone; className?: string }) => (
  <PressLink href={t.profileHref} label={`${C.viewProfile}: ${t.name}`} className={`${BUTTON} ${PROFILE_TONE[tone]} ${className}`}>
    {C.viewProfile}
  </PressLink>
);

/** Book a session — the filled pill, with an arrow that nudges on hover. Nothing when there are no open times. */
export const Book = ({ t, tone = "primary", className = "" }: { t: Therapist; tone?: BookTone; className?: string }) =>
  t.next ? (
    <PressLink href={t.bookHref} label={`${L.book}: ${t.name}`} className={`group/book ${BUTTON} ${BOOK_TONE[tone]} ${className}`}>
      {L.book}
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        focusable="false"
        className={`size-4 shrink-0 transition-transform ${EASE} group-hover/book:translate-x-0.5`}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </PressLink>
  ) : null;

/**
 * The standard foot: voice intro and View profile side by side, a hairline,
 * then the price and next slot at the left and Book at the right.
 * `stack` (a narrow column from lg) puts each piece on its own row there.
 */
export const Footer = ({
  t,
  tone = "light",
  book = "primary",
  stack = false,
  rule = true,
  className = "",
}: {
  t: Therapist;
  tone?: Tone;
  book?: BookTone;
  stack?: boolean;
  rule?: boolean;
  className?: string;
}) => {
  const line = tone === "dark" ? "border-inverse/15" : tone === "glass" ? "border-foreground/10" : "border-line";
  return (
    <div className={`flex flex-col gap-2 lg:gap-3 ${className}`}>
      <div className={`grid grid-cols-2 gap-2 ${stack ? "lg:flex lg:flex-col" : ""}`}>
        <Voice t={t} tone={tone} />
        <ViewProfile t={t} tone={tone} />
      </div>
      <div
        className={`flex items-center justify-between gap-3 ${rule ? `border-t pt-2 lg:pt-3 ${line}` : ""} ${stack ? "lg:flex-col lg:items-stretch" : ""}`}
      >
        <Price t={t} tone={tone} />
        <Book t={t} tone={book} className={`shrink-0 ${stack ? "lg:w-full" : ""}`} />
      </div>
    </div>
  );
};
