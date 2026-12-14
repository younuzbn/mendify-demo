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
import { ScreenMark } from "./screen-mark";
import { createHillScene } from "./scene";

/** The still's rise, the same length as the plate's (`NIGHT.riseS` in scene.ts). */
const DAWN_MS = 2200;

/**
 * The photograph, and — when motion is on — the wind plate over it.
 * Reduced motion and the robot form keep the still: no canvas, no video.
 */
export const HillPlate = ({ media, mark }: { media: OfflineHillData["media"]; mark: OfflineHillData["mark"] }) => {
  const box = useRef<HTMLDivElement>(null);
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
      className="group/plate pointer-events-none absolute inset-x-0 top-0 z-0 h-hill-photo overflow-hidden md:inset-0 md:h-full"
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
      <ScreenMark src={mark.src} label={mark.label} />
    </div>
  );
};
