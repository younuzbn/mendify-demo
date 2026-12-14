"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Archive"

import { animated, to, useSpring } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

import { useRobot } from "@/components/common/robot-view";
import { useMotionOff } from "@/hooks/use-motion-off";
import { FINE_POINTER } from "@/lib/breakpoints";

const ZOOM = 16;
/** How long after the frame loads its map tiles usually take to paint. */
const TILE_PAINT_MS = 1500;
/** If the frame loaded before hydration its `load` was missed; show it anyway after this long. */
const READY_FALLBACK_MS = 6000;
/** How far (px) the map drifts toward the cursor's side at the box's edge. The layer is oversized by 2 rem a side, so this never shows an edge. */
const PAN = 28;

/** The clinic pin: a purple dot with a paper rim and a soft halo. */
const PIN =
  "pointer-events-none absolute top-1/2 left-1/2 md:left-[74%] size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-background bg-tomato shadow-[0_0_0_0.5rem_color-mix(in_srgb,var(--tomato)_18%,transparent)]";

/**
 * Every edge fades out, so the map melts into the section's ground instead of
 * sitting in a box: two linear masks (left–right, top–bottom), intersected.
 */
const FEATHER =
  "[mask-image:linear-gradient(to_right,transparent,var(--foreground)_14%,var(--foreground)_86%,transparent),linear-gradient(to_bottom,transparent,var(--foreground)_32%,var(--foreground)_68%,transparent)] md:[mask-image:linear-gradient(to_right,transparent,transparent_22%,var(--foreground)_68%,var(--foreground)_90%,transparent),linear-gradient(to_bottom,transparent,var(--foreground)_32%,var(--foreground)_68%,transparent)] [mask-composite:intersect]";

/**
 * The clinic map — a quiet picture that blends into the page.
 *
 * Google's free Maps Embed API in `view` mode (no place card, no marker),
 * toned to a soft greyscale, with our own purple pin on the clinic. From 768
 * the frame is 148 % wide so the clinic lands at 74 % across, and the left
 * fade is long (clear only from 68 %) — the Specialties / We treat lists sit
 * on that faded left side. On phones the pin is centred and every edge feathered into the ground. It is not draggable
 * (the pin must stay on the clinic), but with a mouse it drifts up to 28 px
 * against the cursor over the map area (`[data-map-hover]`): map and pin
 * move as one spring layer, oversized by 2 rem a side so no edge shows. Off
 * with reduced motion and on the robot form. The way in is the links under it. The
 * fade softens Google's own logo and credits (the owner chose no extra
 * credit line).
 *
 * The iframe is `loading="lazy"` and far down the page, so nothing loads
 * with the first screen. No key, or the robot form: a quiet road drawing with
 * the same pin.
 *
 * (A fully styled interactive map needs the Maps JavaScript API, which needs
 * billing on the Google Cloud project — ADR-0042.)
 */
export const ClinicMap = ({ apiKey, lat, lng }: { apiKey?: string; lat?: number; lng?: number }) => {
  const robot = useRobot();
  const motionOff = useMotionOff();
  const root = useRef<HTMLDivElement>(null);
  // Cursor-led drift: the map and pin move together, softly, opposite the cursor (as if looking around).
  const [{ x, y }, api] = useSpring(() => ({ x: 0, y: 0, config: { tension: 120, friction: 26 } }));

  useEffect(() => {
    // Mouse only, and never with reduced motion or on the robot form.
    const area = root.current?.closest<HTMLElement>("[data-map-hover]");
    if (!area || motionOff || !window.matchMedia(FINE_POINTER).matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = area.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      api.start({ x: -nx * PAN, y: -ny * PAN });
    };
    const leave = () => api.start({ x: 0, y: 0 });
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, [api, motionOff]);
  const [ready, setReady] = useState(false);
  const src =
    apiKey && !robot && lat !== undefined && lng !== undefined
      ? `https://www.google.com/maps/embed/v1/view?${new URLSearchParams({
          key: apiKey,
          center: `${lat.toFixed(6)},${lng.toFixed(6)}`,
          zoom: String(ZOOM),
          maptype: "roadmap",
        })}`
      : null;

  useEffect(() => {
    if (!src) return;
    const t = window.setTimeout(() => setReady(true), READY_FALLBACK_MS);
    return () => window.clearTimeout(t);
  }, [src]);

  return (
    <div ref={root} className={`absolute inset-0 overflow-hidden ${FEATHER}`}>
      <animated.div className="absolute -inset-8" style={{ transform: to([x, y], (vx, vy) => `translate3d(${vx}px, ${vy}px, 0)`) }}>
      {/* The resting picture, under the map until it has painted. */}
      <div aria-hidden className={`absolute inset-0 transition-opacity duration-[var(--duration-fast)] ease-entrance ${ready ? "opacity-0" : "opacity-100"}`}>
        <svg viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full text-background">
          <path d="M-20 120 C180 90 320 170 520 130 S760 80 840 110" fill="none" stroke="currentColor" strokeWidth="14" />
          <path d="M-20 260 C160 240 360 300 560 250 S760 230 840 260" fill="none" stroke="currentColor" strokeWidth="10" />
          <path d="M560 -20 C540 100 600 220 570 380" fill="none" stroke="currentColor" strokeWidth="12" />
          <path d="M300 -20 C320 120 280 260 310 380" fill="none" stroke="currentColor" strokeWidth="6" />
        </svg>
      </div>

      {src && (
        <iframe
          title="Map"
          aria-hidden
          tabIndex={-1}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          // The frame loads before its tiles paint; hold the drawing a moment so there is no blank grey.
          onLoad={() => window.setTimeout(() => setReady(true), TILE_PAINT_MS)}
          className={`pointer-events-none absolute inset-y-0 left-0 h-full w-full border-0 md:w-[148%] [filter:grayscale(1)_contrast(0.92)_brightness(1.04)] transition-opacity duration-[var(--duration-fast)] ease-entrance ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}

      <span className={PIN} />
      </animated.div>
    </div>
  );
};
