/**
 * Featured therapists: the first eight on mendify.in's home page, with each
 * one's facts from the directory (`therapists.ts`) and their own photo.
 * "Next:" is each card's next open slot. It is a fixed demo value for now:
 * swap `next` for the live booking slot when the booking API is wired in.
 */
import { findTherapist } from "./therapists";

const SITE = "https://www.mendify.in";
/** Each therapist's photo from mendify.in's home page, cut out onto white (320 × 320 WebP). */
const portrait = (slug: string) => `/assets/therapist-in-home/${slug}.webp`;
/** The first eight therapists on mendify.in's home page, in its order. */
const HOME_ROW = [
  "aleeda",
  "amala-mary",
  "tintu",
  "anjanasanthosh",
  "george",
  "krishna",
  "niveditha",
  "suneera-p-sulaiman",
];
/** Demo slot shown on every card until live availability is wired in. */
const NEXT_SLOT = "today 8:00 am";

export interface Expert {
  name: string;
  role: string;
  fact: string;
  focuses: string[];
  fee: string;
  /** The next open slot, as shown after "Next:"; `null` = no open times yet. */
  next: string | null;
  src: string;
  profileHref: string;
  bookHref: string;
}

/** A home card from the directory's entry: same facts, the white cutout, the demo slot. */
const homeCard = (slug: string): Expert => {
  const t = findTherapist(slug);
  if (!t)
    throw new Error(
      `Home expert "${slug}" is not in the directory (therapists.ts).`,
    );
  return {
    name: t.name,
    role: t.role,
    fact: t.fact,
    fee: t.fee,
    next: NEXT_SLOT,
    src: portrait(slug),
    focuses: t.focuses,
    profileHref: `${SITE}/therapists/${slug}`,
    bookHref: t.bookHref,
  };
};

export const expertsData = {
  title: "Real people, genuine care",
  browse: { label: "See all therapists", href: "/find-a-therapist" },
  /** Labels on the expert card (`experts/expert-card.tsx`, `experts/voice-line.tsx`). */
  card: {
    book: "Book a session",
    /** Phones: the two-up card's shorter booking link. */
    bookShort: "Book",
    profile: "Profile",
    experience: "Experience",
    session: "Session",
    next: "Next:",
    noSlot: "No open times yet",
    more: "more",
    practice: "years of practice",
    /** Phones: the years tag in the two-up card. */
    practiceShort: "years",
    worksWith: "Works with",
    voice: "Voice intro",
    play: "Play voice intro from",
    pause: "Pause voice intro from",
  },
  /** mendify.in's home-page row, in its order (fetched 2026-12-22); facts from the directory. */
  cards: HOME_ROW.map(homeCard),
};
