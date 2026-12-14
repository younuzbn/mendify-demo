/**
 * 02 Stories (Figma 9520:7564 · 9602:8206 · 9604:7830 · 9605:7849).
 * The film card. The two story rows now live as the getting-started questions
 * in `starting.ts`.
 */
import type { Topic } from "@/components/ui/tag";

export interface Story {
  id: string;
  number?: string;
  time?: string;
  topic?: Topic;
  title: string;
  /** The 1440 break, where the frame sets one. */
  titleLines?: [string, string];
  dek: string;
  credit?: string;
  photoAlt: string;
  href: string;
  /** YouTube id, when the feature plays a film instead of a still. */
  videoId?: string;
}

export const storiesData = {
  /** The caption over the film. */
  filmLabel: "3-minute film",
  feature: {
    id: "story-01",
    title: "See how Mendify is redefining mental care across India",
    dek: "A 3-minute look at who we are, what drives us, and how thousands of people found their path to healing. We believe that finding the right support shouldn't be a struggle, but a seamless transition into a better headspace.",
    photoAlt: "Mendify, a short film about mental care across India",
    href: "https://www.mendify.in/about",
    videoId: "g1PXsrpjkRA",
  } as Story,
  /** The film's caption and the four ways further in. */
  family: {
    title: "Welcome to the Mendify Family",
    actions: [
      { label: "Introduction", note: "Who we are and how we care", href: "https://www.mendify.in/about" },
      { label: "Meet a Therapist", note: "Find someone who fits you", href: "https://www.mendify.in/find-a-therapist" },
      { label: "Client Story", note: "Watch the film", href: "#story-01" },
      { label: "Our Team", note: "The people behind Mendify", href: "#experts" },
    ],
  },
};
