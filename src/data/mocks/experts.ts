/**
 * Featured therapists. The eight cards are the first row on mendify.in
 * (the phone grid stops at eight). Facts are that page's own lines.
 * "Next:" is each card's next open slot. It is a fixed demo value for now:
 * swap `next` for the live booking slot when the booking API is wired in.
 */
const SITE = "https://www.mendify.in";
/** One cutout for every card until each clinician has their own. */
const PORTRAIT = "/assets/experts/portrait.png";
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

const person = (
  slug: string,
  name: string,
  role: string,
  fact: string,
  fee: string,
  focuses: string[],
): Expert => ({
  name,
  role,
  fact,
  fee,
  next: NEXT_SLOT,
  src: PORTRAIT,
  focuses,
  profileHref: `${SITE}/therapists/${slug}`,
  /* The local booking flow (every home expert is in the directory too). */
  bookHref: `/therapists/${slug}/book`,
});

export const expertsData = {
  title: "Real people, genuine care",
  browse: { label: "See all therapists", href: "/find-a-therapist" },
  /** Labels on the expert card (`experts/expert-card.tsx`, `experts/voice-line.tsx`). */
  card: {
    book: "Book a session",
    profile: "Profile",
    experience: "Experience",
    session: "Session",
    next: "Next:",
    noSlot: "No open times yet",
    more: "more",
    practice: "years of practice",
    worksWith: "Works with",
    voice: "Voice intro",
    play: "Play voice intro from",
    pause: "Pause voice intro from",
  },
  cards: [
    person("rakhi", "Rakhi R", "Psychologist · 14 yrs exp.", "MA Applied Psychology · Malayalam, English", "₹1,800 · 60 min", ["Anxiety", "Depression", "Relationships", "Stress & Burnout", "Grief & Loss", "Family issues", "Work stress", "Sleep concerns", "CBT", "Mindfulness"]),
    person("selvaraj", "Dr. Selvaraj S", "Counselling Psychologist · 13 yrs exp.", "Post doctoral fellowship in Psychology (PDF), Ph.D in Psychology · English, Malayalam", "₹2,000 · 60 min", ["Anxiety", "Depression", "Relationships", "Stress & Burnout", "Trauma", "Grief & Loss", "Self-esteem", "Family issues", "Work stress", "Life transitions", "Sleep concerns", "CBT"]),
    person("fathimasahla", "Fathima Sahla", "Psychologist · 3 yrs exp.", "Msc. Applied Psychology · Malayalam, English", "₹999 · 60 min", ["Anxiety", "Depression", "Stress & Burnout", "Trauma", "Self-esteem", "Family issues", "Mindfulness"]),
    person("george", "George Edwin", "Psychologist · 5 yrs exp.", "MSC Applied Psychology", "₹1,200 · 60 min", ["Anxiety", "Depression", "Stress & Burnout", "Grief & Loss", "Self-esteem", "Work stress", "Sleep concerns", "Mindfulness", "Young adults"]),
    person("hamna", "Hamna", "Psychologist · 2 yrs exp.", "MPhil in Clinical Psychology · Malayalam, English", "₹999 · 60 min", ["Anxiety", "Stress & Burnout", "Self-esteem", "CBT", "Mindfulness"]),
    person("haritha", "Haritha Vinay", "Counsellor · 5 yrs exp.", "MSC Clinical Psychology", "₹1,800 · 60 min", ["Anxiety", "Depression", "Relationships", "Stress & Burnout", "Trauma", "Grief & Loss", "Self-esteem", "Family issues", "Work stress", "Life transitions", "Sleep concerns", "CBT"]),
    person("kessiya", "Kessiya Biju", "Counsellor · 3 yrs exp.", "MPhil Psychiatric Social Work", "₹999 · 60 min", ["Anxiety", "Depression", "Relationships", "Stress & Burnout", "Trauma", "Grief & Loss", "Self-esteem", "Family issues", "Work stress", "Life transitions", "Sleep concerns", "CBT"]),
    person("mufeeda-mp", "Mufeeda", "Psychologist · 3 yrs exp.", "MSC Psychology · Malayalam, English", "₹999 · 60 min", ["Anxiety", "Depression", "Relationships", "Stress & Burnout", "Trauma", "Self-esteem", "Family issues", "Work stress", "Life transitions"]),
  ],
};
