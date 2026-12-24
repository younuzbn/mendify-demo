// 📖 Docs: obsidian/frontend/find-therapist.md → "Card designs (review)"
//
// Twelve candidate therapist cards, side by side on the directory so the owner
// can pick one. Every design carries the points of mendify.in's own card
// (fetched 2026-12-24), in its order: photo · name · "Psychologist · 1 yr exp."
// · qualification and languages · the services, sliding · voice intro with
// moving bars · View profile · "₹999 · 60 min" · next slot · Book a session.
// The pieces and their rhythm come from `shared.tsx`; the motion from
// `motion.tsx` (all springs, all reading `useMotionOff`).
//
// A design differs in its frame: how the photo is shown, the ground, the
// border. On a phone every design keeps mendify's compact shape — a 96 px
// photo beside the name, role, qualification and services, then the two
// button rows — about 225 px, so three show at once. From lg (769 px) the grid
// is two columns, from xl (1025 px) three; rows stretch, and the foot is
// pinned to the bottom, so the buttons line up across a row.
// Cards lift 4 px on hover (token-timed CSS, a small nudge).

import type { ComponentType } from "react";

import { Services as SlidingServices } from "./motion";
import {
  Book,
  C,
  type CardProps,
  EASE,
  facts,
  Footer,
  Identity,
  KIND_BG,
  L,
  Photo,
  PhotoLink,
  Price,
  Services,
  ViewProfile,
  Voice,
} from "./shared";

const LIFT = `transition-[translate,border-color,box-shadow] ${EASE} hover:-translate-y-1`;
/** The plain card: paper, hairline, card radius; it lifts and its border darkens on hover. */
const CARD = `group flex h-full flex-col overflow-hidden rounded-card border border-line bg-background ${LIFT} hover:border-foreground hover:shadow-lift`;
/** The content column's rhythm: one gap for every design. */
const STACK = "flex min-w-0 flex-1 flex-col gap-2.5 lg:gap-4";
/** The standard padding: 14 px on a phone, 20 px from lg. */
const BODY = `${STACK} p-3.5 lg:p-5`;
/** Photo beside the text column. */
const HEAD = "flex items-start gap-3 lg:gap-4";
/** The text column beside the photo: identity, then the services. */
const COL = "flex min-w-0 flex-1 flex-col gap-1.5 lg:gap-3";
/** The phone photo: 96 px, beside the text column. */
const THUMB = "size-24 rounded-card";

/** "today 8:00 am" → ["today", "8:00 am"]; anything else stays whole. */
const splitSlot = (next: string) => {
  const m = /^(.*?)\s*(\d{1,2}:\d{2}\s?[ap]m)$/i.exec(next);
  return m ? [m[1], m[2]] : [next, ""];
};

/* ───────────────────────── 01 · Classic ───────────────────────── */
/** A 4:3 photo across the top (the thumbnail on a phone), the content below. */
const Classic = ({ therapist: t }: CardProps) => (
  <article className={CARD}>
    <PhotoLink t={t} className="hidden aspect-[4/3] lg:block" />
    <div className={BODY}>
      <div className={HEAD}>
        <PhotoLink t={t} className={`${THUMB} lg:hidden`} />
        <div className={COL}>
          <Identity t={t} />
          <Services t={t} />
        </div>
      </div>
      <Footer t={t} className="mt-auto" />
    </div>
  </article>
);

/* ───────────────────────── 02 · Glass ───────────────────────── */
/**
 * Frosted glass over the photo. Phone: the photo, blurred, is the card's
 * ground and everything sits on one glass panel. From lg: the photo sharp and
 * tall, with a frosted foot carrying the content.
 */
