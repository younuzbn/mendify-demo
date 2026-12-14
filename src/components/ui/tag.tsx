// 📖 Docs: obsidian/frontend/components/common.md → "Gutter UI"

export type Topic = "anxiety" | "clinic" | "child" | "couples" | "trauma" | "sleep";
export type TagTone = "tomato" | "pink" | "blue" | "outline";

/** Topic colours, same slots as the handoff: Clinic, Trauma, Child Tomato; Anxiety, Sleep Pink; Couples Blue.
 * Text: Ink on Pink, Paper on Tomato and Blue. */
export const TOPIC_TONE: Record<Topic, Exclude<TagTone, "outline">> = {
  clinic: "tomato",
  trauma: "tomato",
  child: "tomato",
  anxiety: "pink",
  sleep: "pink",
  couples: "blue",
};

const TONE: Record<TagTone, string> = {
  // White on coral wherever it appears (Diana, 2026-11-16).
  tomato: "bg-tomato text-inverse", // Paper on the brand purple
  pink: "bg-pink text-foreground",
  blue: "bg-blue text-inverse",
  outline: "border border-foreground text-foreground",
};

/** Tag · topic (UI kit 9599:7850): Label caps, padding 2 / 8, radius 2. */
export const Tag = ({
  children,
  tone,
  className = "",
}: {
  children: string;
  tone: TagTone;
  className?: string;
}) => (
  <span
    className={`inline-block rounded-[0.125rem] px-2 py-0.5 font-mono text-label font-medium uppercase whitespace-nowrap ${TONE[tone]} ${className}`}
  >
    {children}
  </span>
);
