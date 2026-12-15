"use client";

// 📖 Docs: obsidian/frontend/shell.md

import { animated, useSpring, useTrail } from "@react-spring/web";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { UnderLine } from "@/components/ui/arrow-link";
import type { ShellData, ShellLink } from "@/data/mocks/shell";
import { useIntro } from "@/hooks/use-intro";
import { useMenu } from "@/hooks/use-menu";
import { useMotionOff, useStill } from "@/hooks/use-motion-off";
import { tween } from "@/hooks/use-reveal";
import { subscribeToTicker } from "@/lib/animation/ticker";

const ITEM = "focus-ring group relative rounded-[0.125rem] font-sans text-body-s font-medium whitespace-nowrap xl:text-body-m";

/** The section the reader is in: the last one whose top has passed a third of the screen. */
const currentSection = (hrefs: readonly string[]): string | null => {
  let current: string | null = null;
  for (const href of hrefs) {
    const el = document.getElementById(href.slice(1));
    if (el && el.getBoundingClientRect().top <= window.innerHeight / 3) current = href;
  }
  return current;
};

/**
 * Header: over the first screen the bar is clear, so the hero shows through. Once that
 * section has scrolled away it is a paper bar again (the wordmark is drawn
 * for white) 84 / 84 / 72 / 64.
 * 1440 / 1024: Find a Therapist · Services · Conditions · Clinics · Blog, then
 * Sign in and Take Assessment. Below that: the logo and a hamburger icon.
 *
 * Sticky: scrolling down past the first screen slides it away (y −100%),
 * scrolling up brings it back, 0.3 s ease-out. Entrance after the preloader:
 * a top-down clip sweep at full opacity (no fade: an audit that samples it
 * mid-entrance must read full-contrast text — fix catalog §7), y −8→0, 0.5 s;
 * the items 60 ms apart. The clip is removed at rest.
 * Past 1920 it stays full width with 1440 sizes (stepped values, not scaled).
 */
/** The entrance's 0–1 as a clip from the top, gone at rest (nothing clipped, e.g. underlines). */
const sweep = (o: number) => (o >= 1 ? "none" : `inset(0 0 ${(1 - o) * 100}% 0)`);

