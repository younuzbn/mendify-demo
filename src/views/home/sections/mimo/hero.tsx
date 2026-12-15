"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Mimo story"

import { animated, useSpring } from "@react-spring/web";
import Image from "next/image";
import { useRef } from "react";

import { MaskLine } from "@/components/common/mask-line";
import { mimoData } from "@/data/mocks/mimo";
import { useIntro } from "@/hooks/use-intro";
import { useMotionOff, useStill } from "@/hooks/use-motion-off";
import { tween } from "@/hooks/use-reveal";

import { along, easeIn1, easeInOut1, easeOut2, lerp, seg, to2, useScrub, type Point } from "./motion";

/** Mimo's way in after the count, in rem from where it rests (the prototype's path). */
const FLY_IN: readonly Point[] = [[37.5, 18.75], [18.75, -7.5], [5, 3.75], [0, 0]];
/** And out, as the page scrolls on: up and away to the left — Mimo leads the way. */
const FLY_OUT: readonly Point[] = [[0, 0], [-12.5, -3.75], [-32.5, 2.5], [-56.25, -23.75]];

/** The bridge's entrance window on the hero's scroll (0–1): after the words have mostly gone. */
const BRIDGE_IN = [0.55, 0.8] as const;
/** Where the headline has fully lifted away (it used to linger to 0.87 and leave the stage bare). */
const HEADLINE_OUT = 0.55;

/**
 * The home's first screen. “A safe space to heal.” rises out of its masks, the
 * Mendify burst opens behind it, and Mimo flies in on a curve. Scrolling on
 * (220 svh, the stage stays put): the burst turns and grows, the words lift
 * away, and Mimo drifts out to the left. The headline is the page's only h1.
 */
