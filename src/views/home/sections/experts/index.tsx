// 📖 Docs: obsidian/frontend/home-blocks.md → "Experts"

import { Cta } from "@/components/ui/cta";
import { SECTION_TITLE } from "@/components/ui/section-header";
import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { expertsData } from "@/data/mocks/experts";

import { ExpertCard } from "./expert-card";

const STAGGER = 70;

/**
 * Experts — the mendify.in therapist block: the heading with “See all
 * therapists” beside it, and eight cards (`expert-card.tsx`). Two compact cards
 * across a phone (four on one screen), two full ones from 561, four from 769.
 */
export const Experts = () => {
  const { title, browse, cards } = expertsData;
  return (
    <section
      id="experts"
      aria-labelledby="experts-title"
      data-bleed
      className="bg-surface px-page py-section"
    >
      {/* The heading on the left, the way in on the right, one hairline under both. */}
      <RevealGroup className="flex flex-col items-start gap-5 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <RevealItem>
          <h2 id="experts-title" className={SECTION_TITLE}>
            {title}
          </h2>
        </RevealItem>
        <RevealItem delay={STAGGER}>
          <Cta href={browse.href} variant="secondary">
            {browse.label}
          </Cta>
        </RevealItem>
      </RevealGroup>

      <RevealGroup
        as="ul"
        className="mt-stack grid list-none grid-cols-2 gap-3 p-0 md:gap-gutter lg:grid-cols-4"
      >
        {cards.map((expert, index) => (
          <RevealItem
            key={expert.profileHref}
            as="li"
            delay={(index % 4) * STAGGER}
            className="min-w-0"
          >
            <ExpertCard expert={expert} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
};
