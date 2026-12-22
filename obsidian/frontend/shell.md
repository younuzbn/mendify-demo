---
tags: [frontend, stable]
updated: 2026-12-19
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

## Related

[[mobile-menus]] · [[intro]] · [[components/common]]


## Mendify header

On `/therapists/[slug]/book` this bar is not rendered: the booking page uses its own bar (`views/booking/bar.tsx`) with All therapists, the step title, and the step labels — [[booking]].

Paper bar (`bg-background`) with a line under it, once the hill has scrolled away. While `#top` is still on screen the bar is clear and the links are paper, so the sky shows through; opening the menu puts the paper back. The wordmark is `public/logo-wordmark.png` (purple). It sits on its own white panel (`bg-header-logo`, `--header-logo-surface`), from the left edge to `pr-page` past the logo, the full bar height, rounded at the bottom-right corner (`rounded-br-header-logo`, `--header-logo-radius` = 16); at the top-right its edge flares out to the right in a concave curve of the same radius (an `::after` fillet, a radial gradient in `--header-logo-surface`). Over the hill and on the paper bar alike. Desktop links, in order: Find a Therapist, Services, Conditions, Clinics, Blog, Sign in, and a square brand-purple Take Assessment button. They go to the matching pages on mendify.in. Below 1024 the links move into the menu; Take Assessment stays in the bar from 768 up. Scroll-hide is unchanged.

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

## Background music

A looping piano track plays across the site: `public/assets/audio/the-mountain-piano.mp3`, path and button labels in `shellData.sound`.

- **Store:** `useSound` (`src/hooks/use-sound.ts`) holds one module-level `Audio` (`loop`), created on the first `start()`, so nothing is downloaded before the music starts. It also keeps `muted` (localStorage `site-sound-muted-v1`) and `playing` (from the element's play/pause events).
- **Starting it:** browsers only allow audio inside a user gesture. A first-time visitor starts it by answering the consent banner: every banner and modal button calls `start()` in its click handler. A returning visitor sees no banner, so `<SoundToggle>` listens for the first `pointerdown` / `keydown` / `touchend` anywhere (not on the toggle itself) and starts it then. A muted visitor stays silent.
- **Toggle:** `shell/sound-toggle.tsx`, in the header's right group before Sign in / Menu, at every width. It shows a speaker (with an ✕ when muted) and four `bg-current` bars, so it takes the bar's colour over the hill and on paper. Before the music has started, a press starts it; after that it mutes or unmutes. Its `aria-label` switches between Mute music and Play music, with `aria-pressed`.
- **Bars:** `useSprings`, one spring per bar with its own range and tension, `loop: { reverse: true }` only while playing, so the laps drift apart. Quiet or muted, they settle at `scaleY(0.2)`. With motion off (reduced motion, robot form) there is no loop, just fixed heights. Checked with `check-motion` (no freeze).
- **Background tab:** pauses, and resumes on return if it was playing.
- **Robot form:** no toggle and no audio.

## Tab bar — `tab-bar.tsx`

Phones and tablets (below `lg`): the main tab bar, a floating **liquid-glass
capsule** over every page (ADR-0046). Five tabs from `shellData.tabs`: Home
`/`, Therapists `/find-a-therapist` (also `/therapists/*`), Assessment and Blog
(mendify.in), Sign in `/login` — **Account** with a person icon once signed in.

- **Glass.** `bg-tab-bar-glass` (white 52%), `backdrop-filter:
  var(--tab-bar-filter)` (blur 20 + saturate 1.9 + brightness 1.04, with the
  `-webkit-` twin for Safari), a sheen gradient across the top half
  (`--tab-bar-sheen`), and `shadow-tab-bar`: soft float shadow + bright top rim
  + faint bottom rim + hairline ring. Floats `--spacing-tab-bar-gap` (10 × the
  390 unit) above the safe area, `px-3` from the sides, max 26rem wide.
- **Lens.** The active tab sits under a glass lens (`bg-tomato/12`, white rim,
  `shadow-tab-lens`). Its two edges are separate springs: the edge moving toward
  the new tab leads (560/38), the other trails (200/24), so it stretches like a
  drop and settles; while stretched it flattens up to 14% (`scaleY`). Fades out
  on pages no tab owns. It moves on **tap** (`tapped` state), not when the next
  page arrives — on dev the route took ~300 ms, which read as lag.
- **Icons.** Per-tab springs (520/20): the active icon lifts 1.5 px and grows
  8%; a pressed icon squeezes to 84%.
- **Menu open:** the bar springs down out of view and is `invisible` +
  `aria-hidden`.
- **Motion off:** every spring `immediate`, same look.
- Inactive captions `text-foreground/70`, active `text-tomato` semibold with
  `aria-current="page"`; captions `text-tab`. The body pads by
  `--spacing-tab-bar-space` (bar + gap) + the safe area; the consent banner
  sits above that.

Checked at 375 × 812 (production build): captions fit (Assessment 68 px), lens
stretches to 84 px mid-move and settles at 68 within ~450 ms of the tap,
axe and `check-motion` PASS on `/`, `/find-a-therapist`, `/login`. Not yet on a
real iPhone (Safari's backdrop-filter and the home-indicator gap).

## Account chip — `account-chip.tsx`

Signed out: the Sign in link (now `/login`). Signed in (the demo session,
[[booking]]): the visitor's initial on a purple disc, "Hello," and the first
name; a native `<details>` opens a small paper menu with the contact and Sign
out. Desktop only (from `lg`), like the Sign in link. Copy: `shellData.account`.
