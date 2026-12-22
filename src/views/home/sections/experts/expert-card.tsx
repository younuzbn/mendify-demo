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
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    focusable="false"
    className={`size-4 ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * One therapist (the chosen "Stat" design). A hairline box on surface, led by
 * a round portrait and the years, joined in one white capsule (photo left, years right); the name,
 * role and fee; the next open slot; six focuses in two columns; the voice intro (play + wave);
 * then Book a session and Profile. Cards in a row share a height; the footer
 * sits at the bottom.
 */
export const ExpertCard = ({ expert }: { expert: Expert }) => {
  const { title, years } = splitRole(expert.role);
  const number = years.match(/\d+/)?.[0];
  return (
    <article className="group flex h-full min-w-0 flex-col rounded-card border border-foreground bg-surface p-3 md:p-5">
      {/* One white capsule: the photo (white background) at the left, the years at the right. */}
      <div className="flex items-center justify-between gap-2 rounded-full border border-line bg-background p-1 pr-3 md:gap-4 md:p-1.5 md:pr-5">
        <a
          href={expert.profileHref}
          aria-label={expert.name}
          className="focus-ring relative size-12 shrink-0 overflow-hidden rounded-full bg-background md:size-20"
        >
          <Image
            src={expert.src}
            alt=""
            fill
            sizes="(min-width: 561px) 5rem, 3rem"
            className="object-cover object-top"
          />
        </a>
        {number && (
          <p className="m-0 flex min-w-0 flex-col items-end text-right">
            <span className="font-sans text-body-m leading-none font-medium text-tomato md:text-title-m">
              {number}
            </span>
            <span className="mt-0.5 font-sans text-tab text-muted md:hidden">
              {L.practiceShort}
            </span>
            <span className="mt-1 hidden font-sans text-body-s leading-tight text-muted md:inline">
              {L.practice}
            </span>
          </p>
        )}
      </div>
      <h3 className="mt-3 truncate font-sans text-body-m font-medium md:mt-5 md:text-title-m">
        <a href={expert.profileHref} className="focus-ring">
          {expert.name}
        </a>
      </h3>
      <p className="mt-1 font-sans text-label text-muted md:text-body-s">
        <span className="block truncate md:inline">{title}</span>
        <span className="max-md:hidden"> · </span>
        <span className="block font-medium text-foreground md:inline md:font-normal md:text-muted">
          {expert.fee}
        </span>
      </p>
      <p className="mt-2 flex min-w-0 items-center gap-1 font-sans text-tab md:mt-3 md:gap-2 md:text-body-s">
        <span
          aria-hidden
          className={`size-1.5 shrink-0 rounded-full ${expert.next ? "bg-tomato" : "bg-line"}`}
        />
        {expert.next ? (
          <>
            <span className="text-muted">{L.next}</span>
            <span className="truncate font-medium">{expert.next}</span>
          </>
        ) : (
          <span className="text-muted">{L.noSlot}</span>
        )}
      </p>
      <p className="mt-4 font-mono text-label text-muted uppercase max-md:sr-only">
        {L.worksWith}
      </p>
      <ul className="mt-2 grid list-none grid-cols-1 gap-y-0.5 p-0 md:grid-cols-2 md:gap-x-3 md:gap-y-1">
        {expert.focuses.slice(0, 6).map((focus, i) => (
          <li
            key={focus}
            className={`flex min-w-0 items-center gap-1.5 font-sans text-label md:gap-2 md:text-body-s ${i > 1 ? "max-md:hidden" : ""}`}
          >
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full bg-tomato"
            />
            {focus}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-3 md:pt-5">
        <VoiceLine
          name={expert.name}
          label={L.voice}
          playLabel={L.play}
          pauseLabel={L.pause}
        />
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3 md:mt-4 md:gap-4 md:pt-4">
          {expert.next ? (
            <a
              href={expert.bookHref}
              className="focus-ring inline-flex items-center gap-1 font-sans text-label font-medium whitespace-nowrap text-tomato md:gap-2 md:text-body-s"
            >
              <span className="md:hidden">{L.bookShort}</span>
              <span className="max-md:hidden">{L.book}</span>
              <Arrow
                className={`transition-transform ${EASE} group-hover:translate-x-0.5`}
              />
            </a>
          ) : (
            <span />
          )}
          <a
            href={expert.profileHref}
            aria-label={`${L.profile}: ${expert.name}`}
            className="focus-ring font-sans text-label font-medium underline underline-offset-4 md:text-body-s"
          >
            {L.profile}
          </a>
        </div>
      </div>
    </article>
  );
};
