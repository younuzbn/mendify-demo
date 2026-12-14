# Gutter — 04 Topics + 05 Latest (Figma spec)

Source: file `WINXFW2nTM7zYwd5dGgm1T`. All numbers are px in each frame's own coordinate space, taken from Figma's `get_design_context` and `get_metadata`, with stroke rendering checked against the pixels of the exported PNGs.
Screenshots (1x, frame-native size): `claude/figma/topics-{1440,1024,768,390}.png`, `claude/figma/latest-{1440,1024,768,390}.png`.

| Section | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| 04 Topics node | 9520:7605 | 9602:8247 | 9604:7869 | 9605:7887 |
| frame W×H | 1440×763 | 1024×641 | 768×794 | 390×654 |
| 05 Latest node | 9520:7633 | 9602:8275 | 9604:7897 | 9605:7915 |
| frame W×H | 1440×1216 | 1024×1237 | 768×1132 | 390×890 |

Both frames have Paper `#FFF` backgrounds. Side gutter is 40 at 1440 and 20 at 1024, 768 and 390.

## Type tokens used (Figma styles)

| Token | Font | 1440 | 1024 | 768 | 390 | Tracking |
|---|---|---|---|---|---|---|
| Label | Red Hat Mono 500, UPPERCASE | 14/21 | 14/21 | 14/21 | 14/21 | +0.56px (4%) |
| H2 | Schibsted Grotesk 500 | 60/62 | 48/49 | 40/41 | 32/33 | −3% (−1.8 / −1.44 / −1.2 / −0.96) |
| H3 (topic name) | Schibsted Grotesk 500 | 44/45 | 36/37 | 32/33 | 28/29 | −2% (−0.88 / −0.72 / −0.64 / −0.56) |
| Body M | Schibsted Grotesk 400 | 17/26 | 17/26 | 16/24 | 16/24 | 0 |
| Title L (link, card titles) | Schibsted Grotesk 500 | 28/31 | 26/29 | 24/27 | 22/25 | −1% (−0.28 / −0.26 / −0.24 / −0.22) |
| H1 (card big letter) | Schibsted Grotesk 600 | 86/86 | 64/64 | 56/56 | 40/40 | −5% (−4.3 / −3.2 / −2.8 / −2) |

All text is Ink `#111` unless noted otherwise.

---

# 04 TOPICS

## Header

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Alignment | left | left | centered, box x20 w728 | centered, box x20 w350 |
| Label "TOPICS" (x, top) | 40, 128 | 20, 112 | center, 96 | center, 80 |
| H2 "Read by topic" (x, top) | 40, 173 (box w360 h62) | 20, 160 (h49) | center, 137 | center, 117 |
| Side text (x, top, w) | 960, 209, w440 | 689, 157, w315 | center, 194, w728 | center, 166, w350 |
| Side text lines | 1 | 2 (wraps) | 1 | 2 (“…in every” / “story.”) |

- The side text reads exactly "Six topics, one rule: a real person in every story." and uses Body M.
- At 1440 and 1024 the side text is bottom-aligned with the H2. At 1440, 209+26 = 235 = 173+62. At 1024, 157+52 = 209 = 160+49.
- The side text starts at x=960 (1440) and x=689 (1024), which is the left edge of the third grid column in both.
- Vertical rhythm for the centered layouts:
  - 768: label → H2 has a 20 gap (96+21 → 137). H2 → body has 16 (137+41 → 194). Body → grid has 48 (194+24 → 266).
  - 390: label → H2 has 16 (80+21 → 117). H2 → body has 16 (117+33 → 166). Body (2 lines) → grid has 40 (166+48 → 254).
- Bottom padding (grid bottom to frame bottom) is 64 / 56 / 48 / 40 at 1440 / 1024 / 768 / 390.

## Grid of 6 cells

