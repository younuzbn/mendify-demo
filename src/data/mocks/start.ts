/**
 * The step before the footer. Find a therapist and the app use the same
 * URLs as the hero. The assessment uses the header's Take Assessment link.
 */

const SITE = "https://www.mendify.in";

export const startData = {
  title: "Start with one conversation.",
  /**
   * Frosted orange roses (GetLayers): the still is the ground and the poster,
   * the 4K loop plays over it when the section is near and motion is on.
   */
  background: {
    still: "/assets/start/roses.jpg",
    loop: "/assets/start/roses.mp4",
    width: 1920,
    height: 1433,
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
