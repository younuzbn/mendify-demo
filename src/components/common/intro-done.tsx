"use client";

// 📖 Docs: obsidian/frontend/intro.md

import { useEffect } from "react";

import { useIntro } from "@/hooks/use-intro";

/**
 * For pages without the home preloader: marks the intro done on mount, so the
 * header (which waits for it) plays its entrance at once instead of staying
 * hidden. Renders nothing.
 */
export const IntroDone = () => {
  useEffect(() => {
    useIntro.getState().setPhase("done");
  }, []);
  return null;
};
