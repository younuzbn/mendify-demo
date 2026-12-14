"use client";

import { animated, useSpring } from "@react-spring/web";

import { useShown } from "@/components/common/reveal";
import { useMotionOff } from "@/hooks/use-motion-off";

/**
 * Counts up once when the grid enters. The finished figure is in the HTML
 * for readers and crawlers; the ticking digits are hidden from them.
 * Motion off: the finished figure from the first paint.
 */
export const CountStat = ({ value, suffix }: { value: number; suffix: string }) => {
  const motionOff = useMotionOff();
  const shown = useShown();
  const { n } = useSpring({
    n: motionOff || shown ? value : 0,
    immediate: motionOff,
    config: { tension: 80, friction: 22 },
  });

  return (
    <>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <animated.span aria-hidden className="shrink-0 font-sans text-h2 font-semibold tabular-nums">
        {n.to((v) => `${Math.round(v)}${suffix}`)}
      </animated.span>
    </>
  );
};
