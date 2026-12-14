"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { useMotionOff } from "@/hooks/use-motion-off";

import type { BentoSlide } from "@/data/mocks/bento";

const ARROW = {
  prev: "M15 5 L8 12 L15 19",
  next: "M9 5 L16 12 L9 19",
} as const;

/**
 * Crossfade stills. Arrows, keyboard arrows, and a sideways swipe.
 * Nothing plays on its own. Motion off: the still changes with no fade.
 */
export const PhotoCarousel = ({
  slides,
  label,
  sizes,
  dense = false,
}: {
  slides: readonly BentoSlide[];
  label: string;
  sizes: string;
  dense?: boolean;
}) => {
  const motionOff = useMotionOff();
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const count = slides.length;
  const go = (next: number) => setIndex(((next % count) + count) % count);
  const current = slides[index];

  return (
    <div
      className="absolute inset-0 overflow-hidden outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-pink"
      tabIndex={0}
      role="group"
      aria-roledescription="carousel"
      aria-label={current?.alt ?? label}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(index - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          go(index + 1);
        }
      }}
      onPointerDown={(event) => {
        if ((event.target as HTMLElement).closest("button")) return;
        startX.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (startX.current === null) return;
        const delta = event.clientX - startX.current;
        startX.current = null;
        if (Math.abs(delta) > 34) go(index + (delta < 0 ? 1 : -1));
      }}
      onPointerCancel={() => {
        startX.current = null;
      }}
    >
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt=""
          fill
          sizes={sizes}
          className={`object-cover transition-opacity duration-[var(--duration-fast)] ease-entrance ${i === index ? "opacity-100" : "opacity-0"} ${motionOff ? "transition-none" : ""}`}
        />
      ))}
      {count > 1 &&
        (["prev", "next"] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            className={`focus-ring absolute top-1/2 z-10 grid -translate-y-1/2 place-items-center rounded-full bg-foreground/55 text-inverse opacity-0 transition-opacity duration-[var(--duration-fast)] ease-entrance group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-foreground/85 focus-visible:opacity-100 max-md:opacity-100 motion-reduce:transition-none ${dense ? "size-6" : "size-[1.875rem]"} ${dir === "prev" ? (dense ? "left-1.5" : "left-2.5") : dense ? "right-1.5" : "right-2.5"}`}
            onPointerUp={(event) => event.stopPropagation()}
            onClick={() => go(index + (dir === "prev" ? -1 : 1))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-[0.8125rem]" aria-hidden>
              <path d={ARROW[dir]} />
            </svg>
            <span className="sr-only">{dir === "prev" ? "Previous image" : "Next image"}</span>
          </button>
        ))}
    </div>
  );
};
