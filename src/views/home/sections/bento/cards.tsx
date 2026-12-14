import type { CSSProperties } from "react";

import type { BentoCard, BentoTone } from "@/data/mocks/bento";

import { PhotoCarousel } from "./carousel";
import { ClockIcon, PeopleIcon } from "./icons";
import { CountStat } from "./stat";

const TONE: Record<BentoTone, string> = {
  pink: "bg-pink text-foreground",
  paper: "bg-surface text-foreground",
  tomato: "bg-tomato text-inverse",
};

const BODY: Record<BentoTone, string> = {
  pink: "text-foreground/70",
  paper: "text-muted",
  tomato: "text-inverse/80",
};

const RULE: Record<BentoTone, string> = {
  pink: "bg-line",
  paper: "bg-line",
  tomato: "bg-inverse/40",
};

const shell = (grow: number, tone: BentoTone | null, extra = "") =>
  [
    "group relative flex min-h-[calc(var(--fg)*0.78*1px)] min-w-0 flex-col overflow-hidden rounded-[1.25rem] max-md:rounded-2xl md:min-h-[calc(var(--fg)*0.86*1px)] xl:min-h-0 xl:shrink xl:basis-0 xl:grow-[var(--fg)]",
    "transition-transform duration-[var(--duration-fast)] ease-entrance hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
    "hover:shadow-[0_1.125rem_2.5rem_-1.125rem_color-mix(in_srgb,var(--foreground)_55%,transparent)]",
    tone ? `${TONE[tone]} p-[1.875rem] max-md:p-[1.375rem]` : "bg-foreground p-0",
    extra,
  ].join(" ");

const growOf = (grow: number): CSSProperties => ({ "--fg": grow }) as CSSProperties;

const titleClass = "m-0 font-sans text-h3 font-normal whitespace-pre-line max-md:whitespace-normal";

const Rule = ({ tone }: { tone: BentoTone }) => <hr className={`my-0 mb-3.5 h-px w-full border-0 ${RULE[tone]}`} />;

export const BentoCardView = ({ card }: { card: BentoCard }) => {
  if (card.kind === "photo") {
    return (
      <article role="listitem" className={shell(card.grow, null)} style={growOf(card.grow)} aria-label={card.label}>
        <PhotoCarousel slides={card.slides} label={card.label} sizes="(min-width: 64rem) 24rem, (min-width: 35rem) 46vw, 100vw" />
      </article>
    );
  }

  if (card.kind === "wide") {
    return (
      <article role="listitem" className={shell(card.grow, card.tone)} style={growOf(card.grow)}>
        <a href={card.href} className="focus-ring flex min-h-0 w-full flex-1 flex-col gap-3 no-underline md:flex-row md:items-center md:gap-5">
          <h3 className={`${titleClass} md:shrink-0 md:text-title-l`}>{card.title}</h3>
          <p className={`m-0 max-w-[16em] flex-1 font-sans text-body-s ${BODY[card.tone]}`}>{card.body}</p>
        </a>
      </article>
    );
  }

  if (card.kind === "refer") {
    return (
      <article role="listitem" className={shell(card.grow, card.tone)} style={growOf(card.grow)}>
        <h3 className={titleClass}>{card.title}</h3>
        <p className={`relative z-[1] m-0 mt-auto max-w-[9.5em] font-sans text-body-s max-md:order-2 max-md:mt-4 max-md:max-w-none ${BODY[card.tone]}`}>{card.body}</p>
        <div className="relative order-1 mt-auto aspect-video w-full max-w-[13.75rem] overflow-hidden rounded-xl max-md:order-1 md:absolute md:right-[1.875rem] md:bottom-[1.125rem] md:mt-0 md:aspect-[112/165] md:w-1/2 md:max-w-none">
          <PhotoCarousel slides={card.slides} label={card.label} sizes="(min-width: 35rem) 11rem, 14rem" dense />
        </div>
      </article>
    );
  }

  if (card.kind === "icon") {
    const Icon = card.icon === "clock" ? ClockIcon : PeopleIcon;
    return (
      <article role="listitem" className={shell(card.grow, card.tone, "pt-[1.625rem]")} style={growOf(card.grow)}>
        <div className="flex min-h-0 flex-1 items-center justify-center py-1">
          <Icon />
        </div>
        <h3 className={`${titleClass} mb-5`}>{card.title}</h3>
        <Rule tone={card.tone} />
        <p className={`m-0 font-sans text-body-s ${BODY[card.tone]}`}>{card.body}</p>
      </article>
    );
  }

  if (card.kind === "copy") {
    return (
      <article role="listitem" className={shell(card.grow, card.tone)} style={growOf(card.grow)}>
        <h3 className={titleClass}>{card.title}</h3>
        <div className="mt-auto">
          <Rule tone={card.tone} />
          <p className={`m-0 font-sans text-body-s ${BODY[card.tone]}`}>{card.body}</p>
        </div>
      </article>
    );
  }

  return (
    <article role="listitem" className={shell(card.grow, card.tone)} style={growOf(card.grow)}>
      <h3 className={titleClass}>{card.title}</h3>
      <div className="mt-auto flex items-start gap-[1.125rem]">
        <CountStat value={card.value} suffix={card.suffix} />
        <p className={`m-0 max-w-[14em] flex-1 pt-1.5 font-sans text-body-s ${BODY[card.tone]}`}>{card.body}</p>
      </div>
    </article>
  );
};
