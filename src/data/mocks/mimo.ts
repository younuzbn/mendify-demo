// 📖 Docs: obsidian/frontend/home-blocks.md → "Mimo story"

import { heroData } from "./hero";

/** A Mimo picture: the cut-outs from the Mendify brand book (2026, v1.0). */
export interface MimoArt {
  src: string;
  width: number;
  height: number;
}

const art = (name: string, width: number, height: number): MimoArt => ({
  src: `/assets/mimo/${name}.webp`,
  width,
  height,
});

/** Copy and pictures for the four Mimo blocks. Words are the brand book's. */
export const mimoData = {
  hero: {
    lines: ["A safe space", "to heal."],
    /** The word of the second line painted in the accent. */
    accent: "heal.",
    sub: "You're not alone. You're connected.",
    mimo: art("mimo-fuzzy", 807, 855),
    mimoAlt: "Mimo, the Mendify bee, hovering beside a mimosa flower",
    burst: art("burst", 1000, 1000),
    /** Rises as the headline lifts away, so the stage is never empty before the name. */
    bridge: {
      kicker: "Care that starts with you",
      line: "Every story deserves to be heard.",
      script: "Yours too.",
      facts: ["RCI-licensed therapists", "Online or in clinic", "Always confidential"],
    },
  },
  name: {
    kicker: "What happens here",
    /** The two halves that slide together into one word. */
    mend: "Mend",
    ify: "ify",
    defs: [
      { term: "Talk", meaning: "to someone who truly listens" },
      { term: "Heal", meaning: "at your pace, online or in clinic" },
    ],
    result: "Small steps.",
    resultScript: "Real change.",
  },
  meet: {
    kicker: "Character design",
    title: "Meet",
    titleAccent: "Mimo.",
    lead: "Our gentle pollinator. A friend, a listener, and a reminder that you are never alone.",
    mimo: art("mimo-fly", 953, 853),
    mimoAlt: "Mimo the bee in flight",
    details: [
      { title: "Soft antennae", note: "Sensitive to your emotions" },
      { title: "Translucent wings", note: "Freedom, lightness, movement" },
      { title: "Warm eyes", note: "Reflects empathy & presence" },
      { title: "Fuzzy body", note: "Warmth, comfort, safety" },
      { title: "Light footprint", note: "Respectful, never intrusive" },
      { title: "Pollen dust", note: "Tiny actions, big impact" },
    ],
  },
  mission: {
    kicker: "Our mission",
    title: "You don't have to",
    titleAccent: "struggle alone.",
    body: "We're here to listen, to support, and to walk beside you — one small step at a time.",
    quote: "“Healing isn't always loud. Sometimes, it's a soft visit.”",
    mimo: art("mimo-rest", 985, 879),
    mimoAlt: "Mimo resting on a soft stone",
    heart: art("heart", 54, 55),
    cta: { label: "Start when you're ready", href: heroData.actions[0].href },
  },
} as const;

export type MimoData = typeof mimoData;