### Stroke (important)
- Every cell has a 1px Ink `#111` stroke on all 4 sides, **CENTER-aligned**. The PNG pixels confirm it: each edge renders as 2 rows or columns of 50% grey (136,136,136) straddling the integer edge.
- Cells abut exactly. For example at 1440, People spans x 40→500 and Places starts at 500. Because the strokes are centered, two neighbouring strokes sit on top of each other, so **every shared border renders as one 1px line, not 2px**. The outer edges are the same 1px line.
- On the pink hovered cell the fill runs under half of the stroke.
- In CSS: keep the boxes at the exact Figma coordinates and draw the stroke with `outline: 1px solid var(--ink); outline-offset: -0.5px` (outlines follow border-radius in current browsers). Alternatively use `border: 1px` and overlap neighbours by 1px. Do **not** use plain `border` with the cells abutting, because that gives 2px internal lines.

### Corner radius per cell (same pattern at every breakpoint)

| Cell | TL | TR | BR | BL | Shape |
|---|---|---|---|---|---|
| People | R | 0 | 0 | R | left pill |
| Places | 0 | 0 | 0 | 0 | square |
| Food | 0 | R | R | 0 | right pill |
| Music | R | R | R | R | full pill |
| Objects | R | 0 | R | 0 | diagonal (TL+BR) |
| Style | 0 | R | 0 | R | diagonal (TR+BL) |

- R is 100 at 1440, 1024 and 768, and 60 at 390.
- At 1024 and 768 the cell height is 160, so R=100 is clamped by the renderer to 80 (a half-circle). CSS does the same clamping only when two radii on one side add up to more than the side. For People the left side is 100+100 = 200 > 160, so it scales to 80 and works. For Objects and Style the radii sit on different sides and no side sums above 160, so CSS keeps **R=100** and the corner will **not** be a half-circle. Figma also shows 100, so match Figma by using 100 as given. If you want the clean half-circle look, use 80, but that is a deviation.

### Order, size, position (outer box, top-left)

**1440:** 3 columns × 2 rows, cell height 200.

| Cell | x | y | w | h |
|---|---|---|---|---|
| People | 40 | 299 | 460 | 200 |
| Places | 500 | 299 | 460 | 200 |
| Food | 960 | 299 | 440 | 200 |
| Music | 40 | 499 | 460 | 200 |
| Objects | 500 | 499 | 460 | 200 |
| Style | 960 | 499 | 440 | 200 |

**1024:** 3 columns × 2 rows, cell height 160.

| Cell | x | y | w |
|---|---|---|---|
| People | 20 | 265 | 335 |
| Places | 355 | 265 | 334 |
| Food | 689 | 265 | 315 |
| Music | 20 | 425 | 335 |
| Objects | 355 | 425 | 334 |
| Style | 689 | 425 | 315 |

**768:** 2 columns × 3 rows, cell height 160. The order is People, Places / Food, Music / Objects, Style.

| Cell | x | y | w |
|---|---|---|---|
| People | 20 | 266 | 374 |
| Places | 394 | 266 | 354 |
| Food | 20 | 426 | 374 |
| Music | 394 | 426 | 354 |
| Objects | 20 | 586 | 374 |
| Style | 394 | 586 | 354 |

**390:** 2 columns × 3 rows, cell height 120, every cell w175. The order is the same as at 768.

| Cell | x | y |
|---|---|---|
| People | 20 | 254 |
| Places | 195 | 254 |
| Food | 20 | 374 |
| Music | 195 | 374 |
| Objects | 20 | 494 |
| Style | 195 | 494 |

The last column (or the right column at 768) is 20 narrower than the others at 1440, 1024 and 768. That is how the design was built; keep it.

### Cell content
- Each cell holds the H3 topic name and, under it, a row with a dot and a "NN POSTS" label. Both lines are horizontally centered in the cell.
- The dot is a circle Ø10 that sits 8px before the label, so label.x = dot.x + 18.
- dot.top = label.top + 6.
- Positions below are relative to the cell's outer top-left. Figma's code export shows them 0.5px less because of the centered stroke; use these integer values.

| BP | H3 top | label top | dot top | gap H3→label |
|---|---|---|---|---|
| 1440 | 61 | 118 | 124 | 12 (61+45=106 → 118) |
| 1024 | 45 | 94 | 100 | 12 |
| 768 | 47 | 92 | 98 | 12 |
| 390 | 33 | 66 | 72 | 4 |

