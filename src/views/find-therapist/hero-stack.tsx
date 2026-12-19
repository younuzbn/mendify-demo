"use client";

// 📖 Docs: obsidian/frontend/find-therapist.md → "Hero"

import { animated, to, useSprings } from "@react-spring/web";
import Image from "next/image";
import { useEffect, useState } from "react";

import { expertsData } from "@/data/mocks/experts";
import type { Therapist } from "@/data/mocks/therapists";
import { useStill } from "@/hooks/use-motion-off";

const { card: L } = expertsData;

/** Where each card rests (a loose hand) and where it goes when the stack opens. */
const REST = [
  { x: -52, y: 26, r: -7 },
  { x: 0, y: 0, r: -1 },
  { x: 52, y: 32, r: 6 },
];
const OPEN = [
  { x: -74, y: 34, r: -10 },
  { x: 0, y: -12, r: 0 },
  { x: 74, y: 40, r: 9 },
];
/** Phones: the same hand, closer together, so it fits the column. */
const NARROW = 0.62;
const WIDE = "(min-width: 769px)";
const ENTER_MS = 110;

/**
 * Three therapist cards fanned like a hand, the middle one on top. They rise
 * into place one after another on load, and open wider on hover or keyboard
 * focus (springs; transform and opacity only). Motion off and the robot form:
 * they rest in place. Each card links to the therapist's profile.
 */
export const HeroStack = ({ people }: { people: Therapist[] }) => {
  const still = useStill();
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [spread, setSpread] = useState(1);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const sync = () => setSpread(mq.matches ? 1 : NARROW);
    sync();
    mq.addEventListener("change", sync);
    const id = requestAnimationFrame(() => setEntered(true));
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", sync);
    };
  }, []);

  const [springs] = useSprings(
    people.length,
    (i) => {
      const base = (open ? OPEN : REST)[i] ?? REST[1];
      const at = { ...base, x: base.x * spread };
      return {
        from: { o: 0, x: 0, y: 64, r: 0 },
        to: entered || still ? { o: 1, ...at } : { o: 0, x: 0, y: 64, r: 0 },
        delay: entered && !open ? i * ENTER_MS : 0,
        immediate: still,
        config: { tension: 170, friction: 22 },
      };
    },
    [open, entered, still, spread],
  );

  // The middle card is drawn last, so it sits on top.
  const order = people.map((_, i) => i).sort((a, b) => (a === 1 ? 1 : b === 1 ? -1 : a - b));

  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      className="relative mx-auto h-[19rem] w-full max-w-[40rem] md:h-[22rem]"
    >
      <ul className="m-0 list-none p-0">
        {order.map((i) => {
          const p = people[i];
          const s = springs[i];
          const [title] = p.role.split(" · ");
          return (
            <animated.li
              key={p.profileHref}
              className="absolute top-2 left-1/2 w-[12.5rem] origin-bottom md:w-[17rem]"
              style={{
                opacity: s.o,
                transform: to([s.x, s.y, s.r], (x, y, r) => `translate3d(calc(-50% + ${x}%), ${y}px, 0) rotate(${r}deg)`),
              }}
            >
              <a
                href={p.profileHref}
                className="focus-ring block rounded-card border border-line bg-background p-4 text-foreground no-underline shadow-lift md:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="relative block size-12 shrink-0 overflow-hidden rounded-full bg-surface md:size-14">
                    <Image src={p.src} alt="" fill sizes="3.5rem" className="scale-[1.35] object-cover object-[50%_30%]" />
                  </span>
                  <span className="rounded-card bg-surface px-2.5 py-1 text-right font-sans text-body-s">
                    <span className="font-semibold text-tomato">{p.years}</span> <span className="text-muted">{L.practice.split(" ")[0]}</span>
                  </span>
                </div>
                <p className="m-0 mt-4 font-sans text-title-m font-semibold">{p.name}</p>
                <p className="m-0 mt-0.5 font-sans text-body-s text-muted">{title}</p>
                <p className="m-0 mt-4 flex items-center gap-2 border-t border-line pt-3 font-sans text-body-s">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-tomato" />
                  <span className="text-muted">{L.next}</span>
                  <span className="font-medium">{p.next}</span>
                </p>
                <p className="m-0 mt-3 hidden flex-wrap gap-1.5 md:flex">
                  {p.focuses.slice(0, 2).map((f) => (
                    <span key={f} className="rounded-full bg-surface px-2.5 py-1 font-sans text-body-s">
                      {f}
                    </span>
                  ))}
                </p>
              </a>
            </animated.li>
          );
        })}
      </ul>
    </div>
  );
};
