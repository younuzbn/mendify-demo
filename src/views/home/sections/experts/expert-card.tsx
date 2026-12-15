// 📖 Docs: obsidian/frontend/home-blocks.md → "Experts"

import Image from "next/image";

import { expertsData, type Expert } from "@/data/mocks/experts";

import { FocusTicker } from "./focus-ticker";
import { VoiceLine } from "./voice-line";

const { card: L } = expertsData;
const EASE = "duration-[var(--duration-fast)] ease-entrance";

/** "Psychologist · 14 yrs exp." → the title and the years. */
const splitRole = (role: string) => {
  const [title = role, years = ""] = role.split(" · ");
  return { title, years };
};

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * One therapist. Two layouts in one article, one shown per width:
 *
 * - **Phone (below 768), compact** — two cards a row, four to a screen. The
 *   portrait leads, full width, with the years on a small tag; under it the
 *   name, role and fee on one left edge; the focuses drift in a strip between
 *   two hairlines, split by “|” (`focus-ticker.tsx`); at the foot the voice
 *   intro pill and a Book button share one row.
 * - **From 768, roomy** (the chosen "Stat" design) — a round portrait and the
 *   years in a tag, name, role and fee, six focuses in two columns, the voice
 *   intro, then Book a session and Profile.
 *
 * Cards in a row share a height; the foot sits at the bottom.
 */
export const ExpertCard = ({ expert }: { expert: Expert }) => {
  const { title, years } = splitRole(expert.role);
  const number = years.match(/\d+/)?.[0];
  const focuses = expert.focuses.slice(0, 6);
  return (
    <article className="group h-full min-w-0 overflow-hidden rounded-card border border-foreground bg-background">
      {/* ── Phone: compact ── */}
      <div className="flex h-full flex-col md:hidden">
        <a href={expert.profileHref} aria-label={expert.name} className="focus-ring relative block aspect-[5/4] overflow-hidden bg-pink">
          <Image src={expert.src} alt="" fill sizes="50vw" className="object-cover object-top" />
          {number && (
            <span className="absolute top-2 left-2 rounded-full bg-background px-2 py-0.5 font-sans text-label font-medium text-tomato">
              {number} {L.practiceShort}
            </span>
          )}
        </a>
        <div className="px-3 pt-2.5 pb-2">
          <h3 className="truncate font-sans text-body-l font-medium">
            <a href={expert.profileHref} className="focus-ring">{expert.name}</a>
          </h3>
          <p className="truncate font-sans text-label text-muted">{title}</p>
          <p className="font-sans text-label font-medium">{expert.fee}</p>
        </div>
        <FocusTicker items={focuses} label={L.focusStrip} />
        <div className="mt-auto flex items-center gap-2 p-3">
          <VoiceLine name={expert.name} label={L.voice} playLabel={L.play} pauseLabel={L.pause} compact />
          <a
            href={expert.bookHref}
            aria-label={`${L.book}: ${expert.name}`}
            className={`focus-ring flex-1 rounded-full bg-tomato py-2 text-center font-sans text-label font-medium text-inverse transition-colors ${EASE} hover:bg-foreground`}
          >
            {L.bookShort}
          </a>
        </div>
      </div>

      {/* ── From 768: roomy ── */}
      <div className="hidden h-full flex-col p-5 md:flex">
        <div className="flex items-center justify-between gap-4">
          <a href={expert.profileHref} aria-label={expert.name} className="focus-ring relative size-20 shrink-0 overflow-hidden rounded-full bg-background">
            <Image src={expert.src} alt="" fill sizes="5rem" className="object-cover object-top" />
          </a>
          {number && (
            <p className="m-0 flex flex-col items-end rounded-card bg-background px-3 py-2 text-right">
              <span className="font-sans text-title-m font-medium text-tomato">{number}</span>
              <span className="font-sans text-body-s text-muted">{L.practice}</span>
            </p>
          )}
        </div>
        <h3 className="mt-5 font-sans text-title-m font-medium">
          <a href={expert.profileHref} className="focus-ring">{expert.name}</a>
        </h3>
        <p className="mt-1 font-sans text-body-s text-muted">{title} · {expert.fee}</p>
        <p className="mt-4 font-mono text-label text-muted uppercase">{L.worksWith}</p>
        <ul className="mt-2 grid list-none grid-cols-2 gap-x-3 gap-y-1 p-0">
          {focuses.map((focus) => (
            <li key={focus} className="flex items-center gap-2 font-sans text-body-s">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-tomato" />
              {focus}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <VoiceLine name={expert.name} label={L.voice} playLabel={L.play} pauseLabel={L.pause} />
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4">
            <a href={expert.bookHref} className="focus-ring inline-flex items-center gap-2 font-sans text-body-s font-medium text-tomato">
              {L.book}
              <Arrow className={`transition-transform ${EASE} group-hover:translate-x-0.5`} />
            </a>
            <a href={expert.profileHref} aria-label={`${L.profile}: ${expert.name}`} className="focus-ring font-sans text-body-s font-medium underline underline-offset-4">
              {L.profile}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
