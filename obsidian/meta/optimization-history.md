# Optimization history — Gutter

What the optimization pipeline (`getlayers-pipeline/optimization-pipeline`, source
`obsidian/Projects/gutter.md` there) changed in this project, why, what it
measured, and what must not be undone. Kept current in the same commit as any
performance-, SEO-, motion- or loading-related change (AGENTS.md). Last updated 2026-12-14.

## 2026-12-22 — Home experts: own photos

The placeholder `experts/portrait.png` is replaced by each therapist's cutout,
320 × 320 WebP (q82), 19 files, 152 KB in all (~8 KB each); the home loads
eight. Displayed at 48 / 80 px, so 320 covers 4× density. Not re-measured with
Lighthouse. **Invariant:** keep the full-size originals (`therapist-in-home/`,
6.6 MB) out of `public/`.

## 2026-12-22 — Home experts: compact phone cards

Below 561 the expert portrait drops to 48 px, so its `sizes` is now
`(min-width: 561px) 5rem, 3rem` (was `5rem`). Layout only otherwise; the voice
wave's looping spring is unchanged. Not re-measured with Lighthouse.

## 2026-12-22 — Phone tab bar: liquid glass

`src/components/shell/tab-bar.tsx`, below `lg`. Motion: springs only — the
lens's two edges (lead 560/38, trail 200/24), icon scale/lift (520/20), the bar
sinking while the menu is open (300/30); no loops, all `immediate` under
`useStill()`. Colour changes keep the ADR-0014 transition exception. Cost: one
fixed `backdrop-filter` (blur 20, saturate, brightness) over a 352 × 63 px
capsule; the springs write `left` / `width` / `transform` on one element while
the lens moves (≈450 ms per tap), nothing per frame at rest. Measured: axe and
`check-motion` PASS on `/`, `/find-a-therapist`, `/login` (production build,
375 × 812). Not measured: scroll FPS over the WebGL hill with the blur on top,
and Safari on a real iPhone — do both before launch.

**Invariants — do not undo.** The lens moves on tap (`tapped`), not on the
route change. Body bottom padding and the consent banner use
`--spacing-tab-bar-space`, never the bar height alone.

## 2026-12-19 — Sign-in and booking pages

New pages only, no change to existing loading. `/login` preloads the hill
photo (`priority`, its LCP on desktop); the booking ticket's photo is
`priority` (`sizes` 17 rem at `xl`, 15 rem at `lg`, 100vw below — updated
with the two-step redesign, whose ticket column is 15 / 17 rem). Both routes are static and `noIndex`, so
Lighthouse SEO there is not a target. `check-motion` and axe pass on both. Not
measured with Lighthouse. **Invariant:** the session store keeps
`skipHydration` and rehydrates after mount, or the header renders a different
Sign in state on the server and the client (a hydration mismatch).

## 2026-12-19 — Therapist photos on /find-a-therapist

48 photos from mendify.in, 35 MB as downloaded, shipped as 480 × 600 WebP
q80 (1.1 MB in all, ~23 KB each; re-cropped centred on each face the same day) in `public/assets/therapists/`. They render
through `next/image`: `fill` with `sizes="(min-width: 769px) 11rem, 100vw"`
on the cards, `3.5rem` in the hero stack. None is `priority` (the h1 is the
LCP), and only the twelve cards shown are in the DOM. Measured: 12 of 12
loaded, none broken; `check-motion` and axe pass. Lighthouse not re-run for
this change. **Invariant:** keep the originals out of `public/`; a new photo
goes through the same resize.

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
- **The Start loop is fetched only near the screen** (`start/rose-loop.tsx`):
  no `src` (and `preload="none"`) until the section is within 25% of the
  viewport; paused off screen; none under reduced motion or the robot form.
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

## 2026-12-19 — Television removed from the hill

**What changed:** the hill still is re-encoded without the TV (`hill.webp` 178 → 131 KB, same 1536 × 1024, still the LCP image, still `fetchPriority="high"`). The plate no longer creates a `<video>` or fetches `tv-vivid-sunset.mp4` (1.2 MB) / `tv-poster.webp` (44 KB). It no longer uploads a video texture per frame or runs the tube block in the fragment shader. The `ScreenMark` `<img>` is gone from the first screen. **Blamed by:** design request (owner), not a measurement. **Measured:** `check-motion` on the production build passes (reduced motion 7 ms, Googlebot 1 ms, GPTBot 1 ms, 0 ms long tasks). Lighthouse and scroll were not re-measured. The bytes are lower by construction. **Invariant:** none added. The hill still keeps `fetchPriority="high"` and stays the first paint.

Later still: the flowers moved out of the photo into their own sprite (`mimosa.webp`, 84 KB, 1240 × 640). It's a first-screen `<img>` with `fetchPriority="low"` / `decoding="async"`, so it never competes with the hill photo, which is still the LCP at `fetchPriority="high"` and back to 131 KB. In the plate it's one more texture (unit 3, uploaded once, premultiplied). The fragment shader samples it only inside the sprite's box: one texture read per pixel there, none elsewhere. `check-motion` on the production build passes (8 / 2 / 1 ms, 0 ms long tasks). Lighthouse and scroll frame times were not re-measured. **Invariant:** the sprite never takes `fetchPriority="high"`, and the photo stays the LCP.

