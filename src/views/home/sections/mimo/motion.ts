"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Mimo story"

import { to, useSpring, type Interpolation, type SpringValue } from "@react-spring/web";
import type { RefObject } from "react";

import type { TriggerPos } from "@/components/animation/springs/progress-trigger";
import { useProgressTrigger } from "@/hooks/animation/use-progress-trigger";
import { useStill } from "@/hooks/use-motion-off";

/**
 * The scrub spring: scroll progress followed by a soft spring, so the
 * scroll-driven blocks glide rather than step (it plays the part GSAP's
 * `scrub: 1` played in the approved prototype).
 */
const SCRUB = { tension: 110, friction: 30, clamp: false } as const;

/**
 * 0–1 progress of `ref` between `start` and `end`, as a spring value. Motion off
 * (reduced motion, the robot form): a still value at `rest`, the frame the
 * block reads best in, so nothing hides and nothing waits on scroll.
 */
export const useScrub = (
  ref: RefObject<HTMLElement | null>,
  start: TriggerPos,
  end: TriggerPos,
  rest: number,
): SpringValue<number> => {
  const still = useStill();
  const { interpolatedProgress } = useProgressTrigger({
    elementRef: ref,
    start,
    end,
    enabled: !still,
    frameInterval: 0,
    config: SCRUB,
  });
  const [{ v }] = useSpring(() => ({ v: rest }));
  return still ? v : interpolatedProgress;
};

/** Where `p` sits between `a` and `b`, clamped to 0–1. */
export const seg = (p: number, a: number, b: number): number =>
  Math.min(1, Math.max(0, (p - a) / (b - a)));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/* Easings of the approved prototype. */
export const easeOutExpo = (t: number): number => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
export const easeOut2 = (t: number): number => 1 - (1 - t) ** 3;
export const easeIn1 = (t: number): number => t * t;
export const easeInOut1 = (t: number): number => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
export const backOut = (t: number, s = 1.7): number => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;

export type Point = readonly [number, number];

/**
 * A point on a Catmull-Rom curve through `pts` at `t` (0–1) — the soft
 * curved flight paths Mimo takes in and out of the first screen.
 */
export const along = (pts: readonly Point[], t: number): Point => {
  const n = pts.length - 1;
  const f = Math.min(Math.max(t, 0), 1) * n;
  const i = Math.min(Math.floor(f), n - 1);
  const u = f - i;
  const p0 = pts[Math.max(i - 1, 0)];
  const p1 = pts[i];
  const p2 = pts[i + 1];
  const p3 = pts[Math.min(i + 2, n)];
  const c = (a: number, b: number, c2: number, d: number) =>
    0.5 * (2 * b + (-a + c2) * u + (2 * a - 5 * b + 4 * c2 - d) * u * u + (-a + 3 * b - 3 * c2 + d) * u * u * u);
  return [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])];
};

/** Two spring values into one animated value. */
export const to2 = <T extends number | string>(
  a: SpringValue<number>,
  b: SpringValue<number>,
  fn: (x: number, y: number) => T,
): Interpolation<T> => to([a, b], fn);
