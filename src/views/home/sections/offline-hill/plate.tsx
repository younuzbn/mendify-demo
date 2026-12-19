"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill" · obsidian/frontend/webgl-scenes.md

import { useSpring } from "@react-spring/web";
import { useEffect, useRef } from "react";

import type { OfflineHillData } from "@/data/mocks/offline-hill";
import { useIntro } from "@/hooks/use-intro";
import { useMotionOff } from "@/hooks/use-motion-off";
import { tween } from "@/hooks/use-reveal";
import { keepSceneAlive, watchContext } from "@/lib/scene/webgl-context";

import { hillBridge } from "./bridge";
import { HILL_FRAME, mimosaCut } from "./frame";
import { createHillScene } from "./scene";

/** The still's rise, the same length as the plate's (`NIGHT.riseS` in scene.ts). */
const DAWN_MS = 2200;

const pct = (part: number, whole: number) => `${(part / whole) * 100}%`;

/**
 * The photograph, and — when motion is on — the wind plate over it.
 * Reduced motion and the robot form keep the still: no canvas.
 */
export const HillPlate = ({ media }: { media: OfflineHillData["media"] }) => {
  const box = useRef<HTMLDivElement>(null);
  const flowers = useRef<HTMLImageElement>(null);
  const motionOff = useMotionOff();
  const phase = useIntro((s) => s.phase);

  const [, dawnApi] = useSpring(() => ({ d: 0 }));

  useEffect(() => {
    const section = box.current?.closest("section");
    if (phase !== "done") return;
    // The still and the phone ground rise as well, with motion on too: if the
    // plate is not up yet (or was lost), the hill must still reach the day.
    if (section) {
      const paint = (d: number) => section.style.setProperty("--hill-dawn", d.toFixed(3));
      if (motionOff) paint(1);
      else
        dawnApi.start({
          d: 1,
          config: tween(DAWN_MS),
          onChange: ({ value }) => paint(value.d),
          onRest: () => paint(1),
        });
    }
    if (motionOff) return;
    hillBridge.pendingOnline = true;
    hillBridge.current?.setOffline(false);
  }, [phase, motionOff, dawnApi]);

  // Keep the mimosa off the copy: hide the plants left of where the text lines end in the
  // flower rows. Measured on resize and once the fonts and the intro have settled.
  useEffect(() => {
    const plate = box.current;
    if (!plate) return;
    const column = plate.closest("section")?.querySelector<HTMLElement>("[data-hero-column]") ?? null;
    const m = media.mimosa;
    let frame = 0;
    const apply = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Trim at the next gap between plants, never through one.
        const raw = mimosaCut(plate, column);
        const cut = raw <= m.x ? 0 : (m.gaps.find((g) => g >= raw) ?? raw);
        hillBridge.mimosaCut = cut;
        flowers.current?.style.setProperty("clip-path", cut > m.x ? `inset(0 0 0 ${pct(cut - m.x, m.w)})` : "none");
      });
    };
    apply();
    void document.fonts?.ready.then(apply);
    const ro = new ResizeObserver(apply);
    ro.observe(plate);
    if (column) ro.observe(column);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [media.mimosa, phase]);

  useEffect(() => {
    const container = box.current;
    if (!container || motionOff) return;
    return keepSceneAlive({
      container,
      build: async ({ onContextChange }) => {
        const scene = await createHillScene(container, media);
        let lost = false;
        const stop = watchContext(scene.canvas, (event) => {
          if (event === "lost") lost = true;
          onContextChange();
        });
        hillBridge.current = scene;
        if (useIntro.getState().phase === "done") scene.setOffline(false);
        return {
          isBroken: () => lost || scene.isBroken(),
          frames: () => scene.frames(),
          dispose: () => {
            if (hillBridge.current === scene) hillBridge.current = null;
            stop();
            scene.dispose();
          },
        };
      },
    });
  }, [media, motionOff]);

  return (
    <div
      ref={box}
      data-hill-scene
      className="group/plate pointer-events-none absolute inset-x-0 top-0 z-0 h-hill-photo overflow-hidden [container-type:size] md:inset-0 md:h-full"
    >
      {/* The still is the first paint. The plate covers it once the first frame is drawn. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- LCP still; the preloader waits on [data-first-screen] img */}
      <img
        src={media.hill}
        alt=""
        width={media.width}
        height={media.height}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 size-full object-cover group-data-[gl]/plate:invisible"
      />
      {/* The mimosa on the crest, sharp, in a box cover-fitted like the photo. The plate draws
          (and sways) its own copy, so this one is for the still only. Under the veils, so the
          night and the golden hour tint it with the hill. */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-data-[gl]/plate:invisible"
        style={{
          width: `max(100cqw, calc(100cqh * ${HILL_FRAME.w / HILL_FRAME.h}))`,
          aspectRatio: `${HILL_FRAME.w} / ${HILL_FRAME.h}`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- placed in photo px inside the cover box */}
        <img
          ref={flowers}
          src={media.mimosa.src}
          alt=""
          width={media.mimosa.w * 4}
          height={media.mimosa.h * 4}
          loading="eager"
          fetchPriority="low"
          decoding="async"
          className="absolute max-w-none"
          style={{
            left: pct(media.mimosa.x, HILL_FRAME.w),
            top: pct(media.mimosa.y, HILL_FRAME.h),
            width: pct(media.mimosa.w, HILL_FRAME.w),
            height: pct(media.mimosa.h, HILL_FRAME.h),
          }}
        />
      </div>
      <div
        className="absolute inset-0 bg-hill-night mix-blend-multiply group-data-[gl]/plate:invisible"
        style={{ opacity: "calc(var(--hill-night-veil) * (1 - var(--hill-dawn, 0)))" }}
      />
      <div
        className="absolute inset-0 bg-hill-ember mix-blend-multiply group-data-[gl]/plate:invisible"
        style={{ opacity: "calc(var(--hill-veil) * var(--hill-dawn, 0))" }}
      />
      <div
        className="absolute inset-0 bg-hill-glow mix-blend-screen group-data-[gl]/plate:invisible"
        style={{ opacity: "calc(var(--hill-wash) * var(--hill-dawn, 0))" }}
      />
    </div>
  );
};
