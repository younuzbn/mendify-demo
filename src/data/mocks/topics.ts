/**
 * Topics — “We help with”: nine care areas as a photo bento (after the
 * Reverie reference). Each card goes to the closest live mendify.in page;
 * Sleep has no page of its own, so it uses the conditions list.
 *
 * `kind` is the small corner label; `note` is one line on what the card
 * offers. `shape` places the card in the 4-column bento: `tall` spans two
 * rows, `wide` two columns. As in the reference, not every card is a photo:
 * a card with `tone` and no `photo` is plain colour. Photos are the
 * clinic-room set already used by Latest, Puzzle and Bento, plus the
 * warm-light hand for Trauma & PTSD.
 */

const SITE = "https://www.mendify.in";
const ROOM = "/assets/latest/stories";

export type TopicShape = "tall" | "wide" | "base";
/** Plain-card colour: soft grey, soft pink, or brand purple. */
export type TopicTone = "surface" | "pink" | "tomato";

interface TopicBase {
  name: string;
  kind: "Service" | "Condition";
  note: string;
  href: string;
  shape: TopicShape;
}
export type Topic =
  | (TopicBase & { photo: { src: string; alt: string; position?: string }; tone?: never })
  | (TopicBase & { tone: TopicTone; photo?: never });

export const topicsData = {
  label: "Areas of care",
  title: "We help with",
  text: "Pick whatever is closest to what you are going through.",
  more: { label: "See all conditions", href: `${SITE}/conditions` },
  cards: [
    {
      name: "Adult Therapy",
      kind: "Service",
      note: "One-to-one talk therapy at your own pace, online or in the clinic.",
      href: `${SITE}/services/individual-talk-therapy`,
      shape: "tall",
      photo: { src: `${ROOM}/individual-chair.jpg`, alt: "A single armchair by a sunlit window", position: "68% center" },
    },
    {
      name: "Psychiatry",
      kind: "Service",
      note: "Assessment and medication care.",
      href: `${SITE}/services/psychiatry-medication`,
      shape: "base",
      tone: "pink",
    },
    {
      name: "Anxiety",
      kind: "Condition",
      note: "Steady the racing thoughts and find ground again.",
      href: `${SITE}/conditions/anxiety`,
      shape: "wide",
      photo: { src: `${ROOM}/anxiety-room.jpg`, alt: "A calm room with an armchair and an olive tree", position: "center 60%" },
    },
    {
      name: "Couples Therapy",
      kind: "Service",
      note: "Talk it through, together.",
      href: `${SITE}/services/couples-marriage-therapy`,
      shape: "base",
      photo: { src: `${ROOM}/couples-chairs.jpg`, alt: "Two chairs facing each other in a quiet room" },
    },
    {
      name: "Child Mental Health",
      kind: "Service",
      note: "Gentle support for children and teens.",
      href: `${SITE}/services/child-youth-counselling`,
      shape: "base",
      photo: { src: `${ROOM}/child-nook.jpg`, alt: "A cosy reading nook for a child" },
    },
    {
      name: "Sleep Disorders",
      kind: "Condition",
      note: "Rest that comes back.",
      href: `${SITE}/conditions`,
      shape: "base",
      tone: "surface",
    },
    {
      name: "Holistic Care",
      kind: "Service",
      note: "Body and mind, worked on together.",
      href: `${SITE}/services/holistic-somatic-care`,
      shape: "base",
      photo: { src: `${ROOM}/holistic-plants.jpg`, alt: "A room full of green plants" },
    },
    {
      name: "Burnout Recovery",
      kind: "Service",
      note: "Rebuild energy and boundaries.",
      href: `${SITE}/services/corporate-wellness`,
      shape: "base",
      tone: "tomato",
    },
    {
      name: "Trauma & PTSD",
      kind: "Condition",
      note: "Trauma-informed care to feel safe in yourself again.",
      href: `${SITE}/services/individual-talk-therapy`,
      shape: "wide",
      photo: { src: "/assets/topics/trauma-light.jpg", alt: "A hand reaching into warm, soft light", position: "center 40%" },
    },
  ] as Topic[],
};
