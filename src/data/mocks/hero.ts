/**
 * 01 Hero. Mendify's own introduction, in the existing frame.
 * The two actions use the same URLs as the header. The dashboard buttons
 * match the live homepage (mendify.in): sessions, the Play Store app, and the blog.
 */
import { shellData } from "@/data/mocks/shell";

const SITE = "https://www.mendify.in";

export const heroData = {
  kicker: "Expert guidance, delivered with compassion",
  title: ["You deserve", "support that truly", "understands you."],
  lead: "Warm, confidential therapy with licensed professionals, online or in clinic across India. Take the first step when you feel ready.",
  actions: [
    { label: "Find a Therapist", href: shellData.nav[0].href, tone: "solid" as const },
    { label: "Take Assessment", href: shellData.assessment.href, tone: "outline" as const },
  ],
  dashboard: {
    badge: "Mendify",
    label: "Your wellness dashboard",
    title: "Welcome to Mendify",
    body: "Take the first step towards better mental health. Explore care, sessions, and tools below.",
    newTab: "(opens in a new tab)",
    actions: [
      {
        label: "Find a therapist",
        note: "Match with a licensed professional who fits you.",
        href: `${SITE}/find-a-therapist`,
        icon: "therapist" as const,
        featured: true,
      },
      {
        label: "My sessions",
        note: "See upcoming and past appointments.",
        href: `${SITE}/my-sessions`,
        icon: "sessions" as const,
      },
      {
        label: "Get mobile app",
        note: "Book and join sessions from your phone.",
        href: "https://play.google.com/store/apps/details?id=com.mendify.user&hl=en_IN",
        icon: "app" as const,
        external: true,
      },
      {
        label: "Self help resources",
        note: "Guides and articles to read anytime.",
        href: `${SITE}/blog`,
        icon: "resources" as const,
      },
    ],
  },
  media: {
    src: "/assets/hero/featured-image.jpeg",
    alt: "The Mendify clinic hallway: a wall reading A safe space to heal, with a bee reading beside a plant",
  },
  tabs: {
    topLeft: ["Clinic", "Pattoor"],
    bottomRight: ["Find a", "therapist"],
  },
  preloader: { loading: "Opening Mendify" },
};
