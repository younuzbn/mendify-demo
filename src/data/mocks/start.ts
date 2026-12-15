/**
 * The step before the footer. Find a therapist and the app use the same
 * URLs as the hero. The assessment uses the header's Take Assessment link.
 */

const SITE = "https://www.mendify.in";

export const startData = {
  title: "Start with one conversation.",
  /** The ground: the brand book's mimosa burst, drawn out of focus (`start/mimosa-field.tsx`). */
  background: {
    flower: "/assets/mimo/burst.webp",
  },
  lead: "You don’t need the right words, or to know what’s wrong. A licensed therapist will help you work it out.",
  primary: { label: "Find a therapist", href: `${SITE}/find-a-therapist` },
  secondary: {
    label: "Get the app",
    href: "https://play.google.com/store/apps/details?id=com.mendify.user&hl=en_IN",
  },
  unsure: "Not sure who to choose?",
  assessment: { label: "Book an assessment", href: `${SITE}/find-a-counsellor` },
  steps: [
    {
      title: "Choose your therapist",
      body: "Compare experience, languages and open times.",
    },
    {
      title: "Pick a time and pay online",
      body: "Take the slot that fits your day.",
    },
    {
      title: "Meet your therapist",
      body: "Online or at our clinic, whichever feels easier.",
    },
  ],
};
