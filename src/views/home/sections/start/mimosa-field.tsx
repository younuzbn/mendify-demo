"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Start"

import { animated, easings, useSpring } from "@react-spring/web";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { useMotionOff } from "@/hooks/use-motion-off";

/** A feathery mimosa frond: a curved rib with paired leaflets, in a 200 × 120 box. */
const FROND_LEAFLETS = Array.from({ length: 11 }, (_, i) => {
  const t = (i + 1) / 12;
  const x = 10 + t * 175;
  const y = 100 - Math.sin(t * Math.PI * 0.9) * 55 - t * 20;
  const size = 16 - t * 7;
  return { x, y, size };
});

const Frond = ({ className }: { className: string }) => (
  <svg viewBox="0 0 200 120" aria-hidden focusable="false" className={className}>
    <path d="M10 100 Q 90 40 190 30" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
    {FROND_LEAFLETS.map(({ x, y, size }) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <ellipse cx={0} cy={-size * 0.9} rx={size * 0.28} ry={size} fill="currentColor" transform="rotate(-25)" />
        <ellipse cx={0} cy={size * 0.9} rx={size * 0.28} ry={size} fill="currentColor" transform="rotate(25)" />
      </g>
    ))}
  </svg>
);

interface FlowerProps {
  burst: string;
  /** Where the flower stands (left edge, width, height from the floor) as utilities, per breakpoint. */
  place: string;
  /** Stem bend (−1 left … 1 right), the frond's side, and the sway's phase and size. */
  bend: number;
  frond: "left" | "right";
  sway: { rotate: number; drift: number; duration: number; delay: number };
  live: boolean;
}

/**
 * One mimosa: the brand burst on a long stem with a frond, all softened by one
 * blur (painted once — only the wrapper's transform moves, so the blur is not
 * redrawn per frame). It sways from the stem's foot like the roses did in the wind.
 */
const Flower = ({ burst, place, bend, frond, sway, live }: FlowerProps) => {
  const motionOff = useMotionOff();
  const { t } = useSpring({
    from: { t: 0 },
    to: { t: 1 },
    loop: !motionOff && { reverse: true },
    pause: motionOff || !live,
    delay: sway.delay,
    config: { duration: sway.duration, easing: easings.easeInOutSine },
  });
  const stem = `M50 100 Q ${50 + bend * 22} 55 50 6`;

  return (
    <animated.div
      className={`absolute bottom-0 origin-bottom will-change-transform ${place}`}
      style={{
        transform: t.to((v) => {
          const s = v * 2 - 1;
          return `translate3d(${s * sway.drift}%, 0, 0) rotate(${s * sway.rotate}deg)`;
        }),
      }}
    >
      <div className="relative size-full blur-lg">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden focusable="false" className="absolute inset-0 size-full text-mimo-ink-soft/45">
          <path d={stem} fill="none" stroke="currentColor" strokeWidth={18} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <Frond
          className={`absolute top-[46%] w-[85%] text-mimo-ink-soft/40 ${frond === "left" ? "right-1/2 -scale-x-100" : "left-1/2"}`}
        />
        <div className="absolute top-0 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2">
          {/* The pom-pom's soft body, so the head reads as a bloom once blurred, then the brand burst over it. */}
          <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,var(--mimo-accent)_0%,var(--mimo-accent)_40%,transparent_72%)]" />
          <Image src={burst} alt="" fill sizes="60vw" className="object-contain" />
        </div>
      </div>
    </animated.div>
  );
};

/**
 * The Start section's ground: the brand book's mimosa, blooming out of focus
 * on cream with lavender and rose light at the edges — the same frosted,
 * blurred mood the roses had. Two flowers sway on slow springs, only while
 * the section is near the screen; motion off (reduced motion, the robot form)
 * shows them still.
 */
export const MimosaField = ({ burst }: { burst: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setLive(Boolean(entry?.isIntersecting)), { rootMargin: "25% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="absolute inset-0 overflow-hidden bg-mimo-ground bg-[radial-gradient(60%_55%_at_0%_75%,var(--mimo-haze),transparent_70%),radial-gradient(55%_50%_at_100%_90%,var(--mimo-haze),transparent_70%),radial-gradient(45%_40%_at_8%_100%,var(--mimo-accent),transparent_70%)]"
    >
      <Flower
        burst={burst}
        place="left-[2%] h-[52%] w-[44%] md:left-[20%] md:h-[66%] md:w-[24%]"
        bend={-0.6}
        frond="right"
        sway={{ rotate: 2.4, drift: 3, duration: 5200, delay: 0 }}
        live={live}
      />
      <Flower
        burst={burst}
        place="left-[54%] h-[44%] w-[44%] md:left-[56%] md:h-[58%] md:w-[24%]"
        bend={0.7}
        frond="left"
        sway={{ rotate: -2, drift: 2.4, duration: 6100, delay: 900 }}
        live={live}
      />
    </div>
  );
};
