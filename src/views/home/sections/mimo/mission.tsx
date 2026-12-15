"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Mimo story"

import { animated, useSprings } from "@react-spring/web";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { mimoData } from "@/data/mocks/mimo";
import { useMotionOff } from "@/hooks/use-motion-off";

import { backOut, easeOut2, lerp, seg, useScrub } from "./motion";

const EASE = "duration-[var(--duration-fast)] ease-entrance";

/** Seven hearts rising from Mimo, each on its own lane and pace. */
const HEARTS = Array.from({ length: 7 }, (_, i) => ({
  left: 32 + ((i * 41) % 36),
  drift: ((i * 29) % 160) - 80,
  rise: 16 + ((i * 17) % 13),
  turn: ((i * 23) % 60) - 30,
  size: 0.7 + ((i * 31) % 60) / 100,
  ms: 4200 + ((i * 370) % 1600),
  delay: i * 700,
}));

/**
 * The mission. As it scrolls in, the title, the promise and the quote rise in
 * turn, Mimo settles onto its stone with a small bounce, and the way to begin
 * arrives last. While the section is on screen, hearts drift up from Mimo —
 * looping springs that stop off screen and never run with motion off.
 */
export const MimoMission = () => {
  const { mission } = mimoData;
  const ref = useRef<HTMLElement>(null);
  const motionOff = useMotionOff();
  const [inView, setInView] = useState(false);
  const p = useScrub(ref, "top bottom", "center center", 1);

  useEffect(() => {
    const el = ref.current;
    if (!el || motionOff) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [motionOff]);

  const [hearts] = useSprings(
    HEARTS.length,
    (i) => ({
      from: { t: 0 },
      to: { t: 1 },
      delay: HEARTS[i].delay,
      loop: !motionOff,
      pause: !inView || motionOff,
      config: { duration: HEARTS[i].ms },
    }),
    [inView, motionOff],
  );

  /** The reveal runs between 30% and 100% of the way in (the prototype's “top 70%”). */
  const rise = (a: number, b: number, dist = 60) => ({
    opacity: p.to((v) => easeOut2(seg(seg(v, 0.3, 1), a, b))),
    transform: p.to((v) => `translate3d(0, ${(1 - easeOut2(seg(seg(v, 0.3, 1), a, b))) * dist}px, 0)`),
  });

  return (
    <section
      ref={ref}
      aria-labelledby="mimo-mission-title"
      className="relative flex min-h-[calc(var(--screen)*1.2)] flex-col items-center overflow-clip bg-[radial-gradient(90%_60%_at_50%_100%,var(--mimo-haze),transparent_70%)] px-page pt-[22vh] pb-section text-center"
    >
      {!motionOff && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {hearts.map(({ t }, i) => {
            const h = HEARTS[i];
            return (
              <animated.div
                key={i}
                className="absolute top-[78%] w-5"
                style={{
                  left: `${h.left}%`,
                  opacity: t.to((v) => (v < 0.15 ? v / 0.15 : v > 0.7 ? (1 - v) / 0.3 : 1) * 0.85),
                  transform: t.to(
                    (v) =>
                      `translate3d(${h.drift * v}px, ${-h.rise * easeOut2(v)}rem, 0) rotate(${h.turn * v}deg) scale(${lerp(0.4, h.size, Math.min(1, v * 5))})`,
                  ),
                }}
              >
                <Image src={mission.heart.src} width={mission.heart.width} height={mission.heart.height} alt="" className="h-auto w-full" />
              </animated.div>
            );
          })}
        </div>
      )}

      <animated.p className="mb-4 font-sans text-label tracking-[0.35em] text-mimo-ink-soft uppercase" style={rise(0, 0.45)}>
        {mission.kicker}
      </animated.p>
      <animated.h2
        id="mimo-mission-title"
        className="font-display text-h1 font-bold text-mimo-ink [font-variation-settings:'SOFT'_100]"
        style={rise(0.09, 0.55)}
      >
        {mission.title}
        <br />
        <span className="text-mimo-accent">{mission.titleAccent}</span>
      </animated.h2>
      <animated.p className="mt-7 max-w-[40ch] font-sans text-body-l text-mimo-copy" style={rise(0.18, 0.64, 40)}>
        {mission.body}
      </animated.p>
      <animated.p className="mt-9 font-script text-title-l text-mimo-ink-soft" style={rise(0.27, 0.73, 40)}>
        {mission.quote}
      </animated.p>

      <animated.div
        className="relative mt-[4vh] w-[clamp(13.75rem,26vw,22.5rem)]"
        style={{
          opacity: p.to((v) => easeOut2(seg(seg(v, 0.3, 1), 0.27, 0.6))),
          transform: p.to((v) => {
            const t = seg(seg(v, 0.3, 1), 0.27, 0.73);
            return `translate3d(0, ${(1 - t) * 160}px, 0) scale(${lerp(0.7, 1, backOut(t, 1.4))})`;
          }),
        }}
      >
        <Image
          src={mission.mimo.src}
          width={mission.mimo.width}
          height={mission.mimo.height}
          alt={mission.mimoAlt}
          sizes="(min-width: 1024px) 26vw, 60vw"
          className="h-auto w-full drop-shadow-mimo-float"
        />
      </animated.div>

      <animated.div className="mt-12" style={rise(0.55, 1, 20)}>
        <a
          href={mission.cta.href}
          className={`focus-ring inline-block rounded-full border-[1.5px] border-mimo-ink px-9 py-4 font-sans text-label tracking-[0.2em] text-mimo-ink uppercase transition-colors ${EASE} hover:bg-mimo-ink hover:text-mimo-ground`}
        >
          {mission.cta.label}
        </a>
      </animated.div>
    </section>
  );
};
