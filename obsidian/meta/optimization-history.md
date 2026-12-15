# Optimization history — Gutter

What the optimization pipeline (`getlayers-pipeline/optimization-pipeline`, source
`obsidian/Projects/gutter.md` there) changed in this project, why, what it
measured, and what must not be undone. Kept current in the same commit as any
performance-, SEO-, motion- or loading-related change (AGENTS.md). Last updated 2026-12-14.

## 2026-12-15 — Hero: the label and scroll hint are gone

- **What changed:** the first screen lost two small animated lines — the “Mendify · 2026” label (a `MaskLine`, 600 ms delay) and the “scroll gently” hint (a clip-path spring plus a scroll fade); the spring that only drove the hint (`after`) is deleted. Owner request.
- **Effect:** two fewer animated nodes on the first screen; the LCP candidate (the headline) is unchanged. Not measured.
- **Invariants:** none added or retired — the headline still enters by mask at full opacity (fix catalog §7).

## 2026-12-15 — Start: the roses video is gone, the mimosa field replaces it

- **What changed:** the Start section's frosted roses (`roses.jpg` 292 KB + the 4K loop `roses.mp4` 4.2 MB, `start/rose-loop.tsx`) are deleted. Its ground is now `start/mimosa-field.tsx`: CSS gradients, two copies of the hero's `burst.webp` (already cached from the first screen), two SVG stems and fronds, one static `blur-lg` per flower, and a looping spring that only moves each flower's wrapper `transform`. Owner request (brand book flower).
- **Effect:** ~4.5 MB less to download near the page's end and no 4K video decode on phones. Not measured with `yarn qa:*` yet.
- **Invariants:** the blur sits on a child that never animates; only the parent's transform moves (moving the blurred node itself would re-run the blur every frame). The sway loop reads `useMotionOff()` (`loop: !motionOff`) and pauses off screen (`pause: !live`). **Retired:** “The Start loop is fetched only near the screen” — there is no video any more.

## 2026-12-15 — Bottom tab bar; the consent card moves up

- **What changed:** a fixed bottom tab bar below 769 (`components/shell/tab-bar.tsx`, a small client leaf mounted in the layout) and the consent card's `bottom` now adds `--tabbar-offset`, so it sits above the bar. Owner request.
- **Cost:** no loop, no image, no font; five inline SVG icons. The consent card is still server-rendered and keeps its size, so it stays the phone's LCP candidate; only its position changed. Not measured — re-run `yarn qa:lh` (phone) before calling it free.
- **Invariant:** anything fixed at the bottom on phones uses `--tabbar-offset`, or it lands under the bar.

## 2026-12-15 — Expert cards: a moving focus strip on phones

- **What changed:** each compact phone expert card runs a `FocusTicker` (`experts/focus-ticker.tsx`), a copy of the Strip's per-frame pattern: one shared ticker subscription per card, moving only while the card intersects, `translate3d` written only when the rounded value changes, speed × `dt` (no 120 Hz doubling). Owner request.
- **Cost:** up to eight small transforms per frame while the Experts grid is on a phone screen; no layout per frame. Not measured yet — run `yarn qa:scroll` on the phone profile before calling it free.
- **Invariant:** the ticker reads `useMotionOff()` and does not start when motion is off (reduced motion, robot form); it then stands and is swipeable. On tablet and desktop the strip is inside the `md:hidden` block but its effect still subscribes to the ticker; the `IntersectionObserver` `visible` gate is what keeps it idle there — do not remove it.

## 2026-12-15 — The Mimo hero's bridge

- **What changed:** the hero headline's scroll exit now ends at 55 % (was 87 %), and a bridge block (kicker, line, script, three facts, a drawn rule) fades and rises in from 55–80 % of the same `useScrub` progress. Owner report: the hero's bottom went empty on scroll.
- **Cost:** no new loop, image or font; the bridge's opacity and transform are spring interpolations on the existing scrub value (compositor-only properties), and the rule uses `scaleY`. Not measured: no change to load, and no new per-frame layout work.
- **Invariant:** the headline must be gone before the bridge arrives (`HEADLINE_OUT` ≤ `BRIDGE_IN[0]` in `mimo/hero.tsx`), or the two overlap mid-scroll.

## 2026-12-14 — The Mimo hero is the first screen

The hill (`sections/offline-hill/`) is unmounted, not deleted; `MimoHero`
(`sections/mimo/hero.tsx`) is `#top`, `data-first-screen` and the only h1. Its
first image is Mimo (`public/assets/mimo/mimo-fuzzy.webp`, `priority`,
`fetchPriority="high"`), so the preloader waits on it. Two fonts were added
in `app/layout.tsx`: Fraunces (variable, SOFT axis) and Kaushan Script, both
`display: swap`, for the Mimo blocks only. Scroll motion in the five Mimo
blocks is one `useProgressTrigger` per block on the shared ticker, smoothed
by a spring (`mimo/motion.ts → useScrub`); pollen drifts with scroll, not on
a loop; the mission hearts are looping springs gated by `useMotionOff()` and
paused off screen. Owner request (approved prototype).

