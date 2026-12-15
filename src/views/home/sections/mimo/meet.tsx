"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Mimo story"

import { animated } from "@react-spring/web";
import Image from "next/image";
import { useRef } from "react";

import { mimoData } from "@/data/mocks/mimo";

import { backOut, easeOut2, lerp, seg, useScrub } from "./motion";

/** The timeline, as fractions of the 300 svh scroll. */
const T = { mimo: [0, 0.27], halo: [0.05, 0.32], pollen: [0.16, 0.32], turn: [0.27, 0.67], detail: 0.267, step: 0.093, pop: 0.133 } as const;

/** Where each design note sits around Mimo (antennae, wings, eyes, body, footprint, pollen). */
const SPOTS = [
  "md:top-[2%] md:left-[4%]",
  "md:top-0 md:right-[2%]",
  "md:top-[42%] md:-left-[6%]",
  "md:right-0 md:bottom-[22%] xl:right-[-4%]",
  "md:bottom-[2%] md:left-[10%]",
  "md:right-[2%] md:bottom-0 xl:right-[26%]",
];

/** Two decimals: server and client must print the same numbers. */
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Pollen around Mimo: placed by index (no randomness, so server and client agree). */
const POLLEN = Array.from({ length: 24 }, (_, i) => {
  const a = i * 2.39996; // golden angle
  const r = 22 + ((i * 37) % 26);
  return { x: r2(50 + Math.cos(a) * r), y: r2(50 + Math.sin(a) * r), s: 0.4 + ((i * 53) % 100) / 100, k: i };
});

/**
 * Meet Mimo. The stage holds for 300 svh: the intro rises, Mimo flies in from
 * the upper right onto a honey halo, pollen gathers, and the six design notes
 * pop in one after another while Mimo turns gently towards you. The pollen
 * drifts with the scroll rather than on its own loop.
 */
export const MimoMeet = () => {
  const { meet } = mimoData;
  const ref = useRef<HTMLElement>(null);
  const p = useScrub(ref, "top top", "bottom bottom", 0.8);

  return (
    <section
      ref={ref}
      aria-labelledby="mimo-meet-title"
      className="relative h-[calc(var(--screen)*3)] bg-[linear-gradient(180deg,var(--mimo-ground),var(--mimo-mist)_30%)]"
    >
      <div className="sticky top-0 mx-auto grid h-frame max-w-[90rem] grid-cols-1 content-center items-center gap-6 overflow-clip px-page lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[3vw]">
        <div className="pt-header lg:pt-0">
          {[
            <p key="k" className="mb-4 font-sans text-label tracking-[0.35em] text-mimo-ink-soft uppercase">
              {meet.kicker}
            </p>,
            <h2 key="t" id="mimo-meet-title" className="font-display text-h1 font-bold text-mimo-ink [font-variation-settings:'SOFT'_100]">
              {meet.title} <span className="text-mimo-accent">{meet.titleAccent}</span>
            </h2>,
            <p key="l" className="mt-6 max-w-[30ch] font-sans text-body-l text-mimo-copy max-lg:hidden">
              {meet.lead}
            </p>,
          ].map((child, i) => (
            <animated.div
              key={child.key}
              style={{
                opacity: p.to((v) => easeOut2(seg(v, i * 0.027, 0.13 + i * 0.027))),
                transform: p.to((v) => `translate3d(0, ${(1 - easeOut2(seg(v, i * 0.027, 0.13 + i * 0.027))) * 60}px, 0)`),
              }}
            >
              {child}
            </animated.div>
          ))}
        </div>

        <div className="relative mx-auto w-full max-w-[52rem] max-lg:max-w-[min(100%,60vh)] max-md:max-w-none">
        <div className="relative mx-auto grid aspect-[1/0.9] w-full place-items-center max-md:w-[min(100%,38vh)]">
          <animated.div
            aria-hidden
            className="absolute aspect-square w-[72%] rounded-full bg-[radial-gradient(circle,var(--mimo-glow-soft)_0%,transparent_70%)]"
            style={{ transform: p.to((v) => `scale(${easeOut2(seg(v, T.halo[0], T.halo[1]))})`) }}
          />

          <animated.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ opacity: p.to((v) => seg(v, T.pollen[0], T.pollen[1])) }}
          >
            {POLLEN.map((d) => (
              <animated.i
                key={d.k}
                className="absolute size-1.5 rounded-full bg-mimo-glow shadow-[0_0_8px_var(--mimo-glow)]"
                style={{
                  left: `${d.x}%`,
                  top: `${d.y}%`,
                  opacity: p.to((v) => r2(0.35 + 0.65 * Math.abs(Math.sin(v * 9 + d.k)))),
                  transform: p.to(
                    (v) => `translate3d(${r2(Math.sin(v * 7 + d.k) * 30)}px, ${r2(Math.cos(v * 6 + d.k * 1.3) * 40)}px, 0) scale(${d.s})`,
                  ),
                }}
              />
            ))}
          </animated.div>

          <animated.div
            className="relative z-10 w-[62%]"
            style={{
              opacity: p.to((v) => Math.min(1, seg(v, T.mimo[0], T.mimo[1]) * 2)),
              transform: p.to((v) => {
                const e = 1 - (1 - seg(v, T.mimo[0], T.mimo[1])) ** 2;
                const turn = seg(v, T.turn[0], T.turn[1]);
                return `translate3d(${lerp(300, 0, e)}px, ${lerp(-200, 0, e)}px, 0) rotate(${lerp(30, 0, e) - 6 * turn}deg) scale(${lerp(0.3, 1, e) * lerp(1, 1.04, turn)})`;
              }),
            }}
          >
            <Image
              src={meet.mimo.src}
              width={meet.mimo.width}
              height={meet.mimo.height}
              alt={meet.mimoAlt}
              sizes="(min-width: 1024px) 32vw, 60vw"
              className="h-auto w-full drop-shadow-mimo-float"
            />
          </animated.div>
        </div>

          {/* Around Mimo from 768; under it, two by three, on a phone. */}
          <ul className="z-20 m-0 mt-2 grid list-none grid-cols-2 gap-1.5 p-0 md:absolute md:inset-0 md:mt-0 md:block">
            {meet.details.map((d, i) => {
              const a = T.detail + i * T.step;
              return (
                <animated.li
                  key={d.title}
                  className={`flex min-w-0 items-start gap-3 rounded-xl border border-background bg-background/90 px-2.5 py-2 font-sans text-caption text-mimo-ink-soft shadow-mimo-tag backdrop-blur-md md:absolute md:w-max md:max-w-64 md:gap-3 md:rounded-2xl md:p-3 md:text-body-s ${SPOTS[i]}`}
                  style={{
                    opacity: p.to((v) => seg(v, a, a + T.pop * 0.6)),
                    transform: p.to((v) => {
                      const t = seg(v, a, a + T.pop);
                      return `translate3d(0, ${(1 - t) * 30}px, 0) scale(${lerp(0.6, 1, backOut(t, 2))})`;
                    }),
                  }}
                >
                  {/* A honey index (from 561), then the note: title over a short reason. */}
                  <span
                    aria-hidden
                    className="hidden size-7 shrink-0 place-items-center rounded-full bg-mimo-glow-soft text-label font-semibold text-mimo-ink tabular-nums md:grid"
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <b className="block font-display text-label leading-tight font-bold text-mimo-ink md:text-body-m md:whitespace-nowrap">{d.title}</b>
                    <span className="mt-0.5 block leading-snug">{d.note}</span>
                  </span>
                </animated.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