The content block is vertically centered: at 1440 that gives 61 above and 61 below (200−139).

Horizontal x values (H3.x / dot.x / label.x):

| Cell | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| People | 161 / 176 / 194 | 111 / 123 / 141 | 137 / 142 / 160 | 43 / 43 / 61 |
| Places | 163 / 176 / 194 | 112 / 122 / 140 | 129 / 132 / 150 | 45 / 43 / 61 |
| Food | 169 / 166 / 184 | 116 / 113 / 131 | 150 / 142 / 160 | 55 / 43 / 61 |
| Music | 170 / 176 / 194 | 118 / 123 / 141 | 133 / 132 / 150 | 49 / 43 / 61 |
| Objects | 153 / 176 / 194 | 104 / 122 / 140 | 131 / 142 / 160 | 38 / 43 / 61 |
| Style | 169 / 166 / 184 | 116 / 113 / 131 | 140 / 132 / 150 | 55 / 43 / 61 |

All of these are simply centered (cell.w − text.w)/2, so you can use flex centering and they will match.

Labels: People "48 POSTS", Places "36 POSTS", Food "29 POSTS", Music "31 POSTS", Objects "22 POSTS", Style "17 POSTS". The source text is lowercase "48 posts" with CSS uppercase. All label boxes are 72 wide.

### Dot colors (they differ between 1440 and the other breakpoints)

| Cell | 1440 | 1024 / 768 / 390 |
|---|---|---|
| People | **Ink #111** | **Pink #FFADE2** (invisible on the pink hover fill; see 768 PNG) |
| Places | Tomato #FF5A36 | Tomato |
| Food | **Riso Blue #3255FF** | **Tomato** |
| Music | Riso Blue | Riso Blue |
| Objects | Tomato | Tomato |
| Style | Pink | Pink |

### Hover
- In every frame the People cell is shown hovered with fill **Pink #FFADE2**. The stroke stays the same, and the text and dot do not change.
- Every other cell has a transparent fill (Paper shows through).
- Hover = background-color Pink.

---

# 05 LATEST

## Header

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Alignment | left; link right-aligned | left; link right-aligned | all centered (w728) | all centered (w350) |
| Label "LATEST" (x, top) | 40, 64 | 20, 56 | center, 48 | center, 40 |
| H2 "New this week" (x, top) | 40, 109 (w393 h62) | 20, 101 (w314 h49) | center, 89 | center, 77 |
| Link box (x, top, w×h) | 1208, 124, 192×47 | 826, 105, 178×45 | 302, 146, 164×43 | 120, 126, 150×41 |
| Link Title L | 28/31 | 26/29 | 24/27 | 22/25 |

- Link is the component instance "Link". It is a column: the text "See all posts →" (Title L, Ink, with a literal → character), then a 12 gap, then a 4px Ink underline at full text width.
- At 1440 and 1024 the link's right edge is at frame−gutter (1400 / 1004).
- At 1440 the link bottom (171) equals the H2 bottom (171).
- At 1024 the link bottom is 150 and the H2 bottom is 150.
- At 768 and 390 the link sits 16 below the H2 (768: 89+41+16=146; 390: 77+33+16=126) and is centered.

## Bottom row
- The icon `icon-spin.svg` is 14×14, followed by a 8px gap (icon.x+22 = label.x), then the label "SCROLL TO SPIN". The icon top is label top + 4.
- "6 NEW POSTS" is right-aligned to frame−gutter.

| | icon (x, top) | "Scroll to spin" (x, top) | "6 new posts" (x, top, right edge) | bottom pad (label bottom → frame end) |
|---|---|---|---|---|
| 1440 | 40, 1071 | 62, 1067 | 1302, 1067, 1400 (w98) | 128 |
| 1024 | 20, 1108 | 42, 1104 | 906, 1104, 1004 | 112 |
| 768 | 20, 1019 | 42, 1015 | 650, 1015, 748 | 96 |
| 390 | 20, 793 | 42, 789 | 272, 789, 370 | 80 |

