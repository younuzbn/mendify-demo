"use client";

// 📖 Docs: obsidian/frontend/shell.md → "Background music"

import { create } from "zustand";

/** localStorage key: "1" once the visitor has muted the music. */
const MUTED_KEY = "site-sound-muted-v1";

const readMuted = (): boolean => {
  try {
    return window.localStorage.getItem(MUTED_KEY) === "1";
  } catch {
    return false;
  }
};

const writeMuted = (muted: boolean) => {
  try {
    if (muted) window.localStorage.setItem(MUTED_KEY, "1");
    else window.localStorage.removeItem(MUTED_KEY);
  } catch {
    /* private mode, quota — the choice lasts for this page only */
  }
};

interface UseSound {
  /** The track. Set once by `<SoundToggle>`; nothing plays until it is. */
  src: string | null;
  /** The visitor's choice, kept between visits. */
  muted: boolean;
  /** True while the audio element is actually playing. */
  playing: boolean;
  /** Read the saved choice and register the track (client only, once). */
  configure: (src: string) => void;
  /**
   * Start the loop unless the visitor muted it. Browsers only let audio start
   * inside a user gesture, so call this from a click / key handler — the
   * consent banner's buttons, the first tap on the page, the header toggle.
   */
  start: () => void;
  /** Pause without changing the visitor's choice (tab hidden). */
  suspend: () => void;
  toggle: () => void;
}

let audio: HTMLAudioElement | null = null;

const element = (src: string, set: (s: Partial<UseSound>) => void): HTMLAudioElement => {
  if (audio) return audio;
  audio = new Audio(src);
  audio.loop = true;
  audio.preload = "auto";
  audio.addEventListener("play", () => set({ playing: true }));
  audio.addEventListener("pause", () => set({ playing: false }));
  return audio;
};

export const useSound = create<UseSound>((set, get) => ({
  src: null,
  muted: false,
  playing: false,
  configure: (src) => {
    if (get().src) return;
    set({ src, muted: readMuted() });
  },
  start: () => {
    const { src, muted } = get();
    if (!src || muted) return;
    const el = element(src, set);
    if (!el.paused) return;
    // Blocked without a gesture: the next gesture tries again.
    el.play().catch(() => undefined);
  },
  suspend: () => {
    audio?.pause();
  },
  toggle: () => {
    const muted = !get().muted;
    writeMuted(muted);
    set({ muted });
    if (muted) audio?.pause();
    else get().start();
  },
}));
