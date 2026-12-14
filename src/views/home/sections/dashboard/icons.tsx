// 📖 Docs: obsidian/frontend/home-blocks.md → "Dashboard"

import type { ReactNode, SVGProps } from "react";

/** The four doors' line icons, drawn in `currentColor` on a 24 grid. */
export type DashboardIcon = "therapist" | "sessions" | "app" | "resources";

const Base = ({ children, ...props }: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    focusable="false"
    {...props}
  >
    {children}
  </svg>
);

const PATHS: Record<DashboardIcon, ReactNode> = {
  therapist: (
    <>
      <circle cx="10" cy="8" r="3.5" />
      <path d="M3.5 19.5c.8-3.4 3.4-5.5 6.5-5.5 1.3 0 2.5.4 3.5 1" />
      <circle cx="17.5" cy="16.5" r="2.5" />
      <path d="m19.4 18.4 1.6 1.6" />
    </>
  ),
  sessions: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="m9.5 15 1.8 1.8 3.4-3.6" />
    </>
  ),
  app: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  resources: (
    <>
      <path d="M12 6.5C10.3 5.2 8 4.5 4 4.5v14c4 0 6.3.7 8 2 1.7-1.3 4-2 8-2v-14c-4 0-6.3.7-8 2Z" />
      <path d="M12 6.5v14" />
    </>
  ),
};

export const DoorIcon = ({ name, className }: { name: DashboardIcon; className?: string }) => (
  <Base className={className}>{PATHS[name]}</Base>
);

/** → for a page on mendify.in, ↗ for a link that leaves for another site. */
export const DoorArrow = ({ external, className }: { external: boolean; className?: string }) => (
  <Base className={className}>{external ? <path d="M7 17 17 7M9 7h8v8" /> : <path d="M5 12h14M13 6l6 6-6 6" />}</Base>
);
