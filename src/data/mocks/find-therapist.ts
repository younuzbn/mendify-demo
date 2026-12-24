// 📖 Docs: obsidian/frontend/find-therapist.md

/**
 * Copy for `/find-a-therapist`. The structure follows mendify.in's page
 * (role tabs, language / experience filters, the "Not sure who to see?"
 * nudge, how booking works, the trust lines); the words are our own.
 */
const SITE = "https://www.mendify.in";

export const findTherapistData = {
  meta: {
    title: "Find a Therapist — Online & In-Clinic",
    description:
      "Find a psychologist, counsellor or psychiatrist at Mendify. Filter by concern, language, experience and open times, then book online or at the Pattoor clinic.",
  },
  hero: {
    eyebrow: "Mendify therapists",
    title: "Find a therapist",
    lead: "Talk to a psychologist, counsellor or psychiatrist about anxiety, low mood, relationships or work stress, online or at our clinic in Pattoor.",
    stats: {
      therapists: "therapists",
      today: "open today",
      from: "From",
      session: "60 min sessions",
    },
    unsure: {
      title: "Not sure who to see?",
      body: "A counsellor listens to what is going on and suggests the therapist who fits.",
      cta: { label: "Book an assessment", href: `${SITE}/find-a-counsellor` },
    },
  },
  /** Labels on the directory's own card (`find-therapist/therapist-card.tsx`). */
  card: {
    years: (n: number) => (n === 1 ? "yr" : "yrs"),
    languages: "Languages",
    helps: "Helps with",
    more: (n: number) => `+${n} more`,
    experience: (n: number) => `${n} ${n === 1 ? "yr" : "yrs"} experience`,
    viewProfile: "View profile",
    perSession: "/ session",
    nextLabel: "Next available",
    feeLabel: "Per session",
    practice: "years of practice",
  },
  /** ⚠️ Review only: the card-design picker above the grid. Remove once a design is chosen. */
  review: {
    label: "Card design (review)",
    mixed: "One of each (01–12)",
    design: (id: number, name: string) => `${String(id).padStart(2, "0")} · ${name}`,
  },
  filters: {
    title: "Who would you like to talk to?",
    label: "Filter therapists",
    role: "Who you see",
    roles: [
      { value: "all", label: "All" },
      { value: "psychologist", label: "Psychologists" },
      { value: "counsellor", label: "Counsellors" },
      { value: "psychiatrist", label: "Psychiatrists" },
    ],
    language: "Language",
    anyLanguage: "Any language",
    experience: "Experience",
    experiences: [
      { value: 0, label: "Any experience" },
      { value: 3, label: "3+ years" },
      { value: 5, label: "5+ years" },
      { value: 10, label: "10+ years" },
    ],
    when: "Available",
    whens: [
      { value: "any", label: "Any time" },
      { value: "today", label: "Today" },
      { value: "soon", label: "By tomorrow" },
    ],
    sort: "Sort by",
    sorts: [
      { value: "soonest", label: "Soonest first" },
      { value: "fee", label: "Fee, low to high" },
      { value: "experience", label: "Most experienced" },
    ],
    clear: "Clear all",
    /** "{n} therapists" — the live result count. */
    count: (n: number) => (n === 1 ? "1 therapist" : `${n} therapists`),
    more: (n: number) => `Show ${n} more`,
    empty: {
      title: "No one matches all of that yet",
      body: "Try fewer filters, or book an assessment and we will find someone for you.",
    },
  },
  how: {
    eyebrow: "How it works",
    title: "Three steps to your first session",
    steps: [
      { title: "Choose your therapist", body: "Compare experience, languages and open times, and listen to their voice intro." },
      { title: "Pick a time and pay online", body: "Book a 60 minute slot that suits you. Payment is secure and takes a minute." },
      { title: "Meet your therapist", body: "Join from home on a video call, or come to the clinic in Pattoor." },
    ],
  },
  strip: "RCI-licensed therapists · Online and in clinic · Private, secure booking · ",
  stripShort: "RCI-licensed · Online & clinic · ",
};