const GLASS = "rounded-card border border-background/50 bg-background/75 backdrop-blur-[16px]";
const Glass = ({ therapist: t }: CardProps) => (
  <article className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-card bg-surface ${LIFT} hover:shadow-lift`}>
    <span aria-hidden className="absolute inset-0 lg:hidden">
      <Photo t={t} className="scale-125 blur-2xl" />
    </span>
    <span className="absolute inset-0 hidden lg:block">
      <Photo t={t} />
    </span>
    <span aria-hidden className="hidden aspect-[4/3] flex-1 lg:block" />
    <div className="relative p-2 lg:p-0">
      <div className={`${STACK} p-3 ${GLASS} lg:rounded-none lg:border-0 lg:border-t lg:p-5`}>
        <div className={HEAD}>
          <PhotoLink t={t} className={`${THUMB} lg:hidden`} />
          <div className={COL}>
            <Identity t={t} />
            <Services t={t} tone="glass" />
          </div>
        </div>
        <Footer t={t} tone="glass" />
      </div>
    </div>
  </article>
);

/* ───────────────────────── 03 · Print ───────────────────────── */
/** A photographic print: a paper mount with an even border and a soft lift, the caption below. */
const Print = ({ therapist: t }: CardProps) => (
  <article className={`group flex h-full flex-col rounded-sm bg-background p-1.5 shadow-lift lg:p-3 ${LIFT}`}>
    <PhotoLink t={t} className="hidden aspect-[4/3] rounded-sm lg:block" />
    <div className={`${STACK} p-2 lg:px-2 lg:pt-5 lg:pb-2`}>
      <div className={HEAD}>
        <PhotoLink t={t} className="size-24 rounded-sm lg:hidden" />
        <div className={COL}>
          <Identity t={t} large />
          <Services t={t} />
        </div>
      </div>
      <Footer t={t} book="ink" className="mt-auto" />
    </div>
  </article>
);

/* ───────────────────────── 04 · Ink ───────────────────────── */
/** The dark card: ink ground, paper text, the photo inset with an even margin. */
const Ink = ({ therapist: t }: CardProps) => (
  <article className={`group flex h-full flex-col overflow-hidden rounded-card bg-foreground text-inverse lg:p-2 ${LIFT} hover:shadow-lift`}>
    <PhotoLink t={t} className="hidden aspect-[4/3] rounded-sm lg:block" />
    <div className={`${STACK} p-3.5 lg:px-3 lg:pt-5 lg:pb-3`}>
      <div className={HEAD}>
        <PhotoLink t={t} className={`${THUMB} lg:hidden`} />
        <div className={COL}>
          <Identity t={t} tone="dark" />
          <Services t={t} tone="dark" />
        </div>
      </div>
      <Footer t={t} tone="dark" book="inverse" className="mt-auto" />
    </div>
  </article>
);

/* ───────────────────────── 05 · Portrait ───────────────────────── */
/** A round portrait; from lg centred above the name, with the services across the full width. */
const Portrait = ({ therapist: t }: CardProps) => (
  <article className={CARD}>
    <div className={BODY}>
      <div className={`${HEAD} lg:flex-1 lg:flex-col lg:items-center lg:justify-center lg:pt-2`}>
        <PhotoLink t={t} className="size-24 rounded-full ring-1 ring-line lg:size-28" />
        <div className={`${COL} lg:w-full`}>
          <Identity t={t} center />
          <Services t={t} />
        </div>
      </div>
      <Footer t={t} />
    </div>
  </article>
);

/* ───────────────────────── 06 · Side panel ───────────────────────── */
/** From lg: a full-height photo panel at the left and the content in a column beside it, one piece per row. */
const SidePanel = ({ therapist: t }: CardProps) => (
  <article className={`${CARD} lg:flex-row`}>
    <PhotoLink t={t} className="hidden lg:block lg:w-2/5" />
    <div className={BODY}>
      <div className={HEAD}>
        <PhotoLink t={t} className={`${THUMB} lg:hidden`} />
        <div className={COL}>
          <Identity t={t} />
          <Services t={t} />
        </div>
      </div>
      <Footer t={t} stack className="mt-auto" />
    </div>
  </article>
);

/* ───────────────────────── 07 · Ticket ───────────────────────── */
/** A booking ticket: the slot and fee on a purple stub behind a perforated seam with two notches. */
const Ticket = ({ therapist: t }: CardProps) => {
  const [day, time] = t.next ? splitSlot(t.next) : ["", ""];
  const f = facts(t);
  const notch = "absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-surface";
  return (
    <article className={CARD}>
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* From lg: the stub down the left. */}
        <div className="hidden w-36 shrink-0 flex-col justify-between gap-4 bg-tomato p-5 font-sans text-inverse lg:flex">
          <span className="text-body-s opacity-80">{C.nextLabel}</span>
          {t.next ? (
            <p className="m-0">
              <span className="block text-body-s capitalize opacity-80">{day}</span>
              <span className="block text-title-m font-semibold whitespace-nowrap">{time}</span>
            </p>
          ) : (
            <p className="m-0 text-body-s">{L.noSlot}</p>
          )}
          <p className="m-0 text-body-s">
            <span className="block font-semibold">{f.price}</span>
            <span className="block opacity-80">{f.length}</span>
          </p>
        </div>
        <span aria-hidden className="hidden w-0 border-l border-dashed border-line lg:block" />
        <div className={BODY}>
          <div className={HEAD}>
            <PhotoLink t={t} className={`${THUMB} lg:size-14 lg:rounded-full`} />
            <div className={COL}>
              <Identity t={t} />
              <Services t={t} className="lg:hidden" />
            </div>
          </div>
          <Services t={t} className="hidden lg:block" />
          <div className="mt-auto grid grid-cols-2 gap-2">
            <Voice t={t} />
            <ViewProfile t={t} />
          </div>
        </div>
      </div>
      {/* The stub: a seam with notches, then the slot and Book (phone: fee and slot; lg: Book only). */}
      <div className="relative border-t border-dashed border-line">
        <span aria-hidden className={`${notch} -left-2`} />
        <span aria-hidden className={`${notch} -right-2`} />
      </div>
      <div className="flex items-center justify-between gap-3 bg-tomato p-3.5 text-inverse lg:bg-transparent lg:p-5 lg:text-foreground">
        <Price t={t} tone="dark" className="lg:hidden" />
        <span className="shrink-0 lg:hidden">
          <Book t={t} tone="inverse" />
        </span>
        <span className="hidden w-full lg:flex">
          <Book t={t} className="w-full" />
        </span>
      </div>
    </article>
  );
};

/* ───────────────────────── 08 · Colour band ───────────────────────── */
/** The kind's colour (psychologist pink, counsellor blue, psychiatrist purple): a strip down the left on a phone, a band with the portrait set into it from lg. */
const ColourBand = ({ therapist: t }: CardProps) => (
  <article className={`${CARD} relative`}>
    <span aria-hidden className={`absolute inset-y-0 left-0 w-1.5 lg:hidden ${KIND_BG[t.kind]}`} />
    <span aria-hidden className={`hidden h-16 shrink-0 lg:block ${KIND_BG[t.kind]}`} />
    <div className={`${STACK} py-3.5 pr-3.5 pl-5 lg:px-5 lg:pt-0 lg:pb-5`}>
      <div className={`${HEAD} lg:items-end`}>
        <PhotoLink t={t} className={`${THUMB} lg:-mt-10 lg:size-20 lg:rounded-full lg:ring-4 lg:ring-background`} />
        <div className={COL}>
          <Identity t={t} />
          <Services t={t} className="lg:hidden" />
        </div>
      </div>
      <Services t={t} className="hidden lg:block" />
      <Footer t={t} className="mt-auto" />
    </div>
  </article>
);

/* ───────────────────────── 09 · Ruled ───────────────────────── */
/** No box: an ink rule across the top, a square photo, the content on the page itself. */
const Ruled = ({ therapist: t }: CardProps) => (
  <article className={`group h-full border-t-2 border-foreground py-3.5 lg:py-5 ${STACK}`}>
    <div className={HEAD}>
      <PhotoLink t={t} className="size-24 rounded-sm" />
      <div className={COL}>
        <Identity t={t} large />
        <Services t={t} />
      </div>
    </div>
    <Footer t={t} className="mt-auto" />
  </article>
);

/* ───────────────────────── 10 · Big number ───────────────────────── */
/** Years of practice as the headline figure (a badge on the photo on a phone). */
const BigNumber = ({ therapist: t }: CardProps) => (
  <article className={CARD}>
    <div className={BODY}>
      <div className="hidden items-start justify-between lg:flex">
        <p className="m-0 flex flex-col font-sans leading-display">
          <span className="text-h1 font-semibold text-tomato">{t.years}</span>
          <span className="text-body-s text-muted">{C.practice}</span>
        </p>
        <PhotoLink t={t} className="size-16 rounded-full" />
      </div>
      <div className={HEAD}>
        <span className="relative shrink-0 lg:hidden">
          <PhotoLink t={t} className={THUMB} />
          <span className="absolute -right-1.5 -bottom-1.5 grid size-9 place-items-center rounded-full bg-tomato font-sans text-body-s font-semibold text-inverse ring-2 ring-background">
            {t.years}
          </span>
        </span>
        <div className={COL}>
          <Identity t={t} />
          <Services t={t} />
        </div>
      </div>
      <Footer t={t} className="mt-auto" />
    </div>
  </article>
);

/* ───────────────────────── 11 · Topics ───────────────────────── */
/** Leads with what they help with: from lg two rows of services sliding in opposite directions. */
const Topics = ({ therapist: t }: CardProps) => {
  const half = Math.ceil(t.focuses.length / 2);
  const a = t.focuses.slice(0, half);
  const b = t.focuses.slice(half).length ? t.focuses.slice(half) : t.focuses;
  return (
    <article className={CARD}>
      <div className={BODY}>
        <div className={HEAD}>
          <PhotoLink t={t} className={`${THUMB} lg:size-16`} />
          <div className={COL}>
            <Identity t={t} />
            <Services t={t} className="lg:hidden" />
          </div>
        </div>
        <div className="hidden flex-col gap-2 lg:flex">
          <SlidingServices items={a} label={C.helps} />
          <SlidingServices items={b} label={C.helps} reverse />
        </div>
        <Footer t={t} className="mt-auto" />
      </div>
    </article>
  );
};

/* ───────────────────────── 12 · Slot band ───────────────────────── */
/** The name in large type, the portrait at the right from lg, and a pink band along the foot for the fee, slot and Book. */
const SlotBand = ({ therapist: t }: CardProps) => (
  <article className={CARD}>
    <div className={BODY}>
      <div className={`${HEAD} lg:flex-row-reverse`}>
        <PhotoLink t={t} className={`${THUMB} lg:size-16 lg:rounded-full`} />
        <div className={COL}>
          <Identity t={t} large />
          <Services t={t} className="lg:hidden" />
        </div>
      </div>
      <Services t={t} className="hidden lg:block" />
      <div className="mt-auto grid grid-cols-2 gap-2">
        <Voice t={t} />
        <ViewProfile t={t} />
      </div>
    </div>
    <div className="flex items-center justify-between gap-3 bg-pink px-3.5 py-3 lg:p-5">
      <Price t={t} />
      <Book t={t} tone="ink" className="shrink-0" />
    </div>
  </article>
);

export interface CardDesign {
  id: number;
  name: string;
  Card: ComponentType<CardProps>;
}

/**
 * The twelve candidates, in the order they appear on the page — grouped so a
 * row of three holds designs of a like height: big photos (1–3), designs that
 * stretch to fill (4–6), then the compact ones (7–12).
 */
export const CARD_DESIGNS: readonly CardDesign[] = [
  { id: 1, name: "Classic", Card: Classic },
  { id: 2, name: "Glass", Card: Glass },
  { id: 3, name: "Print", Card: Print },
  { id: 4, name: "Ink", Card: Ink },
  { id: 5, name: "Portrait", Card: Portrait },
  { id: 6, name: "Side panel", Card: SidePanel },
  { id: 7, name: "Ticket", Card: Ticket },
  { id: 8, name: "Colour band", Card: ColourBand },
  { id: 9, name: "Ruled", Card: Ruled },
  { id: 10, name: "Big number", Card: BigNumber },
  { id: 11, name: "Topics", Card: Topics },
  { id: 12, name: "Slot band", Card: SlotBand },
];