export const Header = ({ shell }: { shell: ShellData }) => {
  const motionOff = useMotionOff();
  const still = useStill();
  const introDone = useIntro((s) => s.phase === "done") || still;
  const menuOpen = useMenu((s) => s.open);
  const setMenuOpen = useMenu((s) => s.setOpen);
  const [current, setCurrent] = useState<string | null>(null);
  const [clear, setClear] = useState(true);
  const hidden = useRef(false);
  const clearRef = useRef(true);

  const [{ y }, api] = useSpring(() => ({ y: 0, config: tween(300) }));

  const enter = useSpring({
    from: { opacity: 0, y: -8 },
    to: introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 },
    immediate: still,
    config: tween(500),
  });
  const items = useTrail(shell.nav.length + 2, {
    from: { opacity: 0, y: -8 },
    to: introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 },
    immediate: still,
    delay: 120,
    config: tween(500),
  });

  useEffect(() => {
    let last = window.scrollY;
    const hrefs = shell.nav.map((n) => n.href);
    let lastCurrent: string | null = null;
    return subscribeToTicker(() => {
      const sy = window.scrollY;
      const now = currentSection(hrefs);
      if (now !== lastCurrent) {
        lastCurrent = now;
        setCurrent(now);
      }
      const delta = sy - last;
      const hero = document.getElementById("top");
      const barH = document.querySelector("[data-site-header]")?.getBoundingClientRect().height ?? 0;
      const over = hero ? hero.getBoundingClientRect().bottom > barH : sy < 8;
      if (over !== clearRef.current) {
        clearRef.current = over;
        setClear(over);
      }
      if (Math.abs(delta) < 4) return;
      last = sy;
      const pastHero = hero ? sy > hero.offsetTop + hero.offsetHeight : sy > window.innerHeight;
      const hide = delta > 0 && pastHero && !useMenu.getState().open;
      if (hide === hidden.current) return;
      hidden.current = hide;
      api.start({ y: hide ? -100 : 0, immediate: motionOff });
    }, () => 0);
  }, [api, motionOff, shell.nav]);

  const NavLink = ({ item, index }: { item: ShellLink; index: number }) => (
    <animated.li
      style={{ clipPath: items[index].opacity.to(sweep), transform: items[index].y.to((v) => `translate3d(0, ${v}px, 0)`) }}
    >
      <a href={item.href} aria-current={current === item.href ? "true" : undefined} className={`${ITEM} inline-block`}>
        {item.label}
        <UnderLine current={current === item.href} className="-bottom-1 h-0.5" />
      </a>
    </animated.li>
  );

  const MenuToggle = (
    <button
      type="button"
      aria-expanded={menuOpen}
      aria-controls="site-menu"
      aria-label={menuOpen ? shell.closeLabel : shell.menuLabel}
      onClick={() => setMenuOpen(!menuOpen)}
      className={`${ITEM} order-1 -mr-2 grid size-11 place-items-center lg:hidden`}
    >
      {/* Hamburger ↔ close crossfade 0.2 s, both in one cell so the size holds. */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        focusable="false"
        className={`col-start-1 row-start-1 size-6 transition-opacity duration-[var(--duration-fade)] ${menuOpen ? "opacity-0" : "opacity-100"}`}
      >
        <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        focusable="false"
        className={`col-start-1 row-start-1 size-6 transition-opacity duration-[var(--duration-fade)] ${menuOpen ? "opacity-100" : "opacity-0"}`}
      >
        <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" />
      </svg>
    </button>
  );

  const paper = !clear || menuOpen;

  // Over the hill the bar is clear. Past it, paper, so the purple wordmark has white behind it.
  return (
    <animated.header
      data-site-header
      className={`fixed inset-x-0 top-0 z-40 h-header ${paper ? "text-foreground" : "text-header-ink-clear"}`}
      // Hidden = −100% and 4 px more: the scaled height is fractional (64 × 0.949 =
      // 60.7 px), and exactly −100% left its last row on screen as a coral hairline.
      style={{ transform: y.to((v) => `translate3d(0, calc(${v}% + ${(v / 100) * 4}px), 0)`) }}
    >
      <animated.div
        className={`relative flex h-full items-center border-b transition-colors duration-[var(--duration-fast)] ease-entrance ${paper ? "border-line bg-background" : "border-transparent bg-transparent"}`}
        style={{ clipPath: enter.opacity.to(sweep), transform: enter.y.to((v) => `translate3d(0, ${v}px, 0)`) }}
      >
        {/* The logo sits on its own white panel, over the hill too. Its bottom-right corner is
            rounded; at the top-right the edge flares out to the right in a concave curve
            (the ::after fillet, the same radius). */}
        <a
          href={shell.homeHref}
          className="focus-ring relative flex h-full shrink-0 items-center rounded-br-header-logo bg-header-logo pr-page pl-page after:pointer-events-none after:absolute after:top-0 after:left-full after:size-[var(--header-logo-radius)] after:bg-[radial-gradient(circle_at_100%_100%,transparent_var(--header-logo-radius),var(--header-logo-surface)_calc(var(--header-logo-radius)+var(--hairline)))] after:content-['']"
        >
          <Image
            src={shell.logo}
            alt={shell.brand}
            width={1464}
            height={397}
            priority
            className="h-8 w-auto md:h-10 xl:h-11"
          />
        </a>

        <nav aria-label="Main" className="ml-6 hidden min-w-0 lg:block xl:ml-10">
          <ul className="flex items-center gap-4 xl:gap-6">
            {shell.nav.map((item, i) => (
              <NavLink key={item.href} item={item} index={i} />
            ))}
          </ul>
        </nav>

        <animated.div
          className="ml-auto flex items-center gap-4 pr-page md:gap-5"
          style={{ clipPath: items[shell.nav.length].opacity.to(sweep) }}
        >
          <a href={shell.signIn.href} className={`${ITEM} hidden lg:inline-block`}>
            {shell.signIn.label}
            <UnderLine className="-bottom-1 h-0.5" />
          </a>
          <a
            href={shell.assessment.href}
            className="focus-ring hidden bg-tomato px-3 py-2 font-sans text-body-s font-medium whitespace-nowrap text-inverse md:inline-block xl:px-4 xl:text-body-m"
          >
            {shell.assessment.label}
          </a>
          {MenuToggle}
        </animated.div>
      </animated.div>
    </animated.header>
  );
};
