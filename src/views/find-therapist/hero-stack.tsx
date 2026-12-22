"use client";

// 📖 Docs: obsidian/frontend/find-therapist.md → "Hero"

import { animated, to, useSprings } from "@react-spring/web";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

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
/** The card under the pointer lifts this far (px), keeps this share of its tilt, and grows a little. */
const LIFT = { y: -18, tilt: 0.35, scale: 1.04 };
const ENTER_MS = 110;

const roleOf = (p: Therapist) => p.role.split(" · ")[0];
const yearsWord = L.practice.split(" ")[0];

/**
 * Desktop (lg up): three therapist cards fanned like a hand, the middle one on
 * top. They rise in one after another, open wider while the pointer is over
 * them, and the card under the pointer (or keyboard focus) comes to the front
 * and lifts. Springs; transform and opacity only.
 * Phones and tablets: the same card, smaller, in a centre-snapped swipe row
 * where the middle card is biggest and the neighbours shrink behind it (see
 * `Deck`). Motion off and the robot form: the fan rests in place.
 */
export const HeroStack = ({ people }: { people: Therapist[] }) => (
  <>
    <Fan people={people} />
    <Deck people={people} />
  </>
);

const Chips = ({ p }: { p: Therapist }) => (
  <div className="mt-3 flex flex-wrap gap-1.5">
    {p.focuses.slice(0, 2).map((f) => (
      <span
        key={f}
        className="rounded-full bg-surface px-2.5 py-1 font-sans text-body-s"
      >
        {f}
      </span>
    ))}
  </div>
);

const Next = ({
  p,
  className = "mt-4",
}: {
  p: Therapist;
  className?: string;
}) => (
  <p
    className={`m-0 flex items-center gap-2 border-t border-line pt-3 font-sans text-body-s ${className}`}
  >
    <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-tomato" />
    <span className="text-muted">{L.next}</span>
    <span className="font-medium">{p.next}</span>
  </p>
);

const Years = ({ p }: { p: Therapist }) => (
  <>
    <span className="font-semibold text-tomato">{p.years}</span>{" "}
    <span className="text-muted">{yearsWord}</span>
  </>
);

