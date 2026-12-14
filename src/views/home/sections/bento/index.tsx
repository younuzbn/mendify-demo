// 📖 Docs: obsidian/frontend/home-blocks.md → "Proof"

import { SECTION_EYEBROW, SECTION_LEAD, SECTION_TITLE } from "@/components/ui/section-header";
import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { bentoData } from "@/data/mocks/bento";

import { BentoCardView } from "./cards";

/**
 * Proof grid — a centred line over nine tiles. Numbers count once.
 * Each photograph is a still you can step through. Motion off: the
 * figures are finished and the stills change without a fade.
 */
export const Bento = () => {
  const { eyebrow, title, lead, listLabel, columns } = bentoData;
  return (
    <section id="proof" aria-labelledby="proof-title" className="overflow-x-clip bg-background px-page py-section text-foreground">
      <RevealGroup className="mx-auto mb-block max-w-[51.25rem] text-center">
        <RevealItem>
          <p className={SECTION_EYEBROW}>{eyebrow}</p>
        </RevealItem>
        <RevealItem delay={60}>
          <h2 id="proof-title" className={`${SECTION_TITLE} mx-auto mt-2`}>
            <span className="md:block">{title[0]} </span>
            <span className="md:block">{title[1]}</span>
          </h2>
        </RevealItem>
        <RevealItem delay={120}>
          <p className={`${SECTION_LEAD} mx-auto mt-4`}>{lead}</p>
        </RevealItem>
      </RevealGroup>

      <RevealGroup className="mx-auto max-w-[70.625rem]">
        <div role="list" aria-label={listLabel} className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {columns.map((column) => (
            <div key={column[0].key} className="flex flex-col gap-3 max-xl:contents xl:h-[64.6875rem]">
              {column.map((card) => (
                <BentoCardView key={card.key} card={card} />
              ))}
            </div>
          ))}
        </div>
      </RevealGroup>
    </section>
  );
};
