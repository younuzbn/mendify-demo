---
tags: [frontend, stable]
updated: 2026-11-17
---

# Catalog — Hooks

Custom hooks in `src/hooks/`, grouped by domain.

## `hooks/animation/` — `#do-not-modify`

The hooks powering the [[animation-system]]. Consume them through the spring
components — don't call them directly unless extending the engine.

| Hook | File | Role |
|------|------|------|
| `useInViewRef` | `use-in-view-ref.ts` | IntersectionObserver ref for viewport detection |
| `useDynamicInView` | `use-dynamic-in-view.ts` | in-view detection with dynamic targets |
| `useLoopInView` | `use-loop-in-view.ts` | in-view tied to a render loop — takes any `RefObject<Element \| null>` |
| `useProgressTrigger` | `use-progress-trigger.ts` | scroll → 0–1 progress (powers `<SpringTrigger>` / `<ProgressTrigger>`); returns `progress` as a `RefObject<number>` — read `.current` |
| `useSpringTrigger` | `use-spring-trigger.ts` | scroll-driven spring logic |
| `useLoop` | `use-render-loop.ts` | subscribes a callback to the shared rAF ticker (`src/lib/animation/ticker.ts`) |
| `useResizeLoop` | `user-resize-loop.ts` | runs a callback when window width changes (via `useLoop`) |

## `hooks/smooth-scroll/`

| Hook | File | Role |
|------|------|------|
| `useScroll` | `use-scroll.ts` | Zustand store for Lenis + scroll state — see [[smooth-scroll]] |

## `hooks/` (root)

| Hook | File | Role |
|------|------|------|
| `useWindowWidth` / `useWindowHeight` / `useWindowSize` | `use-window-size.ts` | SSR-safe window dimensions — all three share **one** debounced (300 ms) `resize` listener via a `useSyncExternalStore` store |
| `useMotionOff` | `use-motion-off.ts` | `true` under reduced motion **or** on the robot form, correct on the first render. Every looping spring reads it (`loop: !motionOff`) — see [[animation-system]] → Loops |
| `useScrollLock` | `use-scroll-lock.ts` | Locks the page (Lenis + native) while a flag is true — one-screen layouts, menus, modals. See [[smooth-scroll]] |
| `useIntro` | `use-intro.ts` | The first-load intro: `phase` (`loading` → `done`) and `held` (the hill photo has painted; the hero holds its clip until the count ends). The hill stays visible. See [[intro]] |
| `useMenu` | `use-menu.ts` | The site menu's open state (header toggle ↔ menu panel) — see [[shell]] |
| `useSound` | `use-sound.ts` | Background music: one shared looping `Audio`, `muted` (saved in localStorage) and `playing`. `start()` must run inside a user gesture — see [[shell]] → Background music |

> [!note] Shared render loop
> Loop-based hooks (`useLoop`, `useResizeLoop`, `useLoopInView`, the trigger
> hooks) all subscribe to the single app-wide ticker in `src/lib/animation/ticker.ts`
> rather than each starting their own `requestAnimationFrame`. See
> [[animation-system]]. The ticker is **not** `#do-not-modify`.

## Adding a hook

Place it under `hooks/<domain>/`. Data-fetching logic belongs in hooks, not in
presentational components. Use [[templates/hook-note]] to document it here.

## Gutter hooks (Concept 24)

- `useReveal(threshold = 0.15)` (`src/hooks/use-reveal.ts`) — `[ref, shown]`, latches once at 15% in view; true at once when still. Also exports `easeOut` (the frame's cubic-bezier 0.22 1 0.36 1) and `tween(ms)` for react-spring configs.
- `useBp()` / `usePerBp()` (`src/hooks/use-bp.ts`) — the current layout range (base/md/lg/xl from 561/769/1025, ADR-0036) for values CSS can't hold (SVG geometry, canvas sizes); `xl` on the server. Pair with `rootScale()` (`src/lib/breakpoints.ts`, root font-size / 16) to turn design px into CSS px; `FRAME` maps a range to its frame width. `SPLIT` / `STACKED_TABLET` are the media strings for the one-screen blocks' split vs stacked arrangement (portrait 1024 = stacked, ADR-0038) — read them with `matchMedia`, not `useBp()`.
- `useStill()` (`src/hooks/use-motion-off.ts`) — reduced motion or robot, hydration-safe (false until hydrated). Use it for anything that reaches the markup; loops keep `useMotionOff()`.

## Related

[[animation-system]] · [[smooth-scroll]] · [[utils]]

## `use-session.ts` — demo sign-in

`useSession` (zustand, persisted to localStorage, `skipHydration`),
`useSessionReady()` and `safeRedirect()`. ⚠️ Not authentication: see
[[booking]] → "Demo session".
