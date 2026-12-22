---
tags: [frontend, stable]
updated: 2026-11-17
---

# Catalog — Common Components

Files in `src/components/common/` — shared infrastructure that may depend on
providers. Conventions: [[component-conventions]].

## Cookie — `Cookie/`

Self-contained cookie consent system — a bottom-right **banner** plus a full
category **preferences modal**. No third-party library (the old
`react-cookie-consent` dependency was removed). Lives in `src/components/common/Cookie/`.

| File | Role |
|------|------|
| `Cookie.tsx` | Mount component — hydrates the store, renders banner + modal |
| `LazyCookie.tsx` | Client wrapper — **static import** (server-rendered banner) + the robot-form gate (`useSyncExternalStore` on `isRobotView()` — `false` while hydrating, the real answer before paint) |
| `consent-flag.ts` | `CONSENT_STORAGE_KEY` + `CONSENT_FLAG_SCRIPT` — no `"use client"`, so the server layout inlines the string |
| `CookieBanner.tsx` | Bottom-right consent banner |
| `CookiePreferencesModal.tsx` | Category preferences dialog with per-category toggles |
| `CookieButton.tsx` | Local button primitive — `primary` / `secondary` variants |
| `cookieStore.ts` | Zustand store + `localStorage` persistence |
| `index.ts` | Barrel exports — `Cookie`, `LazyCookie`, `useCookieStore`, `CookieConsent` |

**Starts the music** — Accept all / Reject all (banner) and Save / Accept / Reject
(modal) also call `useSound.getState().start()`: the click is the gesture the
browser needs before audio may play. See [[shell]] → Background music.

**Mounting** — the root layout renders `<LazyCookie />` inside `ScrollLayout`:
```tsx
import { LazyCookie } from "@/components/common/Cookie";
```

**Server-rendered — it is the phone's LCP element.** At phone width the
banner's paragraph is the largest text on screen. It used to mount client-only
(`dynamic({ ssr: false })`), so LCP waited for hydration — on every production
site measured (mobile 53 → 74, LCP 11.0 → 2.3 s on the cleanest A/B; *rule*,
10+ sites). Now:

1. `CookieBanner` renders in the server HTML, **at rest** (`useTransition({ initial: null })`),
   shown until hydration reads a stored choice (`!hydrated || consent === null`),
   marked `data-cookie-banner`.
2. `CONSENT_FLAG_SCRIPT` — the root layout's **first** `<body>` child — sets
   `<html data-consent>` when a choice is stored, before the banner is parsed
   (`<html suppressHydrationWarning>` tolerates the mark).
3. `globals.css` hides `[data-cookie-banner]` under `html[data-consent]` and on
   the robot form (`html:has(meta[name="x-robot-view"])`) — a returning visitor
   never sees it flash.

Check after any change: first visit shows it, Accept removes it, a reload has
it `display: none` at DOMContentLoaded, no console errors. Never hold it behind
an intro (`AfterPreload`-style gates): that is the LCP again, and changing when
consent is asked is a client decision.