Both labels use the Label token in Ink. The source text is "Scroll to spin" / "6 new posts" with uppercase applied.

## Helix (3D)

### Transform stack (exported as CSS by Figma)
- **Section root (05 Latest):** `perspective: 2000px` at every breakpoint. The perspective-origin is the default center of the section.
- **Frame "Helix · 3D":** `transform-style: preserve-3d; transform: rotateX(-10deg) rotateZ(-6deg)`.

  | | 1440 | 1024 | 768 | 390 |
  |---|---|---|---|---|
  | position | (0, **−104**) | (0, 0) | (0, 0) | (0, 0) |
  | size | 1440×1280 | 1024×1237 | 768×1132 | 390×890 |

  At 1440 the helix frame starts 104 above the section and ends at y=1176.
- **Slot i (i = 1…36):** an absolute box the size of the card, with `transform-style: preserve-3d; transform: rotateY(θi)`. The rotation is θi = −140° + 40°·(i−1), giving −140, −100, −60, −20, 20, 60, … 1260 (9 slots per 360°, 4 turns). Transform-origin is the default center.
- **Card (inside slot at 0,0):** `transform: translateZ(Z); backface-visibility: hidden; overflow: hidden; border-radius: 4px`. There is no stroke and no shadow.

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| translateZ (radius) | 400 | 320 | 270 | 140 |
| card size | **240×176 / 220×176 alternating** | 200×140 (all) | 170×124 (all) | 120×88 (all) |
| slot x | 600 (240 wide) / 610 (220 wide), centred on 720 | 412 (centre 512) | 299 (centre 384) | 135 (centre 195) |
| slot 1 top → slot 36 top | 1017 → 247, step 22 | 907 → 207, step 20 | 843 → 237, step ≈17.3 (rounded, see below) | 660 → 208, step ≈12.9 (rounded) |

- 768 slot tops for slots 1→36: 843, 826, 809, 791, 774, 757, 739, 722, 705, 687, 670, 653, 635, 618, 601, 583, 566, 549, 531, 514, 497, 479, 462, 445, 427, 410, 393, 375, 358, 341, 323, 306, 289, 271, 254, 237.
- 390 slot tops for slots 1→36: 660, 647, 634, 621, 608, 595, 582, 569, 556, 544, 531, 518, 505, 492, 479, 466, 453, 440, 428, 415, 402, 389, 376, 363, 350, 337, 324, 312, 299, 286, 273, 260, 247, 234, 221, 208.
- At 1440, slots 2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32 and 35 (every 3rd, starting at 2) are 220 wide at x=610. All other slots are 240 at x=600.
- There is no skew. The only transforms are the rotateX, rotateZ, rotateY and translateZ above. Each slot drops one step lower as θ grows, which produces the helix (slot 1 is lowest, slot 36 is highest).

### Card kinds — inner layout per breakpoint

**Photo card**
- Fill: Surface `#F1F1EF`.
- **Tag:** at (p, p), padding 4/8, no radius. It contains the Label (14/21, uppercase) and is 29 high.
- **Placeholder:** `placeholder-photo.png`, square, `mix-blend-mode: multiply`, `object-fit: cover`, no radius.

**Post card**
- **Label:** at (lx, ly).
- **Title:** Title L, a fixed-width box, anchored to the bottom of the card.
- **Big letter:** H1, anchored to the bottom of the card.

| | 1440 (240 / 220) | 1024 | 768 | 390 |
|---|---|---|---|---|
| Tag pos p | 16 | 12 | 12 | 12 |
| Placeholder size @ (x, y) | 80 @ (80, 48) / (70, 48) | 56 @ (72, 42) | 50 @ (60, 37) | 36 @ (42, 26) |
| Post label (lx, ly) | 20, 20 | 16, 16 | 12, 12 | 12, 12 |
| Title x / width | 20 / 200 (240) · 180 (220) | 20 / 168 | 20 / 146 | **no title at 390** |
| Title top, 3-line | 67 (h93) | 41 (h87) | 31 (h81) | — |
| Title top, 2-line | 98 (h62) | 70 (h58) | 58 (h54) | — |
| Title bottom (= card bottom pad) | 160 (16) | 128 (12) | 112 (12) | — |
| H1 x, top (h) | 20, 74 (86) | 20, 64 (64) | 20, 56 (56) | 20, 36 (40) |
| H1 bottom pad | 16 | 12 | 12 | 12 |

