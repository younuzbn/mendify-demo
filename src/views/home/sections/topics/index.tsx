// 📖 Docs: obsidian/frontend/home-blocks.md → "Topics"

import Image from "next/image";

import { Cta } from "@/components/ui/cta";
import { SECTION_EYEBROW, SECTION_LEAD, SECTION_TITLE } from "@/components/ui/section-header";
import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { topicsData, type Topic, type TopicShape, type TopicTone } from "@/data/mocks/topics";

const EASE = "duration-[var(--duration-fast)] ease-entrance";

/** Plain cards (no photo): the ground, the corner label and the line under the name. */
const TONE: Record<TopicTone, { card: string; soft: string }> = {
  surface: { card: "bg-surface text-foreground hover:bg-line", soft: "text-muted" },
  pink: { card: "bg-pink text-foreground hover:bg-pink/80", soft: "text-foreground/70" },
  tomato: { card: "bg-tomato text-inverse hover:bg-foreground", soft: "text-inverse/75" },
};

/** Where each shape sits in the bento. Dense flow packs the small cards around the big ones. */
const SPAN: Record<TopicShape, string> = {
  tall: "row-span-2",
  wide: "md:col-span-2",
  base: "",
};

/** Bottom-up scrim so the name reads on any photo; a lighter one at the top for the label. */
const SCRIM =
  "pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/85 via-foreground/15 to-foreground/35";

const ArrowUpRight = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    focusable="false"
    className={`size-4 shrink-0 transition-transform ${EASE} group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

const TopicCard = ({ topic, index }: { topic: Topic; index: number }) => {
  const big = topic.shape !== "base";
  const tone = topic.photo ? null : TONE[topic.tone];
  return (
    <RevealItem as="li" delay={index * 60} y={16} className={`min-w-0 ${SPAN[topic.shape]}`}>
      <a
        href={topic.href}
        className={`focus-ring group relative flex h-full flex-col overflow-hidden rounded-card no-underline transition-colors ${EASE} ${
          tone ? tone.card : "bg-surface text-background"
        }`}
      >
        {topic.photo && (
          <>
            <Image
              src={topic.photo.src}
              alt={topic.photo.alt}
              fill
              sizes={big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"}
              className={`object-cover transition-transform ${EASE} group-hover:scale-[1.03]`}
              style={{ objectPosition: topic.photo.position ?? "center" }}
            />
            <span aria-hidden className={SCRIM} />
          </>
        )}

        <span className="relative flex items-start justify-between gap-3 p-4 md:p-5">
          <span className={`font-sans text-body-s ${tone ? tone.soft : "text-background/85"}`}>{topic.kind}</span>
          <ArrowUpRight />
        </span>

        <span className="relative mt-auto flex flex-col gap-1 p-4 md:p-5">
          <span className={`font-sans font-semibold tracking-tight ${big ? "text-title-m" : "text-body-l"}`}>{topic.name}</span>
          <span className={`max-w-[34ch] font-sans text-body-s text-pretty ${tone ? tone.soft : "text-background/70"}`}>{topic.note}</span>
        </span>
      </a>
    </RevealItem>
  );
};

/**
 * Topics — “We help with”, after the Reverie reference, on the light page
 * ground: the heading split from the “See all conditions” button, over a
 * bento of nine cards. Six are photos (the name on a scrim); three are plain
 * colour, as in the reference — Psychiatry pink, Sleep grey, Burnout purple.
 * Each card: the kind (Service / Condition) and an up-right arrow at the top,
 * the name and one line at the bottom.
 *
 * 1024+: four columns, three rows of 15 rem — Adult Therapy tall, Anxiety and
 * Trauma wide. 768: two columns of 14 rem, the wide cards full width, the tall
 * one two rows. Phone: one column, 13 rem cards (the tall one two rows).
 * Hover: the photo scales 3 % (plain cards deepen) and the arrow nudges —
 * token-timed transitions.
 */
export const Topics = () => {
  const { label, title, text, more, cards } = topicsData;
  return (
    <section
      id="topics"
      aria-labelledby="topics-title"
      className="bg-background px-page py-section text-foreground"
    >
      <RevealGroup className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-gutter">
        <div className="min-w-0 lg:col-span-7">
          <RevealItem>
            <p className={SECTION_EYEBROW}>{label}</p>
          </RevealItem>
          <RevealItem delay={60} className="mt-2">
            <h2 id="topics-title" className={SECTION_TITLE}>
              {title}
            </h2>
          </RevealItem>
          <RevealItem delay={120} className="mt-4">
            <p className={SECTION_LEAD}>{text}</p>
          </RevealItem>
        </div>
        <RevealItem delay={180} className="lg:col-span-5 lg:justify-self-end lg:pb-1">
          <Cta href={more.href} variant="secondary">
            {more.label}
          </Cta>
        </RevealItem>
      </RevealGroup>

      <RevealGroup
        as="ul"
        className="mt-stack grid list-none grid-flow-dense auto-rows-[13rem] grid-cols-1 gap-3 p-0 md:auto-rows-[14rem] md:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-4"
      >
        {cards.map((topic, i) => (
          <TopicCard key={topic.name} topic={topic} index={i} />
        ))}
      </RevealGroup>
    </section>
  );
};
