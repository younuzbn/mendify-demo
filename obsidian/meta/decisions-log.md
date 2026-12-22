---
tags: [meta, decision]
updated: 2026-12-14
---

# Decisions Log (ADRs)

Why this project's conventions are what they are. Each entry records a decision,
the reasoning behind it, and what it constrains when you build.

These are **inherited from the starter** — they explain the rules in `AGENTS.md`
and across the vault, and notes link to them by number. Add your project's own
decisions on top, continuing the numbering. Amending an inherited decision is
fine; write a new ADR that says so rather than editing the old one.

Template: [[templates/adr-note]].

---

## ADR-0046 — Phones and tablets get a fixed bottom tab bar

**Date.** 2026-12-22. **Status.** Accepted.

**Context.** The owner asked for an app-style main tab bar on phones and tablets (Home, Therapists, Assessment, Blog, Sign in), from a reference screenshot. The header menu stays for the full link list.

**Decision.** `TabBar` (`src/components/shell/tab-bar.tsx`) is mounted once in the root layout beside `Header` and `Menu`, below `lg` only, fixed to the bottom with the safe area. Pages keep their content above it through the body's `pb-[calc(var(--spacing-tab-bar-space)+env(safe-area-inset-bottom))] lg:pb-0`, so no view needs to know about it. Fixed bottom things on phones sit above it (the consent banner: `bottom-[calc(var(--spacing-tab-bar-space)+…+0.75rem)]`). It steps aside (`invisible`) while the menu is open. Active tab by path (`shellData.tabs.items[].match`); a springing pill marks it. Sizes are tokens: `--raw-space-tab-bar` (66, 390-frame px) → `--tab-bar-height` → `h-tab-bar` / `--spacing-tab-bar`; `--tab-bar-surface`; captions `text-tab` (`--raw-font-size-tab`, 0.75rem, no tracking) so five fit across 375 px.

**Amended 2026-12-22.** Restyled as a floating liquid-glass capsule (`--raw-glass-*` → `--tab-bar-*`), with a stretching two-spring lens and icon springs; it floats `--spacing-tab-bar-gap` above the edge, so the cleared height is now `--spacing-tab-bar-space`.

**Constrains.** Any new fixed-bottom element on phones must clear `--spacing-tab-bar-space` + the safe area. Don't add page-level bottom padding for it; the body already has it. Tab captions stay ≤ ~10 characters.

## ADR-0045 — Sign-in and booking are a client-side demo, not indexed

- **Date:** 2026-12-19 · **Status:** accepted (owner asked for it)
- **Context:** the owner wants mendify.in's sign-in and booking flow designed
  in this site's look, with the WhatsApp code fixed at 123456, any email and
  password accepted, and Google sign-in — before any backend exists.
- **Decision:** a demo session in localStorage (`use-session.ts`), sign-in at
  `/login`, booking at `/therapists/[slug]/book` (static per therapist). Slots
  are a stable hash, the hold is a timer in the tab, checkout takes no money.
  Every demo shortcut is marked in code and on the page. Both routes are
  `noIndex` with no robot pair (nothing behind sign-in for a crawler); `/login`
  is in `ROUTES` with `indexable: false`.
- **Consequences:** not safe for real users: anyone can "sign in" as anyone,
  and nothing is stored on a server. Before launch replace the session with
  real auth (`supabase-auth`), the slots and hold with the booking API, and
  payment with server-side Razorpay / Stripe. The UI can stay. See [[booking]].
- **Amended 2026-12-19 (owner):** the flow went from five steps to two —
  *Choose a time* and *Confirm and pay* — because five felt long and each
  needed scrolling. The live ticket now does the review step's job. On desktop
  the page is one screen (`h-dvh`), with calendar and photo heights following
  the screen's height; only the step body may scroll inside on a very short
  screen.
- **Amended again 2026-12-19 (owner: policies cropped, card scrolled):** step
  fields carry their label inside the box and show errors in its place
  (`<Field inside>`), and a site-wide `short:` variant (desktop, height
  < 43.75 rem) lets one-screen blocks tighten on short laptops. Chosen over
  shrinking the whole page with `zoom`, which would blur text and scale the
  header too. Measured: no scroll from 1024×600 to 1920×969, all errors shown.

## ADR-0044 — Find a therapist is its own static route with a robot pair and in-browser filters

**Date:** 2026-12-19 · **Status:** accepted

**Context.** The owner asked for our own version of mendify.in/find-a-therapist in the home page's look. Until now the site had one animated route (`/`). The directory needs filters, while routes must stay static (no `headers()` / `searchParams` in a page) and crawlers must read every therapist without motion.

**Decision.** `/find-a-therapist` is a static route. The whole list (48) ships in the page as mock data, and the filters run in a client leaf (`directory.tsx`) with plain React state, not URL search params, which would make the route dynamic. Crawlers get `/robot-view/find-a-therapist` through `src/proxy.ts` (`ANIMATED` list), with every card rendered at rest. The page reuses the home's strip, closing wash and footer instead of new versions; its therapist card is its own (`therapist-card.tsx`), so the directory doesn't repeat the home Experts block, and the hero has no photo: the home's wash with a fanned stack of real therapist cards (the owner turned down a photo hero). The WebGL hill stays on the home page only.

**Consequences.** Filters are not shareable by URL. If that is wanted, read `useSearchParams` in the client leaf (inside a Suspense boundary with a real fallback), never in the page. When the booking API arrives, the list becomes fetched data (revalidated), not a per-request render. Another animated route joins `ANIMATED` and gets its own robot page.

---

## ADR-0043 — Hill flowers are a sprite the plate draws, not pixels in the photo

> **Superseded 2026-12-22.** The owner asked for the mimosa to be removed; the sprite, its shader branch (`uFlo*`), `mimosaCut()` and `hillBridge.mimosaCut` are gone. The rule stands for anything added to the hill later: a separate layer, never painted into the photo.

**Date:** 2026-12-19 · **Status:** accepted

**Context.** The TV was painted out of the hill photo and mimosa pudica (the brand flower) painted in its place. Baked into the 1536 px photo, the flowers were upscaled 2–4× on a retina screen and compressed with the photo: the owner found them "very low quality", and they couldn't move.

