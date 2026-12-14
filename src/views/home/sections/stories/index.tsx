// 📖 Docs: obsidian/frontend/home-blocks.md → "Stories"

import { SECTION_EYEBROW, SECTION_LEAD, SECTION_TITLE } from "@/components/ui/section-header";
import { RevealClip, RevealGroup, RevealItem } from "@/components/common/reveal";
import { Photo } from "@/components/ui/photo";
import { storiesData, type Story } from "@/data/mocks/stories";
import { Figures } from "./figures";

const STAGGER = 80;
const EASE = "duration-[var(--duration-fast)] ease-entrance";

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);


/**
 * The film and the way further in. From 1024: the title, the lead and four
 * numbered rows on the left (7 columns); the short on the right (5 columns)
 * in a rounded frame on a pink offset backing, its caption under it.
 */
const Feature = ({ story, family }: { story: Story; family: typeof storiesData.family }) => (
  <RevealGroup
    as="article"
    id={story.id}
    aria-labelledby={`${story.id}-title`}
    className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-gutter"
  >
    <div className="min-w-0 lg:col-span-7 lg:pr-8">
      <RevealItem>
        <p className={SECTION_EYEBROW}>{family.title}</p>
      </RevealItem>
      <RevealItem delay={STAGGER}>
        <h2 id={`${story.id}-title`} className={`${SECTION_TITLE} mt-2`}>
          <a href={story.href} className="focus-ring rounded-[0.125rem]">
            {story.title}
          </a>
        </h2>
      </RevealItem>
      <RevealItem delay={STAGGER * 2} className="mt-4">
        <p className={SECTION_LEAD}>{story.dek}</p>
      </RevealItem>
      <RevealItem delay={STAGGER * 3}>
        <ul className="m-0 mt-8 list-none border-t border-line p-0">
          {family.actions.map((action, index) => (
            <li key={action.label}>
              <a
                href={action.href}
                className={`focus-ring group flex items-center gap-4 border-b border-line py-4 no-underline transition-colors ${EASE} hover:border-foreground`}
              >
                <span className="w-6 shrink-0 font-mono text-label text-tomato">{String(index + 1).padStart(2, "0")}</span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-sans text-body-m font-medium">{action.label}</span>
                  <span className="font-sans text-body-s text-muted">{action.note}</span>
                </span>
                <span
                  aria-hidden
                  className={`grid size-9 shrink-0 place-items-center rounded-full border border-line transition-colors ${EASE} group-hover:border-tomato group-hover:bg-tomato group-hover:text-inverse`}
                >
                  <Arrow className={`transition-transform ${EASE} group-hover:translate-x-0.5`} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </RevealItem>
    </div>

    <div className="min-w-0 lg:col-span-5">
      <div className="relative mx-auto w-full max-w-[26rem]">
        <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-card bg-pink" />
        <RevealClip className="relative aspect-[3/4] w-full overflow-hidden rounded-card bg-foreground" duration={900}>
          {story.videoId ? (
            <iframe
              className="absolute inset-0 size-full border-0"
              src={`https://www.youtube-nocookie.com/embed/${story.videoId}`}
              title={story.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <Photo art={{ dir: "/assets/stories", name: "feature", frames: [390, 768, 1024, 1440] }} alt={story.photoAlt} className="absolute inset-0 size-full" iconClassName="size-24 xl:size-40" />
          )}
        </RevealClip>
      </div>
      <p className="mt-8 flex items-center justify-center gap-2 font-sans text-body-s text-muted">
        <span aria-hidden className="grid size-6 place-items-center rounded-full bg-tomato text-inverse">
          <svg viewBox="0 0 24 24" focusable="false" className="ml-px size-3" fill="currentColor">
            <path d="M8 6.2v11.6L18.2 12 8 6.2z" />
          </svg>
        </span>
        {storiesData.filmLabel}
      </p>
    </div>
  </RevealGroup>
);

/**
 * 02 Stories — the film beside four numbered ways further in, then four
 * figures. (The Care heading and quote card were removed 2026-12-14.)
 * The getting-started questions sit above the footer (`faq/`).
 *
 * Motion: the shared reveal; the film clips in from the bottom (0.9 s).
 */
export const Stories = () => {
  const { feature, family } = storiesData;
  return (
    <>
    <section id="stories" aria-labelledby={`${feature.id}-title`} className="px-page pt-section">
      <Feature story={feature} family={family} />
    </section>
    <Figures />
    </>
  );
};