**Measured** (`yarn qa:lh --ab`, interleaved 5 runs each, production builds,
localhost, previous commit `2b11ce1` as reference): desktop perf 78 → 99,
A11y/BP/SEO 100; phone perf 68 → 84, TBT 321 → 207 ms, LCP 5.9 → 4.0 s
(localhost LCP is not the host's — confirm on a deploy URL), CLS 0. Three
fixes found by the measurement, in the same change:
- The hero burst is the phone LCP: `priority`, real `sizes`, and on screen
  through the load at its resting opacity (the intro only spins it) —
  LCP 5.1 → 4.0 s, perf 77 → 84.
- The header's entrance and the hero kicker / sub / hint enter by clip or mask
  at full opacity, never a fade (fix catalog §7): desktop A11y 96 → 100 (axe
  sampled the Take Assessment pill mid-fade, 3.0–3.4:1).
- The grow pictures scale but no longer rotate in, and keep their own width on
  phones (`max-w-none`): BP 96 → 100 (`image-aspect-ratio`).

Scroll (`yarn qa:scroll`, 3 runs): desktop **ideal**; phone **smooth**
(cold max 50.5 ms median, every freeze 1/3, none in a Mimo block on the
phone; desktop's 1/3 cold freezes include the name and grow blocks, runs 2–3
clean). The reference build on the phone: also smooth, cold max 82.3 ms — no
regression.

Invariants added: the first screen's text never enters by opacity; the hero
burst stays visible through the load. Still failing, not from this change:
phone perf < 90 (reference 68), and `aria-allowed-role` on some runs from the
Puzzle pieces (`role="listitem"` on `<article>` / `<a>`). (The Puzzle was removed on 2026-12-15, so that source is gone; re-run `yarn qa:axe` to confirm.)

## 2026-12-14 — Quietly's hill is the first screen

The Offline Hill plate sits above the clinic hero and is visible through the
load, in night. Its still (`public/assets/offline-hill/hill.webp`,
`[data-first-screen] img`) is the image the preloader waits on, with
`fetchPriority="high"`. The clinic photo is the next screen and is
`fetchPriority="low"`. The loader is a thin bar; it does not cover the page.
Not re-measured.

The old curtain (`html[data-intro="hold"]` hiding `main`) is retired: the
night hill is the loading state, so hiding it would hide the thing the count
is waiting on. The hero text column stays hidden until the count ends.

## 2026-12-14 — The clinic photo is back on the page

The Visit us section (Archive) now shows `public/assets/hero/featured-image.jpeg`
through `next/image` (lazy, `sizes="(min-width: 64rem) 58vw, 100vw"`), well
below the fold. No priority, nothing on the load's critical path. The map
embed mounts only on click when no Maps key is set; with
`NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` it is a `loading="lazy"` iframe, so it is
fetched only as the section nears the screen (Lighthouse does not scroll there).
Not measured.

*Superseded later the same day:* the owner removed the photo from the clinic
section, so it no longer loads `featured-image.jpeg` (that file is still the
hero still). The map is now always the lazy keyed embed with a drawing until
it paints — see “Clinic map” below.

## 2026-12-14 — Start plays a lazy 4K loop

The Start section (near the end of the page) gained the owner's frosted roses
background: a 1920 JPEG still through `next/image` (lazy, `sizes="100vw"`)
and the 4K loop `public/assets/start/roses.mp4` (4.2 MB; no ffmpeg on the
machine, so not re-encoded). `start/rose-loop.tsx` sets the video's `src`
only when the section is within a quarter screen (IntersectionObserver),
pauses it off screen, and renders nothing under reduced motion or the robot
form. Nothing is on the load's critical path, so the load score should be
unaffected. Not measured; scroll cost of a 4K decode on phones is unmeasured
too. A 1080p re-encode would likely cut it to under 1.5 MB. Invariant added below.

## 2026-12-14 — The intro always ends; the still rises without WebGL

Blamed by a report that the hill sometimes stayed in night after the load. In
the preview, repeated reloads in a hidden pane showed `data-intro="loading"`
held with the preloader still mounted. The count is a spring, so it stalls
while animation frames are paused. The window `load` event can also hold it.
`preloader.tsx` now latches the end on timers: `SETTLE_MS` 900 after
everything has loaded (past `MIN_MS`), and `MAX_MS` 6000 from mount.
Separately, `plate.tsx` only set `--hill-dawn: 1` for reduced motion; it now
springs it 0 → 1 (2.2 s) at the end of the count with motion on too, so the
still and the phone ground reach the day without the plate. Not measured
(load scores and LCP are unaffected by design: no new resource, nothing on
the critical path). Invariant added below.

## Current state (2026-11-24, pass 1, hosted on a temporary Vercel copy)

| | desktop | mobile |
|---|---|---|
| Lighthouse perf (hosted, 3 runs) | 91 (88–95) | 93 (92–96) |
| PageSpeed perf | 96–100 | 96–99 |
| A11y / BP / SEO | 100 / 100 / 100 (PSI too, desktop + mobile) | |
| Scroll (Chrome, wheel / touch 4× CPU) | ideal | ideal |
| Scroll (desktop Safari, real) | `/` ideal (median of 3), `/privacy-policy` ideal | — |

Baseline (local, before the pass): desktop 95, mobile 75 (LCP 5.5 s), A11y 96.

## Invariants — do not undo

- **The first screen paints at rest, visible, in night** (`src/views/home/intro/preloader.tsx`,
  `src/hooks/use-intro.ts` → `held`, `src/app/globals.css` → `html[data-intro="loading"]`).
  The inline script sets `data-intro="loading"`. The hill still
  (`[data-first-screen] img`) is on screen and is the LCP. The hero text column
  stays hidden until the count ends. The opaque curtain that hid `main` after
  the LCP entry is retired (2026-12-14): the night hill is the loading state.
  Not re-measured since that retirement. Was, before the hill: `main` hidden
  from the first byte and the clip served closed → the photo first painted at
  the reveal. Mobile LCP 5.5 → ~2.0 s, perf 75 → 95–96.
- **The intro always ends** (`preloader.tsx` → `MAX_MS`, `SETTLE_MS`, `forced`):
  the count is a spring and only moves on animation frames; without the timer
  fallback a background tab or a held `load` event left the hill in night.
- **`--hill-dawn` rises with motion on too** (`plate.tsx`): the still and the
  phone ground are what shows when the WebGL plate is not up.
- **The hero text column waits hidden under `data-intro="loading"`** (`[data-hero-column]`):
  it is fitted (height + zoom) after mount; painted at rest that counted as CLS 0.015 on desktop.
- **The hero is a still** (`public/assets/hero/featured-image.jpeg` in
  `sections/hero/index.tsx`, 2026-12-10). The magazine clip, its after-load mount,
  and the off-screen pause are retired. As of 2026-12-14 it is the screen
  *after* Quietly's hill, so it is `fetchPriority="low"`. The hill still is
  the LCP. Not re-measured.
- **The first-screen photo has `fetchPriority="high"`** (the hill `<img>`).
  `components/ui/photo.tsx` still does this for other `priority` images.
- **Lazy images are fetched and decoded after `load`, in idle, two at a time**
  (`src/views/home/warm-media.tsx`): Safari dropped 90–130 ms frames as Stories /
  Topics / Latest scrolled in.
- **The hero column fills the frame before its fit** (`split:flex-1`; the inline fit sets `flex: none`): content-tall at first it dropped the contents table ~200 px at hydration (PSI CLS 0.035).
- **`html { scrollbar-gutter: stable }`**: the preloader's scroll lock sets `overflow: hidden` on html; with classic scrollbars the page would reflow 15 px at the unlock.
- **Footer link lists step 24 px** (owner): tap-target spacing (A11y).
- **Ink text on Tomato** (header bar, the Tomato strip, Tomato tag chips): Paper / white read
  2.85–3.1 : 1. The logo block keeps Paper on Ink. Owner decision below.
- **The consent banner waits for the intro** (`html[data-intro] [data-cookie-banner]` hidden; preloader `z-[55]`): at the same `z-50` the banner painted over the loader (owner).
- Robot form (`src/proxy.ts` → `/robot-view`): crawlers get the page at rest, no preloader (starter).

## Owner decisions

- 2026-11-24 (pipeline D-078): optimized before publishing; full pass + desktop Safari.
- 2026-11-24: text on Tomato becomes Ink (chosen over a darker Tomato or keeping A11y 96).
  Hover fills on the Topics cells keep Paper on Tomato (Diana, interactive state).

## History by pass

| pass | change | blamed by | before → after |
|---|---|---|---|
| 1 | first screen at rest under the preloader, `hold` after the photo's LCP paint | LCP render delay 2.29 s | mobile perf 75 → 92 (local), LCP 5.49 → 3.09 s |
| 1 | clip + poster after `load` | bandwidth during load | (with the above) |
| 1 | hero photo `fetchPriority=high` | photo fetched at Medium | no measurable change (kept) |
| 1 | warm + decode lazy images after load | Safari 90–130 ms raster frames | Safari JANKY → IDEAL (median of 3) |
| 1 | hero column hidden while loading | desktop CLS 0.015 (introduced by the first fix) | CLS 0.015 → 0 |
| 1 | Ink text on Tomato | axe color-contrast | A11y 96 → 100 / 100 / 100 (PSI too, desktop + mobile) |
| 1 | `scrollbar-gutter: stable` on html | suspected for PSI CLS (classic scrollbars come back at the preloader's unlock) | not the cause; kept as correct, unmeasured |
| 1 | hero column fills the frame before the fit (`split:flex-1`, fit sets `flex: none`) | PSI desktop CLS 0.035 (table dropped ~200 px at hydration) | 0.035 → 0.003 |
| 1 | Instagram issue tile: name = its visible text (sr-only prefix, no aria-label) | label-content-name-mismatch (PSI only) | fixed |
| 1 | footer link lists step 24 px (owner) | target-size (PSI only) | fixed, A11y 100 |
| 1 | hero clip paused off screen | 60–155 ms GPU frames at Topics, Chrome + Safari, 1–2 runs in 3 | Chrome desktop Topics freeze 2/3 → 0/3 runs; Safari 1/3 warm 97 ms left |

## Tried and reverted / didn't help

- Suppressing hover on the Topics cells (Safari A/B): the Topics freeze stayed.
- `transform: none` on the Topics cells at rest (Safari A/B): no change.

## Open items

- Safari: a 97 ms GPU frame at Topics in 1 run of 3 (warm). Not hover, not the cells' transforms, not lazy decode (A/Bs). Verdict ideal on the median.
- Lab mobile LCP ~2.0 s (hosted LH) / 2.3–2.7 s (PSI): the photo's bytes on slow 4G; the paint is already at first frame.

## How to measure

```sh
cd getlayers-pipeline/optimization-pipeline
node tools/measure.mjs gutter                     # local: Lighthouse + scroll, PC + mobile
node tools/deploy.mjs gutter                      # temporary host
node tools/measure.mjs gutter --hosted --psi      # the record
node tools/safari-scroll.mjs gutter --route / --runs 3 --shots
```

## 2026-12-14 — Topics photo bento

**What changed:** the Topics section went from nine text cells to photo cards — six `next/image` photos and three plain colour cards (revised the same day; `relationship-table` and `burnout-desk` and `hope-window` are no longer loaded here) (`fill`, `sizes` per card shape: 25vw / 50vw / 100vw). Eight reuse the clinic-room photos already loaded by Latest and Bento (same URLs, so cached); one is new (`/assets/topics/trauma-light.jpg`, 42 KB). None is `priority` — the section is far below the first screen, so they load lazily. **Blamed by:** design request, not a measurement. **Measured:** not measured. **Invariant:** keep these lazy (no `priority`) and keep `sizes` matched to the card span.

## 2026-12-14 — Helix card corners

**What changed:** `latest/card-textures.ts` clips each card texture to a radius of `0.09 × height` (was 4) and draws the photo caption with `ctx.roundRect`. Texture drawing only, once per breakpoint before upload; no change to the WebGL scene, its loop, texture sizes or upload. **Blamed by:** design request, not a measurement. **Measured:** not measured; the per-frame cost is unchanged by construction (same textures, same draw calls). **Invariant:** none added.

## 2026-12-14 — Clinic map

**What changed:** `archive/map.tsx` renders the Google Embed (`view` mode) iframe with `loading="lazy"` (revised the same day: no longer measured on the client; it is far down the page), so it is still not part of the first load (the section is far down the page). No Maps JavaScript API script is loaded (tried, billing-blocked, removed). **Blamed by:** design request. **Measured:** not measured. **Invariant:** the map is never loaded with the first screen — lazy iframe, or a click; never the Maps JS API script in `<head>`.

## 2026-12-14 — Clinic map cursor drift

**What changed:** `archive/map.tsx` adds a `useSpring` x/y driven by `pointermove` on `[data-map-hover]` (passive, mouse + `FINE_POINTER` only), applied as one `translate3d` on the layer holding the iframe and pin. No loop, no per-frame style writes outside react-spring's own. Off under `useMotionOff()` (reduced motion, robot form). **Blamed by:** design request. **Measured:** not measured. **Invariant:** the drift stays a single compositor transform on one layer; never animate the iframe's `src`/size or a mask on pointer move.

## 2026-12-14 — FAQ answers on a spring

**What changed:** the FAQ's native `<details>` became `faq/accordion.tsx` (client): buttons plus regions whose height/opacity are a react-spring value between 0 and the ResizeObserver-measured height. Before the first measure the open answer renders `auto` and the others 0, so there is no layout shift on load. All answers stay in the DOM; the robot form renders them all open; `useMotionOff()` makes the change instant. **Blamed by:** design request. **Measured:** not measured. **Invariant:** answers are never removed from the DOM or `display:none` (crawlers and the FAQPage JSON-LD read them); the height spring only runs on click, never on scroll.
