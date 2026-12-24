"use client";

// 📖 Docs: obsidian/frontend/find-therapist.md → "Card designs (review)" → "Motion"
//
// The three moving parts of a therapist card, all springs (@react-spring/web):
//
// - `Press`    — buttons and links dip to 95% while pressed and spring back.
// - `Services` — the focus areas as a row of chips that slides sideways in a
//                loop, paused off screen and under the pointer.
// - `Voice`    — the voice intro: a play button and vertical bars that move
//                while it plays, the played part filling in brand purple, a
//                running time; one plays at a time.
//
// Every loop reads `useMotionOff()` (reduced motion and the robot form switch
// on `skipAnimation`, under which a loop would hang the page). With motion off
// the services row is a still, scrollable row (the copy is hidden by
// `motion-reduce:`), and the voice bars rest.

import { animated, easings, useSpring } from "@react-spring/web";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { useMotionOff } from "@/hooks/use-motion-off";

/* ───────────────────────── Press ───────────────────────── */

const PRESS = { tension: 520, friction: 24 };

/** The press dip: spread the returned handlers and style onto the pressable element. */
const usePress = () => {
  const [{ s }, api] = useSpring(() => ({ s: 1, config: PRESS }));
  const down = () => void api.start({ s: 0.95 });
  const up = () => void api.start({ s: 1 });
  return {
    style: { scale: s },
    onPointerDown: down,
    onPointerUp: up,
    onPointerLeave: up,
    onPointerCancel: up,
  };
};

/** A link that dips while pressed. */
export const PressLink = ({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label?: string;
  className: string;
  children: ReactNode;
}) => {
  const press = usePress();
  return (
    <animated.a href={href} aria-label={label} className={className} {...press}>
      {children}
    </animated.a>
  );
};

/* ───────────────────────── Services ───────────────────────── */

/** Milliseconds per chip for one lap: slow enough to read. */
const MS_PER_CHIP = 2600;

const CHIP_TONE = {
  light: "bg-surface text-foreground",
  dark: "bg-inverse/10 text-inverse",
  glass: "bg-background/70 text-foreground",
} as const;
export type ChipTone = keyof typeof CHIP_TONE;

/** True while `ref` is on screen. */
const useOnScreen = <T extends Element>() => {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: "64px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
};

/**
 * The focus areas as a sliding row of chips. The list is drawn twice and the
 * track slides one copy's width per lap, so the loop has no seam. Edges fade
 * out. Paused off screen and while the pointer is over it; `reverse` slides
 * the other way. The first copy is the list (labelled); the second is hidden
 * from assistive tech and, with reduced motion, from view.
 */
