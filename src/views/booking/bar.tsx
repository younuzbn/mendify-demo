"use client";

// 📖 Docs: obsidian/frontend/booking.md

import { animated, useSpring } from "@react-spring/web";
import Link from "next/link";

import { STEPS, bookingData as B } from "@/data/mocks/booking";

const EASE = "duration-[var(--duration-fast)] ease-entrance";

export interface BookingBarProps {
  title: string;
  step: number;
  onGo: (n: number) => void;
}

/** Booking chrome: back to the directory, the step title, and the two step labels. */
export const BookingBar = ({ title, step, onGo }: BookingBarProps) => (
  <header
    data-site-header
    className="sticky top-0 z-40 shrink-0 border-b border-line bg-background"
  >
    <div className="px-page">
      <div className="mx-auto flex min-h-header w-full max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 py-2 lg:h-header lg:flex-nowrap lg:gap-x-4 lg:py-0">
        <Link
          href={B.back.href}
          className={`focus-ring inline-flex items-center gap-2 rounded-sm font-sans text-body-s font-medium text-muted transition-colors hover:text-foreground ${EASE}`}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          {B.back.label}
        </Link>
        <h1 className="order-last w-full font-sans text-title-m font-semibold tracking-tight text-foreground lg:order-none lg:w-auto lg:flex-1 lg:text-center">
          {title}
        </h1>
        <Steps step={step} onGo={onGo} />
      </div>
    </div>
  </header>
);

/** Two numbered pills joined by a rail whose fill springs across when step 2 opens. Step 1 is always reachable. */
const Steps = ({ step, onGo }: { step: number; onGo: (n: number) => void }) => {
  const { p } = useSpring({
    p: Math.min(step, 1),
    config: { tension: 220, friction: 28 },
  });
  return (
    <nav aria-label={B.steps.label} className="ml-auto">
      <ol className="flex items-center gap-1.5 md:gap-2">
        {STEPS.map((s, i) => {
          const here = i === step;
          const past = i < step;
          return (
            <li key={s} className="flex items-center gap-1.5 md:gap-2">
              {i > 0 && (
                <span
                  aria-hidden
                  className="relative h-0.5 w-6 overflow-hidden rounded-full bg-line md:w-8"
                >
                  <animated.span
                    className="absolute inset-0 origin-left bg-tomato"
                    style={{ transform: p.to((v) => `scaleX(${v})`) }}
                  />
                </span>
              )}
              <button
                type="button"
                disabled={!past || step > 1}
                onClick={() => onGo(i)}
                aria-current={here ? "step" : undefined}
                className={`focus-ring flex items-center gap-1.5 rounded-sm py-1 font-sans text-body-s transition-colors md:gap-2 ${EASE} disabled:cursor-default ${
                  here
                    ? "text-foreground"
                    : past
                      ? "text-tomato hover:text-foreground"
                      : "text-muted"
                }`}
              >
                <span
                  aria-hidden
                  className={`grid size-6 place-items-center rounded-full text-label font-semibold ${here ? "bg-tomato text-inverse" : past ? "border border-tomato" : "border border-line"}`}
                >
                  {past ? <TickGlyph /> : i + 1}
                </span>
                <span className="font-medium">{B.steps.names[s]}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

const TickGlyph = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className="size-3.5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.6}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