**Decision.** The photo stays flower-free. The clump is a transparent sprite (`public/assets/offline-hill/mimosa.webp`, 4× the photo's detail), placed in photo px from `offlineHillData.media.mimosa`. The WebGL plate samples it as a premultiplied texture over the photo, before the sky tints, and bends it from its root row (`root`) with two slow waves plus the wind field, so the cursor and gusts move it. The still (reduced motion, robot form, before the plate) shows the same sprite as an `<img>` in a CSS cover box (`container-type: size`, `max(100cqw, 100cqh × 1.5)`), under the night and golden veils.

*Amended the same day:* the clump widened to twelve flowers, and because the layout scales and the photo is cover-fitted, a fixed breakpoint couldn't keep the left-hand ones off the copy (1024 × 768 and 1280 × 1024 both collided). The plate measures the copy's line ends in the flower rows and hides plants left of them, snapped to the gaps between plants.

**Consequences.** Something added to the hill later goes in as a sprite the same way, not into `hill.webp`, so it stays sharp and can move. The sprite's box and `root` must match the artwork. Its sway is time-based in the shader (`uT`, periods dividing the 12 s loop), so it runs only while the plate draws, and never with motion off.

---

## ADR-0042 — Clinic map: Embed API `view` mode with our own pin, not the Maps JavaScript API

**Date:** 2026-12-14 · **Status:** accepted (revisit if billing is enabled)

**Context.** The owner found the clinic map's default Google embed busy and off-brand. A fully styled, interactive map needs the Maps JavaScript API; with the project's key it fails with `BillingNotEnabledMapError`. The Maps Embed API works without billing but cannot be restyled.

**Decision.** Use the Embed API in `view` mode (no place card, no marker), toned to greyscale with a CSS filter and made non-interactive, with our own pin placed by shifting the map centre so the pin lands beside the frosted card. Directions and “Open in Google Maps” are real links in our card. No Maps JS API script is loaded. Hand-typed API shapes are not kept.

**Consequences.** The map is a picture, not draggable (the pin would drift). *Amended the same day:* the owner asked for the map's edges to fade into the page on every side, which softens Google's logo and credits; the section repeats “Map data © Google” as plain text under the map. Revisit if Google's attribution rules are a concern for the client. *Later:* the owner asked to remove the plain-text credit too; only Google's faded in-map logo and credits remain — a known attribution risk the owner accepted. *Later the same day:* the card is gone; from 768 the frame is drawn 140 % wide so the clinic pin lands at 70 % across, leaving the long faded left side for the Specialties / We treat lists. Then 148 % / 74 %, plus a spring-driven cursor drift (≤ 28 px, map and pin as one layer) as the stand-in for real panning until the JS API is available. Nothing extra loads on the first screen. If billing is turned on, the map can move to the JS API with token-painted styles and an `OverlayView` pin — see the version tried in this ADR's changelog entry.

---

## ADR-0041 — Section headings and buttons come from shared styles

**Date:** 2026-12-14 · **Status:** accepted

**Context.** Each home section had picked its own heading size (60 px, 28 px),
weight and button (ArrowLink, a spring pill, blue and purple pills of three
sizes). The owner asked for one common size and pattern.

**Decision.** Every section `h2` uses `SECTION_EYEBROW` / `SECTION_TITLE` /
`SECTION_LEAD` (`components/ui/section-header.tsx`); every section button is a
`Cta` (`components/ui/cta.tsx`, variants primary / secondary / glass / inverse /
link). Primary is for the section's main action, secondary for “see more”.
A section does not style its own heading or button.

**Consequences.** Headings are `text-h3` (44 / 28), smaller than the old
`text-h2`. One place changes them all. `ArrowLink` and `StoryCta` are unused on
the home page. Hover stays a token-timed CSS transition (ADR-0014).
See [[common]] → “Cta and section styles”.

---

## ADR-0040 — Start joins the closing ground (amends ADR-0039)

*2026-12-14 · owner: “make this section blend with the top and bottom sections”*

**Context.** Start (the roses) sat at the end of `<main>`, between Archive
(on `surface`) and the FAQ (on the closing wash). Fading the roses to a flat
colour left an edge on at least one side: the wash is not one colour.

**Decision.** `ClosingGround` now holds Start, the FAQ and the footer, so
Start is outside `<main>` too; `<main>` ends with Archive. Inside Start, a
`surface` gradient covers the top 40% and dissolves to nothing, and the still
and the loop are masked (transparent → opaque at 24% → opaque to 64% →
transparent). Its top edge is `surface`, like Archive; its foot is the wash
itself, like the FAQ.

**Why.** A mask that shows the real ground beneath is the only seam-free
join to a multi-colour wash; matching a flat colour cannot do it.

**When building.** Keep Start inside `ClosingGround`. If Archive's ground
changes, change the top gradient's colour with it. ADR-0039's rule stands:
whatever leaves `ClosingGround` goes back into `<main>`.

---

## ADR-0039 — The FAQ shares the footer's ground, outside `<main>`

*2026-12-14 · owner: “make the FAQ background the same as the footer, one theme stretched from FAQ to footer”*

**Context.** The footer's pink/blue wash was set on the footer's own wrapper.
The FAQ sat at the end of `<main>`, and the footer is outside it, so the two
could not share one background without a seam between them.

**Decision.** The wash lives in `ClosingGround` (`sections/footer/index.tsx`),
a plain wrapper after `</main>` that holds the FAQ section and then the
footer. The FAQ is therefore outside `<main>`, as the footer's own closing
call-to-action section already was. It stays a named region
(`aria-labelledby`) with its FAQPage JSON-LD unchanged.

**Why.** One background element is the only way to get a continuous wash
without measuring heights in JS. The landmark cost is small: the questions are
still a labelled region, and the structured data does not depend on `<main>`.

**When building.** Anything that should sit on the closing wash goes inside
`ClosingGround`. Do not put `Footer` back inside `<main>`. If the FAQ moves
elsewhere, it goes back into `<main>`.

---

## ADR-0038 — A portrait 1024 takes the 768 arrangement for the one-screen blocks

*2026-11-17 · Concept 24 · Diana: iPad 820 × 1180*

**Context.** By width alone 769–1024 is the 1024 frame: the hero split in two
columns, Archive pinned a screen tall, the footer a screen tall. On a portrait
tablet (820 × 1180, 1024 × 1366) that left a tall empty column under the
title, a pinned Archive with half the screen empty and a footer with a huge gap.

**Decision.** In 769–1024 *and* portrait the page keeps the 1024 frame's sizes
(root, tokens, the other blocks), but the one-screen blocks take the 768
arrangement: the hero stacks (text centred, the photo — its 768 crop — fills
the rest of the screen), Archive is a natural-height swipe row, the footer runs
by content. CSS: the `split:` variant (`globals.css`: ≥1025, or ≥769 and
landscape) replaces `lg:` on those blocks' arrangement classes; JS: `SPLIT` /
`STACKED_TABLET` in `lib/breakpoints.ts`; `ArtImage stackedTablet` adds the 768
crop under `STACKED_TABLET`.

**Consequences.** Rotating the tablet switches live (CSS media + the rail's
resize observer). Other blocks are unchanged at 820 — only the one-screen ones
depend on orientation. A new one-screen block uses `split:`, not `lg:`.

---

## ADR-0037 — Screen blocks shorter than the window zoom whole; nothing inside is cut

*2026-11-16 · Concept 24 · Diana: the Archive cards' height, the hero contents table*

**Decision.** A block that must stay one screen tall (Hero's text column, the
pinned Archive on 1440 / 1024) never shortens a piece of its own to fit the
screen. When the window is shorter than the frame × the page scale, the block's
content is set to the frame's height and zoomed down as a whole (CSS `zoom`,
measured in JS from layout boxes), so every proportion stays the design's.
Scroll-driven transforms inside a zoomed box divide by the zoom.

An *empty* flexible gap is not a piece: the footer (one screen on 1440 / 1024)
keeps every element at its design size and only the empty gap above its bottom
row gives way. Zooming it would widen its fr-based tile grid and break the
proportions (measured at 1440×780). Zoom only blocks whose sizes come from the
viewport grid (`--col`), never ones laid out in container fractions.

**Why.** Capping one piece (the Archive card height) made the cards wider than
designed on every laptop window; hiding one (the contents table) lost content.
Both read as «not like the layout». Checks must run at short windows too
(1440×780, 1366×768, 1024×640), not only at the frame's exact height.

## ADR-0036 — Gutter scales like Kelder (supersedes ADR-0035's ranges); a screw helix

