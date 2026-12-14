"use client";

// 📖 Docs: obsidian/frontend/sections/gutter-home.md → "01 Hero"

import { animated, useSpring } from "@react-spring/web";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { MaskLine } from "@/components/common/mask-line";
import { PinkFrame } from "@/components/frame/pink-frame";
import { Label } from "@/components/ui/label";
import { heroData } from "@/data/mocks/hero";
import { useBp } from "@/hooks/use-bp";
import { useIntro } from "@/hooks/use-intro";
import { useStill } from "@/hooks/use-motion-off";
import { tween } from "@/hooks/use-reveal";
import { BP_MIN, FINE_POINTER, fl, rootScale, SPLIT } from "@/lib/breakpoints";

const noop = () => () => {};
/** Slow zoom only with a mouse on the 1440 layout (Касание / 1024 и ниже: без наезда). */

/** The text column under the header in the frame (900 − 84 / 768 − 84), design px. */
const COLUMN = { xl: 816, lg: 684 } as const;
/** Below this the column would be too small to read: the contents table goes instead. */
const MIN_FIT = 0.6;

/** Timeline after the preloader (Animations → Первый экран), ms. */
const T = {
  title: 100, // «Out loud», lines 120 apart, 0.8 s each
  after: 400, // kicker, link, contents: 300 after the title starts
  photo: 200, // clip reveal, 1 s
  frame: 900, // draws 0.8 s, from the top tab clockwise
  mark: 1700,
};

const useIntroDone = () => {
  const still = useStill();
  return useIntro((s) => s.phase === "done") || still;
};

/**
 * 01 Hero — exactly one screen (100svh: top to top, bottom to bottom, 40 at
 * least between the text and the contents table).
 *
 * 1440 / 1024: the introduction on the left (cols 1–6) — kicker, the
 * headline, the lead, Find a Therapist and Take Assessment, and the wellness
 * dashboard at the bottom. On a screen shorter than the frame the
 * column zooms down as a whole, so it is always the frame, smaller. On the right, from col 7 to the edge and from the
 * header to the bottom: the clinic photo in the pink frame with the white Mendify mark.
 * 768 / 390 — and a portrait 1024 (iPad 820 × 1180, `split:` off): the text
 * centred, the photo full width under the link.
 *
 * The photo is a still (`heroData.media`). The frame and the mark sit over it
 * and don't move.
 */
