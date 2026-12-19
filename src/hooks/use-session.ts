"use client";

// 📖 Docs: obsidian/frontend/booking.md → "Demo session"

import { useEffect, useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/**
 * ⚠️ DEMO SIGN-IN — not authentication. The visitor's "account" lives in this
 * browser's localStorage and nothing is checked by a server: the WhatsApp code
 * is the fixed `DEMO_OTP`, any email and password are accepted, and "Google"
 * never contacts Google. Replace it with real auth (the `supabase-auth`
 * skill) before anything personal is stored or paid for.
 */
export type SignInMethod = "phone" | "email" | "google";

export interface DemoUser {
  name: string;
  method: SignInMethod;
  /** The phone (with country code) or the email the visitor signed in with. */
  contact: string;
  /** Country code and number, when they signed in by WhatsApp. */
  phone?: { code: string; number: string };
  email?: string;
  updates: boolean;
}

interface SessionState {
  user: DemoUser | null;
  /** Names already given, by contact, so a returning visitor skips the name step. */
  known: Record<string, string>;
  signIn: (user: DemoUser) => void;
  signOut: () => void;
}

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      known: {},
      signIn: (user) => set((s) => ({ user, known: { ...s.known, [user.contact]: user.name } })),
      signOut: () => set({ user: null }),
    }),
    {
      name: "mendify-demo-session",
      storage: createJSONStorage(() => localStorage),
      // Rehydrated after mount (below), so the server HTML and the first
      // client render agree: both read "not signed in yet".
      skipHydration: true,
    },
  ),
);

const subscribe = (onChange: () => void) => useSession.persist.onFinishHydration(onChange);

/** True once the stored session has been read; before that, `user` is not known yet. */
export const useSessionReady = (): boolean => {
  useEffect(() => {
    if (!useSession.persist.hasHydrated()) void useSession.persist.rehydrate();
  }, []);
  return useSyncExternalStore(subscribe, () => useSession.persist.hasHydrated(), () => false);
};

/** A redirect target from `?redirect=` — same-site paths only (no `//host`, no `https:`). */
export const safeRedirect = (raw: string | null, fallback: string): string =>
  raw && raw.startsWith("/") && !raw.startsWith("//") && !raw.startsWith("/\\") ? raw : fallback;
