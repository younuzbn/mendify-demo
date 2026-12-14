// 📖 Docs: obsidian/frontend/home-blocks.md → "Puzzle"

import { Cta } from "@/components/ui/cta";
import { SECTION_LEAD, SECTION_TITLE } from "@/components/ui/section-header";
import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { isPhoto, puzzleData } from "@/data/mocks/puzzle";

import { PuzzleWall } from "./wall";

/**
 * Puzzle wall — six interlocking pieces under the stories spiral.
 * The pieces fly in and snap; the pink piece follows the cursor into the
 * empty socket. Reduced motion and the robot form get the wall assembled.
 */
export const Puzzle = () => {
  const { title, lead, rating, cta, note, pieces } = puzzleData;
  return (
    <section id="puzzle" aria-labelledby="puzzle-title" className="overflow-x-clip bg-background px-page py-section">
      <RevealGroup className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div className="min-w-0">
          <RevealItem>
            <h2 id="puzzle-title" className={SECTION_TITLE}>
              {title}
            </h2>
          </RevealItem>
          <RevealItem delay={60} className="mt-4">
            <p className={SECTION_LEAD}>{lead}</p>
          </RevealItem>
        </div>
        <RevealItem delay={120} className="flex flex-col items-start gap-3 xl:items-end">
          <p className="m-0 font-sans text-body-s font-semibold whitespace-nowrap">{rating}</p>
          <Cta href={cta.href} variant="secondary">
            {cta.label}
          </Cta>
        </RevealItem>
      </RevealGroup>

      <PuzzleWall content={puzzleData} />

      <ul className="sr-only">
        {pieces.map((piece) => (
          <li key={piece.key}>{isPhoto(piece) ? piece.alt : `${piece.quote} — ${piece.name}, ${piece.role}`}</li>
        ))}
        <li>{note}</li>
      </ul>
    </section>
  );
};
