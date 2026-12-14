import { create } from "zustand";

/**
 * The first-load intro, shared by the preloader, the first screen, the header
 * and the ground (handoff → Прелоадер, Анимации «Первый экран»; obsidian/frontend/intro.md).
 *
 * - `loading` — the thin bar counts. The hill is already on screen, in night.
 * - `held`    — (flag) the first screen's photo has painted. The hero uses it
 *               to hold its clip until the count ends. The hill stays visible.
 * - `done`    — the count has reached 100: the bar leaves, the hill rises
 *               into the day, and the hero plays its entrance.
 * - `logoLanded` — unused by the current bar. Kept so older callers still compile.
 *
 * Starts at `loading`. The robot form and reduced motion count as done
 * (`useIntroDone()` in the first screen).
 */
export type IntroPhase = "loading" | "done";

interface UseIntro {
  phase: IntroPhase;
  logoLanded: boolean;
  held: boolean;
  setHeld: (held: boolean) => void;
  setPhase: (phase: IntroPhase) => void;
  setLogoLanded: (landed: boolean) => void;
}

export const useIntro = create<UseIntro>((set) => ({
  phase: "loading",
  logoLanded: false,
  held: false,
  setHeld: (held) => set({ held }),
  setPhase: (phase) => set({ phase }),
  setLogoLanded: (logoLanded) => set({ logoLanded }),
}));
