// 📖 Docs: obsidian/frontend/find-therapist.md → "Therapist card"

import Image from "next/image";

import { Tag, type TagTone } from "@/components/ui/tag";
import { ctaClass, CtaArrow } from "@/components/ui/cta";
import { expertsData } from "@/data/mocks/experts";
import { findTherapistData } from "@/data/mocks/find-therapist";
import type { Therapist, TherapistKind } from "@/data/mocks/therapists";

const { card: L } = expertsData;
const { card: C } = findTherapistData;
const EASE = "duration-[var(--duration-fast)] ease-entrance";
const FOCUS_SHOWN = 4;

/** Who you see, as a coloured tag: psychologists pink, counsellors blue, psychiatrists purple. */
const KIND_TONE: Record<TherapistKind, TagTone> = {
  psychologist: "pink",
  counsellor: "blue",
  psychiatrist: "tomato",
};

/**
 * One therapist on the directory — a different card from the home page's.
 * Wide: the therapist's photo as a tall panel at the left (the years over it), then the kind
 * tag, name, qualification, languages and the first focuses as a line, and a
 * foot with the next slot and fee beside Book a session and Profile. On a
 * phone the panel becomes a band across the top. The whole card lifts its
 * border on hover (token-timed CSS).
 */
export const TherapistCard = ({ therapist: t }: { therapist: Therapist }) => {
  const [title] = t.role.split(" · ");
  const [qualification] = t.fact.split(" · ");
  const more = t.focuses.length - FOCUS_SHOWN;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-card border border-line bg-background transition-colors ${EASE} hover:border-foreground md:flex-row`}
    >
      {/* The photo panel: the therapist's photo, the years over it. */}
      <a
        href={t.profileHref}
        aria-label={t.name}
        className="focus-ring relative block h-56 shrink-0 overflow-hidden bg-surface md:h-auto md:w-[11rem]"
      >
        <Image
          src={t.src}
          alt=""
          fill
          sizes="(min-width: 769px) 11rem, 100vw"
          className={`object-cover object-[50%_22%] transition-transform ${EASE} group-hover:scale-[1.03]`}
        />
        <span className="absolute top-3 left-3 flex items-baseline gap-1 rounded-full bg-background px-2.5 py-1 font-sans text-body-s">
          <span className="font-semibold text-tomato">{t.years}</span>
          <span className="text-muted">{C.years(t.years)}</span>
        </span>
      </a>

      <div className="flex min-w-0 flex-1 flex-col p-5">
        <Tag tone={KIND_TONE[t.kind]} className="self-start">
          {title}
        </Tag>
        <h3 className="m-0 mt-3 font-sans text-title-m font-semibold">
          <a
            href={t.profileHref}
            className="focus-ring rounded-sm text-foreground no-underline"
          >
            {t.name}
          </a>
        </h3>
        <p className="m-0 mt-1 line-clamp-2 font-sans text-body-s text-muted">
          {qualification}
        </p>

        {t.languages.length > 0 && (
          <ul
            aria-label={C.languages}
            className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0"
          >
            {t.languages.map((l) => (
              <li
                key={l}
                className="rounded-full border border-line px-2.5 py-0.5 font-sans text-body-s"
              >
                {l}
              </li>
            ))}
          </ul>
        )}

        <p className="m-0 mt-4 mb-5 font-sans text-body-s">
          <span className="font-mono text-label text-muted uppercase">
            {C.helps}
          </span>{" "}
          {t.focuses.slice(0, FOCUS_SHOWN).join(" · ")}
          {more > 0 && <span className="text-muted"> {C.more(more)}</span>}
        </p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-line pt-4">
          <div className="font-sans text-body-s">
            <p className="m-0 flex items-center gap-2">
              <span
                aria-hidden
                className={`size-1.5 shrink-0 rounded-full ${t.next ? "bg-tomato" : "bg-line"}`}
              />
              {t.next ? (
                <>
                  <span className="text-muted">{L.next}</span>
                  <span className="font-medium">{t.next}</span>
                </>
              ) : (
                <span className="text-muted">{L.noSlot}</span>
              )}
            </p>
            <p className="m-0 mt-1 pl-3.5 text-muted">{t.fee}</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={t.profileHref}
              aria-label={`${L.profile}: ${t.name}`}
              className="focus-ring rounded-sm font-sans text-body-s font-medium underline underline-offset-4"
            >
              {L.profile}
            </a>
            {t.next && (
              <a
                href={t.bookHref}
                aria-label={`${L.book}: ${t.name}`}
                className={ctaClass("primary")}
              >
                {L.book}
                <CtaArrow />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