**State** — `useCookieStore` (Zustand). `consent` is `null` until the user decides.
Persisted to `localStorage` under `CONSENT_STORAGE_KEY` (`cookie-consent-v1`).
Three categories: `necessary` (always on), `analytics`, `marketing`. ("Accept
all" used to save every category **off** — the same as "Reject all"; fixed.)

**Styling & motion** — ported to the project stack: Tailwind v4 on its own
`consent-*` tokens (which default to `background` / `foreground` — dark-mode
adaptive, no hardcoded hex), and `@react-spring/web` for all motion — `useTransition` drives the banner and
modal mount/unmount, `useSpring` drives the toggle knob. No CSS transitions.
The modal locks scroll through the Lenis [[smooth-scroll|scroll store]]
(`useScroll.stop()`), not `body` overflow.

### Brand the consent UI — every project, automatically

The starter's banner is neutral on purpose. **Whenever a site is built on the
starter, the consent banner and the preferences modal are dressed in that
project's style as part of the build** — nobody should have to ask. Do it as soon
as the project has its palette and type (the first page or section built from the
design), and re-check it whenever the palette changes.

1. **Re-point the consent tokens** in `globals.css` (Tier 2) at the project's
   own semantic tokens — never at a literal:

   | Token | Role | Typical source |
   |-------|------|----------------|
   | `--consent-surface` | Banner / modal background | the site's card or surface colour |
   | `--consent-text` | Title, body, borders (at `/10`), muted copy (at `/70`) | the site's text colour on that surface |
   | `--consent-action` | Primary button fill, toggle "on" | the site's primary button / accent |
   | `--consent-action-text` | Label on the primary button, toggle knob | the label colour on that button |
   | `--consent-radius` | Banner and modal corners | the site's card radius |
   | `--consent-radius-control` | Buttons, close button, category rows | the site's button radius |

2. **Typography** — the banner uses `font-sans` (the site's body font). If the
   site sets headings in a display face, give the banner title and the modal
   title that heading font utility and its tracking/leading tokens; button labels
   follow the site's button style (case, tracking, weight).
3. **Buttons** — `CookieButton` should look like the site's own buttons
   (primary + secondary/outline). If the project has a `components/ui` button,
   match its classes — or render it — rather than inventing a third style.
4. **Keep the shape**, not the look: the banner stays bottom-right (full-width
   with a 1rem gutter on phones, raised above the phone tab bar:
   `bottom-[calc(var(--spacing-tab-bar-space)+env(safe-area-inset-bottom)+0.75rem)] lg:bottom-4`, ADR-0046), server-rendered, `data-cookie-banner`, motion
   on springs. Branding is colour, type, radius, border and shadow only — never a
   loader-gated entrance (it is the phone's LCP).
5. **Check it** — contrast AA for body copy at `/70` and the primary button label
   on `--consent-action`, in light **and** dark (`prefers-color-scheme: dark`).
   If the site has no dark theme, give the consent tokens fixed values so a
   dark-mode phone doesn't get a dark banner on a light site.

**Copy stays short.** Title "This website uses cookies"; the line under it is
exactly:

> We use cookies to keep the site working.
> See our cookie policy.

("cookie policy" links to `/privacy-policy`, which carries the cookies
section.) Don't grow it back into a paragraph — on a phone the banner is the
LCP element and more text makes it taller over the first screen. Brand voice may
reword the title; the detail lives in the preferences modal.

> [!note] `#todo`
> The privacy-policy link points to `/privacy-policy`, which ships as a
> boilerplate route (`src/views/legal/`, copy in `src/data/mocks/legal.ts`,
> flagged `TODO(legal)`). Say what the site really collects and have counsel
> review it — and the consent copy — before launch. Never delete the link to
> dodge the 404: the consent flow promises that page.

## Calder Venn UI — `src/components/ui/`

The brand's small primitives (UI kit 9250:7253), used by every block.

| Component | File | What it is |
|-----------|------|-----------|
| `<Label>` | `label.tsx` | Label text style: Hanken Medium 14/21, caps, +8% |
| `<SectionLabel>` | `label.tsx` | Block label (9283:7317): circle-with-dot icon + Label, 22 in |
| `<Mark>` | `label.tsx` | The decorative «:» at block corners |
| `<LinkArrow>` | `link-arrow.tsx` | «Link / Case review» (9251:7346), the one button: Button style, 2 px underline 6 below. Hover (mouse): the line slides out right, a new one in from the left 0.1 s later (spring sequence, 0.8 s); the arrow nudges 4. Active 70%. `href` → `<a>`, else `<button>`; `tone="paper"` on the Contact sheet |
| `<TurnArrow>` | `turn-arrow.tsx` | The «↳» of the open row / current menu item |
| `<Monogram>` / `<Logo>` | `monogram.tsx` | C&V 2009 in Libre Caslon, laid out in em on its own 32.727 grid and scaled by `size` (design px); `<Logo>` = emblem + CALDER VENN. Static — People emblem, footer |
| `<AnimatedMonogram>` | `monogram-animated.tsx` | The same emblem with motion inside the square: the frame draws itself (SVG stroke), the letters rise out of 1.1-leading masks, the year's last digit is a rolling strip (`digit` 0–9). `rollKey` bump = letters slip up and back, the digit spins a turn. `atRest` skips the entrance. Preloader + header logo |

Keyboard focus everywhere: the `focus-ring` utility (dashed 1 px cream, 8 out;
`focus-ring-paper` on paper) — States 9622:87.

> [!note] The starter's adaptive grid is gone
> `<AdaptiveGrid>` / `useAdaptiveGrid` were removed for proportional scaling
> in `globals.css` ([[decisions-log]] ADR-0031, [[design-system]]).

## ReducedMotion — `reduced-motion.tsx`

`<ReducedMotion>` — a client leaf that calls react-spring's `useReducedMotion()`.
It watches the `prefers-reduced-motion` media query and toggles react-spring's
global `skipAnimation`, so every spring — and `spring-text-engine` — jumps to its
end state instead of animating. Renders `null`; mounted once in the root layout.
See [[animation-system]] and [[seo-metadata]].

## Robot form — `robot-view.tsx`, `robot-*.tsx`

`RobotProvider` / `useRobot()` / `<RobotView/>` / `isRobotView()` and the
resting twins of the engine's primitives (`robot-spring`, `robot-inview`,
`robot-hover`, `robot-text`). Full note: [[robot-form]].

## IntroDone — `intro-done.tsx`

For a page without the home preloader: sets `useIntro` to `done` on mount, so the header (which waits for the intro) appears at once. Renders nothing. Used by `/find-a-therapist`.

## JSON-LD — `json-ld.tsx`

`<JsonLd data={…} />` — a Server Component that renders one
`<script type="application/ld+json">`, with `<` escaped so copy can't close the
script early. The root layout renders the site graph with it; a view renders
its own page graph (`jsonLdGraph(getBreadcrumbStructuredData(path), …)`) — one
tag per page besides the site's. Builders: [[utils]] → `seo/structured-data.ts`.

## Origin sync — `origin-sync.ts`

`originSyncScript(siteConfig.url)` — inlined by the root layout; after
hydration it points canonical / share URLs at `location.origin` when the page
is served from a host other than the built one. See [[seo-metadata]] → Origin.

## Scene viewport — `scene-viewport.tsx`

`<SceneViewport>` — the fixed full-bleed box for a canvas, at the large
viewport height, deaf to the iOS toolbar. See [[webgl-scenes]].

## Skeleton loaders

Three skeleton components for `loading` states of async-data components — every
async component must mirror its final layout with one of these
(see [[component-conventions]]).

| Component | File | For |
|-----------|------|-----|
| `<SkeletonImage>` | `skeleton-image.tsx` | image placeholders |
| `<SkeletonLoader>` | `skeleton-loader.tsx` | generic block placeholders |
| `<SkeletonVideo>` | `skeleton-video.tsx` | video placeholders |

> [!note]
> `components/ui/` (design-system primitives) does not exist yet — create it when
> the first primitive is added. See [[folder-structure]].

## Form fields — `src/components/ui/form.tsx`

Shared by sign-in and booking ([[booking]]). `Field` (label, hint, error;
passes the id and `aria-describedby` to its child), `inputClass` /
`selectClass` + `SelectChevron`, `Check` (checkbox row), `Choice` (a radio as
a card: purple border and dot when chosen), `FormError` (`role="alert"`, the
`alert` colour; `small` for label size). Hover and focus are token-timed
colour changes. `Check` turns its text `alert` when `invalid`.

**Label inside** (`<Field inside>` with `insideInputClass` /
`insideSelectClass`, 2026-12-19): an underlined field (no box, no side
padding) with its name small on the top line instead of above it, so each
field is one line shorter. Focus turns the underline tomato; these fields
do not use the blue `focus-ring` box (a click on a text field counts as
`:focus-visible`, so the ring drew a box around the underline). Pair a select with `<SelectChevron edge />`. An error
takes the label's place in the box (red, `role="alert"`, the id the input's
`aria-describedby` points to) and the label goes `sr-only` — an error adds no
height. Used by the booking page so it fits a short screen.

## Cta and section styles — `src/components/ui/cta.tsx`, `section-header.tsx`

Added 2026-12-14 so every home section reads the same (owner: “headings and
CTAs are not uniform”).

- **Section heading** — `SECTION_EYEBROW` (small purple semibold), `SECTION_TITLE`
  (the `h2`: `text-h3`, 44 desktop / 28 phone, semibold, tight tracking,
  `max-w-[20ch]`), `SECTION_LEAD` (`text-body-m`, muted, `max-w-[36rem]`).
  Rhythm: title `mt-2`, lead `mt-4`, buttons `mt-6`. Every home `h2` uses them;
  no section heading uses `text-h2` any more.
- **`<Cta href variant external arrow label>`** — the one button family, one
  height, `text-body-s` semibold, pill. Every variant has a 1 px border so
  heights match; primary and inverse set it transparent **in the variant**, not
  the base (a base `border-transparent` overrode secondary's and glass's border
  colour and hid their outlines — fixed 2026-12-14). Variants: `primary` (purple, the action the section is for),
  `secondary` (paper + hairline + arrow, “see all / read more”), `glass`
  (frosted, on a photo or wash), `inverse` (paper on purple), `link` (purple
  text + arrow). Hover is a token-timed colour change and a 2 px arrow nudge.
- `ArrowLink` and the puzzle's spring `StoryCta` are no longer used on the home
  page; they stay in the code, unused.

## Related

[[component-conventions]] · [[components/animation-springs]]


## Gutter UI (Concept 24)

- `ui/label.tsx` `Label` — Red Hat Mono Medium 14/21, caps, +4%.
- `ui/tag.tsx` `Tag`, `TOPIC_TONE` — topic tag (Tomato/Pink/Blue/Outline), padding 2/8, r 2. Text Ink on Pink, Paper on Tomato and Blue (white on coral everywhere — Diana).
- `ui/arrow-link.tsx` `ArrowLink`, `HoverLines`, `UnderLine`, `ArrowGlyph` — accent link with the out-right/in-left line; thin hover underline; the drawn →.
- `ui/photo.tsx` `Photo`, `ArtImage`, `ArtPhoto` — Surface + placeholder mark (multiply), a photo, or a per-frame Figma export (`art`: `<picture>` with WebP + JPG per range, missing frames fall back to the next larger; `stackedTablet` adds the 768 crop on a portrait 1024 — ADR-0038); `iconClassName` sizes the mark per range.
- `frame/pink-frame.tsx` `PinkFrame` — hero/menu window with two tabs (SVG path from measured labels), draws itself; drops the bottom tab when too short.
- `common/reveal.tsx` `RevealGroup`/`RevealItem`/`RevealRule`/`RevealClip`; `common/mask-line.tsx` `MaskLine`; `common/cursor-pill.tsx` `CursorPill` (`data-cursor`, mouse only).
