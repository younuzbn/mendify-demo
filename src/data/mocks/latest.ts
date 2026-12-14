/**
 * 05 Latest — the helix. Client stories, the satisfaction figures, and
 * calm photographs of care (not the frame's old stills).
 */
export type CardFill = "surface" | "tomato" | "pink" | "blue" | "ink";

const BOOK = "https://www.mendify.in/find-a-therapist";

export type HelixCard =
  | { kind: "photo"; src: string; caption: string; href: string }
  | { kind: "quote"; quote: string; initials: string; name: string; topic: string; fill: CardFill; href: string }
  | { kind: "stat"; value: string; label: string; stars?: boolean; fill: CardFill; href: string }
  | { kind: "post"; fill: CardFill; label: string; title: string; href: string }
  | { kind: "letter"; fill: CardFill; label: string; letter: string; href: string };

const photo = (src: string, caption: string): HelixCard => ({
  kind: "photo",
  src: `/assets/latest/stories/${src}.jpg`,
  caption,
  href: "#latest",
});

const quote = (
  quoteText: string,
  initials: string,
  name: string,
  topic: string,
  fill: CardFill,
): HelixCard => ({
  kind: "quote",
  quote: quoteText,
  initials,
  name,
  topic,
  fill,
  href: "#latest",
});

const stories: HelixCard[] = [
  photo("anxiety-room", "Anxiety support"),
  quote(
    "I was overwhelmed and unable to switch off. Mendify helped me find someone patient, practical, and genuinely warm. I finally feel like I have tools I can use on difficult days.",
    "AP",
    "Anjana P.",
    "Anxiety Support",
    "surface",
  ),
  { kind: "stat", value: "4.8", label: "Client satisfaction", stars: true, fill: "tomato", href: "#latest" },
  photo("couples-chairs", "Couples therapy"),
  quote(
    "We were stuck in the same arguments. Our therapist helped us understand each other without blame and gave us tools we still use. The space felt neutral, calm, and respectful.",
    "CC",
    "Client Couple",
    "Couples Therapy",
    "pink",
  ),
  { kind: "stat", value: "2,500+", label: "sessions rated by clients", fill: "blue", href: "#latest" },
  photo("child-nook", "Child mental health"),
  quote(
    "The care was patient, reassuring, and exactly what we needed for our child's emotional wellbeing. The therapist explained every step clearly and made our child feel safe.",
    "PR",
    "Parent Review",
    "Child Mental Health",
    "surface",
  ),
  { kind: "stat", value: "96%", label: "would recommend Mendify", fill: "ink", href: "#latest" },
  photo("burnout-desk", "Work stress"),
  quote(
    "I appreciated how private and calm the whole process felt. Booking was simple, and my therapist met me with zero judgment — just steady, thoughtful support.",
    "LR",
    "Lakshmi R.",
    "Work Stress & Burnout",
    "pink",
  ),
  quote(
    "Trusted by people choosing healing with intention",
    "M",
    "Mendify",
    "Care",
    "surface",
  ),
  quote(
    "From anxiety support to relationship care, our therapists help people feel heard, supported, and steadily stronger.",
    "M",
    "Mendify",
    "Care",
    "pink",
  ),
  photo("individual-chair", "Individual therapy"),
  quote(
    "The booking was straightforward, the therapist was professional, and I felt supported from the first session. It is the first time therapy felt practical, not intimidating.",
    "VM",
    "Vivek M.",
    "Individual Therapy",
    "surface",
  ),
  photo("hope-window", "Depression support"),
  quote(
    "Mendify made it easy to take the first step. My clinician listened carefully, helped me understand my patterns, and gave me hope that change was possible at my own pace.",
    "PS",
    "Priya S.",
    "Depression Support",
    "pink",
  ),
  photo("relationship-table", "Relationship care"),
  quote(
    "I was nervous about opening up, but the Mendify team helped me find the right therapist quickly. Sessions feel structured, compassionate, and genuinely helpful.",
    "RK",
    "Rahul K.",
    "Relationship Care",
    "surface",
  ),
  photo("holistic-plants", "Holistic wellness"),
  quote(
    "Being able to speak in Malayalam made a real difference. I felt understood culturally, not just clinically. That comfort changed how honest I could be in therapy.",
    "MN",
    "Meera N.",
    "Holistic Wellness",
    "pink",
  ),
  quote(
    "Healing feels lighter with the right support",
    "M",
    "Mendify",
    "Wellness",
    "surface",
  ),
  quote(
    "Thoughtful care. Trusted experts. A growing community choosing wellness with intention.",
    "M",
    "Mendify",
    "Wellness",
    "pink",
  ),
  quote(
    "Verified client feedback. Based on 2,500+ completed Mendify sessions.",
    "M",
    "Mendify",
    "Clients",
    "surface",
  ),
];

const spoken = (card: HelixCard): string => {
  if (card.kind === "quote") return `${card.quote} — ${card.name}, ${card.topic}`;
  if (card.kind === "stat") return `${card.value}${card.stars ? " stars" : ""} ${card.label}`;
  if (card.kind === "photo") return card.caption;
  if (card.kind === "post") return `${card.title} — ${card.label}`;
  return `${card.letter} — ${card.label}`;
};

export const latestData = {
  label: "Clients",
  title: "Hear what our clients say",
  lead: "Real stories from people who found support, clarity, and a gentler way forward with Mendify.",
  link: { label: "Book a Session", href: BOOK },
  hint: "Scroll to spin",
  count: "2,500+ sessions",
  /** 36 cards: the set above, then the first twelve again so the spiral stays full. */
  cards: [...stories, ...stories.slice(0, 12)] as HelixCard[],
  /** The words on the spiral, for screen readers and keyboards (the helix is a picture). */
  notes: stories.map((card) => ({ href: card.href, text: spoken(card) })),
};
