"use client";

// 📖 Docs: obsidian/frontend/shell.md → "Account chip"

import { useRef, type ReactNode } from "react";

import type { ShellData } from "@/data/mocks/shell";
import { useSession, useSessionReady } from "@/hooks/use-session";

const EASE = "duration-[var(--duration-fast)] ease-entrance";

/**
 * The header's Sign in link, or — once signed in (the demo session) — the
 * visitor's initial and "Hello, name", opening a small menu with Sign out.
 * A native <details>, so it works by keyboard with no extra state.
 */
export const AccountChip = ({ shell, itemClass, underline }: { shell: ShellData; itemClass: string; underline: ReactNode }) => {
  const ready = useSessionReady();
  const user = useSession((s) => s.user);
  const signOut = useSession((s) => s.signOut);
  const menu = useRef<HTMLDetailsElement>(null);

  if (!ready || !user) {
    return (
      <a href={shell.signIn.href} className={`${itemClass} hidden lg:inline-block`}>
        {shell.signIn.label}
        {underline}
      </a>
    );
  }

  const first = user.name.split(" ")[0];
  return (
    <details ref={menu} className="relative hidden lg:block">
      <summary
        aria-label={`${shell.account.menu}: ${user.name}`}
        className={`focus-ring flex cursor-pointer list-none items-center gap-2 rounded-full py-1 pr-2 pl-1 font-sans text-body-s transition-colors ${EASE} [&::-webkit-details-marker]:hidden`}
      >
        <span aria-hidden className="grid size-8 place-items-center rounded-full bg-tomato font-semibold text-inverse">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-mono text-label uppercase opacity-70">{shell.account.hello}</span>
          <span className="max-w-[9rem] truncate font-semibold">{first}</span>
        </span>
      </summary>
      <div className="absolute top-full right-0 mt-2 w-56 rounded-2xl border border-line bg-background p-2 text-foreground shadow-lift">
        <p className="truncate px-3 py-2 font-sans text-body-s text-muted">{user.contact}</p>
        <button
          type="button"
          onClick={() => {
            signOut();
            if (menu.current) menu.current.open = false;
          }}
          className={`focus-ring w-full rounded-xl px-3 py-2 text-left font-sans text-body-s font-semibold transition-colors ${EASE} hover:bg-surface`}
        >
          {shell.account.signOut}
        </button>
      </div>
    </details>
  );
};