*2026-11-16 · Concept 24 · Diana: «масштабирование сделай как в эталоне»*

**Decision.** Back to the reference scaling (skill `kelder-scaling`, ADR-0031):
each Figma frame is the layout from its width down to the next one and scales
as a whole — ≤560 → 390, 561–768 → 768, 769–1024 → 1024, 1025–1920 → 1440,
held at 1920. Root font-size = width × 16 / frame; every length is rem
(Figma px / 16) or a per-frame token (`--raw-w*` = 1/16 rem); only hairlines
stay px. JS geometry (pink frame, helix, textures) multiplies design px by
`rootScale()`. The stepped-spacing / fluid-type model of ADR-0035 is dropped.

The Latest helix is a screw: the spiral never moves, the cards travel slot to
slot (40° round, one step up) and wrap behind the column. At rest it is the
Figma frame. Cards are flat on their tangent like Figma's CSS 3D (`BEND = 0`
in `helix-scene.ts`; 1 bends them along the arc). Photo cards wear the card
as Figma renders it at that frame (`public/assets/latest/<frame>/slot-NN`).

## ADR-0035 — Gutter: stepped spacing + fluid type; a raw-WebGL helix

*2026-11-16 · Concept 24*

**Context.** The Gutter handoff overrides the Kelder proportional scaling
(ADR-0031): layouts per range 320–599 → 390, 600–1023 → 768, 1024–1279 → 1024,
1280–1920 → 1440; type moves smoothly between frames (clamp), spacing steps;
past 1920 content holds at 1920 and the header keeps 1440 sizes. The Latest
spiral is specified as WebGL with cards bent along the cylinder.

**Decision.** The root stays 16px. Spacing tokens take the current range's
frame value (`--raw-w*` weights are 1px/0px). Type tokens interpolate linearly
between the two frames around the width (`--fa*`/`--fb*`/`--fp`, with the
unitless `--vwn` written by the viewport script), exact at 390/768/1024/1440,
held at the 1440 value above, scaled with the width below 390. The helix is
~300 lines of raw WebGL (one shader, a 32 × 1 strip per card, canvas-drawn
textures) instead of adding three.js for 36 quads; it is wired through
`keepSceneAlive`/`watchContext`, draws only in view, and gates the desktop draw.

**Consequences.** Between frames a layout is the frame's spacing on wider
columns with in-between type — not a scaled picture of the frame. Breakpoints
in `breakpoints.ts` and `--breakpoint-*` are 600/1024/1280. No new dependency.

## ADR-0034 — The ground's light is a WebGL «lava lamp»; the gradients stay as the still

**Status:** Accepted · 2026-11-16 · extends ADR-0032

**Context.** The cross-fading gradient spots of ADR-0032 switched the light
from block to block; Diana wanted it to *flow* — soft lights that drift, merge
and travel with the scroll, like a lava lamp — so the site stops looking
faceless.

**Decision.** For people with motion on, a raw-WebGL pass draws the ground:
metaball light blobs pulled towards each block's Figma light places (weighted
by the same scroll weights) on a soft spring, wandering on their own, merging
where they meet, stretching along their motion; slow cloth clouds under them.
Low-resolution buffer, token colours, the scene helpers of
`src/lib/scene/` (SceneViewport, frame clock, draw gate, context-loss
recovery). The ADR-0032 gradients remain the fallback and the robot form's
still; the robot form never loads the WebGL module.

**Constrains.** Blocks still opt in with `data-glow`; the Figma background
frames still drive the light places (`ground-data.ts`). Any change to the
light is a change to `lava-scene.ts` + `lava-attractors.ts`; keep the
gradients in step for the fallback. Re-run the scroll test and
`context-loss-probe` after touching it.

---

## ADR-0033 — One token file per home block

**Status:** Accepted · 2026-11-16

**Decision.** Block-specific tokens live in `src/style/sections/<block>.css`
(practice, matters, people, rows, clients, contact, footer), imported once at
the top of `globals.css`. Same three tiers and naming as `globals.css`, every
name prefixed with its block. `globals.css` keeps the brand, the ranges and the
shared roles only.

**Why.** The blocks were built in parallel; separate files kept the builds
from editing one file at once, and they keep `globals.css` to tokens and resets
(ADR-0012) instead of growing by every block's geometry.

**Constrains.** A value two blocks share goes to `globals.css`, not into one
block's file.

---

## ADR-0032 — One ground layer; light that moves from block to block

**Status:** Accepted · 2026-11-16

**Decision.** The navy cloth and every block's light are drawn by a single
fixed layer under all content (`src/components/ground/ground.tsx`); blocks
draw no background of their own and opt in with `data-glow="<key>"`
(`data-glow-sticky` when pinned). The spots are the Figma «Background · page»
ellipses of each frame, generated into `ground-data.ts` with their blur (σ),
colour and opacity, drawn as radial gradients — no CSS `filter: blur`.
As you scroll, each block's light fades by its distance from the screen's
centre and rises 40 px as it arrives, so the leaving and the arriving block
cross-fade (weights sum to ~1: no seam, no dark moment); lights drift at 0.85
of the scroll. First screen and footer breathe (scale 1 → 1.06, 20 → 26%,
8 s; 12 s on touch/≤1024); the first screen's core leans 3% towards a mouse.
Touch/≤1024 keeps at most two lights; reduced motion and the robot form are
static. Only transform and opacity move.

**Why.** The handoff's main point: one background for the page, light that
«flows» between blocks with no seams. Per-block backgrounds can't cross-fade
without overlapping; a fixed layer with block-anchored groups can.

**Constrains.** A section with its own full-bleed photo/video (Contact) covers
the ground with it; everything else stays transparent. Regenerate
`ground-data.ts` from Figma when the background frames change — don't edit it.

---

## ADR-0031 — Proportional scaling, as on Kelder and Fieldmark (replaces the adaptive grid)

**Status:** Accepted · 2026-11-16 · replaces the starter's `<AdaptiveGrid>` (ADR-0008)

**Context.** The Calder Venn handoff carries the older range table (320–599 /
600–1023 / 1024–1279 / 1280–1920, clamp type, stepped spacing) that Fieldmark
replaced on 2026-11-09 (its ADR-0034) with Diana's standard — the user skill
`kelder-scaling`.

**Decision.** The skill's rule: at 1440, 1024, 768 and 390 the page is the
Figma frame exactly; at every other width it is the nearest frame (from its
width down) scaled as a whole. Ranges ≤560 → 390, 561–768 → 768, 769–1024 →
1024, 1025–1920 → 1440, held past 1920. Root font-size = `--vw × 16 / --frame`
(rounded to 0.001px; `--vw` = clientWidth capped at 1920, set before paint by
`VIEWPORT_WIDTH_SCRIPT`), so every rem is Figma px / 16 at a frame. Tokens are
per-frame raw values weighted by the active range (`--raw-w390…1440`).
Breakpoints `md` 561 · `lg` 769 · `xl` 1025; JS mirrors in
`src/lib/breakpoints.ts`. `<AdaptiveGrid>` and `useAdaptiveGrid` are removed.

**Constrains.** Sizes in rem (px/16); no vw/clamp fluid values. Past 1920 the
content stays as at 1920, centred (`main > section` capped; `data-bleed` opts
a full-bleed block out); the ground, photos and the header run full width.

---

## ADR-0030 — Lint rules back on; the engine typed (authorised edit)

**Status:** Accepted · 2026-10-14 · amends ADR-0009 (engine protection)

