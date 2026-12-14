"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "FAQ"

import { animated, useSpring } from "@react-spring/web";
import { useEffect, useId, useRef, useState } from "react";

import { useRobot } from "@/components/common/robot-view";
import { useMotionOff } from "@/hooks/use-motion-off";
import type { StartingQuestion, TextPart } from "@/data/mocks/starting";

const EASE = "duration-[var(--duration-fast)] ease-entrance";
const LINK = "focus-ring rounded-[0.125rem] font-medium text-tomato underline decoration-1 underline-offset-[0.2em]";

const Parts = ({ parts }: { parts: readonly TextPart[] }) => (
  <>
    {parts.map((part, index) =>
      part.href ? (
        <a key={index} href={part.href} className={LINK}>
          {part.text}
        </a>
      ) : (
        part.text
      ),
    )}
  </>
);

/** One question. The answer's height is a spring between 0 and its measured height. */
const Item = ({ item, open, onToggle }: { item: StartingQuestion; open: boolean; onToggle: () => void }) => {
  const motionOff = useMotionOff();
  const panelId = useId();
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [{ h, o }, api] = useSpring(() => ({ h: 0, o: open ? 1 : 0, config: { tension: 240, friction: 30 } }));

  // Track the answer's natural height (it changes with the width).
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (height === null) return;
    api.start({ h: open ? height : 0, o: open ? 1 : 0, immediate: motionOff });
  }, [api, height, open, motionOff]);

  return (
    <li id={item.id} className="border-b border-line">
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="focus-ring group flex w-full cursor-pointer items-center gap-6 rounded-sm py-5 text-left md:py-6"
        >
          <span className="min-w-0 flex-1 font-sans text-body-m font-semibold tracking-tight text-balance">{item.question}</span>
          <span
            aria-hidden
            className={`relative grid size-8 shrink-0 place-items-center rounded-full border transition-colors ${EASE} ${
              open ? "border-tomato bg-tomato text-inverse" : "border-line text-muted group-hover:border-foreground group-hover:text-foreground"
            }`}
          >
            <span className="absolute h-px w-3 bg-current" />
            <span className={`absolute h-3 w-px bg-current transition-transform ${EASE} ${open ? "scale-y-0" : ""}`} />
          </span>
        </button>
      </h3>
      {/* Before the first measure the open answer is `auto` and the closed ones 0, so nothing jumps on load. */}
      <animated.div
        id={panelId}
        role="region"
        aria-hidden={!open}
        inert={!open}
        className="overflow-hidden"
        style={{ height: height === null ? (open ? "auto" : 0) : h, opacity: o }}
      >
        <div ref={inner} className="pb-6 md:pr-14">
          <p className="m-0 max-w-[40rem] font-sans text-body-s leading-relaxed text-muted">
            <Parts parts={item.answer} />
          </p>
        </div>
      </animated.div>
    </li>
  );
};

/**
 * The questions as one hairline-ruled list. One open at a time (the first to
 * start); a question's answer grows and shrinks on a spring, its opacity with
 * it. Reduced motion: instant. The robot form opens them all, so every answer
 * reads without a click. The answers are always in the DOM (FAQPage JSON-LD
 * also carries them).
 */
export const FaqAccordion = ({ questions }: { questions: readonly StartingQuestion[] }) => {
  const robot = useRobot();
  const [openId, setOpenId] = useState<string | null>(questions[0]?.id ?? null);
  return (
    <ul className="m-0 list-none border-t border-line p-0">
      {questions.map((item) => (
        <Item
          key={item.id}
          item={item}
          open={robot || openId === item.id}
          onToggle={() => setOpenId((current) => (current === item.id ? null : item.id))}
        />
      ))}
    </ul>
  );
};
