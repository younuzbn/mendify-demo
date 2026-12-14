// 📖 Docs: obsidian/frontend/sections/gutter-home.md → "05 Latest"

import { Cta } from "@/components/ui/cta";
import { SECTION_EYEBROW, SECTION_LEAD, SECTION_TITLE } from "@/components/ui/section-header";
import { Label } from "@/components/ui/label";
import { latestData } from "@/data/mocks/latest";
import { fl } from "@/lib/breakpoints";

import { HelixMount } from "./helix-mount";
import { SpinIcon } from "./spin-icon";

/**
 * 05 Latest — the helix of client stories under “Hear what our clients say”.
 * The block is the frame's height (1216 / 1237 / 1132 / 890) and clips the
 * column; its top padding is half a block gap (Topics → Latest).
 */
/** 1440: the frame's 1216 + 40 — a card crawling low keeps clear of the
 *  «Next issue» strip (Diana; at rest the cards end 36 above it, moving they dipped to ~25). */
const LATEST_H = 1216 + 40;
export const Latest = () => {
  const { label, title, lead, link, hint, count, cards, notes } = latestData;
  return (
    <section
      id="latest"
      aria-labelledby="latest-title"
      data-bleed
      className="relative overflow-hidden"
      style={{ height: fl(LATEST_H, 1237, 1132, 890) }}
    >
      <HelixMount cards={cards} />

      <div className="pointer-events-none relative mx-auto flex h-full max-w-ceiling flex-col px-page pb-section pt-[calc(var(--block-padding)/2)]">
        <div className="flex flex-col items-center text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div>
            <p className={SECTION_EYEBROW}>{label}</p>
            <h2 id="latest-title" className={`${SECTION_TITLE} mx-auto mt-2 lg:mx-0`}>
              {title}
            </h2>
            <p className={`${SECTION_LEAD} mx-auto mt-4 lg:mx-0`}>{lead}</p>
          </div>
          <Cta href={link.href} variant="secondary" className="pointer-events-auto mt-6 lg:mt-0">
            {link.label}
          </Cta>
        </div>

        {/* The posts as a real list — the helix is a picture of them. */}
        <ul className="sr-only">
          {notes.map((note) => (
            <li key={note.text}>
              <a href={note.href} className="pointer-events-auto">
                {note.text}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between">
          <p className="flex items-center gap-2 font-mono text-label font-medium uppercase">
            <SpinIcon />
            {hint}
          </p>
          <Label as="p">{count}</Label>
        </div>
      </div>
    </section>
  );
};
