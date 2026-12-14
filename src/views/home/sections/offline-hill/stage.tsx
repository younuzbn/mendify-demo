"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

import { animated, useSpring } from "@react-spring/web";

import { MaskLine } from "@/components/common/mask-line";
import { heroData } from "@/data/mocks/hero";
import { useIntro } from "@/hooks/use-intro";
import { useStill } from "@/hooks/use-motion-off";
import { tween } from "@/hooks/use-reveal";

import { HillLink } from "./hill-link";

/** After the count: the title, then the lead and the two actions. */
const T = { title: 100, after: 400 };

const useIntroDone = () => {
  const still = useStill();
  return useIntro((s) => s.phase === "done") || still;
};

/**
 * The clinic introduction, left of the television and centred in the sky.
 * On a phone it stays in the upper sky so the set remains below it.
 */
export const HillStage = () => {
  const { kicker, title, lead, actions } = heroData;
  const done = useIntroDone();
  const still = useStill();
  const after = useSpring({
    opacity: done ? 1 : 0,
    y: done ? 0 : 16,
    delay: done && !still ? T.after : 0,
    immediate: still,
    config: tween(600),
  });

  return (
    <div className="pointer-events-none relative z-20 flex flex-1 flex-col justify-start px-page pt-[calc(var(--spacing-header)+var(--spacing-page))] pb-page lg:justify-center">
      <div data-hero-column className="flex w-full max-w-[32rem] flex-col gap-5 lg:max-w-[calc(var(--col)*5+var(--gutter)*4)]">
        <animated.p
          className="m-0 font-sans text-body-s font-medium text-hill-ink"
          style={{ opacity: after.opacity, transform: after.y.to((v) => `translate3d(0, ${v}px, 0)`) }}
        >
          {kicker}
        </animated.p>
        <h1 id="hero-title" className="flex flex-col font-sans text-h2 font-semibold tracking-tight text-hill-ink">
          {title.map((line, i) => (
            <MaskLine key={line} show={done} instant={still} delay={T.title + i * 120}>
              {line}
            </MaskLine>
          ))}
        </h1>
        <animated.div
          className="flex max-w-[28rem] flex-col items-start gap-6"
          style={{ opacity: after.opacity, transform: after.y.to((v) => `translate3d(0, ${v}px, 0)`) }}
        >
          <p className="m-0 text-pretty font-sans text-body-l text-hill-ink">{lead}</p>
          <div className="flex flex-wrap gap-3">
            {actions.map((action) => (
              <HillLink key={action.href} href={action.href} label={action.label} />
            ))}
          </div>
        </animated.div>
      </div>
    </div>
  );
};
