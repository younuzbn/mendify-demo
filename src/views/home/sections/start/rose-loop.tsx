"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Start"

import { useEffect, useRef, useState } from "react";

import { useMotionOff } from "@/hooks/use-motion-off";

/**
 * The roses' loop over the still. Nothing is fetched until the section is
 * within a quarter screen; it plays while on screen and pauses off it. It
 * fades in on its first frame, so the still (the same picture) never jumps.
 * Reduced motion and the robot form keep the still: no video at all.
 */
export const RoseLoop = ({ src }: { src: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const motionOff = useMotionOff();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || motionOff) return;
    video.muted = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (!video.getAttribute("src")) video.setAttribute("src", src);
          video.play().catch(() => {});
        } else video.pause();
      },
      { rootMargin: "25% 0px" },
    );
    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, [motionOff, src]);

  if (motionOff) return null;

  return (
    <video
      ref={ref}
      aria-hidden
      muted
      loop
      playsInline
      preload="none"
      onPlaying={() => setShown(true)}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-[var(--duration-exit)] ease-entrance ${shown ? "opacity-100" : "opacity-0"}`}
    />
  );
};
