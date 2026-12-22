"use client";

// 📖 Docs: obsidian/frontend/shell.md → "Tab bar"

import { animated, to, useSpring, useSprings } from "@react-spring/web";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import type { ShellData, TabId } from "@/data/mocks/shell";
import { useMenu } from "@/hooks/use-menu";
import { useStill } from "@/hooks/use-motion-off";
import { useSession, useSessionReady } from "@/hooks/use-session";

const icon = (paths: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="size-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {paths}
  </svg>
);

const ICONS: Record<TabId | "user", ReactNode> = {
  home: icon(
    <>
      <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />
    </>,
  ),
  therapists: icon(
    <>
      <circle cx="9" cy="8" r="3.25" />
      <path d="M3.5 19.5c.6-3 2.8-4.75 5.5-4.75s4.9 1.75 5.5 4.75" />
      <path d="M15.5 4.9a3.25 3.25 0 0 1 0 6.2" />
      <path d="M17.5 14.9c1.6.6 2.7 2.2 3 4.6" />
    </>,
  ),
  assessment: icon(
    <>
      <path d="M14 3.5H7a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z" />
      <path d="M14 3.5V8h4.5" />
      <path d="m9.25 14 2 2 3.75-4" />
    </>,
  ),
  blog: icon(
    <>
      <path d="M14 3.5H7a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z" />
      <path d="M14 3.5V8h4.5" />
      <path d="M9 12.5h6M9 16h6M9 9h2" />
    </>,
  ),
  account: icon(
    <>
      <path d="M14.5 4H18a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 18 20h-3.5" />
      <path d="M4.5 12h10M11 8l4 4-4 4" />
    </>,
  ),
  user: icon(
    <>
      <circle cx="12" cy="8.5" r="3.75" />
      <path d="M4.75 20c.8-3.6 3.6-5.6 7.25-5.6s6.45 2 7.25 5.6" />
    </>,
  ),
};

const isActive = (path: string, match: string[]) =>
  match.some((m) =>
    m === "/" ? path === "/" : path === m || path.startsWith(`${m}/`),
  );

/** The lens's two edges: the one moving toward the new tab leads, the other trails, so it stretches like a drop. */
const LEAD = { tension: 560, friction: 38 };
const TRAIL = { tension: 200, friction: 24 };
/** Icons: a quick, slightly bouncy lift on the active tab and a squeeze under the finger. */
const ICON = { tension: 520, friction: 20 };
const CELL = 20; // % of the row per tab (five tabs)

/**
 * Phones and tablets (below lg): the main tab bar as a floating liquid-glass
 * capsule over every page — Home, Therapists, Assessment, Blog and Sign in
 * (Account once signed in). The glass blurs and saturates what scrolls under
 * it, with a bright rim, a sheen across the top and a soft float shadow
 * (tokens `--tab-bar-*`). A glass lens marks the active tab: its leading edge
 * springs ahead and the trailing edge follows, so it stretches and settles
 * like a drop (and flattens a little while stretched). The active icon lifts;
 * a pressed icon squeezes. The bar sinks away while the menu is open. Clears
 * the iPhone home indicator; pages keep their content above it through the
 * body's bottom padding (`--spacing-tab-bar-space`, layout). Motion off: no
 * easing, same look.
 */
