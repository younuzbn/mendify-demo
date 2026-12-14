---
tags: [frontend, animation, stable]
updated: 2026-11-16
---

# Ground — the cloth and the light

One background for the whole Calder Venn page (handoff → «Фон и свечение —
главное»): navy cloth (ink-900) with soft light (ink-800 / ink-600) under all
content. Decision: [[decisions-log]] ADR-0032.

## Files

| File | Role |
|------|------|
| `src/components/ground/ground.tsx` | `<Ground>` — the fixed layer (`-z-10`), rendered once in the home view |
| `src/components/ground/ground-data.ts` | **Generated** from the Figma «Background · page» frames (1440 9270:7305, 1024 9507:7731, 768 9507:7652, 390 9507:7573): every ellipse with its blur σ, colour, opacity and the block it belongs to, positions relative to that block's top |

The page colour sits on `<html>` only; a `body` background would paint over a
negative-z layer.

## How blocks take part

A block's root carries `data-glow="<key>"` — `hero`, `practice`, `matters`,
`people`, `how-it-runs`, `clients`, `questions`, `contact`, `footer`. A block
whose content is pinned (Practice at 1440) adds `data-glow-sticky`, and its
light follows the pinned screen. Blocks draw **no background of their own**.

## Behaviour

- Each spot is a radial gradient sized `r + 2σ`: full colour to `r − 2σ`, half
  at `r`, clear at the edge — the look of Figma's layer blur without CSS blur.
