// 📖 Docs: obsidian/frontend/home-blocks.md → "Stories"

import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { startingData } from "@/data/mocks/starting";

/** A star the typeface does not carry. Sized in em so it sits with the unit. */
const Star = () => (
  <svg viewBox="0 0 20 20" aria-hidden className="inline-block h-[0.7em] w-[0.7em] align-[-0.05em]">
    <path fill="currentColor" d="m10 1.4 2.5 5.1 5.6.8-4 3.9 1 5.5L10 14l-5.1 2.7 1-5.5-4-3.9 5.6-.8L10 1.4Z" />
  </svg>
);

/**
 * Four care figures under the film: 2k+ sessions, 50+ therapists, 1+ cities,
 * 4.8★. The questions that used to follow now sit above the footer (`faq/`).
 */
export const Figures = () => {
  const { figures } = startingData;
  return (
    <section aria-label="Mendify in numbers" className="px-page pb-section pt-stack">
      <RevealGroup as="ul" className="m-0 grid list-none grid-cols-2 gap-x-gutter gap-y-8 p-0 lg:grid-cols-4">
        {figures.map((figure, index) => (
          <RevealItem
            as="li"
            key={figure.label}
            delay={index * 80}
            className={`min-w-0 text-center ${index > 0 ? "lg:border-l lg:border-foreground lg:pl-gutter" : ""}`}
          >
            <p className="flex items-baseline justify-center gap-1 font-sans font-medium">
              <span className="text-h2">{figure.value}</span>
              <span className="text-title-l">
                {figure.mark === "star" ? (
                  <>
                    <Star />
                    <span className="sr-only"> stars</span>
                  </>
                ) : (
                  figure.mark
                )}
              </span>
            </p>
            <p className="mt-2 font-sans text-body-s text-balance">{figure.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
};