const Fan = ({ people }: { people: Therapist[] }) => {
  const still = useStill();
  const [open, setOpen] = useState(false);
  const [front, setFront] = useState<number | null>(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const [springs] = useSprings(
    people.length,
    (i) => {
      const base = (open ? OPEN : REST)[i] ?? REST[1];
      const up = front === i;
      const at = {
        x: base.x,
        y: base.y + (up ? LIFT.y : 0),
        r: base.r * (up ? LIFT.tilt : 1),
        s: up ? LIFT.scale : 1,
      };
      return {
        from: { o: 0, x: 0, y: 64, r: 0, s: 1 },
        to:
          entered || still
            ? { o: 1, ...at }
            : { o: 0, x: 0, y: 64, r: 0, s: 1 },
        delay: entered && !open ? i * ENTER_MS : 0,
        immediate: still,
        config: { tension: 220, friction: 24 },
      };
    },
    [open, front, entered, still],
  );

  const close = () => {
    setOpen(false);
    setFront(null);
  };
  const pick = (i: number) => {
    setOpen(true);
    setFront(i);
  };
  // The chosen card is on top; with none chosen, the middle one is.
  const layer = (i: number) => (front === i ? 30 : i === 1 ? 20 : 10);

  return (
    <div
      onPointerLeave={close}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
      className="relative mx-auto hidden h-[22rem] w-full max-w-[40rem] lg:block"
    >
      <ul className="m-0 list-none p-0">
        {people.map((p, i) => {
          const s = springs[i];
          return (
            <animated.li
              key={p.profileHref}
              onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
              onFocus={() => pick(i)}
              className="absolute top-2 left-1/2 w-[17rem] origin-bottom"
              style={{
                zIndex: layer(i),
                opacity: s.o,
                transform: to(
                  [s.x, s.y, s.r, s.s],
                  (x, y, r, sc) =>
                    `translate3d(calc(-50% + ${x}%), ${y}px, 0) rotate(${r}deg) scale(${sc})`,
                ),
              }}
            >
              <CardFace p={p} />
            </animated.li>
          );
        })}
      </ul>
    </div>
  );
};

/**
 * The card itself, shared by the desktop fan and the phone deck. `compact`
 * is the phone size: a little less padding and a smaller avatar. `copy`: a
 * looping duplicate, out of the tab order (its row item is aria-hidden).
 */
const CardFace = ({
  p,
  compact = false,
  copy = false,
}: {
  p: Therapist;
  compact?: boolean;
  copy?: boolean;
}) => (
  <a
    href={p.profileHref}
    draggable={false}
    tabIndex={copy ? -1 : undefined}
    className={`focus-ring block h-full rounded-card border border-line bg-background text-foreground no-underline shadow-lift ${compact ? "p-4" : "p-5"}`}
  >
    <div className="flex items-center justify-between gap-3">
      <span
        className={`relative block shrink-0 overflow-hidden rounded-full bg-surface ${compact ? "size-12" : "size-14"}`}
      >
        <Image
          src={p.src}
          alt=""
          fill
          sizes="3.5rem"
          className="scale-[1.35] object-cover object-[50%_30%]"
        />
      </span>
      <span className="rounded-card bg-surface px-2.5 py-1 text-right font-sans text-body-s">
        <Years p={p} />
      </span>
    </div>
    <p
      className={`m-0 font-sans text-title-m font-semibold ${compact ? "mt-3" : "mt-4"}`}
    >
      {p.name}
    </p>
    <p className="m-0 mt-0.5 font-sans text-body-s text-muted">{roleOf(p)}</p>
    <Next p={p} className={compact ? "mt-3" : "mt-4"} />
    <Chips p={p} />
  </a>
);

/** How the side cards sit against the centred one, per card-step away from the middle. */
const SIDE = { scale: 0.16, drop: 14, tilt: 4 };
const FOLLOW = { tension: 320, friction: 32 };
/** The row holds the cards three times over, so there is always a card on each side. */
const SETS = 3;
/** How long the row must be still before a jump back to the middle set. */
const SETTLE_MS = 140;

/**
 * Phones and tablets: the desktop card, smaller, in a centre-snapped swipe
 * row that loops (native scroll snap, so it moves with the finger and flicks
 * like any scroller). The cards are drawn three times; once the row comes to
 * rest on a copy, it jumps one set back to the middle (same picture, so the
 * jump can't be seen), so there is always a card on both sides. A spring per
 * card follows how far it is from the middle: the centred card is full size
 * and in front; the neighbours shrink, drop and tilt away, tucked slightly
 * behind it (no fade: their text keeps full contrast). Starts on the middle
 * therapist. Dots track and pick the front card. Motion off: the same look,
 * without easing.
 */
const Deck = ({ people }: { people: Therapist[] }) => {
  const still = useStill();
  const n = people.length;
  const track = useRef<HTMLUListElement>(null);
  const settle = useRef(0);
  const [at, setAt] = useState(1);
  const row = Array.from({ length: SETS }, (_, k) =>
    people.map((p, i) => ({
      p,
      i,
      copy: k !== 1,
      key: `${k}-${p.profileHref}`,
    })),
  ).flat();
  const [springs, api] = useSprings(row.length, (j) => ({ d: j - n - 1 }));

  /** Card-steps from the middle for every card, and the one nearest it. */
  const read = useCallback(() => {
    const el = track.current;
    if (!el) return null;
    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length < 2) return null;
    const step = cards[1].offsetLeft - cards[0].offsetLeft || 1;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const ds = cards.map(
      (c) => (c.offsetLeft + c.offsetWidth / 2 - middle) / step,
    );
    let best = 0;
    ds.forEach((d, j) => {
      if (Math.abs(d) < Math.abs(ds[best])) best = j;
    });
    return { el, cards, step, ds, best };
  }, []);

  const measure = useCallback(
    (instant: boolean) => {
      const r = read();
      if (!r) return;
      void api.start((j) => ({
        d: r.ds[j],
        immediate: instant || still,
        config: FOLLOW,
      }));
      setAt(r.best % n);
    },
    [api, read, still, n],
  );

  /** Centre card `j` of the row. */
  const centre = useCallback((j: number, smooth: boolean) => {
    const el = track.current;
    const card = el?.children[j];
    if (!el || !(card instanceof HTMLElement)) return;
    el.scrollTo({
      left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2,
      behavior: smooth ? "smooth" : "auto",
    });
  }, []);

  // At rest on a copy: jump one set back to the middle set.
  const recentre = useCallback(() => {
    const r = read();
    if (!r) return;
    const set = Math.floor(r.best / n);
    if (set === 1) return;
    r.el.scrollLeft += (1 - set) * n * r.step;
    measure(true);
  }, [read, measure, n]);

  // Pad the row so the end cards could centre, start on the middle therapist,
  // and re-measure when the width changes.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const fit = () => {
      const card = el.children[0] as HTMLElement | undefined;
      if (!card) return;
      // The cards overlap by a negative margin; add it back so an end card can centre.
      const overlap = -parseFloat(getComputedStyle(card).marginLeft) || 0;
      el.style.paddingInline = `${Math.max(0, (el.clientWidth - card.offsetWidth) / 2 + overlap)}px`;
      measure(true);
    };
    fit();
    centre(n + 1, false);
    measure(true);
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => {
      ro.disconnect();
      window.clearTimeout(settle.current);
    };
  }, [measure, centre, n]);

  const onScroll = () => {
    measure(false);
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(recentre, SETTLE_MS);
  };

  // A dot: the nearest card for that therapist, so the row never runs the long way round.
  const go = (i: number) => {
    const r = read();
    if (!r) return;
    const options = [i, i + n, i + 2 * n];
    const target = options.reduce((a, b) =>
      Math.abs(b - r.best) < Math.abs(a - r.best) ? b : a,
    );
    centre(target, !still);
  };

  return (
    <div className="lg:hidden">
      <ul
        ref={track}
        onScroll={onScroll}
        className="relative -mx-page m-0 flex list-none snap-x snap-mandatory overflow-x-auto overscroll-x-contain pt-4 pb-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {row.map(({ p, copy, key }, j) => {
          const d = springs[j].d;
          return (
            <li
              key={key}
              aria-hidden={copy || undefined}
              className="-mx-3 w-[15rem] shrink-0 snap-center md:w-[16rem]"
            >
              <animated.div
                className="h-full origin-bottom"
                style={{
                  zIndex: d.to(
                    (v) => 10 - Math.round(Math.min(Math.abs(v), 2) * 4),
                  ),
                  position: "relative",
                  transform: d.to((v) => {
                    const a = Math.min(Math.abs(v), 1.5);
                    return `translate3d(0, ${(a * SIDE.drop).toFixed(2)}px, 0) rotate(${(Math.max(-1.5, Math.min(1.5, v)) * SIDE.tilt).toFixed(2)}deg) scale(${(1 - SIDE.scale * a).toFixed(4)})`;
                  }),
                }}
              >
                <CardFace p={p} compact copy={copy} />
              </animated.div>
            </li>
          );
        })}
      </ul>
      <div className="-mt-10 flex justify-center">
        {people.map((p, i) => (
          <button
            key={p.profileHref}
            type="button"
            onClick={() => go(i)}
            aria-label={`${i + 1} / ${n}: ${p.name}`}
            aria-current={at === i ? "true" : undefined}
            className="focus-ring grid size-6 place-items-center rounded-full"
          >
            <span
              aria-hidden
              className={`size-2 rounded-full transition-[background-color,transform] duration-[var(--duration-fast)] ease-entrance ${
                at === i ? "scale-125 bg-tomato" : "bg-line"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};