export const Hero = () => {
  const { kicker, title, lead, actions, dashboard, media, tabs } = heroData;
  const done = useIntroDone();
  const bp = useBp();
  const still = useStill();
  const zoomable = useSyncExternalStore(
    noop,
    () => window.matchMedia(FINE_POINTER).matches && window.innerWidth >= BP_MIN.xl,
    () => false,
  );
  const zoom = zoomable && !still;
  const columnRef = useRef<HTMLDivElement>(null);
  // 1440 / 1024: the column is the frame's column scaled to the screen. On a
  // screen shorter than the frame (most laptop windows) it zooms down as a
  // whole — title, link and the contents table keep the frame's proportions
  // (kelder-scaling: «cap the piece that grows»). `fit.h` is its height before
  // the zoom, so after it the column ends exactly at the bottom.
  const [fit, setFit] = useState<{ zoom: number; h: number; toc: boolean } | null>(null);
  useEffect(() => {
    const col = columnRef.current;
    if (!col) return;
    const measure = () => {
      // Stacked (768 arrangement, incl. a portrait 1024): no column to fit.
      if ((bp !== "xl" && bp !== "lg") || !window.matchMedia(SPLIT).matches) return setFit(null);
      const k = rootScale();
      const avail = col.clientHeight - (parseFloat(getComputedStyle(col).paddingTop) || 0);
      const zoom = Math.min(1, avail / (COLUMN[bp] * k));
      if (zoom >= MIN_FIT) return setFit({ zoom, h: avail / zoom, toc: true });
      // Too short even scaled: keep the type readable, drop the table.
      setFit({ zoom: 1, h: avail, toc: false });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(col);
    return () => ro.disconnect();
  }, [bp]);


  const after = useSpring({
    opacity: done ? 1 : 0,
    y: done ? 0 : 16,
    delay: done && !still ? T.after : 0,
    immediate: still,
    config: tween(600),
  });
  // Served at rest (clip 0) and painted under the opaque preloader, so the
  // photo is the LCP at first paint; once that paint is reported (`held`) it
  // jumps to its start state, still covered, and plays the same reveal.
  const held = useIntro((s) => s.held);
  const reveal = useSpring({
    clip: done || !held ? 0 : 100,
    delay: done && !still ? T.photo : 0,
    immediate: still || !done,
    config: tween(1000),
  });
  const zoomSpring = useSpring({
    // No zoom (touch, ≤1024, still): the photo rests at 1.
    s: zoom && !done ? 1.06 : 1,
    delay: zoom && done ? T.photo : 0,
    immediate: !zoom,
    config: tween(8000),
  });
  const mark = useSpring({
    opacity: done ? 1 : 0,
    y: done ? 0 : -24,
    delay: done && !still ? T.mark : 0,
    immediate: still,
    config: tween(600),
  });

  const small = bp === "base";

  return (
    <section id="top" aria-label={`${title.join(" ")} — ${kicker}`} data-bleed className="relative h-frame overflow-hidden">
      <div className="mx-auto flex h-full max-w-ceiling flex-col split:flex-row">
        {/* Text column */}
        <div ref={columnRef} data-hero-column className="flex shrink-0 flex-col px-page pt-header text-center split:w-[calc(var(--page-margin)+var(--col)*6+var(--gutter)*5)] split:pr-0 split:text-left">
          {/* Before the fit is measured (server HTML, the robot form, a slow
              hydration) the column already fills the frame (`split:flex-1`), so
              the dashboard sits at the bottom from the first paint; the
              fit then only zooms on short screens. It used to start content-
              tall and drop the table ~200 px at hydration (PSI desktop CLS 0.035). */}
          <div
            className="flex flex-col items-center pt-intro split:flex-1 split:items-start split:pb-5 xl:pb-[2.4375rem]"
            style={fit ? { height: fit.h, zoom: fit.zoom, flex: "none" } : undefined}
          >
          <animated.div style={{ opacity: after.opacity, transform: after.y.to((v) => `translate3d(0, ${v}px, 0)`) }}>
            <Label as="p">{kicker}</Label>
          </animated.div>

          <h1
            className="flex flex-col font-sans text-h2 font-medium"
            style={{ marginTop: fl(9, 15, 11, 11) }}
          >
            {title.map((line, i) => (
              <MaskLine key={line} show={done} instant={still} delay={T.title + i * 120}>
                {line}
              </MaskLine>
            ))}
          </h1>

          <animated.div
            className="flex flex-col items-center gap-6 split:items-start"
            style={{
              marginTop: fl(24, 28, 24, 20),
              opacity: after.opacity,
              transform: after.y.to((v) => `translate3d(0, ${v}px, 0)`),
            }}
          >
            <p className="max-w-[34rem] font-sans text-body-m split:max-w-[calc(var(--col)*5+var(--gutter)*4)]">
              {lead}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 split:justify-start">
              {actions.map((action) => (
                <a
                  key={action.href}
                  href={action.href}
                  className={`focus-ring px-4 py-2.5 font-sans text-body-s font-medium whitespace-nowrap xl:px-5 xl:text-body-m ${
                    action.tone === "solid"
                      ? "bg-tomato text-inverse"
                      : "border border-foreground text-foreground"
                  }`}
                >
                  {action.label}
                </a>
              ))}
            </div>
          </animated.div>

          {/* Wellness dashboard — where the contents table sat. Drops on a very short split screen. */}
          <animated.div
            className={`mt-8 w-full split:mt-auto split:pt-10 ${fit?.toc === false ? "split:hidden" : ""}`}
            style={{ opacity: after.opacity, transform: after.y.to((v) => `translate3d(0, ${v}px, 0)`) }}
          >
            <p className="font-sans text-body-s">
              <span className="font-medium">{dashboard.badge}</span>
              <span className="text-muted"> · {dashboard.label}</span>
            </p>
            <h2 className="mt-2 font-sans text-title-m font-medium">{dashboard.title}</h2>
            <p className="mt-2 font-sans text-body-s text-muted">{dashboard.body}</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {dashboard.actions.map((action) => (
                <li key={action.label} className="min-w-0">
                  <a
                    href={action.href}
                    {...("external" in action && action.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="focus-ring flex h-full items-center justify-center border border-foreground px-3 py-3 text-center font-sans text-body-s font-medium transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-foreground hover:text-inverse"
                  >
                    {action.label}
                  </a>
                </li>
              ))}
            </ul>
          </animated.div>
          </div>
        </div>

        {/* Media: 1440 / 1024 from col 7 to the content edge (held at 1920 — the photo never stretches past it), header to bottom; below, full width under the link. */}
        <div className="relative mt-stack min-h-0 flex-1 split:ml-gutter split:mt-header">
          <animated.div
            className="absolute inset-0 overflow-hidden bg-surface"
            style={{ clipPath: reveal.clip.to((v) => `inset(${v}% 0 0 0)`) }}
          >
            <animated.div className="absolute inset-0" style={{ transform: zoomSpring.s.to((s) => `scale(${s})`) }}>
              {/* Still clinic photo. The hill above is the first screen, so this one waits. */}
              <picture>
                <img
                  src={media.src}
                  alt={media.alt}
                  loading="eager"
                  fetchPriority="low"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover"
                />
              </picture>
            </animated.div>
          </animated.div>

          <PinkFrame
            // Figma: 1440 — 20 from the edges (25 at the bottom), stroke 25,
            // square tabs, 40 round the labels; 1024 / 768 — 20 / 24 / 32,
            // round tabs; 390 — 16 / 16 / 24.
            className="inset-4 md:inset-5 xl:bottom-[1.5625rem]"
            stroke={small ? 16 : bp === "xl" ? 25 : 24}
            radius={small ? 16 : 24}
            tabRadius={bp === "xl" ? 0 : undefined}
            pad={small ? 24 : bp === "xl" ? 40 : 32}
            play={done}
            instant={still}
            delay={T.frame}
            topLeft={
              <p>
                {tabs.topLeft[0]}
                <br />
                {tabs.topLeft[1]}
              </p>
            }
            bottomRight={
              <a href={actions[0].href} className="focus-ring block rounded-[0.125rem]">
                {tabs.bottomRight[0]}
                <br />
                {tabs.bottomRight[1]}
              </a>
            }
          />

          {/* The white Mendify mark, centred in the slot the sliced G used. Drops in once. */}
          <animated.img
            src="/assets/hero/mark.png"
            alt=""
            width={960}
            height={913}
            className="pointer-events-none absolute top-1/2 left-1/2 object-contain"
            style={{
              width: `min(70%, ${fl(430.001, 357.602, 295.8, 209.501)})`,
              height: "auto",
              maxHeight: "62%",
              opacity: mark.opacity,
              transform: mark.y.to((v) => `translate3d(-50%, calc(-50% + ${v}px), 0)`),
            }}
          />
        </div>
      </div>
    </section>
  );
};
