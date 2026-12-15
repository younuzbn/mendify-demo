"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Experts"

import { animated, easings, useSpring } from "@react-spring/web";
import { useState } from "react";

import { useMotionOff } from "@/hooks/use-motion-off";

/** The wave's resting shape: one bar per value, as a share of the row height. */
const BARS = [
  0.35, 0.55, 0.42, 0.9, 0.6, 1, 0.72, 0.4, 0.85, 0.5, 0.68, 0.95, 0.38, 0.78, 0.55, 1, 0.48, 0.82, 0.62, 0.92, 0.4, 0.7,
  0.5, 0.88, 0.45, 0.75, 0.58, 0.9,
];

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="ml-0.5 size-3.5" fill="currentColor">
    <path d="M8 6.2v11.6L18.2 12 8 6.2z" />
  </svg>
);

const PauseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-3.5" fill="currentColor">
    <path d="M7 6h3.2v12H7zM13.8 6H17v12h-3.2z" />
  </svg>
);

interface VoiceLineProps {
  name: string;
  label: string;
  playLabel: string;
  pauseLabel: string;
  /** The phone card's small pill: a smaller button and a short wave. */
  compact?: boolean;
}

/**
 * The therapist's voice intro: a round play button and the sound wave beside
 * it, in a paper pill. Playing, the wave breathes in brand purple; paused it
 * rests in muted grey. Motion off: the wave stays still while "playing".
 * There is no audio file yet — the control is the shape the real one will take.
 */
export const VoiceLine = ({ name, label, playLabel, pauseLabel, compact = false }: VoiceLineProps) => {
  const bars = compact ? BARS.slice(0, 9) : BARS;
  const motionOff = useMotionOff();
  const [playing, setPlaying] = useState(false);

  const { p } = useSpring({
    from: { p: 0 },
    to: { p: 1 },
    loop: playing && !motionOff,
    pause: !playing || motionOff,
    config: { duration: 1100, easing: easings.linear },
  });

  return (
    <div className={`flex items-center rounded-full border border-line bg-background ${compact ? "gap-2 py-1 pr-3 pl-1" : "gap-3 py-1.5 pr-4 pl-1.5"}`}>
      <button
        type="button"
        aria-pressed={playing}
        aria-label={`${playing ? pauseLabel : playLabel} ${name}`}
        onClick={() => setPlaying((value) => !value)}
        className={`focus-ring grid ${compact ? "size-7" : "size-9"} shrink-0 place-items-center rounded-full bg-tomato text-inverse transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-foreground`}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <span className="sr-only">{label}</span>
      <span aria-hidden className={`flex min-w-0 flex-1 items-center justify-between gap-px ${compact ? "h-4" : "h-6"}`}>
        {bars.map((height, index) => (
          <animated.span
            key={`bar-${index}`}
            className={`w-0.5 origin-center rounded-full transition-colors duration-[var(--duration-fast)] ease-entrance ${playing ? "bg-tomato" : "bg-muted"}`}
            style={{
              height: `${height * 100}%`,
              transform: p.to((value) => {
                if (!playing || motionOff) return "scaleY(1)";
                const wave = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin((value + index * 0.17) * Math.PI * 2));
                return `scaleY(${wave})`;
              }),
            }}
          />
        ))}
      </span>
    </div>
  );
};
