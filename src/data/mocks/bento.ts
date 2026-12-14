/**
 * Bento proof grid — nine tiles on a dark ground. Figures and lines are
 * Mendify's own. Photographs are the care rooms from the stories spiral.
 */

const BOOK = "https://www.mendify.in/find-a-therapist";

const ROOM = "/assets/latest/stories";

export type BentoTone = "pink" | "paper" | "tomato";

export type BentoSlide = { src: string; alt: string };

type CardBase = { key: string; grow: number };

export type BentoStatCard = CardBase & {
  kind: "stat";
  tone: BentoTone;
  title: string;
  value: number;
  suffix: string;
  body: string;
};

export type BentoCopyCard = CardBase & {
  kind: "copy";
  tone: BentoTone;
  title: string;
  body: string;
};

export type BentoIconCard = CardBase & {
  kind: "icon";
  tone: BentoTone;
  icon: "clock" | "people";
  title: string;
  body: string;
};

export type BentoPhotoCard = CardBase & {
  kind: "photo";
  label: string;
  slides: readonly BentoSlide[];
};

export type BentoWideCard = CardBase & {
  kind: "wide";
  tone: BentoTone;
  title: string;
  body: string;
  href: string;
};

export type BentoReferCard = CardBase & {
  kind: "refer";
  tone: BentoTone;
  title: string;
  body: string;
  label: string;
  slides: readonly BentoSlide[];
};

export type BentoCard =
  | BentoStatCard
  | BentoCopyCard
  | BentoIconCard
  | BentoPhotoCard
  | BentoWideCard
  | BentoReferCard;

export const bentoData = {
  eyebrow: "Why people stay",
  title: ["People stay", "with Mendify"] as const,
  lead: "The right support is not a one-off. It is someone licensed, a time that fits, and care you would recommend.",
  listLabel: "Reasons people stay with Mendify",
  columns: [
    [
      {
        key: "recommend",
        kind: "stat",
        tone: "pink",
        grow: 175,
        title: "Would\nrecommend",
        value: 96,
        suffix: "%",
        body: "of people would recommend Mendify after a session.",
      },
      {
        key: "rooms",
        kind: "photo",
        grow: 268,
        label: "Quiet rooms for a Mendify session",
        slides: [
          { src: `${ROOM}/anxiety-room.jpg`, alt: "A quiet armchair in daylight, the kind of room a session can start in" },
          { src: `${ROOM}/couples-chairs.jpg`, alt: "Two armchairs facing each other in a warm room" },
          { src: `${ROOM}/hope-window.jpg`, alt: "Daylight through a window onto a calm chair" },
        ],
      },
      {
        key: "intention",
        kind: "copy",
        tone: "tomato",
        grow: 178,
        title: "Care with\nintention",
        body: "Licensed therapists, a full hour, and the same person if you continue.",
      },
    ],
    [
      {
        key: "hours",
        kind: "icon",
        tone: "paper",
        icon: "clock",
        grow: 267,
        title: "Hours that\nfit",
        body: "Online or in Pattoor, Mon–Sat, around a real week.",
      },
      {
        key: "licensed",
        kind: "icon",
        tone: "tomato",
        icon: "people",
        grow: 269,
        title: "Licensed\nonly",
        body: "RCI-licensed therapists. No stand-ins.",
      },
      {
        key: "book",
        kind: "wide",
        tone: "pink",
        grow: 75,
        title: "Book a\nsession",
        body: "Live times, online or in the Pattoor clinic.",
        href: BOOK,
      },
    ],
    [
      {
        key: "sessions",
        kind: "stat",
        tone: "paper",
        grow: 175,
        title: "Sessions\nrated",
        value: 2500,
        suffix: "+",
        body: "completed sessions with client feedback.",
      },
      {
        key: "friend",
        kind: "refer",
        tone: "pink",
        grow: 268,
        title: "Tell a\nfriend",
        body: "Share Mendify with someone who needs it.",
        label: "A corner of care",
        slides: [
          { src: `${ROOM}/holistic-plants.jpg`, alt: "A plant on a quiet table, a small corner of care" },
          { src: `${ROOM}/child-nook.jpg`, alt: "A small reading nook with soft light" },
        ],
      },
      {
        key: "team",
        kind: "stat",
        tone: "paper",
        grow: 178,
        title: "People you\ncan meet",
        value: 50,
        suffix: "+",
        body: "licensed therapists, online and in Pattoor.",
      },
    ],
  ] as const satisfies readonly (readonly BentoCard[])[],
};
