"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Experts"

import { useEffect, useRef } from "react";

import { useMotionOff } from "@/hooks/use-motion-off";
import { subscribeToTicker } from "@/lib/animation/ticker";
import { createFrameClock } from "@/lib/scene/per-frame";

/** Drift speed of the strip, in px per second (scaled by real frame time, so 120 Hz runs the same). */
const SPEED = 22;

/**
 * A therapist's focuses as one line that drifts left forever, each separated
 * by a “|” — the compact phone card's topics strip. Two copies run end to end
 * so the loop never shows a gap. It only moves while on screen; touching it
 * holds it. Motion off (reduced motion, the robot form): it stands still and
 * can be swiped instead. Screen readers get the plain list, not the copies.
 */
export const FocusTicker = ({ items, label }: { items: string[]; label: string }) => {
  const track = useRef<HTMLDivElement>(null);
  const motionOff = useMotionOff();

  useEffect(() => {
    const el = track.current;
    if (!el || motionOff) return;
    const unit = el.firstElementChild as HTMLElement | null;
    if (!unit) return;
    let width = unit.offsetWidth;
    const ro = new ResizeObserver(() => (width = unit.offsetWidth));
    ro.observe(unit);

    let x = 0;
    let held = false;
    let visible = false;
    let lastX = NaN;
    const clock = createFrameClock();
    const host = el.parentElement!;
    const hold = () => (held = true);
    const release = () => (held = false);
    host.addEventListener("pointerdown", hold);
    host.addEventListener("pointerup", release);
    host.addEventListener("pointercancel", release);
    host.addEventListener("pointerleave", release);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      clock.reset();
    });
    io.observe(host);

    const off = subscribeToTicker((now) => {
      if (!visible) return;
      const { dt } = clock.tick(now);
      if (held) return;
      x -= SPEED * dt;
      if (width > 0 && x <= -width) x += width;
      const rx = Math.round(x * 10) / 10;
      if (rx !== lastX) {
        lastX = rx;
        el.style.transform = `translate3d(${rx}px, 0, 0)`;
      }
    }, () => 0);
    return () => {
      off();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointerdown", hold);
      host.removeEventListener("pointerup", release);
      host.removeEventListener("pointercancel", release);
      host.removeEventListener("pointerleave", release);
    };
  }, [motionOff]);

  const line = (
    <>
      {items.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span className="px-2">{item}</span>
          <span aria-hidden className="text-line">|</span>
        </span>
      ))}
    </>
  );

  return (
    <div
      className={`relative border-y border-line py-2 font-sans text-label whitespace-nowrap text-foreground [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] ${
        motionOff ? "overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : "overflow-hidden"
      }`}
    >
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <span className="sr-only">{label}</span>
      <div ref={track} aria-hidden className="flex w-max will-change-transform">
        <span className="flex shrink-0">{line}</span>
        <span className="flex shrink-0">{line}</span>
      </div>
    </div>
  );
};