export const MimoHero = () => {
  const { hero } = mimoData;
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  const motionOff = useMotionOff();
  const done = useIntro((s) => s.phase === "done") || still;
  const p = useScrub(ref, "top top", "bottom bottom", 0);

  const intro = useSpring({ t: done ? 1 : 0, immediate: still, config: tween(2600) });
  const burst = useSpring({ t: done ? 1 : 0, immediate: still, config: tween(2400) });
  // Mimo's idle hover: a slow breath up and down. A loop, so it reads motion-off.
  const bob = useSpring({
    from: { y: 0, r: 0 },
    to: { y: -0.875, r: -3 },
    loop: !motionOff && { reverse: true },
    pause: !done || motionOff,
    config: { duration: 2400, easing: easeInOut1 },
  });

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      data-first-screen
      className="relative h-[calc(var(--screen)*2.2)] bg-mimo-ground"
    >
      <div className="sticky top-0 grid h-frame place-items-center overflow-clip bg-[radial-gradient(120%_70%_at_50%_120%,var(--mimo-haze)_0%,transparent_60%),linear-gradient(180deg,var(--mimo-ground-warm)_0%,var(--mimo-ground)_100%)]">
        {/* Mimo first in the source: the preloader waits on the first screen's first image. */}
        <animated.div
          className="absolute right-[6vw] bottom-[12vh] z-30 w-mimo-hero max-md:right-[2vw] max-md:bottom-[9vh]"
          style={{
            transform: p.to((v) => {
              const t = easeInOut1(seg(v, 0.13, 1));
              const [x, y] = along(FLY_OUT, t);
              return `translate3d(${x}rem, ${y}rem, 0) scale(${lerp(1, 0.55, t)}) rotate(${lerp(0, -8, t)}deg)`;
            }),
          }}
        >
          <animated.div
            style={{
              opacity: intro.t.to((t) => Math.min(1, t * 3)),
              transform: intro.t.to((t) => {
                const e = 1 - (1 - t) ** 2;
                const [x, y] = along(FLY_IN, e);
                return `translate3d(${x}rem, ${y}rem, 0) rotate(${lerp(18, 0, e)}deg)`;
              }),
            }}
          >
            <animated.div style={{ transform: to2(bob.y, bob.r, (y, r) => `translate3d(0, ${y}rem, 0) rotate(${r}deg)`) }}>
              <Image
                src={hero.mimo.src}
                width={hero.mimo.width}
                height={hero.mimo.height}
                alt={hero.mimoAlt}
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 28vw, 50vw"
                className="h-auto w-full drop-shadow-mimo-float"
              />
            </animated.div>
          </animated.div>
        </animated.div>

        <animated.div
          aria-hidden
          className="pointer-events-none absolute top-[6vh] -right-[6vw] w-[min(70vw,45rem)]"
          style={{
            // On screen through the load at its resting faintness (it is the phone's
            // LCP, like the hill was); the intro only spins it into place.
            opacity: p.to((v) => lerp(0.22, 0.35, v)),
            transform: to2(burst.t, p, (t, v) => {
              const e = 1 - 2 ** (-10 * t);
              return `rotate(${lerp(-90, 0, e) + v * 140}deg) scale(${lerp(1, 1.7, v)})`;
            }),
          }}
        >
          {/* Eager: on a phone the burst is the largest thing on the first screen (the LCP). */}
          <Image
            src={hero.burst.src}
            width={hero.burst.width}
            height={hero.burst.height}
            alt=""
            priority
            sizes="(min-width: 1024px) 45rem, 70vw"
            className="h-auto w-full"
          />
        </animated.div>

        <animated.div
          className="relative z-20 w-full px-page max-md:mt-[18vh] max-md:self-start"
          style={{
            // Gone by HEADLINE_OUT, so the bridge below never shares the stage with it.
            opacity: p.to((v) => 1 - easeIn1(seg(v, 0, HEADLINE_OUT))),
            transform: p.to((v) => `translate3d(0, ${-30 * easeIn1(seg(v, 0, HEADLINE_OUT))}%, 0)`),
          }}
        >
          {/* First-screen text enters by mask at full opacity, never a fade (fix catalog §7). */}
          <h1 id="hero-title" className="font-display text-display font-bold text-mimo-ink uppercase [font-variation-settings:'SOFT'_100]">
            <MaskLine show={done} instant={still} duration={1600}>
              {hero.lines[0]}
            </MaskLine>
            <MaskLine show={done} instant={still} delay={120} duration={1600}>
              {hero.lines[1].replace(hero.accent, "")}
              <span className="text-mimo-accent">{hero.accent}</span>
            </MaskLine>
          </h1>
          <p className="mt-6 font-script text-title-l text-mimo-ink-soft">
            <MaskLine show={done} instant={still} delay={700} duration={1200}>
              {hero.sub}
            </MaskLine>
          </p>
        </animated.div>

        {/* The bridge: as the headline and Mimo leave, a line that hands over to the name
            rises in the stage's lower half, and stays as the plum section scrolls over it. */}
        <animated.div
          className="pointer-events-none absolute inset-x-0 bottom-[16vh] z-20 flex flex-col items-center px-page text-center max-md:bottom-[18vh]"
          style={{
            opacity: p.to((v) => easeOut2(seg(v, BRIDGE_IN[0], BRIDGE_IN[1]))),
            transform: p.to((v) => `translate3d(0, ${(1 - easeOut2(seg(v, BRIDGE_IN[0], BRIDGE_IN[1]))) * 48}px, 0)`),
          }}
        >
          <p className="mb-4 font-sans text-label tracking-[0.35em] text-mimo-accent uppercase">{hero.bridge.kicker}</p>
          <p className="font-display text-h2 font-bold text-mimo-ink [font-variation-settings:'SOFT'_100]">
            {hero.bridge.line}
          </p>
          <p className="mt-1 font-script text-title-l text-mimo-ink-soft">{hero.bridge.script}</p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-sans text-body-m text-mimo-ink-soft">
            {hero.bridge.facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-mimo-accent" />
                {fact}
              </li>
            ))}
          </ul>
          <animated.span
            aria-hidden
            className="mt-8 block h-12 w-px origin-top bg-[linear-gradient(var(--mimo-accent),transparent)]"
            style={{ transform: p.to((v) => `scaleY(${easeOut2(seg(v, 0.7, 0.95))})`) }}
          />
        </animated.div>

      </div>
    </section>
  );
};