export const TabBar = ({ shell }: { shell: ShellData }) => {
  const { tabs } = shell;
  const path = usePathname() ?? "/";
  const still = useStill();
  const menuOpen = useMenu((s) => s.open);
  const ready = useSessionReady();
  const user = useSession((s) => s.user);
  const signedIn = ready && Boolean(user);
  const [pressed, setPressed] = useState(-1);

  // A tapped tab goes active at once, before the next page arrives; the path takes over when it does.
  const [tapped, setTapped] = useState<{ i: number; from: string } | null>(
    null,
  );
  const routed = tabs.items.findIndex((t) => isActive(path, t.match));
  const active = tapped && tapped.from === path ? tapped.i : routed;
  const from = useRef(active);

  const [lens, lensApi] = useSpring(() => ({
    l: Math.max(active, 0) * CELL,
    r: (Math.max(active, 0) + 1) * CELL,
    o: active >= 0 ? 1 : 0,
  }));
  useEffect(() => {
    if (active < 0) {
      void lensApi.start({ o: 0, immediate: still });
      return;
    }
    const prev = from.current < 0 ? active : from.current;
    from.current = active;
    const right = active >= prev;
    void lensApi.start({
      l: active * CELL,
      r: (active + 1) * CELL,
      o: 1,
      immediate: still,
      config: (key: string) =>
        key === "o" ? LEAD : (key === "r") === right ? LEAD : TRAIL,
    });
  }, [active, lensApi, still]);

  const icons = useSprings(
    tabs.items.length,
    tabs.items.map((_, i) => ({
      s: pressed === i ? 0.84 : i === active ? 1.08 : 1,
      y: i === active && pressed !== i ? -1.5 : 0,
      immediate: still,
      config: ICON,
    })),
  );

  const sink = useSpring({
    y: menuOpen ? 160 : 0,
    o: menuOpen ? 0 : 1,
    immediate: still,
    config: { tension: 300, friction: 30 },
  });

  return (
    <animated.nav
      aria-label={tabs.label}
      aria-hidden={menuOpen || undefined}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(env(safe-area-inset-bottom)+var(--spacing-tab-bar-gap))] lg:hidden ${menuOpen ? "invisible" : ""}`}
      style={{
        opacity: sink.o,
        transform: sink.y.to((y) => `translate3d(0, ${y}%, 0)`),
      }}
    >
      <div className="pointer-events-auto relative mx-auto max-w-[26rem] rounded-full bg-tab-bar-glass shadow-tab-bar [-webkit-backdrop-filter:var(--tab-bar-filter)] [backdrop-filter:var(--tab-bar-filter)]">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{ background: "var(--tab-bar-sheen)" }}
        />
        <ul className="relative m-0 grid h-tab-bar list-none grid-cols-5 p-1.5">
          <animated.li
            aria-hidden
            className="pointer-events-none absolute top-1.5 bottom-1.5 rounded-full border border-tab-bar-rim bg-tomato/12 shadow-tab-lens"
            style={{
              opacity: lens.o,
              left: lens.l.to(
                (l) => `calc(0.375rem + (100% - 0.75rem) * ${l / 100})`,
              ),
              width: to(
                [lens.l, lens.r],
                (l, r) => `calc((100% - 0.75rem) * ${(r - l) / 100})`,
              ),
              transform: to(
                [lens.l, lens.r],
                (l, r) =>
                  `scaleY(${(1 - Math.min(0.14, Math.max(0, r - l - CELL) / 120)).toFixed(4)})`,
              ),
            }}
          />
          {tabs.items.map((t, i) => {
            const on = i === active;
            const account = t.id === "account" && signedIn;
            const label = account ? tabs.signedIn : t.label;
            const cls = `focus-ring relative flex h-full touch-manipulation select-none flex-col items-center justify-center gap-0.5 rounded-full font-sans text-tab [-webkit-tap-highlight-color:transparent] transition-colors duration-[var(--duration-fast)] ease-entrance ${
              on
                ? "font-semibold text-tomato"
                : "font-medium text-foreground/70 hover:text-foreground"
            }`;
            const ic = icons[i];
            const body = (
              <>
                <animated.span
                  className="block"
                  style={{
                    transform: to(
                      [ic.s, ic.y],
                      (sc, y) => `translate3d(0, ${y}px, 0) scale(${sc})`,
                    ),
                  }}
                >
                  {ICONS[account ? "user" : t.id]}
                </animated.span>
                <span className="max-w-full truncate">{label}</span>
              </>
            );
            const press = {
              onPointerDown: () => setPressed(i),
              onPointerUp: () => setPressed(-1),
              onPointerLeave: () => setPressed(-1),
              onPointerCancel: () => setPressed(-1),
            };
            return (
              <li key={t.id} className="relative min-w-0">
                {t.href.startsWith("/") ? (
                  <Link
                    href={t.href}
                    aria-current={on ? "page" : undefined}
                    className={cls}
                    onClick={() => setTapped({ i, from: path })}
                    {...press}
                  >
                    {body}
                  </Link>
                ) : (
                  <a href={t.href} className={cls} {...press}>
                    {body}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </animated.nav>
  );
};