Notes on Post cards:
- Below 1440 the Post label x (16 or 12) does not match the title and H1 x (always 20). That is how the design was built; reproduce it as is.
- At 390 the title text nodes are removed; the Post-title cards show only their label. The labels (14px mono) are wider than the 120px card and get clipped by overflow.

Big-letter box widths at 1440: "Aa" 108, "14" 82, "G" 63 (at 1024: 81, 61, 47).

### Colour rules
**Tags:**
- OBJECTS, PLACES, FOOD: Tomato background, Ink text.
- PEOPLE, STYLE: Pink background, Ink text.
- MUSIC: Riso Blue background, **Paper** text.

**Post cards:**

| Content | Fill | Text colour |
|---|---|---|
| "A shop that only sells left gloves" | Tomato | Ink |
| "Notes from a night bus" | Tomato | Ink |
| "Aa" at slot 2 | **Tomato** | Ink |
| "Aa" at slot 22 | **Riso Blue** | Paper |
| "14" | Riso Blue | Paper |
| "My grandmother’s cassette" | Riso Blue | Paper |
| "Lunch with a lighthouse keeper" | Pink | Ink |
| "Ten shirts, one year" | Pink | Ink |
| "G" | Ink | Paper |

### The 36 slots
Content and colours are identical at every breakpoint; only the sizes above change. W is the width at 1440 (all cards are 176 high at 1440; at 1024, 768 and 390 every card is 200×140, 170×124 and 120×88). Y is the slot top at 1440.

