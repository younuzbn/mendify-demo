// 📖 Docs: obsidian/frontend/home-blocks.md → "Start"

import Image from "next/image";

import { Cta } from "@/components/ui/cta";
import { SECTION_LEAD, SECTION_TITLE } from "@/components/ui/section-header";
import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { startData } from "@/data/mocks/start";

import { RoseLoop } from "./rose-loop";

/** Frosted glass on the roses, as the footer panel. */
const GLASS = "border border-background/70 bg-background/60 backdrop-blur-[16px]";

/**
 * Before the questions: one conversation, two ways in, then the three steps,
 * all on the frosted orange roses (the still, and the loop over it when motion
 * is on). Quiet, Apple-like type: a semibold headline with tight tracking,
 * centred; the steps are frosted glass cards. It sits inside `ClosingGround`:
 * the top starts on surface (as Archive) and the roses are masked away at
 * both edges, so it melts into Archive above and the FAQ's wash below.
 */
export const Start = () => {
  const { title, lead, background, primary, secondary, unsure, assessment, steps } = startData;

  return (
    <section id="start" aria-labelledby="start-title" className="relative isolate overflow-clip py-section">
      {/* Blend: the top starts on surface (Archive's ground) and dissolves into the closing wash
          behind; the roses are masked to nothing at both edges, so the wash shows at the foot. */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-2/5 bg-[linear-gradient(to_bottom,var(--surface),transparent)]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,var(--foreground)_24%,var(--foreground)_64%,transparent)]"
      >
        <Image
          src={background.still}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <RoseLoop src={background.loop} />
      </div>

      <RevealGroup className="mx-auto flex max-w-[75rem] flex-col items-center px-page text-center">
        <RevealItem>
          <h2 id="start-title" className={`${SECTION_TITLE} mx-auto`}>
            {title}
          </h2>
        </RevealItem>
        <RevealItem delay={60}>
          <p className={`${SECTION_LEAD} mx-auto mt-4`}>{lead}</p>
        </RevealItem>
        <RevealItem delay={120}>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Cta href={primary.href}>{primary.label}</Cta>
            <Cta href={secondary.href} variant="glass" external>
              {secondary.label}
            </Cta>
          </div>
          <p className="mt-5 font-sans text-body-s text-foreground/70">
            {unsure}{" "}
            <a href={assessment.href} className="focus-ring rounded-sm font-semibold text-tomato underline underline-offset-4">
              {assessment.label}
            </a>
          </p>
        </RevealItem>

        <ol className="mt-stack grid w-full list-none gap-3 p-0 text-left md:grid-cols-3 md:gap-4">
          {steps.map((step, index) => (
            <RevealItem as="li" key={step.title} delay={180 + index * 60} className={`rounded-card p-5 md:p-6 ${GLASS}`}>
              <span aria-hidden className="grid size-8 place-items-center rounded-full bg-tomato font-sans text-body-s font-semibold text-inverse">
                {index + 1}
              </span>
              <h3 className="mt-4 font-sans text-body-m font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-1 font-sans text-body-s text-muted">{step.body}</p>
            </RevealItem>
          ))}
        </ol>
      </RevealGroup>
    </section>
  );
};
