"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Mimo story"

import { animated } from "@react-spring/web";
import { useRef } from "react";

import { mimoData } from "@/data/mocks/mimo";

import { easeOut2, lerp, seg, useScrub } from "./motion";

const out = (v: number, a: number, b: number) => easeOut2(seg(v, a, b));

/**
 * What happens at Mendify, on plum. Over 260 svh the stage holds while “Mend”
 * slides in from the left and “ify” from the right until they meet as one
 * word; the two steps (Talk, Heal) arrive under it, the line settles a touch
 * larger, and “Small steps. Real change.” closes it — the script line
 * underlined in honey as it lands.
 */
export const MimoName = () => {
  const { name } = mimoData;
  const ref = useRef<HTMLElement>(null);
  const p = useScrub(ref, "top top", "bottom bottom", 1);

  return (
    <section ref={ref} aria-labelledby="mimo-name-title" className="relative h-[calc(var(--screen)*2.6)] bg-mimo-ink">
      <div className="sticky top-0 flex h-frame flex-col items-center justify-center overflow-clip px-page text-center text-mimo-ground">
        <animated.p
          className="mb-6 font-sans text-label tracking-[0.35em] text-mimo-accent uppercase"
          style={{ opacity: p.to((v) => out(v, 0, 0.14)), transform: p.to((v) => `translate3d(0, ${(1 - out(v, 0, 0.14)) * 20}px, 0)`) }}
        >
          {name.kicker}
        </animated.p>

        <animated.h2
          id="mimo-name-title"
          className="flex font-display text-mimo-word leading-display font-extrabold whitespace-nowrap [font-variation-settings:'SOFT'_100]"
          style={{ transform: p.to((v) => `scale(${lerp(1, 1.06, out(v, 0.52, 0.81))})`) }}
        >
          <animated.span
            className="text-mimo-ground"
            style={{
              opacity: p.to((v) => out(v, 0, 0.48)),
              transform: p.to((v) => `translate3d(${(1 - out(v, 0, 0.48)) * -140}%, 0, 0)`),
            }}
          >
            {name.mend}
          </animated.span>
          <animated.span
            className="text-mimo-accent"
            style={{
              opacity: p.to((v) => out(v, 0, 0.48)),
              transform: p.to((v) => `translate3d(${(1 - out(v, 0, 0.48)) * 260}%, 0, 0)`),
            }}
          >
            {name.ify}
          </animated.span>
        </animated.h2>

        <dl className="mt-8 flex flex-col gap-2 font-sans text-body-m text-mimo-haze md:flex-row md:gap-[10vw]">
          {name.defs.map((d, i) => {
            const a = i === 0 ? 0.26 : 0.33;
            const dir = i === 0 ? -1 : 1;
            return (
              <animated.div
                key={d.term}
                className="flex justify-center gap-2"
                style={{
                  opacity: p.to((v) => out(v, a, a + 0.19)),
                  transform: p.to((v) => `translate3d(${(1 - out(v, a, a + 0.19)) * 40 * dir}px, 0, 0)`),
                }}
              >
                <dt className="font-medium text-mimo-glow">{d.term}</dt>
                <dd>— {d.meaning}</dd>
              </animated.div>
            );
          })}
        </dl>

        <animated.p
          className="mt-10 font-display text-h3 font-semibold text-mimo-ground"
          style={{
            opacity: p.to((v) => out(v, 0.57, 0.81)),
            transform: p.to((v) => `translate3d(0, ${(1 - out(v, 0.57, 0.81)) * 40}px, 0)`),
          }}
        >
          {name.result}{" "}
          <span className="relative inline-block font-script font-normal text-mimo-accent">
            {name.resultScript}
            <animated.span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-0.5 origin-left rounded-full bg-mimo-glow"
              style={{ transform: p.to((v) => `scaleX(${out(v, 0.74, 0.92)})`) }}
            />
          </span>
        </animated.p>
      </div>
    </section>
  );
};