- Weight of a block's light = `1 − |block centre − screen centre| / ((block h +
  screen h) / 2)`, so neighbours cross-fade and always sum to about 1.
- Position: block top × 0.85 (parallax) + `(1 − weight) × 40` design px (the rise).
- Breathing (first screen, footer): `breath` 0 ↔ 1 loop, 8 s per cycle (12 s
  lite) → opacity × (1 + 0.3·b) (20 → 26%), scale 1 → 1.06.
- Cursor (first screen core, mouse, not lite): ±3% of the width, spring 60 / 26.
- Lite = touch or ≤1024 (`isLiteMotion()`): no cursor, slow breath, the two
  strongest lights only.
- Reduced motion / robot form: no loop, no cursor, no rise or drift — opacity
  still follows the scroll.
- The frame (1440 / 1024 / 768 / 390 data) follows the range; sizes are rem, so
  between frames the light scales with the page.

## Lava light — the live ground (2026-11-16)

Diana asked for the light to flow through the site «like a lava lamp» —
glow, not bubbles, alive even when nothing moves — so the page looks
expensive rather than faceless. ADR-0034.

| File | Role |
|------|------|
| `lava-ground.tsx` | `<LavaGround>` in the home view: the static `<Ground>` until the first lava frame, then the canvas fades in over 1.2 s and the gradients unmount. Robot form, reduced motion and a failed WebGL keep `<Ground>` |
| `lava-scene.ts` | Raw WebGL, one full-screen pass (loaded with `import()` — the robot form never downloads it) |
| `lava-attractors.ts` | Each block's light places from `ground-data.ts`: its ink-600 layers, strongest first; blocks with fewer get the wide glow split into lobes + satellites, so every block offers 5 |
| `ground-blocks.ts` | Shared with `<Ground>`: block anchors and the scroll weights |

- **Blobs** (5; 3 on touch / ≤1024): each blob's target is the weighted mix
  of its slot in every block (the same cross-fade weights), so scrolling moves
  the blobs from one block's composition to the next. A soft spring with a
  little give (k 9, ~0.8 damping) makes the light lag, overshoot a touch and
  settle.
- **Idle flow** (Diana: the light must flow «даже без скролла»): every 7 s
  (10.5 s lite) each blob moves on to the next light place of its block —
  travelling over the last 45% of the period, eased — and it also drifts on
  its own figure-eight (±9% of the width, ±7% of the height, 11 s) and pulses
  ±12%. So, untouched, the light keeps gathering into one body, parting and
  meeting again. First screen / footer breathe (8 s, 12 s lite); the first
  screen's core leans 3% towards a mouse.
- **Shader**: metaball field Σ a·r² / (|d|² + 0.15 r²) — close blobs join with
  a bridge, as in a lava lamp; each blob is squashed along its velocity (it
  stretches as it flows); a soft threshold (0.5–3.6) + an exponential halo,
  mixed towards ink-600 up to 94% (brightened 2026-11-16: the light was too
  faint) — the peak stays below a full ink-600 wash so the dark cloth keeps
  showing between the lights. Under it five slow clouds lift ink-900 towards ink-800 and
  press it back (the cloth). Colours come from the tokens (`--background`,
  `--glow-soft`, `--glow`) at runtime; a sub-LSB dither stops banding.
- **Cost**: drawn at 0.42 (0.3 lite) of the CSS resolution — the upscale is
  part of the softness; no CSS blur. `SceneViewport` box (iOS toolbar safe),
  shared ticker, `createFrameClock`, desktop draw gate ~60 fps, no phone cap,
  `keepSceneAlive` + `watchContext` (context-loss probe: PASS). Scroll test on
  the production build: mobile ideal; desktop ideal (median of 3).
- The intro ramp (35% → 100% over 2 s after the preloader) is the `light`
  input of the scene, as it was for `<Ground>`.

## Softer, fewer lights (2026-11-16)

Diana found the light too sharp-edged and too spotty. Now: 3 blobs (2 lite)
instead of 5 / 3, each larger (Figma glow radius ×1.0 + 0.5σ), a flat wide
falloff a·r² / (d² + 0.5 r²), and **halo only** (`1 − exp(−f)`) — no body
threshold, so no rim; drift ±6% / ±5%, so the lights stay close and flow as
one mass. Recommended lab picks: 1 depth, 2 trail, 3 attention.

## Not spotlights (2026-11-16)

Round lights with a bright centre read as spotlights (Diana). Now the field is
sampled on a slowly warped position (two octaves-free value-noise lookups,
±160 px, drifting ~0.03 /s — only bending the outline, never a texture), each
light is a wide low pool (`d.y × 1.45`), and the falloff is flat-topped
(a·r² / (d² + 0.9 r²), `1 − exp(−1.5 f)`) — no hot centre, no rim. Scroll test
(prod, 3 runs, lab 1–3 on): desktop ideal, mobile ideal.

## Glow lab — six switchable improvements (2026-11-16, temporary)

For Diana to choose live: open `/?glowlab` (add `&glow=135` to start with
those on) — a paper card bottom-left switches them; the address keeps the
choice, so a combination is a shareable link. All off = the look above. The
scene reads the flags (`glow-variants.ts`, zustand) every frame — no rebuild.
The card (`glow-lab.tsx`) renders only with `?glowlab`, never on the robot
form or with motion off. Once she picks, bake the chosen ones in as defaults
and delete the lab and the losing variants.

| # | Variant | How |
|---|---------|-----|
| 1 | Depth | a far layer of 4 big slow blobs (0.6 parallax, r ×1.6, a ×0.8, slower drift) drawn as a halo only — it never merges with the near blobs |
| 2 | Viscous trail | smoothed scroll speed; softer spring (k 5, lite 4); the scroll speed is added to the blobs' velocity in the shader and the stretch goes up to ×3.2 (divisor 450) — the light trails a fast scroll and snaps back slowly |
| 3 | Light follows attention | `[data-glow-focus]` on screen (Matters centre card, the open row in How it runs / Questions, the shown People portrait, the current Clients quote) pulls the nearest blob 60% towards it, ×1.3 brighter |
| 4 | Cursor everywhere | mouse only, not lite: the nearest blob leans 18% towards the cursor, ×1.15 |
| 5 | Backlight behind photos | `[data-glow-back]` on screen (the Matters reel, the Practice stack) — a soft ellipse 1.6× the box behind it. Not on the Contact sheet: its photo/video covers the ground |
| 6 | Warm core | the brightest light (> 0.75) leans up to 6% towards cream (`--foreground`) — bends the handoff's «no other colours» |

Scroll test (production build, all six on, 3 runs): desktop ideal, mobile ideal.

## Regenerating the data

Export each «Background · page» frame as SVG from Figma (MCP
`get_design_context` returns it as one asset) into `.figma-ref/bg-<frame>.svg`
and run `python3 -I tools/figma/ground-data.py .figma-ref
src/components/ground/ground-data.ts` (parses the `<g filter>` ellipses,
`stdDeviation`, `opacity`, `transform`). Block tops per frame are listed in
the script — update them when block heights change.

## Related

[[design-system]] · [[animation-system]] · [[intro]] · [[decisions-log]]
