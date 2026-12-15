/**
 * Featured therapists. The eight cards are the first row on mendify.in
 * (the phone grid stops at eight). Facts are that page's own lines.
 * "Next:" times are live slots, so they are not copied.
 */
const SITE = "https://www.mendify.in";
/** One cutout for every card until each clinician has their own. */
const PORTRAIT = "/assets/experts/portrait.png";

export interface Expert {
  name: string;
  role: string;
  fact: string;
  focuses: string[];
  fee: string;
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
  src: PORTRAIT,
  focuses,
  profileHref: `${SITE}/therapists/${slug}`,
  bookHref: `${SITE}/therapists/${slug}/book`,
});

export const expertsData = {
  title: "Real people, genuine care",
  browse: { label: "See all therapists", href: `${SITE}/find-a-therapist` },
  /** Labels on the expert card (`experts/expert-card.tsx`, `experts/voice-line.tsx`). */
  card: {
    book: "Book a session",
    profile: "Profile",
    experience: "Experience",
    session: "Session",
    more: "more",
    practice: "years of practice",
    /** The same, short, on the compact phone card. */
    practiceShort: "yrs",
    /** The Book button on the compact phone card. */
    bookShort: "Book",
    /** Screen-reader name for the phone card's moving topics line. */
    focusStrip: "Areas of focus",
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