| # | θ | W@1440 | Y@1440 | Kind | Fill | Tag / Label | Title / H1 |
|---|---|---|---|---|---|---|---|
| 1 | −140 | 240 | 1017 | Photo | Surface | OBJECTS (Tomato) | — |
| 2 | −100 | 220 | 995 | H1 | Tomato | TYPE · 6 MIN | Aa |
| 3 | −60 | 240 | 973 | Photo | Surface | PLACES (Tomato) | — |
| 4 | −20 | 240 | 951 | Post (3-line) | Tomato | OBJECTS · 6 MIN | A shop that only sells left gloves |
| 5 | 20 | 220 | 929 | H1 | Riso Blue | ISSUE · OUT LOUD | 14 |
| 6 | 60 | 240 | 907 | Photo | Surface | PEOPLE (Pink) | — |
| 7 | 100 | 240 | 885 | Post (2-line) | Tomato | PLACES · 8 MIN | Notes from a night bus |
| 8 | 140 | 220 | 863 | Photo | Surface | MUSIC (Blue, white text) | — |
| 9 | 180 | 240 | 841 | Post (3-line) | Riso Blue | MUSIC · 7 MIN | My grandmother’s cassette |
| 10 | 220 | 240 | 819 | Photo | Surface | FOOD (Tomato) | — |
| 11 | 260 | 220 | 797 | Post (3-line) | Pink | PEOPLE · 11 MIN | Lunch with a lighthouse keeper |
| 12 | 300 | 240 | 775 | H1 | Ink | GUTTER · Nº 14 | G |
| 13 | 340 | 240 | 753 | Photo | Surface | STYLE (Pink) | — |
| 14 | 380 | 220 | 731 | Post (2-line) | Pink | STYLE · 5 MIN | Ten shirts, one year |
| 15 | 420 | 240 | 709 | Photo | Surface | PEOPLE (Pink) | — |
| 16 | 460 | 240 | 687 | Photo | Surface | OBJECTS (Tomato) | — |
| 17 | 500 | 220 | 665 | Photo | Surface | MUSIC (Blue) | — |
| 18 | 540 | 240 | 643 | Photo | Surface | PLACES (Tomato) | — |
| 19 | 580 | 240 | 621 | H1 | Ink | GUTTER · Nº 14 | G |
| 20 | 620 | 220 | 599 | Photo | Surface | PLACES (Tomato) | — |
| 21 | 660 | 240 | 577 | Photo | Surface | OBJECTS (Tomato) | — |
| 22 | 700 | 240 | 555 | H1 | Riso Blue | TYPE · 6 MIN | Aa |
| 23 | 740 | 220 | 533 | Photo | Surface | PLACES (Tomato) | — |
| 24 | 780 | 240 | 511 | Post (3-line) | Tomato | OBJECTS · 6 MIN | A shop that only sells left gloves |
| 25 | 820 | 240 | 489 | H1 | Riso Blue | ISSUE · OUT LOUD | 14 |
| 26 | 860 | 220 | 467 | Photo | Surface | PEOPLE (Pink) | — |
| 27 | 900 | 240 | 445 | Post (2-line) | Tomato | PLACES · 8 MIN | Notes from a night bus |
| 28 | 940 | 240 | 423 | Photo | Surface | MUSIC (Blue) | — |
| 29 | 980 | 220 | 401 | Post (3-line) | Riso Blue | MUSIC · 7 MIN | My grandmother’s cassette |
| 30 | 1020 | 240 | 379 | Photo | Surface | FOOD (Tomato) | — |
| 31 | 1060 | 240 | 357 | Post (3-line) | Pink | PEOPLE · 11 MIN | Lunch with a lighthouse keeper |
| 32 | 1100 | 220 | 335 | H1 | Ink | GUTTER · Nº 14 | G |
| 33 | 1140 | 240 | 313 | Photo | Surface | STYLE (Pink) | — |
| 34 | 1180 | 240 | 291 | Post (2-line) | Pink | STYLE · 5 MIN | Ten shirts, one year |
| 35 | 1220 | 220 | 269 | Photo | Surface | PEOPLE (Pink) | — |
| 36 | 1260 | 240 | 247 | Photo | Surface | OBJECTS (Tomato) | — |

Text notes:
- Labels in the source are mixed case (e.g. "Type · 6 min", "Gutter · Nº 14") with uppercase applied.
- The separator is a middle dot "·" with spaces around it.
- "Nº" is the numero character.
- The apostrophe in "grandmother’s" is the curly ’.
- 2-line and 3-line refer to how the title wraps at 1440 and 1024; the title box is bottom-anchored, so it works with any wrap.

### Rendering caveats seen in the PNGs
- `latest-390.png` shows Figma 3D artifacts: white vertical bars and cards overlapping each other. These come from Figma's renderer, not from the design. A browser with preserve-3d and backface-hidden will look cleaner. The card labels at 390 are visibly clipped.
- `latest-*.png` shows only the front-facing half of the helix, because back-facing cards are hidden by `backface-visibility: hidden`.
- The export does not mark the section as clipping, but at 1440 the helix frame overflows above the section (y −104). Clip the section with `overflow: hidden` (or `clip`) so cards don't spill into 04 Topics.

---

## Assets (`public/assets/ui/`)

| File | Use | Size |
|---|---|---|
| `icon-spin.svg` | Latest bottom row, before "SCROLL TO SPIN" | 14×14, stroke Ink 1.5 |
| `placeholder-photo.png` | Photo cards, placeholder (raster 612×612 with a light grey background, **not an SVG**; Figma uses `mix-blend-mode: multiply` so the grey background disappears on Surface) | 80 / 56 / 50 / 36 square |
| `dot-ink.svg` | Topic dot (People @1440) | 10×10 circle #111 |
| `dot-tomato.svg` | Topic dot (Places, Objects; Food below 1440) | 10×10 #FF5A36 |
| `dot-blue.svg` | Topic dot (Music; Food @1440) | 10×10 #3255FF |
| `dot-pink.svg` | Topic dot (Style; People below 1440) | 10×10 #FFADE2 |
