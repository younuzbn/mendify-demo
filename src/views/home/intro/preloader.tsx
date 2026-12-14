"use client";

// 📖 Docs: obsidian/frontend/intro.md

import { animated, useSpring } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

import { useIntro } from "@/hooks/use-intro";
import { useMotionOff } from "@/hooks/use-motion-off";
import { tween } from "@/hooks/use-reveal";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";
import { hillBridge } from "@/views/home/sections/offline-hill/bridge";

const MIN_MS = 1200;
const EXIT_MS = 280;
/** After this the intro ends whatever is still loading: the hill must not stay in night. */
const MAX_MS = 6000;
/** Once everything has loaded, the bar gets this long to reach 100 before the intro ends anyway. */
const SETTLE_MS = 900;

/**
 * Progress tied to real loading: the fonts, the first screen's photo and the
 * document's load event, a third each. The first screen is the hill.
 */
const firstScreenPhoto = (): HTMLImageElement | null =>
  document.querySelector<HTMLImageElement>("[data-first-screen] img");

const useLoadTarget = (): number => {
  const [fonts, setFonts] = useState(false);
  const [photo, setPhoto] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => alive && setFonts(true));
    const img = firstScreenPhoto();
    if (!img || img.complete) queueMicrotask(() => alive && setPhoto(true));
    else {
      img.addEventListener("load", () => setPhoto(true), { once: true });
      img.addEventListener("error", () => setPhoto(true), { once: true });
    }
    const onLoad = () => setLoaded(true);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      alive = false;
      window.removeEventListener("load", onLoad);
    };
  }, []);
  return 10 + (fonts ? 30 : 0) + (photo ? 30 : 0) + (loaded ? 30 : 0);
};

/**
 * A thin bar over the night hill. The page stays visible. At 100 the bar
 * leaves and the hill plays the same rise as pressing the pill from Offline.
 */
export const Preloader = ({ label }: { label: string }) => {
  const motionOff = useMotionOff();
  const setPhase = useIntro((s) => s.setPhase);
  const setHeld = useIntro((s) => s.setHeld);
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const started = useRef(0);
  const target = useLoadTarget();
  const [count, setCount] = useState(0);
  /**
   * Latched end of the count. The bar is a spring and only moves on animation
   * frames, which a background tab pauses; the `load` event can wait on a
   * slow resource. Timers still run, so either way the intro ends.
   */
  const [forced, setForced] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setForced(true), MAX_MS);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (target < 100) return;
    const wait = Math.max(0, MIN_MS - (performance.now() - started.current)) + SETTLE_MS;
    const id = window.setTimeout(() => setForced(true), wait);
    return () => window.clearTimeout(id);
  }, [target]);

  const [{ p }, progressApi] = useSpring(() => ({ p: 0, config: { tension: 120, friction: 26, clamp: true } }));
  const exit = useSpring({
    fade: leaving ? 1 : 0,
    config: tween(motionOff ? 0 : EXIT_MS),
  });

  // The hero waits for this flag. The hill stays on screen the whole time.
  useEffect(() => {
    let alive = true;
    let timer = 0;
    const hold = () => {
      if (!alive) return;
      alive = false;
      setHeld(true);
    };
    const img = firstScreenPhoto();
    let po: PerformanceObserver | undefined;
    if (img && PerformanceObserver.supportedEntryTypes?.includes("largest-contentful-paint")) {
      po = new PerformanceObserver((list) => {
        if (list.getEntries().some((e) => (e as PerformanceEntry & { element?: Element }).element === img)) {
          timer = window.setTimeout(hold, 0);
        }
      });
      po.observe({ type: "largest-contentful-paint", buffered: true });
    }
    const afterPhoto = () => requestAnimationFrame(() => { timer = window.setTimeout(hold, po ? 400 : 50); });
    if (!img) afterPhoto();
    else if (img.complete) img.decode().catch(() => {}).then(afterPhoto);
    else img.addEventListener("load", () => img.decode().catch(() => {}).then(afterPhoto), { once: true });
    return () => {
      alive = false;
      po?.disconnect();
      window.clearTimeout(timer);
    };
  }, [setHeld]);

  useEffect(() => {
    started.current = performance.now();
    useScroll.getState().stop();
    return () => useScroll.getState().start();
  }, []);

  useEffect(() => {
    if (motionOff) {
      if (target >= 100) queueMicrotask(() => setCount(100));
      return;
    }
    const elapsed = performance.now() - started.current;
    const early = target >= 100 && elapsed < MIN_MS;
    const run = (to: number) =>
      progressApi.start({
        p: to,
        onChange: ({ value }) => setCount(Math.round(value.p)),
        onRest: ({ value }) => setCount(Math.round(value.p)),
      });
    run(early ? 90 : target);
    if (early) {
      const id = window.setTimeout(() => run(100), MIN_MS - elapsed);
      return () => window.clearTimeout(id);
    }
  }, [target, progressApi, motionOff]);

  useEffect(() => {
    if ((count < 100 && !forced) || leaving) return;
    const id = window.setTimeout(() => {
      setLeaving(true);
      delete document.documentElement.dataset.intro;
      setPhase("done");
      hillBridge.bringOnline();
      useScroll.getState().start();
      window.setTimeout(() => setGone(true), motionOff ? 0 : EXIT_MS);
    }, 0);
    return () => window.clearTimeout(id);
  }, [count, forced, leaving, motionOff, setPhase]);

  if (gone) return null;

  return (
    <animated.div
      data-preloader
      role="status"
      aria-label={`${label} ${count}%`}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[55]"
      style={{ opacity: exit.fade.to((v) => 1 - v) }}
    >
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.intro='loading'" }} />
      <noscript>
        <style>{"[data-preloader]{display:none!important}"}</style>
      </noscript>
      <div className="h-[var(--focus-width)] bg-line">
        <animated.div
          className="h-full origin-left bg-foreground"
          style={{ transform: p.to((v) => `scaleX(${Math.min(1, Math.max(0, v / 100))})`) }}
        />
      </div>
    </animated.div>
  );
};