**Decision.** `eslint.config.mjs` no longer switches off eight rules
(`no-explicit-any`, `no-unused-vars`, `ban-ts-comment`,
`no-unused-expressions`, `no-empty-object-type`, `no-empty-function`,
`prefer-const`, `react-hooks/set-state-in-effect`). They hid 63 problems while
`yarn lint` reported clean — 14 `any` despite hard rule #7. All were fixed;
`no-unused-vars` keeps `ignoreRestSiblings` and `^_` (the robot twins discard
props by destructuring). Payload's generated files are ignored
(`payload-types.ts`, `migrations/`, `importMap.js`).

The vendored engine was edited **with the owner's explicit sign-off** — types
and dead code only, no behaviour: `SpringStyle` / `TriggerRef` /
`SpringConfig` replace `any` (`src/types/springs.ts`), `useLoopInView` takes
any `Element` ref (the `@ts-expect-error`s it forced are gone), `Spring`'s tag
prop is `Tags` not `keyof Tags`, `coords.ts` is typed instead of
`@ts-nocheck`, unused imports dropped. One fix: `Handle` now renders its `tag`
prop (it was ignored; default `div` unchanged). Outside the engine:
`LazyCookie` reads the robot marker with `useSyncExternalStore`, the cookie
modal re-seeds its toggles during render, `ScrollController` derives the hash,
and the Payload kit's share preview keys its read by id — no setState inside
an effect body.

**Why.** A lint that passes because its rules are off is not a check. The bar
is `yarn lint --max-warnings 0` on the starter and on every Payload kit.

**When building.** `verify.sh` FAILs ("vendored animation engine modified")
until this change is committed — the commit is the sign-off record. Verified:
`tsc`, lint (0 problems, also on all kits in a scaffolded Payload project),
build, `qa:motion` PASS (reduced motion, Googlebot, GPTBot).

---

## ADR-0029 — Content at scale ships as CMS kits with an indexing bar; growth is measured from Search Console

**Status:** Accepted · 2026-10-14 · extends ADR-0027, ADR-0028

**Decision.** Blogs and sets of data-driven pages are Payload collections
installed from kits (`blog`, `collection`, sharing `cms-shared`), not
hand-built per project. Each kit builds a page's metadata, JSON-LD, sitemap
entries and `/llms.txt` lines in one module; a page is indexed only when it
clears a bar (a topic with ≥ 2 posts; an entry with its own words and facts),
and the admin says why one is held back. Old slugs redirect (308). Local
facts live in `siteConfig.organization` (one NAP source); hreflang is opt-in
from the route registry, validated at build time, with subdirectories and the
default language unprefixed as the recommended structure. After launch, the
next change comes from a Search Console export (`yarn seo:grow`), and a win is
reported only from the comparison export on the same window.

**Why.** The first batch (ADR-0028) made sites *rankable*; most traffic is
then won in the long tail — articles and page sets — and lost to thin,
templated, orphaned or renamed pages. Those defects are structural, so the
guard rails belong in the kit, not in a reminder. Growth work without a
measured baseline was guessing.

**When building.** `payload-cms` §kits + `references/blog.md` /
`collection-pages.md`; skills `local-seo`, `i18n-seo`, `seo-grow`. Don't lower
the indexing bar to make a set "complete" — fill the pages.

---

## ADR-0028 — One route registry feeds every list of pages; SEO is measured by value, not by score

**Status:** Accepted · 2026-10-14 · extends ADR-0021 (SEO & AEO practice)

**Context.** `sitemap.ts` was a hand-kept array — routes went missing from it
on site after site — and stamped every entry with the build time. `/llms.txt`
was described in the AEO skill but shipped only in the Payload kit; robots.txt
said nothing about AI crawlers; the JSON-LD helper built only Organization +
WebSite. A comparison with coreyhaines31/marketingskills showed its skills
assume these exist, and that our `schema-markup` skill still recommended FAQ
markup for a rich result Google stopped showing in May 2026. Lighthouse SEO had
already proven blind to wrong values (localhost canonicals, "New Project"
titles at 100).

**Decision.**
1. `src/lib/routes.ts` (`ROUTES`) is the one list of public pages. The sitemap,
   `/llms.txt` and breadcrumbs derive from it; `verify.sh` FAILs on a page
   without an entry. Plain data, no imports, so client code can read it.
2. `<lastmod>` comes only from a route's real content date, or is omitted.
3. robots.txt states a policy per AI-crawler purpose (search, user fetch,
   training) from `siteConfig.aiCrawlers`, defaulting to allow; the client
   decides.
4. JSON-LD is built by typed builders in `structured-data.ts` and rendered by
   `<JsonLd>` — one site graph in the root layout, one page graph per view,
   entities linked by `@id`.
5. `yarn qa:seo` crawls the served HTML (people + Googlebot) and fails on wrong
   *values*; it joins the ship gate.

**Consequences.** A new page is one registry entry plus its view; forgetting it
fails `verify.sh`. A Payload project keeps `ROUTES` alongside its `SEO_PAGES`.
Organisation facts live in `siteConfig.organization` — the single source for
the schema, `/llms.txt` and the About copy. Content strategy (keyword map,
architecture, article/collection kits) is not decided here — next step.

---

## ADR-0027 — The CMS admin is a flow with kits: derived fields, merged reads, SEO per page, the site's look, a guide

**Status:** Accepted · 2026-10-07 · extends ADR-0020 (Payload + Supabase)

**Context.** ADR-0020 chose Payload but left the admin to be designed per
project. On a production site built from this starter, the owner's admin grew
over ~twenty requests: "every text on the site, grouped sensibly" → "SEO per
page, with images and links like the site has" → "it hurts the eyes, make it in
the site's style" → "light analytics: who came, how long, from where" → "photos
too" → "let me change how many cards, but not break it" → "bold and links in
the privacy policy" → "documentation inside the admin, with screenshots". Each
landed; together they made an admin the owner called great. Each also cost a
round-trip that the next site doesn't need to pay.

**Decision.** The admin is built by one flow ([[cms-admin]], `/cms`) from
copy-ready kits (`.claude/skills/payload-cms/templates/`, scaffolded by
`scaffold.sh`) under three skills — `payload-cms` (core, content model, SEO,
migrations, proof), `payload-admin` (skin + guide), `payload-analytics`. Its
architecture:
- **Fields are derived from the content objects** in `src/data/mocks/`; wiring
  keys are skipped; card lists have fixed rows unless opened with a floor the
  layout can carry.
- **Reads merge the admin's strings over the code's object and return its type**
  — a deliberate exception to "use the generated type in the view": views and
  components don't change, and blank / never-saved / unreachable falls back to
  the code's copy.
- **Globals, not blocks**, for choreographed marketing pages.
- **One SEO global, a tab per page**, with parity to everything `<head>`,
  JSON-LD and the sitemap emit, a link preview, and the share card seeded into
  Media. The starter's `generateMetadata` gains `absoluteTitle`, `ogImageSize`,
  `noIndex`, `locale`; `getSiteStructuredData` takes overrides — both default to
  `siteConfig`, so non-CMS projects are unaffected.
- **Routes stay static**; saves revalidate. Pages still import only views.
- **The admin wears the site's tokens** (one Tier 1 block in `custom.css`), calm,
  light, no added motion; sidebar in reading order; an editor's guide in the
  admin with the site's screens (`yarn qa:shots`).
