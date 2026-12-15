"use client";

// 📖 Docs: obsidian/frontend/shell.md → "Bottom tab bar"

import type { ReactNode } from "react";

import type { ShellData } from "@/data/mocks/shell";
import { useMenu } from "@/hooks/use-menu";

type TabIcon = ShellData["tabs"][number]["icon"];

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** One line icon per tab, on a 24 grid. */
const ICONS: Record<TabIcon, ReactNode> = {
  home: <path {...STROKE} d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />,
  therapist: (
    <g {...STROKE}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.6-3.6 3.4-6 7-6s6.4 2.4 7 6" />
      <path d="M15.5 15.5l1.5 1.5 3-3" />
    </g>
  ),
  assessment: (
    <g {...STROKE}>
      <rect x="5" y="4.5" width="14" height="16" rx="2" />
      <path d="M9 4.5V3.5h6v1M8.5 11l1.6 1.6L13 9.7M8.5 16.5h7" />
    </g>
  ),
  blog: (
    <g {...STROKE}>
      <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H18a1 1 0 0 1 1 1v13.5a1.5 1.5 0 0 1-1.5 1.5H7a2 2 0 0 1-2-2z" />
      <path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" />
    </g>
  ),
  account: (
    <g {...STROKE}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="10" r="2.8" />
      <path d="M6.6 18.2c1.2-2 3.1-3.1 5.4-3.1s4.2 1.1 5.4 3.1" />
    </g>
  ),
};

/**
 * The bottom tab bar on phones and tablets (below 769, where the header's
 * links fold into Menu): Home, Therapist, Assessment, Blog, Sign In, each a
 * line icon over a short label. Paper with a hairline on top, padded over the
 * home indicator (`--tabbar-height` holds the safe area). Home is the current
 * page. It steps aside while the full-screen menu is open. A spacer of the same
 * height ends the page, so the footer's last line is never under the bar.
 */
export const TabBar = ({ shell }: { shell: ShellData }) => {
  const menuOpen = useMenu((s) => s.open);
  return (
    <>
      <div aria-hidden className="h-tabbar lg:hidden" />
      <nav
        aria-label={shell.tabsLabel}
        className={`fixed inset-x-0 bottom-0 z-40 h-tabbar border-t border-line bg-tabbar pb-[env(safe-area-inset-bottom)] transition-opacity duration-[var(--duration-fast)] ease-entrance lg:hidden ${
          menuOpen ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <ul className="mx-auto grid h-full max-w-[40rem] list-none grid-cols-5 p-0">
          {shell.tabs.map((tab) => {
            const current = tab.icon === "home";
            const external = tab.href.startsWith("http");
            return (
              <li key={tab.label} className="min-w-0">
                <a
                  href={tab.href}
                  aria-current={current ? "page" : undefined}
                  rel={external ? "noopener" : undefined}
                  className={`focus-ring flex h-full flex-col items-center justify-center gap-0.5 font-sans text-caption font-medium transition-colors duration-[var(--duration-fast)] ease-entrance ${
                    current ? "text-tomato" : "text-muted hover:text-foreground"
                  }`}
                >
                  <span className="relative grid place-items-center">
                    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-5">
                      {ICONS[tab.icon]}
                    </svg>
                  </span>
                  <span className="max-w-full tracking-tight whitespace-nowrap">{tab.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};