export const Services = ({
  items,
  label,
  tone = "light",
  reverse = false,
  className = "",
}: {
  items: readonly string[];
  label: string;
  tone?: ChipTone;
  reverse?: boolean;
  className?: string;
}) => {
  const motionOff = useMotionOff();
  const [ref, onScreen] = useOnScreen<HTMLDivElement>();
  const [held, setHeld] = useState(false);
  const run = onScreen && !held && !motionOff;

  const { x } = useSpring({
    from: { x: 0 },
    to: { x: 1 },
    loop: !motionOff,
    pause: !run,
    config: { duration: Math.max(3, items.length) * MS_PER_CHIP, easing: easings.linear },
  });

  const chip = `shrink-0 rounded-full px-2.5 py-0.5 font-sans lg:py-1 text-body-s font-medium whitespace-nowrap ${CHIP_TONE[tone]}`;
  const copy = (hidden: boolean) => (
    <ul
      aria-label={hidden ? undefined : label}
      aria-hidden={hidden || undefined}
      className={`m-0 flex shrink-0 list-none gap-1.5 p-0 pr-1.5 ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {items.map((s) => (
        <li key={s} className={chip}>
          {s}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={ref}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      className={`min-w-0 overflow-hidden mask-x-from-85% motion-reduce:overflow-x-auto motion-reduce:[scrollbar-width:none] ${className}`}
    >
      <animated.div
        className="flex w-max"
        style={{ x: x.to((v) => `${(reverse ? v - 1 : -v) * 50}%`) }}
      >
        {copy(false)}
        {copy(true)}
      </animated.div>
    </div>
  );
};

/* ───────────────────────── Voice ───────────────────────── */

/** The intro's length while there is no audio file: the bars fill over this. */
const INTRO_MS = 30_000;
/** The bars' resting shape (share of the row height), like a recorded voice. */
const BARS = [
  0.32, 0.5, 0.42, 0.78, 0.56, 0.94, 0.7, 0.38, 0.82, 0.48, 0.64, 1, 0.36, 0.74, 0.52, 0.9, 0.44,
  0.8, 0.6, 0.96, 0.4, 0.68, 0.5, 0.86, 0.42, 0.72, 0.56, 0.34,
];

/** One intro plays at a time: starting one stops the last. */
let stopPlaying: { id: string; stop: () => void } | null = null;

/**
 * Bar colours are classes (switched as playback passes each bar), never an
 * animated colour value: react-spring resolves `var(--…)` to rgba on the
 * client, which would not match the server HTML.
 */
const VOICE_TONE = {
  light: { pill: "border-line bg-background", played: "bg-tomato", rest: "bg-muted", time: "text-muted" },
  dark: { pill: "border-inverse/20 bg-inverse/10", played: "bg-pink", rest: "bg-inverse/50", time: "text-inverse/70" },
  glass: { pill: "border-background/60 bg-background/70 backdrop-blur-[16px]", played: "bg-tomato", rest: "bg-muted", time: "text-muted" },
} as const;
export type VoiceTone = keyof typeof VOICE_TONE;

const clock = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/**
 * The voice intro. Press play: the bars rise and fall like speech, the played
 * part fills in purple from the left, and the time counts down; press again
 * to pause, where it holds. At the end it resets. There is no audio file yet
 * (as on the home card) — this is the shape the real player will take.
 */
export const Voice = ({
  name,
  playLabel,
  pauseLabel,
  label,
  tone = "light",
  className = "",
}: {
  name: string;
  playLabel: string;
  pauseLabel: string;
  label: string;
  tone?: VoiceTone;
  className?: string;
}) => {
  const id = useId();
  const motionOff = useMotionOff();
  const press = usePress();
  const [playing, setPlaying] = useState(false);
  /** How many bars playback has passed. */
  const [played, setPlayed] = useState(0);
  const T = VOICE_TONE[tone];
  const n = BARS.length;

  // The wave: a phase that loops while playing (never under motion off).
  const { p } = useSpring({
    from: { p: 0 },
    to: { p: 1 },
    loop: playing && !motionOff,
    pause: !playing || motionOff,
    config: { duration: 1400, easing: easings.linear },
  });
  // Playback progress, 0 → 1 over the intro.
  const [{ prog }, api] = useSpring(() => ({ prog: 0 }));

  const stop = () => {
    api.stop();
    setPlaying(false);
    if (stopPlaying?.id === id) stopPlaying = null;
  };

  useEffect(
    () => () => {
      if (stopPlaying?.id === id) stopPlaying = null;
    },
    [id],
  );

  const toggle = () => {
    if (playing) return stop();
    if (stopPlaying && stopPlaying.id !== id) stopPlaying.stop();
    stopPlaying = { id, stop };
    setPlaying(true);
    if (motionOff) return; // still: the icon swaps, nothing moves
    const start = prog.get() >= 1 ? 0 : prog.get();
    void api.start({
      from: { prog: start },
      to: { prog: 1 },
      config: { duration: (1 - start) * INTRO_MS, easing: easings.linear },
      onChange: ({ value }) => {
        const k = Math.floor(value.prog * n);
        setPlayed((prev) => (prev === k ? prev : k));
      },
      onRest: ({ finished }) => {
        if (!finished) return;
        setPlaying(false);
        setPlayed(0);
        api.set({ prog: 0 });
        if (stopPlaying?.id === id) stopPlaying = null;
      },
    });
  };

  return (
    <div className={`flex h-9 min-w-0 items-center gap-2 rounded-full border py-1 pr-3 pl-1 lg:h-10 ${T.pill} ${className}`}>
      <animated.button
        type="button"
        aria-pressed={playing}
        aria-label={`${playing ? pauseLabel : playLabel} ${name}`}
        onClick={toggle}
        {...press}
        className="focus-ring grid size-7 shrink-0 lg:size-8 place-items-center rounded-full bg-tomato text-inverse transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-foreground"
      >
        <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-3.5" fill="currentColor">
          <path d={playing ? "M7 6h3.2v12H7zM13.8 6H17v12h-3.2z" : "M8.5 6.2v11.6L18.5 12 8.5 6.2z"} />
        </svg>
      </animated.button>
      <span className="sr-only">{label}</span>
      <span aria-hidden className="flex h-5 min-w-0 flex-1 items-center justify-between gap-px overflow-hidden">
        {BARS.map((h, i) => (
          <animated.span
            key={`bar-${i}`}
            className={`w-0.5 shrink-0 origin-center rounded-full transition-colors duration-[var(--duration-fast)] ease-entrance ${i < played ? T.played : T.rest}`}
            style={{
              height: `${Math.round(h * 100)}%`,
              scaleY: p.to((v) => {
                if (!playing || motionOff) return 1;
                const a = Math.sin((v + i * 0.13) * Math.PI * 2);
                const b = Math.sin((v * 2 + i * 0.37) * Math.PI * 2);
                return 0.3 + 0.7 * Math.abs(0.6 * a + 0.4 * b);
              }),
            }}
          />
        ))}
      </span>
      <animated.span aria-hidden className={`shrink-0 font-sans text-body-s tabular-nums ${T.time}`}>
        {prog.to((v) => clock((1 - v) * INTRO_MS))}
      </animated.span>
    </div>
  );
};