- **Analytics are optional, consent-gated, cookieless and self-hosted.**
- **Legal text is rich text** from the start.

**Why.** Every item was a real request or defect; writing them as defaults turns
twenty iterations into one pass, and the merge model is what keeps a CMS from
ever taking the site down.

**Consequences.** `verify.sh` skips `src/payload-types.ts` and the `(payload)`
routes. The kits were scaffolded into a copy of the starter and typechecked,
linted, verified (0 FAIL) and built with Payload 3.89. Payload's admin class
names are not a public API — the skin is re-checked on every Payload upgrade
([[cms-admin]]). The kits drift from Payload over time: re-verify them when the
pinned version moves.

---

## ADR-0026 — The starter inherits lessons from many production sites

**Status:** Accepted · 2026-10-06 · amends ADR-0025 (the bars) and the frame
budgets in [[optimize-3d-scene]] §5 (ADR-0016's registration)

**Context.** More than fifty animation-heavy marketing sites were built from this
starter and then measured, optimised and reviewed one by one: Lighthouse on the
real host, a real-Chrome scroll test on PC and mobile, and finally a person on an
iPhone. Three things came out of it. (1) A **catalogue of fixes with measured
evidence** — and of measurements that lied. (2) A list of **defects the starter
itself seeded into every site**: a client-only consent banner that was the mobile
LCP element on all of them, an empty `loading.tsx` hiding the page from non-JS
crawlers, a localhost canonical, looping springs that froze the page for
reduced-motion visitors, a missing privacy route, 900 × 600 share images.
(3) A **class of phone defects no instrument saw** — Safari's toolbar resizing
scenes, 30 fps caps drawing 20–26 fps, motion 2–4× too fast at 120 Hz, lost WebGL
contexts, menus under the toolbar or unreadable in dark mode — found on 26 sites by
a person's phone after every number said "done". None of it was in the starter:
the next project would have relearned all of it.

**Decision.** The starter carries that knowledge in four places:

- **What** — `obsidian/knowledge/`: [[fix-catalog]] (symptom · cause · fix ·
  evidence · *rule*/*observed*), [[pitfalls]], and [[knowledge/README]] with the
  evidence rules. Generic: techniques and numbers, no client names.
- **How** — `obsidian/workflows/`: [[testing-pipeline]] (the order and the bars)
  and [[mobile-device-qa]]; the optimisation workflows updated to the evolved
  practice. The skills (`optimize-*`, the new `mobile-device-qa`) carry the
  procedures, and `tools/qa/` the instruments — standalone, `--url`-driven, their
  dependencies in a cache directory outside the project so the starter gains
  none.
- **Where in code** — the seeded defects fixed in `src/` and the reusable helpers
  shipped as starter modules (robot form, origin, stable viewport, per-frame dt,
  context recovery, device tilt); see the frontend notes. The fix-catalog's last
  section lists them as defaults not to undo.
- **The bars** — Performance **≥ 90 on PC and mobile** (people runs, real host);
  Accessibility, Best Practices, SEO **100** on both, people runs **and** the robot
  form; the scroll test **ideal** on both (no frame > 50 ms, ≤ 1 % dropped, p99 ≤
  33 ms, cold and warm); and a check on a real phone. PC and mobile are the
  record; tablet is for digging.

**Why.**

- **Evidence over advice.** Every entry carries a before → after and a site count.
  A rule is something that reproduced on three sites; a one-site observation is
  marked as such and has, more than once, failed to transfer (counter-cases are
  recorded). This is the same discipline as ADR-0024/0025, kept as the way new
  entries get in.
- **Fixing upstream stops the next fifty.** A defect that sat in every site cost a
  pass per site; fixed in the starter it costs nothing.
- **The phone is the judge.** The most expensive lesson was that a page can pass
  Lighthouse ≥ 90, A11y 100 and an ideal scroll test and still look broken on an
  iPhone. Hence a dedicated skill and workflow, probes for the known classes
  (toolbar, fps, context loss, WebKit), and a device walk as the last gate — with
  "not checked on a device" stated in any report that skipped it.
- **Phone frame caps are removed.** ADR-0016's scene workflow budgeted 30 fps on
  phones. On seven sites the cap drew 20–26 fps and read as broken; lifting it
  gave 55–120 fps with the phone scroll test the same or better. Pay for
  smoothness with a cheaper frame. (A desktop 60 fps *draw* cap for GPU-bound
  scenes is a separate measured rule.)

**Consequences.**

- Read [[fix-catalog]] and [[pitfalls]] before optimising; add to them by the
  evidence rules; promote a rule into its skill and workflow in the same change.
- The ship gate ([[ship]]) uses the new bars and ends on a real device.
- A change that reverts a listed starter default re-measures first.
- Projects cut from this starter keep their own entries; an entry that recurs in
  three projects is worth proposing upstream.

**Related.** [[knowledge/README]] · [[testing-pipeline]] · [[mobile-device-qa]] ·
[[changelog]]

---

## ADR-0025 — Load and runtime performance are separate skills

**Status:** Accepted · 2026-09-18

**Decision.** `optimize-load` owns what Lighthouse measures — the four category
scores across laptop, tablet and mobile, medians of 3+ runs.
`optimize-performance` owns what happens after the load — scroll jank and
micro-freezes. Hard rule 13 routes by which one is slow. Green is **≥ 90**, and
no score is reported without a re-measurement under the same config.

**Why two skills rather than one.** They look at different halves of the same
visit and neither can see the other's half. **Lighthouse never scrolls**: it
measures navigation to settled and stops, so an animation-heavy page can score
well and still stutter the moment anyone touches it. Conversely the scroll bench
says nothing about LCP, contrast or crawlability. Merging them would produce a
skill that runs the wrong tool half the time.

Making load a skill of its own also buys somewhere to keep the findings that cost
the most to learn, because none of them are discoverable from the report itself:

- **A single run is an anecdote.** On one unchanged build, LCP swung 2.7s → 4.6s
  and CLS flipped 0 → 0.18 between consecutive runs. Medians are mandatory; the
  first pass of this work was partly spent chasing noise.
- **Lighthouse frequently does not name the element that shifted** — its
  `layout-shifts` audit returns scores with no node. A `PerformanceObserver` on
  `layout-shift` does, with before/after rects.
- **A CLS of 0 can mean the trace ended before the shift.** A score that gets
  worse when the page gets faster is usually this, not a regression.
- **axe samples animated pages mid-reveal**, reporting text at `opacity: 0.4` as
  a contrast failure. Fix resting values; the flake is not a defect.
- **CLS sums distance travelled, not frames**, so speeding an animation up does
  not reduce it.

**When building.** Three constraints follow.

- **Audit the build, medians, one change at a time** — and **test the hypothesis
  before acting on it**. An opening loader is the obvious suspect for a bad LCP;
  measured with it removed, TBT moved ~20ms and two profiles scored *worse*.
- **A `--content-*` token must clear 4.5:1 at rest** (see [[design-system]]).
  Add a new Tier-1 alpha and repoint the semantic role — never raise a raw value
  that a border token shares, since borders are held to 3:1.
- **When a score is capped by the design, report it with the number and let the
  user decide.** Per-word text animation costs TBT no markup change touches; a
  geometry-animated reveal always costs CLS. Neither is a bug, and neither is
  the agent's call to rewrite. Details: [[optimize-load]].

---

## ADR-0024 — Performance is a measured loop, not a checklist

**Status:** Accepted · 2026-09-17

**Decision.** Performance work runs through the `optimize-performance` skill and
its loop — build, measure in real Chrome, attribute, fix one thing, re-measure —
and no performance claim is made without a before/after taken under the same
config. Hard rule 13. The first diagnostic is always **scroll the whole page
twice and compare the two passes.**

**Why.** This starter exists for animation-heavy marketing sites, and its
characteristic failure is invisible to the tool everyone reaches for. Lighthouse
measures a cold *load* and never scrolls; everything the starter is built for —
springs on scroll, text engines, Lenis, full-bleed imagery — happens after load.
The failure mode is a page that stutters on the **first** scroll and is smooth on
every one after, because lazy media is fetched and decoded in the exact frames a
reveal animation is running in. Nobody catches it by hand either: by the time you
scroll your own site, you have warmed it. Only a cold-versus-warm comparison
shows it, so that comparison is the workflow rather than an optional extra.

Measuring also settles arguments that guessing gets wrong. In the case this
workflow was written from, frames were dropping to 387ms while the longest
main-thread task was 21ms — the main thread was idle and the stall was image
decode in the GPU process. Every hour spent optimising JavaScript there would
have been wasted.

**When building.** Three constraints follow.

- **Measure the build, never `next dev`**, repeat 3–5 runs, and throttle the CPU
  4× so a phone's problems are visible on a laptop.
- **Tracing perturbs what it measures.** Headline numbers come from untraced
  runs; a trace only explains *why*. The `cc` / `viz` trace categories are
  banned — their overhead swamps the jank and the problem appears to vanish.
- **Never warm a page by pre-scrolling it.** It consumes every `mode="once"`
  reveal and `<Inview>` trigger before anyone sees them. Warm the media instead.

The bench depends on `playwright-core` installed in a scratch directory, kept
deliberately **out** of the project's dependencies. Details: [[optimize-performance]].

---

## ADR-0023 — 3D scenes resize on every tier; the iOS URL bar is filtered, not the listener

**Status:** Accepted · 2026-09-08 · amends the `optimize-3d-scene` skill (ADR-0016)

**Decision.** A WebGL scene keeps its rAF-coalesced `resize` /
`orientationchange` listener on **every** device tier, plus a listener on the
`(hover: none) and (pointer: coarse)` media query. On a coarse pointer it
ignores a change that moves `innerHeight` only. Any width change or media-query
flip re-reads the device tier; if the tier changed, `retune(tier)` re-applies
DPR (renderer and composer), frame budget, per-tier visibility, draw ranges,
pointer binding and freeze state before the surface is resized.

**Why.** The skill's earlier rule — no resize listener at all on touch — was
written to stop the iOS URL bar from rebuilding the framebuffer mid-scroll,
which reads as a whole-scene flash. It over-corrected. The listener was also the
only path that could notice a viewport that genuinely changed: a window dragged
across a breakpoint, a rotation, or DevTools device emulation switched off. A
scene loaded as a phone then held its 390-wide buffer, 30 fps budget, parked
pointer and hidden desktop-only passes on a 2160-wide viewport and drew skewed
until reload. The URL bar only ever changes `innerHeight`, so filtering
height-only events on a coarse pointer keeps the flicker fix and loses nothing.

**Constraints on retune.** It may touch uniforms, sizes, visibility, draw
ranges and listeners only — never a define, light count or
`material.transparent`, so no shader program compiles after the loader (skill
§3.2). Particle counts vary through `geometry.setDrawRange` on a buffer sized
for the largest tier, never through a rebuild.

**When building.** Follow `patterns.md` §1, §5 and §14 in the skill; do not
port the listener-less resize block from `mycelia/src/lib/scene/canvas3d.ts`.
Verify with the tier-switch round-trip in skill §14: emulation on → off → on
must move the buffer and draw count both ways with a stable program count.
See [[optimize-3d-scene]].

---

## ADR-0022 — Track latest within majors; hold TypeScript 7 and ESLint 10

**Status:** Accepted · 2026-08-18

**Decision.** Dependencies track the newest release **within their current
major**. Three majors are deliberately held back.

**Why.** Stale pins hand every new project a migration debt on day one; a broken
toolchain is worse. Each hold was tested, not assumed:

- **TypeScript 5, not 7** — `eslint-config-next` depends on `typescript-eslint@8`,
  whose peer range is `typescript >=4.8.4 <6.1.0`. TS 7 breaks `yarn lint`.
- **ESLint 9, not 10** — ESLint 10 removed `context.getFilename()`;
  `eslint-plugin-react` still calls it, so linting dies on startup.
- **`@types/node` tracks the Node major in use**, not the newest published.

**When building.** The blockers live in someone else's dependency graph, so they
lift without work here — **re-test periodically** rather than treating them as
permanent. [[tech-stack]] carries the table and the reasons. Node ≥ 20.19 is a
hard floor (`engines` + `.nvmrc`): the ESLint toolchain fails to install below it.

---

## ADR-0021 — SEO is a practice with a workflow, not just a metadata helper

**Status:** Accepted · 2026-08-18

**Decision.** SEO and AEO get skills, an audit agent and a documented order of
work ([[seo-aeo]]), not just the metadata utilities.

**Why.** The mechanism existed; the practice did not. Nothing checked whether a
new route reached `sitemap.ts`, whether titles were unique, or whether the site
was legible to answer engines — the fastest-moving part of search and the one
most likely to be skipped.

**When building.** Audit in order: indexability → metadata → content structure →
structured data → performance → AEO. A perfectly optimised page that cannot be
crawled is worth nothing. **AI-crawler policy is the user's decision** — "be
cited by AI" and "don't train on my content" need different bots allowed. Never
cloak, and never emit schema describing content that is not on the page.

---

## ADR-0020 — Payload + Supabase are the CMS and database, added per project

**Status:** Accepted · 2026-08-18

**Decision.** Payload (Postgres adapter) on Supabase are the documented defaults.
**Neither ships in the starter** — the `payload-cms` / `supabase-db` skills
install them when a project needs them.

**Why.** Payload runs *inside* the Next app — admin as a route group, content via
an in-process Local API, types generated from the schema — which matches how this
starter already works (Server Components reading data, passing props down) and
keeps deployment one Vercel project. Supabase covers database, media bucket and
optional auth in one service. Most projects from this starter are marketing sites
that never need either, so an unused install would be a large dependency surface
and a migration story maintained for nothing.

**When building.** [[cms-payload]] and [[database-supabase]] carry the
conventions. Two constraints break installs if ignored: `@payloadcms/next` pins a
minimum Next version (verify before installing), and Supabase's connection
strings are not interchangeable — runtime on the transaction pooler (6543, no
prepared statements), migrations on the direct connection (5432).

---

## ADR-0019 — Hard rules get a mechanical check, not just prose

**Status:** Accepted · 2026-08-18

**Decision.** `.claude/scripts/verify.sh` checks every hard rule that is
objectively decidable from source and exits non-zero on any FAIL. Judgement calls
stay with the `qa-verify` skill.

**Why.** Rules that are never checked decay into suggestions, and silently — a
stray `@keyframes` or hardcoded hex surfaces at review, if at all. `yarn lint`
knows nothing about springs, token tiers or route delegation.

**When building.** Run it after any code change ([[qa-verification]]). It greps
rather than parsing TypeScript, so it is biased toward false positives: a
dismissed warning costs seconds, an unchecked rule costs a review cycle. WARNs
never fail a build, so justify them rather than ignoring them.

---

## ADR-0018 — Split the docs into knowledge (vault) and execution (`.claude/`)

**Status:** Accepted · 2026-08-18

**Decision.** The vault stays the single source of truth for *why* and *what*;
`.claude/` holds *how it runs* — path-scoped rules, skills, agents, commands and
the verify script ([[agent-harness]]). Every skill, agent and command is
registered in the vault.

**Why.** Documentation that cannot be executed gets skipped; execution files
without recorded reasoning drift and duplicate. Keeping each mechanism to one job
avoids both.

**When building.** `.claude/` files stay short and point into the vault rather
than restating it — restated rules drift out of sync. **Path-scoped rules fire
when Claude *reads* a matching file, not when it writes one, and are not
re-injected after `/compact`.** They reinforce; they never guarantee. Anything
that must hold unconditionally belongs in `verify.sh` or a hook.

---

## ADR-0017 — A skill states its preconditions and its own internal conflicts

**Status:** Accepted · 2026-07-24

**Decision.** Every skill must state the environment its measurements assume, and
name explicitly where one of its steps undermines another.

**Why.** `optimize-3d-scene` was run on a real scene and the fix *order* held up
— what cost hours was everything left implicit: a first step that could not be
executed on the stack in front of it, measurements silently invalidated by the
dev server, and two individually correct steps that contradicted each other.

**When building.** When writing or editing a skill: a step names its
preconditions, and a step names where it fights another step. Numbers taken in
the wrong environment are worse than no numbers, because they read as evidence.

---

## ADR-0016 — Skills are registered in the vault, not just dropped in `.claude/`

**Status:** Accepted · 2026-07-24

**Decision.** A skill is only "installed" once it lives in `.claude/skills/<name>/`,
has a vault note under `workflows/`, is linked from [[README]] and
[[ai-agent-guide]], and — if invocation should be non-optional — has a routing
rule in `AGENTS.md`.

**Why.** A skill folder is discoverable to Claude Code at runtime but invisible in
the vault, leaving the invocation decision to model judgement. Where the skill
exists *because the order of operations matters*, that is exactly the wrong thing
to leave to chance.

**When building.** Registration is also when a skill gets checked against reality
— stale paths and references to files that do not exist surface here.

---

## ADR-0015 — Strict three-tier design-token naming convention

**Status:** Accepted · 2026-07-17 · amends ADR-0004

**Decision.** Tokens follow three tiers with an explicit grammar: primitive
`--raw-<category>-<name>[-<shade>]` → semantic `--<role>[-<variant>][-<state>]` →
`@theme inline` binding. Only Tier 1 holds literals; Tier 2 names purpose, never
appearance, and is the themeable layer. No tier may be skipped.

**Why.** ADR-0004 made tokens the styling currency but never said what a token
should be *called*, so every project would invent its own — defeating the point of
a shared starter. The names are predictable across projects by design.

**When building.** Full rules in [[design-system]]. Two Tailwind v4 facts,
verified by compiling a probe stylesheet, that guides commonly get wrong:

1. Naming primitives `--color-*` would **generate a utility for every raw value**
   and let markup bypass the semantic tier — hence the `--raw-*` prefix, kept out
   of `@theme`.
2. **There is no `--duration-*` namespace.** `duration-fast` compiles to nothing.
   Durations stay Tier 2 and are used as `duration-[var(--duration-fast)]`.
   (`--ease-*` *is* real.)

`@theme inline` is load-bearing: `inline` inlines the `var()` into each utility so
Tier 2 overrides cascade. Binding a literal there freezes the value and silently
breaks theming.

---

## ADR-0014 — Narrow CSS-transition exception for trivial state changes

**Status:** Accepted · 2026-07-17 · amends ADR-0002

**Decision.** All real motion stays spring-based, with one exception: CSS
`transition-*` for simple discrete state changes — `hover:` / `focus-visible:` /
`active:` colour, opacity, border, underline, and small decorative nudges.

**Why.** The outright ban cost most where it helped least: a nav link fading its
colour on hover needed a client component and a spring config to animate one
property nobody will interrupt. The rule pushed toward boilerplate or quiet
rule-breaking.

**When building.** Three conditions, all required, or it is a spring:
token-backed timing (`duration-[var(--duration-fast)] ease-entrance`),
`transition-*` only (`@keyframes` stay banned outright), and utilities only —
never a CSS file. Everything scroll-driven, revealing, staggered, orchestrated,
layout-affecting or interruptible remains a spring; text stays [[text-engine]].
The list is enumerated rather than a judgement call ("simple animations") so it
cannot erode into general CSS animation. Past the list, use `<Hover>`.

---

## ADR-0013 — `<Inview>` self-observe fix; spring components honour resize

**Status:** Accepted · 2026-06-07

**Decision.** Second authorised edit to the protected engine: `<Inview>` now
calls its callback ref so it observes itself when no `trigger` is passed, and
`<Inview>` / `<Spring>` / `<Hover>` pass the React-tracked `width` into
`isMobileDisabled(value, width)`.

**Why.** `<Inview>` only animated when given an external `trigger` — the common
case silently did nothing, because a callback ref was being assigned as
`.current` instead of called. Separately the `width` dependency was tracked but
never used, so resize re-evaluation of mobile gating did nothing.

**When building.** The springs folder stays `#do-not-modify` by default — these
were explicitly signed-off bug fixes, not an opening.

---

## ADR-0012 — Styling lives in utilities and components, not `globals.css`

**Status:** Accepted · 2026-05-22 · amends ADR-0004

**Decision.** A strict placement order, first match wins:

| Situation | Goes where |
|-----------|-----------|
| One-off styling | Tailwind utilities in `className` |
| Repeated pattern with markup/structure/props | a **React component** in `components/ui/` |
| Repeated pure-utility combo, no structure | a Tailwind v4 `@utility` |
| Pseudo-elements, 3rd-party overrides, complex selectors | `@layer components` |
| A new colour/spacing/radius value | a token (per ADR-0015) |

**Why.** With tokens in `globals.css` and guidance to extract repeated patterns
into `@layer components`, the path of least resistance made that file a dumping
ground — hundreds of component-specific classes never deleted when their
component was. Splitting the file would only spread the same bloat; the fix is a
placement rule.

**When building.** The default answer to "this looks repeated" is a **React
component**, not a CSS class — an eyebrow label with a `::before` dot is an
`<Eyebrow>`, not a `.label-eyebrow`. `globals.css` holds imports, tokens, base
resets and the narrow `@layer components` exceptions; if it grows past that,
something was misplaced. **CSS Modules were considered and rejected** — a second
styling mechanism is not worth the mental model when motion is spring-based (no
keyframes to co-locate) and utilities plus components cover everything else.

---

## ADR-0011 — API layer: `app/api` route handlers, secrets server-side

**Status:** Accepted · 2026-05-22

**Decision.** External calls go through Next.js Route Handlers at
`src/app/api/<resource>/route.ts`. The handler owns the work — business logic,
upstream calls, filtering, secret env vars. No mandatory passthrough service
layer; extract shared code only when genuinely reused.

**Why.** `route.ts` is never bundled to the browser, so it is the natural place
for secrets, and a single convention keeps every endpoint the same shape.

**When building.** Every endpoint validates input with `zod` and returns the
`{ data }` / `{ error }` envelope via the shared `handle()` wrapper. Secret env
vars are unprefixed and read through `getServerEnv()`; `NEXT_PUBLIC_` is only for
browser-safe values. Client Components fetch same-origin via `apiFetch`;
render-time data is read in Server Components. Full note: [[api-architecture]].
Server Actions were considered for mutations and deferred — revisit with a new
ADR if forms need progressive enhancement.

---

## ADR-0010 — SEO & performance hardening

**Status:** Accepted · 2026-05-21

**Decision.** `src/lib/site.ts` (`siteConfig`) is the single source of truth for
SEO. `metadataBase` is always set; `themeColor` lives on the `viewport` export.
Added `robots.ts`, `sitemap.ts`, JSON-LD, `loading.tsx` / `error.tsx` /
`not-found.tsx`, and `<ReducedMotion>`.

**Why.** Relative OG/canonical URLs never resolved to absolute, so social
previews broke in production; an animation-heavy starter ignored
`prefers-reduced-motion`; and the home view was a top-level `"use client"`,
breaking the server-first rule it should model.

**When building.** Set `NEXT_PUBLIC_SITE_URL` in every deployed environment or
canonical and OG URLs resolve to localhost. `<ReducedMotion>` toggles
react-spring's global `skipAnimation` from one app-root mount, covering every
spring and the text engine at once. **`isBot()` is discouraged** — it opts the
route out of static rendering and edges toward cloaking; reduced motion is the
preferred lever, since springs only animate opacity/transform and content is in
the DOM for crawlers regardless ([[seo-metadata]]).

---

## ADR-0009 — Shared animation ticker; authorised engine performance refactor

**Status:** Accepted · 2026-05-21 · amends ADR-0002

**Decision.** One-time authorised refactor of the protected engine, plus a shared
loop primitive: `src/lib/animation/ticker.ts` — a single app-wide,
reference-counted rAF loop that starts on the first subscriber and stops on the
last. It is **not** `#do-not-modify`; it is the supported extension point.

**Why.** Cost scaled with the number of animated components: a private rAF loop
per `useLoop` instance that never stopped, a debounced `resize` listener per
spring component, and an `IntersectionObserver` re-created on every render.

**When building.** A page with N animated components now runs **one** rAF loop
and **one** resize listener. Subscribe new per-frame work to the ticker rather
than starting a loop. Hard rule #2 was amended here: the engine stays protected
by default and changes need explicit sign-off — this ADR is not a precedent for
editing it.

---

## ADR-0008 — Adaptive scaling grid via root font-size

**Status:** Accepted · 2026-05-21

**Decision.** Keep a rem-based design proportional across viewports by scaling
`html { font-size }`: `vw`-based media queries in `globals.css` for scaling down,
and a `<AdaptiveGrid>` client component for scaling up beyond the largest
breakpoint.

**Why.** The behaviour arrived as a `styled-components` implementation, which is
not a project dependency and conflicts with the CSS-only config rule. Only the
behaviour was kept; the implementation was rebuilt on the project stack.

**When building.** Breakpoints live in `grid.config.ts` **and** are mirrored in
the `globals.css` media queries — duplicated by design, since ADR-0004 forbids
generating CSS config from JS. **Keep the two in sync**; the formula is written
in both files. Design px map cleanly to rem at the design base width.

---

## ADR-0007 — Automate the vault workflow with Claude Code hooks

**Status:** Accepted · 2026-05-21

**Decision.** Encode the "read the vault first, update the docs after" workflow as
hooks in `.claude/settings.json`: `SessionStart` injects a pointer to the vault,
`UserPromptSubmit` reminds the agent to consult the relevant guide,
and `Stop` blocks **once per turn** to confirm docs were updated.

**Why.** Documentation drifts the moment it depends on someone remembering.

**When building.** The `Stop` hook uses a `${TMPDIR}` marker keyed by session id
so it blocks at most once per turn — no infinite loop. Hooks are reviewable and
disableable via `/hooks`, and take effect at the next session start.

---

## ADR-0006 — The vault is the single source of truth

**Status:** Accepted · 2026-05-21 · amends ADR-0001

**Decision.** The vault is the **only** documentation source. The repo root keeps
thin shims: `AGENTS.md` carries the breaking-change warning and hard rules and
points into the vault; `CLAUDE.md` and `.cursorrules` `@`-import it.

**Why.** Dense spec files at the root duplicated the vault's content as terse
specs, and the two would drift.

**When building.** Put documentation in the vault and link to it. Keep the root
shims consistent with it — they are the first thing every agent reads.

---

## ADR-0005 — Use standard `next/link` for navigation

**Status:** Accepted · 2026-05-21

**Decision.** Standard Next.js navigation — `<Link>` from `next/link`,
`useRouter` from `next/navigation`. The custom `<AnimLink>` / `useAnimRouter()`
convention referenced in early drafts is dropped; it was never built.

**Why.** Two conflicting conventions existed in the docs and only one had code.

**When building.** No animated route-transition layer exists. If one is needed,
revisit with a new ADR rather than reviving the old names. See [[routing]].

---

## ADR-0004 — Tailwind v4 with CSS-based config

**Status:** Accepted (starter baseline) · amended by ADR-0012 and ADR-0015

**Decision.** All theme configuration lives in `globals.css` under `:root` and
`@theme inline`. There is no `tailwind.config.js`. Raw values in class names are
banned.

**Why.** Tailwind v4 removes the JS config file in favour of CSS-native config.

**When building.** Design tokens are the only styling currency: a value that does
not exist as a token gets added to `globals.css` first — following the three-tier
grammar (ADR-0015) — and component-specific *classes* do not go there at all
(ADR-0012). See [[design-system]].

---

## ADR-0003 — Routes delegate to Views

**Status:** Accepted (starter baseline)

**Decision.** `app/**/page.tsx` only imports and renders a component from
`src/views/`. All layout and UI logic lives in the view.

**Why.** Mixing routing concerns with page UI makes `app/` files heavy and hard
to test.

**When building.** Every route is a ~3-line file; views are the real page
components. `verify.sh` FAILs on a route importing anything else. See [[routing]].

---

## ADR-0002 — All motion is spring-based (`@react-spring/web`)

**Status:** Accepted (starter baseline) · amended by ADR-0014 and ADR-0009

**Decision.** Every animation uses `@react-spring/web` through the component
layer in `src/components/animation/springs/`. CSS keyframes and `framer-motion`
are **banned**. Text animation goes through `spring-text-engine`.

**Why.** Marketing sites need rich, interruptible, physically natural motion. CSS
transitions and keyframes are rigid; competing libraries add weight.

**When building.** The springs folder and `src/hooks/animation/` are
`#do-not-modify` — consume them, wrap them, never edit them without sign-off.
ADR-0014 narrows the CSS ban to allow `transition-*` for trivial hover/focus
state only. See [[animation-system]] and [[text-engine]].

---

## ADR-0001 — Adopt an Obsidian vault as the project brain

**Status:** Accepted (starter baseline) · amended by ADR-0006

**Decision.** `obsidian/` is a linked, navigable vault documenting how the
project is built and why.

**Why.** Project knowledge scattered across root markdown files gave new
contributors and AI agents no structured map of the system.

**When building.** Docs are maintained alongside code — see [[meta/README]] for
the maintenance rules, and [[agent-harness]] for how the vault and `.claude/`
divide the work.