Then: the sprite widened to twelve flowers (`mimosa.webp` 84 → 142 KB, still `fetchPriority="low"`). `mimosaCut()` reads text-line rects (`Range.getClientRects`) in the hero column, but only in a ResizeObserver callback batched to one rAF, plus once after fonts load and once when the intro ends. Never per frame. The plate reads the result as one uniform per draw. `check-motion` passes (5 / 1 / 1 ms, 0 ms long tasks). **Invariant:** the copy-overlap measurement stays out of the frame loop.

Earlier the same day: mimosa flowers painted into the still (`hill.webp` 131 → 146 KB, same size, still the LCP image) and `wind-mask.png` rebuilt (13.6 → 21 KB). Nothing in the code changed. `check-motion` on the production build passes again (4 / 1 / 2 ms, 0 ms long tasks). Lighthouse was not re-measured.

## 2026-12-19 — Background music and header sound bars

**What changed:** `shell/sound-toggle.tsx` adds four react-spring bars in the header, looping (`loop: { reverse: true }`) only while the music plays and gated on `useMotionOff()`. `use-sound.ts` creates the 2.3 MB mp3's `Audio` only on the first gesture (consent answer / first tap). **Blamed by:** design request. **Measured:** `check-motion` passes against the production build (reduced motion 8 ms, Googlebot 2 ms, GPTBot 1 ms, 0 ms long tasks). Lighthouse and scroll were not measured. **Invariant:** the audio is never fetched or played before a gesture (no `<audio preload>` in the markup, no autoplay), so the first load stays unchanged. The bar loop never runs with motion off, or while quiet.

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

## 2026-12-22 — Hill: mimosa sprite removed

**What changed:** the mimosa sprite (`mimosa.webp`, 142 KB, a first-screen `<img fetchPriority="low">` plus a WebGL texture) is deleted, with its shader branch, the `mimosaCut()` text-rect measure and its ResizeObserver. A design change asked for by the owner, not blamed by a measurement.
**Measured:** the home now requests only `hill.webp` and `wind-mask.png` from `offline-hill/` (checked in the network list). No load or frame-time win is claimed; none was measured.
**Invariant:** retires the ADR-0043 notes on the sprite's `fetchPriority="low"` and on `mimosaCut()` reading layout only on resize. The plate's draw gate, in-view loop, context recovery and the LCP still are unchanged.

## 2026-12-22 — Hill: new photo

**What changed:** `hill.webp` replaced by the owner's retouched photo, WebP quality 80 (131 → 155 KB, same 1536 × 1024). It is still the hero's LCP image (`fetchPriority="high"`, `[data-first-screen] img`). `wind-mask.png` unchanged: its sky and grass edges still sit either side of the new crest (checked by overlay).
**Measured:** file size only; LCP was not re-measured.
**Invariant:** none added or retired. Keep the photo 1536 × 1024 (`HILL_FRAME` and the shader's `IMG` assume it).

## 2026-12-22 — Find a therapist: hero deck on phones

**What changed:** below lg the hero stack is a scroll-snap row of profile cards with a 5:6 photo, `next/image` `sizes="(min-width: 561px) 17rem, 78vw"` (lazy, not first-screen). The desktop fan keeps `sizes="3.5rem"` avatars and is `display:none` below lg, so its images aren't fetched on phones (and vice versa). Dots are 24 px targets (axe `target-size` failed at 8 px).
**Measured:** axe sweep on the production build: 0 failing at rest (was 3: the dots). `check-motion`: PASS. Load not re-measured.
**Invariant:** the deck's column keeps `min-w-0` — without it the snap row widened the hero grid and the page scrolled sideways on phones.


## 2026-12-22 — Find a therapist: hero deck as a coverflow

**What changed:** the phone deck now uses the desktop card (avatar `sizes="3.5rem"`; the 5:6 photo and its `78vw` `sizes` are gone). A spring per card follows the row's scroll (`onScroll` → `api.start`, transform only; z-index from the spring). Motion off: the springs are `immediate`.
**Measured:** axe sweep 0 failing at rest after removing the side-card opacity fade (it failed contrast, 2.4–2.6:1, on three elements). `check-motion`: PASS. Scroll smoothness not profiled.
**Invariant:** side cards are set apart by scale, drop and tilt, never by opacity (contrast). The `min-w-0` column rule stands.


## 2026-12-22 — Find a therapist: looping deck

**What changed:** the phone deck renders its three cards three times (9 cards, 6 of them `aria-hidden` copies out of the tab order) and re-centres on the middle set 140 ms after the scroll settles. The avatar images of the copies are the same URLs, so no extra downloads. Bottom room under the row raised to `pb-16` so the shadows aren't clipped.
**Measured:** axe sweep 0 failing at rest; `check-motion` PASS. Scroll not profiled.
**Invariant:** the jump happens only at rest (never mid-fling: setting `scrollLeft` during momentum cuts the fling on iOS). Row clipping: keep the bottom padding ≥ the card shadow's reach plus the side drop.


## 2026-12-22 — Home hero: copy placed against the crest

**What changed:** `offline-hill/stage.tsx` measures the photo's cover fit and the crest under the copy on resize / fonts ready (ResizeObserver on the section and the column, one rAF), and writes the stage's `padding-bottom`. SSR fallback `pb-[39svh] md:pb-[37svh]` (was `pb-page`, `justify-start` on phones).
**Measured:** production build, buffered `layout-shift` observer: CLS 0.0000 at 375 × 812 and 1440 × 900 (the copy is hidden under the preloader while it settles). axe 0 at rest; `check-motion` PASS.
**Invariant:** the measure runs on resize only, never per frame; keep the fallback within a few px of the measured padding so a slow hydration doesn't shift the copy.
