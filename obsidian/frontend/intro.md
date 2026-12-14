---
tags: [frontend, animation, stable]
updated: 2026-12-14
---

# Intro — preloader and the first screen

Handoff → «Прелоадер», «Анимации · Первый экран». Figma: preloader 9624:2 ·
9625:179 · 9625:346 · 9625:523; first screen on the home frames (9256:7278 …).

## The phase store

`src/hooks/use-intro.ts` — `useIntro` (zustand): `loading` → `done`. Starts at
`loading`; the preloader sets `done` as it starts to fade. `useIntroDone()`
(`views/home/sections/hero/hero-reveal.tsx`) also counts the robot form and
reduced motion as done.

## Preloader — `views/home/intro/preloader.tsx`

- A thin bar along the bottom. The page is not covered: the hill is already
  on screen, in night. An inline script sets `html[data-intro="loading"]`,
  which hides the hero's text column and the consent banner until the count
  ends. A `<noscript>` style removes the bar for visitors without JS.
- Progress = real loading: fonts ready, the first-screen photo (the hill still,
  `[data-first-screen] img`) and the document's `load`, a third each. A spring
  fills the bar. Never done before 1.2 s (it holds at 90 until then).
- The count always ends. Once everything has loaded, the bar has 0.9 s past
  the 1.2 s minimum to reach 100; at 6 s after mount the intro ends whatever is
  still loading. Both are timers, not the spring: a background tab pauses
  animation frames and a slow resource can hold the `load` event, and either
  used to leave the hill in night.
- The Mendify mark on the television glass shrinks and zooms slightly while
  the count runs, then settles. Reduced motion and the robot form leave it still.
- At 100 the bar fades, the scroll lock lets go, and the hill plays the same
  rise as pressing its pill from Offline (the tube opens, the sky warms).
  Reduced motion: the bar goes at once and the still switches to the day.
  With motion on, the still and the phone ground rise too (`--hill-dawn`
  0 → 1 over 2.2 s, a spring in `plate.tsx`), so a page whose WebGL plate is
  not up yet, failed or was lost still reaches the day.
- The robot form has no preloader and no rise.

## First screen — `views/home/sections/hero/`

- One screen tall (`h-frame` = 100svh). Header row on top (the fixed header),
  bottom row (fee, Book a case review) 40 / 20 / 20 / 20 from the bottom;
  between them the title + subline (+32). Two flex spacers carry the frame's
  own gaps as `flex-grow` (1440 190 / 178, 1024 155 / 185, 768 317 / 335, 390
  199 / 287): exact at the design height, shared out on others; the lower gap
  never drops below 40.
- Title: two TextEngine lines (`mode="once"`, `enabled` = intro done), each
  rising out of a mask with a fade (y 100% → 0, soft spring 60 / 20), 160 ms
  apart, starting 420 ms after the reveal — while the monogram is still flying.
  Served at rest, swapped to the engine after the first paint.
- Subline, «:» marks, side meta drift up 12 and fade in at 1000 ms; the bottom
  row at 1250 ms; the header's MENU and phone at ~600 ms, the wordmark beside
  the landed emblem at 700 ms. The handoff's order is kept, the pace softened
  (2026-11-16). Timings live in `hero-timing.ts` — a plain module, because a
  Server Component reading constants from a `"use client"` file gets
  references, not numbers ([[pitfalls]]).

## Related

[[ground]] · [[shell]] · [[text-engine]] · [[robot-form]]
