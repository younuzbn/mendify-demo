"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

import { animated, useSpring } from "@react-spring/web";
import { useLayoutEffect, useRef, useState } from "react";

import { useIntro } from "@/hooks/use-intro";
import { useMotionOff } from "@/hooks/use-motion-off";

import { hillScreenBox, type HillScreenBox } from "./frame";

/** A small breath on the glass: a little smaller, then a little larger. */
const SHRINK = 0.94;
const ZOOM = 1.06;
const BREATH = [{ scale: ZOOM }, { scale: SHRINK }];
const REST = { scale: 1 };

export interface ScreenMarkProps {
  src: string;
  label: string;
}

/**
 * The Mendify mark, centred on the television glass, above the picture.
 * It shrinks and zooms slightly while the page is loading, then settles.
 * Reduced motion and the robot form leave it still.
 */
export const ScreenMark = ({ src, label }: ScreenMarkProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<HillScreenBox | null>(null);
  const motionOff = useMotionOff();
  const phase = useIntro((s) => s.phase);
  const breathing = phase !== "done" && !motionOff;
  const { scale } = useSpring({
    from: REST,
    to: breathing ? BREATH : REST,
    loop: breathing,
    immediate: motionOff,
    config: { tension: 70, friction: 16 },
  });

  useLayoutEffect(() => {
    const node = ref.current?.parentElement;
    if (!node) return;
    const apply = () => {
      const rect = node.getBoundingClientRect();
      const next = hillScreenBox(rect.width, rect.height);
      setBox((prev) =>
        prev &&
        prev.left === next.left &&
        prev.top === next.top &&
        prev.width === next.width &&
        prev.height === next.height &&
        prev.radius === next.radius
          ? prev
          : next,
      );
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={box ? "pointer-events-none absolute z-10 overflow-hidden" : "pointer-events-none invisible absolute"}
      style={
        box
          ? { left: box.left, top: box.top, width: box.width, height: box.height, borderRadius: box.radius }
          : undefined
      }
    >
      <div className="flex size-full items-center justify-center">
        <animated.img
          src={src}
          alt={label}
          width={512}
          height={487}
          draggable={false}
          decoding="async"
          loading="eager"
          fetchPriority="low"
          className="w-hill-mark aspect-square max-w-full object-contain"
          style={{ scale }}
        />
      </div>
    </div>
  );
};
