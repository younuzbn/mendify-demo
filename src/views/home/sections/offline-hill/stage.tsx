"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

import { animated, useSpring } from "@react-spring/web";
import { useEffect, useRef } from "react";

import { MaskLine } from "@/components/common/mask-line";
import { heroData } from "@/data/mocks/hero";
import { useIntro } from "@/hooks/use-intro";
import { useStill } from "@/hooks/use-motion-off";
import { tween } from "@/hooks/use-reveal";

import { crestRow, HILL_FRAME } from "./frame";
import { HillLink } from "./hill-link";

/** After the count: the title, then the lead and the two actions. */
const T = { title: 100, after: 400 };

const useIntroDone = () => {
  const still = useStill();
  return useIntro((s) => s.phase === "done") || still;
};

/**
 * The clinic introduction, on the left (desktop) or across the top (phone),
 * centred in the sky: between the header and the top of the hill under it,
 * with a page margin of air on both sides. The crest is read from the photo's
 * cover fit on resize (layout reads only, never per frame); if the sky is too
 * short for the copy, it keeps the top margin and lets the copy reach lower.
 * Before hydration (and for the robot form) the `pb-*` fallbacks put it close
 * to the same place.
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

  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    const section = el?.closest("section");
    const plate = section?.querySelector<HTMLElement>("[data-hill-scene]");
    const column = el?.querySelector<HTMLElement>("[data-hero-column]");
    if (!el || !section || !plate || !column) return;
    let frame = 0;
    const apply = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const sec = section.getBoundingClientRect();
        const p = plate.getBoundingClientRect();
        const c = column.getBoundingClientRect();
        const s = Math.max(p.width / HILL_FRAME.w, p.height / HILL_FRAME.h);
        const ox = p.left + (p.width - HILL_FRAME.w * s) / 2;
        const oy = p.top + (p.height - HILL_FRAME.h * s) / 2;
        const crest =
          oy + crestRow((c.left - ox) / s, (c.right - ox) / s) * s - sec.top;
        const css = getComputedStyle(el);
        const top = parseFloat(css.paddingTop) || 0;
        const air = parseFloat(css.paddingLeft) || 0;
        const ideal = sec.height - crest + air;
        const most = sec.height - top - c.height - air;
        el.style.paddingBottom = `${Math.round(Math.max(air, Math.min(ideal, most)))}px`;
      });
    };
    apply();
    void document.fonts?.ready.then(apply);
    const ro = new ResizeObserver(apply);
    ro.observe(section);
    ro.observe(column);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={box}
      className="pointer-events-none relative z-20 flex flex-1 flex-col justify-center px-page pt-[calc(var(--spacing-header)+var(--spacing-page))] pb-[39svh] md:pb-[37svh]"
    >
      <div
        data-hero-column
        className="flex w-full max-w-[32rem] flex-col gap-5 lg:max-w-[calc(var(--col)*5+var(--gutter)*4)]"
      >
        <animated.p
          className="m-0 font-sans text-body-s font-medium text-hill-ink"
          style={{
            opacity: after.opacity,
            transform: after.y.to((v) => `translate3d(0, ${v}px, 0)`),
          }}
        >
          {kicker}
        </animated.p>
        <h1
          id="hero-title"
          className="flex flex-col font-sans text-h2 font-semibold tracking-tight text-hill-ink"
        >
          {title.map((line, i) => (
            <MaskLine
              key={line}
              show={done}
              instant={still}
              delay={T.title + i * 120}
            >
              {line}
            </MaskLine>
          ))}
        </h1>
        <animated.div
          className="flex max-w-[28rem] flex-col items-start gap-6"
          style={{
            opacity: after.opacity,
            transform: after.y.to((v) => `translate3d(0, ${v}px, 0)`),
          }}
        >
          <p className="m-0 text-pretty font-sans text-body-l text-hill-ink">
            {lead}
          </p>
          <div className="flex flex-wrap gap-3">
            {actions.map((action) => (
              <HillLink
                key={action.href}
                href={action.href}
                label={action.label}
              />
            ))}
          </div>
        </animated.div>
      </div>
    </div>
  );
};
