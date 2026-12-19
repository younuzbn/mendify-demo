"use client";

// 📖 Docs: obsidian/frontend/shell.md → "Background music"

import { animated, useSprings } from "@react-spring/web";
import { useEffect } from "react";

import { CONSENT_STORAGE_KEY } from "@/components/common/Cookie/consent-flag";
import { useRobot } from "@/components/common/robot-view";
import { useMotionOff } from "@/hooks/use-motion-off";
import { useSound } from "@/hooks/use-sound";

export interface SoundCopy {
  /** The looping track, under `public/`. */
  src: string;
  /** Accessible name while the music plays. */
  muteLabel: string;
  /** Accessible name while it is muted or not started. */
  playLabel: string;
}

/** Bar height (scaleY of the bar box) when quiet. */
const REST = 0.2;

/**
 * Four bars, each with its own range and spring, so the laps drift apart and
 * read as sound rather than a metronome. `still` is the frozen height with
 * motion off.
 */
const BARS = [
  { low: 0.3, high: 0.9, tension: 90, friction: 12, still: 0.55 },
  { low: 0.45, high: 1, tension: 140, friction: 14, still: 0.9 },
  { low: 0.25, high: 0.75, tension: 70, friction: 10, still: 0.4 },
  { low: 0.35, high: 0.95, tension: 115, friction: 13, still: 0.7 },
] as const;

const GESTURES = ["pointerdown", "keydown", "touchend"] as const;

/** True when the visitor answered the consent banner on an earlier visit. */
const decidedBefore = (): boolean => {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
};

/**
 * Header music toggle: a speaker (crossed out when muted) and sound bars that
 * move while the loop plays.
 *
 * The loop starts on the visitor's answer to the consent banner (`Cookie/`).
 * A returning visitor sees no banner, so their first tap or key press anywhere
 * starts it instead. A muted choice is kept between visits. The tab going to
 * the background pauses it; coming back resumes it.
 */
export const SoundToggle = ({ sound }: { sound: SoundCopy }) => {
  const robot = useRobot();
  const motionOff = useMotionOff();
  const configure = useSound((s) => s.configure);
  const start = useSound((s) => s.start);
  const toggle = useSound((s) => s.toggle);
  const muted = useSound((s) => s.muted);
  const playing = useSound((s) => s.playing);

  useEffect(() => {
    if (robot) return;
    configure(sound.src);
  }, [robot, configure, sound.src]);

  // Returning visitor: no banner to click, so the first gesture starts it.
  // A press on this toggle is left to its own click.
  useEffect(() => {
    if (robot || !decidedBefore()) return;
    const onGesture = (e: Event) => {
      if (e.target instanceof Element && e.target.closest("[data-sound-toggle]")) return;
      useSound.getState().start();
    };
    const stop = useSound.subscribe((s) => {
      if (s.playing || s.muted) remove();
    });
    const remove = () => {
      GESTURES.forEach((g) => window.removeEventListener(g, onGesture, true));
      stop();
    };
    GESTURES.forEach((g) => window.addEventListener(g, onGesture, true));
    return remove;
  }, [robot]);

  // Background tab: pause; back: resume what was playing.
  useEffect(() => {
    if (robot) return;
    let resume = false;
    const onVisibility = () => {
      const s = useSound.getState();
      if (document.hidden) {
        resume = s.playing;
        s.suspend();
      } else if (resume) {
        resume = false;
        s.start();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [robot]);

  const active = playing && !muted;

  const [bars] = useSprings(
    BARS.length,
    (i) => {
      const bar = BARS[i];
      // Playing: bounce between low and high. Quiet: settle to REST.
      // Motion off: no loop (it would hang the page), a fixed height instead.
      return {
        from: { s: active && !motionOff ? bar.low : REST },
        to: { s: !active ? REST : motionOff ? bar.still : bar.high },
        loop: !motionOff && active ? { reverse: true } : false,
        immediate: motionOff,
        config: active ? { tension: bar.tension, friction: bar.friction } : { tension: 200, friction: 26 },
      };
    },
    [active, motionOff],
  );

  if (robot) return null;

  // Not started yet (no gesture so far) → the press starts it; else it mutes / unmutes.
  const onClick = () => (!muted && !playing ? start() : toggle());

  return (
    <button
      type="button"
      data-sound-toggle
      aria-pressed={active}
      aria-label={active ? sound.muteLabel : sound.playLabel}
      onClick={onClick}
      className="focus-ring flex items-center gap-1.5 rounded-[0.125rem] py-1 transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-70"
    >
      <svg viewBox="0 0 20 20" fill="none" aria-hidden className="size-5">
        <path
          d="M3 8v4h3l4 3.5v-11L6 8H3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {muted ? (
          <path d="m13.5 7.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        ) : (
          <path
            d="M13.5 7.2a4 4 0 0 1 0 5.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        )}
      </svg>
      <span aria-hidden className="flex h-4 items-center gap-0.5">
        {bars.map((bar, i) => (
          <animated.span
            key={i}
            className="block h-full w-0.5 rounded-full bg-current"
            style={{ transform: bar.s.to((v) => `scaleY(${v})`) }}
          />
        ))}
      </span>
    </button>
  );
};
