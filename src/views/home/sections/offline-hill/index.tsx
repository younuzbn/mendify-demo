// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

import type { OfflineHillData } from "@/data/mocks/offline-hill";

import { HillPlate } from "./plate";
import { HillStage } from "./stage";

/**
 * The home hero. Quietly's hill is the picture; the clinic introduction
 * sits over it. The headline is the page's only h1.
 */
export const OfflineHill = ({ data }: { data: OfflineHillData }) => {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-bleed
      data-first-screen
      className="group/hill relative flex min-h-[max(100svh,var(--spacing-hill-photo),var(--spacing-hill-min))] flex-col overflow-clip bg-hill-field text-hill-ink touch-pan-y"
    >
      <HillPlate media={data.media} mark={data.mark} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-full bg-[linear-gradient(to_right,color-mix(in_srgb,var(--hill-shade)_62%,transparent),transparent_78%)] lg:w-[46%]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-hill-earth top-hill-photo md:hidden" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 z-10 h-hill-fade bg-[linear-gradient(to_bottom,transparent,var(--hill-earth))] top-hill-fade-top md:hidden" />
      <HillStage />
    </section>
  );
};
