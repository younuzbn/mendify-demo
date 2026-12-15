---
tags: [frontend, stable]
updated: 2026-12-10
---

# Shell — header and menu

`src/components/shell/`, mounted in the root layout. Copy in
`src/data/mocks/shell.ts`.

## Header — `header.tsx`, `menu-toggle.tsx`

- Fixed row, `h-header` (84 / 84 / 72 / 64), items centred: logo left, MENU
  centred (390: right), phone right (hidden on 390). Full width at every
  width — past 1920 it stays on the screen edges (margins scaled with the
  page, as Fieldmark's ADR-0034 settled), not in the 1920 column.
- Logo — `header-logo.tsx`: the emblem is the landing spot of the preloader's
  flying monogram (`data-logo-emblem`) and stays invisible until it lands; the
  wordmark slides in beside it. Hover (mouse): the letters inside the square
  roll and the year spins (`AnimatedMonogram`, `rollKey`).
- Entrance with the first screen: MENU and phone fade in and settle (y −8 → 0,
  spring 90 / 24) at ~600 / 680 ms after the reveal.
- Slides up while you scroll down past half a screen; back on any scroll up.
- MENU (UI kit 9251:7341): hover lines 22 → 16 and 70%, active 70%; fades out
  while the menu is open (the panel has CLOSE).

## Menu — `menu.tsx`

Figma 1440 9327:7726 · 1024 9621:2 · 768 9614:46 · 390 9614:478.

- 1440 / 1024: drawer from the right (635 / 534, `menu-surface` = ink-800),
  page dimmed with ink-900 to 55%; CLOSE + phone row; ruled H3 list, the
  current section 100% with «↳», the rest 50%; Book a case review at the
  bottom (96 / 80 up).
- 768 / 390: full screen (`menu-surface-full`), logo + CLOSE on the header row,
  H1 list centred, phone and the button at the bottom.
- Motion: panel x 100% → 0 (spring 170 / 28), dim 0 → 55%, items y 16 → 0
  trailing 40 ms after the panel; reverse on close. Reduced motion: a fade.
- The panel's column grows with its content (`min-h-full`) and keeps ≥ 40
  between the list and the button; on a short screen the panel scrolls — the
  button never sits on the last item (Diana, 2026-11-16).
- Portal under `<body>`, `h-dvh` + safe area, scroll locked, Esc / dim / a link
  closes, focus in on open and back to MENU on close, `inert` when closed.
  Not rendered on the robot form.
- «Fees» links to `#fees` — How it runs carries the fixed fee per stage (there
  is no Fees block).

## Bottom tab bar — `tab-bar.tsx`

Added 2026-12-15 (owner request). Below 769 (`lg`, where the header's links fold into Menu) a fixed bar sits at
the foot of every page: **Home, Therapist, Assessment, Blog, Sign In** (`shellData.tabs`, each with a 20 px line icon over an 11 px
`text-caption` label; icon
key; `tabsLabel` names the `<nav>` “Quick links”). Paper (`bg-tabbar` → `--tabbar-surface`) with a hairline on
top, 4 rem plus the home-indicator inset (`h-tabbar` → `--tabbar-height` includes `env(safe-area-inset-bottom)`,
and the bar pads its contents above it). Home is `aria-current="page"` in brand purple; the rest are muted and
darken on hover (token-timed colour transition). The bar fades out and stops taking taps while the full-screen
menu is open (`useMenu`). Mounted once in `app/layout.tsx` after the page, with a spacer of the same height
before it (`lg:hidden`) so the footer's last line is never under the bar. Fixed things at the bottom sit
above it through `--tabbar-offset` (the bar's height below 769, `--raw-space-none` from 769): the consent card
uses `bottom-[calc(var(--tabbar-offset)+…)]`. Checked at 375 and 700 (shown) and 1024 (gone); not yet on a
real iPhone (safe-area inset, Safari's toolbar).

## Related

[[mobile-menus]] · [[intro]] · [[components/common]]


## Mendify header

Paper bar (`bg-background`) with a line under it, once the hill has scrolled away. While `#top` is still on screen the bar is clear and the links are paper, so the sky shows through; opening the menu puts the paper back. The wordmark is `public/logo-wordmark.png` (purple). It sits on its own white panel (`bg-header-logo`, `--header-logo-surface`), from the left edge to `pr-page` past the logo, the full bar height, rounded at the bottom-right corner (`rounded-br-header-logo`, `--header-logo-radius` = 16); at the top-right its edge flares out to the right in a concave curve of the same radius (an `::after` fillet, a radial gradient in `--header-logo-surface`). Over the hill and on the paper bar alike. Desktop links, in order: Find a Therapist, Services, Conditions, Clinics, Blog, Sign in, and a square brand-purple Take Assessment button. They go to the matching pages on mendify.in. Below 1024 the links move into the menu; Take Assessment stays in the bar from 768 up. Scroll-hide is unchanged. Below 769 the menu toggle is a **hamburger icon** (three lines, 24 px, in a 44 px target) that crossfades to an × while the menu is open (opacity, `--duration-fade`); its accessible name is `shellData.menuLabel` / `closeLabel` via `aria-label` (changed 2026-12-15 from the “Menu / Close” text).

## Header alignment

The Mendify bar centres the wordmark, links, and Take Assessment vertically. The old top offsets (`HEADER_TEXT_TOP`, 26 / 27 / 22 / 19) belonged to the magazine wordmark and are gone. The preloader's top row uses the same logo at the same height.

## Gutter header hide on scroll

Scrolling down slides the header to `−100% − 4 px`, not `−100%`: its height is scaled (Kelder) and fractional between frames, and an exact −100% left its last row on screen as a coral hairline (2× screens especially). Measured gone at 1366 and 1280, 1× and 2×.

## In-page links

Every `<a href="#…">` (header nav, footer menu, Topics, Archive)
and the mobile menu glide to their section through `scrollToHash()`
(`src/utils/scroll-to-hash.ts`): 1.2 s, the site's ease-out; going up the target
lands under the header, not behind it. Instant with motion off. Placeholders
(`#`, `#about` — the concept has no such page) do nothing.
