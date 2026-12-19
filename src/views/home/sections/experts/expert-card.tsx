// 📖 Docs: obsidian/frontend/home-blocks.md → "Experts"

import Image from "next/image";

import { expertsData, type Expert } from "@/data/mocks/experts";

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
 * One therapist (the chosen "Stat" design). A hairline box on surface, led by
 * a round portrait and, at the right, the years in a small paper tag; the name,
 * role and fee; the next open slot; six focuses in two columns; the voice intro (play + wave);
 * then Book a session and Profile. Cards in a row share a height; the footer
 * sits at the bottom.
 */
export const ExpertCard = ({ expert }: { expert: Expert }) => {
  const { title, years } = splitRole(expert.role);
  const number = years.match(/\d+/)?.[0];
  return (
    <article className="group flex h-full flex-col rounded-card border border-foreground bg-surface p-5">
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
      <p className="mt-3 flex items-center gap-2 font-sans text-body-s">
        <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${expert.next ? "bg-tomato" : "bg-line"}`} />
        {expert.next ? (
          <>
            <span className="text-muted">{L.next}</span>
            <span className="font-medium">{expert.next}</span>
          </>
        ) : (
          <span className="text-muted">{L.noSlot}</span>
        )}
      </p>
      <p className="mt-4 font-mono text-label text-muted uppercase">{L.worksWith}</p>
      <ul className="mt-2 grid list-none grid-cols-2 gap-x-3 gap-y-1 p-0">
        {expert.focuses.slice(0, 6).map((focus) => (
          <li key={focus} className="flex items-center gap-2 font-sans text-body-s">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-tomato" />
            {focus}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        <VoiceLine name={expert.name} label={L.voice} playLabel={L.play} pauseLabel={L.pause} />
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4">
          {expert.next ? (
            <a href={expert.bookHref} className="focus-ring inline-flex items-center gap-2 font-sans text-body-s font-medium text-tomato">
              {L.book}
              <Arrow className={`transition-transform ${EASE} group-hover:translate-x-0.5`} />
            </a>
          ) : (
            <span />
          )}
          <a href={expert.profileHref} aria-label={`${L.profile}: ${expert.name}`} className="focus-ring font-sans text-body-s font-medium underline underline-offset-4">
            {L.profile}
          </a>
        </div>
      </div>
    </article>
  );
};
