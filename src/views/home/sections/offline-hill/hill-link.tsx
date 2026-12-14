"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

import { animated, useSpring } from "@react-spring/web";
import { useState } from "react";

import { useMotionOff } from "@/hooks/use-motion-off";

export interface HillLinkProps {
  href: string;
  label: string;
  external?: boolean;
  wide?: boolean;
  /** A hairline, so a paper pill still reads on a paper ground. */
  framed?: boolean;
}

const fine = (event: React.PointerEvent) =>
  event.pointerType === "mouse" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * A paper pill. Hover lifts the same warm wash the offline pill used,
 * from under the label.
 */
export const HillLink = ({ href, label, external = false, wide = false, framed = false }: HillLinkProps) => {
  const motionOff = useMotionOff();
  const [hot, setHot] = useState(false);
  const hill = useSpring({
    y: hot ? 1 : 0,
    immediate: motionOff,
    config: { tension: 120, friction: 14 },
  });

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onPointerEnter={(event) => {
        if (fine(event)) setHot(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHot(false);
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) setHot(true);
      }}
      onBlur={() => setHot(false)}
      className={`focus-ring pointer-events-auto relative inline-flex items-center justify-center overflow-hidden rounded-pill bg-hill-ink px-gutter py-hill-brand font-sans text-body-s font-medium text-hill-shade ${wide ? "w-full" : ""} ${framed ? "border border-line" : ""}`}
    >
      <animated.span
        aria-hidden
        className="absolute top-full left-[-50%] z-0 h-[300%] w-[200%] rounded-pill bg-[radial-gradient(42%_30%_at_50%_8%,var(--hill-hour)_0%,var(--hill-hour)_50%,var(--hill-ember)_100%)]"
        style={{ transform: hill.y.to((v) => `translateY(${(-v * 1.3 / 3 * 100).toFixed(2)}%)`) }}
      />
      <span className={`relative z-10 text-center ${wide ? "" : "whitespace-nowrap"}`}>{label}</span>
    </a>
  );
};
