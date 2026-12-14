# Gutter: Hero (+ Header), Menu open, Preloader. Implementation spec

Source: Figma `WINXFW2nTM7zYwd5dGgm1T`. All numbers are px from Figma at 1x. Coordinates are `x / y / w / h` relative to the **block's top-left** (the frame) unless stated otherwise.
Breakpoints are exact frames: 1440, 1024, 768, 390 (use kelder-scaling for the widths in between).

Screenshots: `claude/figma/hero-{1440,1024,768,390}.png`, `menu-{768,390}.png`, `preloader-{1440,1024,768,390}.png` (all 1x, the native frame size; Figma never returned larger than the frame).

---

## 0. Tokens used

### Colors
| Token | Hex | Where |
|---|---|---|
| Paper | `#FFFFFF` | page bg, header text, logo text, G letter fill (`white`) |
| Ink | `#111111` | logo block bg, all body text, table rules, link underline |
| Muted | `#6B6B6B` | "In this issue" label, menu sub-labels |
| Surface | `#F1F1EF` | preloader progress track |
| Tomato | `#FF5A36` | header bg (1024/768/390, menu, preloader band segment 2) |
| Pink | `#FFADE2` | photo frame, preloader band segment 1 |
| **Raw `#FF4800`** | n/a | **Header bg at 1440 only.** This is a hard-coded fill, not the Tomato token (see "Surprises"). |

Line (`#DCDCDA`) and Riso Blue (`#3255FF`) are **not used** in these blocks.

### Type styles (Figma text styles)
| Style | Family / weight | 1440 | 1024 | 768 | 390 | Letter-spacing | Case |
|---|---|---|---|---|---|---|---|
| Title L | Schibsted Grotesk Medium 500 | 28 / 31 | 26 / 29 | 24 / 27 | 22 / 25 | −1% (−0.28 / −0.26 / −0.24 / −0.22px) | as typed |
| Display | Schibsted Grotesk SemiBold 600 | 144 / 128 | 104 / 92 | 88 / 80 | 64 / 56 | −6% (−8.64 / −6.24 / −5.28 / −3.84px) | as typed |
| H1 (menu only) | Schibsted Grotesk SemiBold 600 | n/a | n/a | 56 / 56 | 40 / 40 | −5% (−2.8 / −2px) | as typed |
| Body M Medium | Schibsted Grotesk Medium 500 | 17 / 26 | 17 / 26 | n/a | n/a | 0 | as typed |
| Label | Red Hat Mono Medium 500 | 14 / 21 | 14 / 21 | 14 / 21 | 14 / 21 | +4% (+0.56px) | UPPERCASE (`text-transform`) |

All text is single-line `white-space: nowrap` except where a line break is shown with `/`. Text in the source is mixed case ("Issue 14 · November 2026") and rendered uppercase via the Label style.

---

## 1. Header (part of 01 Hero)

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Header bar | 0/0/1440/84 | 0/0/1024/84 | 0/0/768/72 | 0/0/390/64 |
| Header bg | **#FF4800** (raw) | Tomato | Tomato | Tomato |
| Logo block (bg Ink) | 0/0/**250**/84, fixed width | 0/0/**167**/84, fixed width | 0/0/**143**/72 (hug: pl20 + text + pr24) | 0/0/**135**/64 (hug: pl20 + text + pr24) |
| Logo padding | pl 40, pt 26, pr 24 | pl 20, pt 27, pr 24 | pl 20, pt 22, pr 24 | pl 20, pt 19, pr 24 |
| Logo text "Gutter 14" (Title L, Paper) | 40/26/116/31 | 20/27/108/29 | 20/22/99/27 | 20/19/91/25 |
| Nav (Title L, Paper, row, gap 32) | 540/26/360/31, **centered horizontally in bar** (`left:50%; translateX(-50%)`, top = 50% − 0.5px) | 343/27/338/29 (also center: 343+169 = 512) | 519/22/229/27, right edge 748 (right inset 20) | 312/19/58/25, right edge 370 (right inset 20) |
| Nav items | "Stories" x540 w92, "Authors" x664 w104, "Archive" x800 w100 | "Stories" x343 w85, "Authors" x460 w96, "Archive" x588 w93 | "Menu" x519 w63, "Subscribe +" x614 w134 | "Menu" x312 w58 (only item) |
| "Subscribe +" (Title L, Paper) | 1244/26/156/31, right edge 1400 (right inset 40) | 859/27/145/29, right edge 1004 (right inset 20) | inside Nav (see above) | **hidden** (moved to menu) |

Vertical: text box is vertically centered in the bar at every breakpoint (84 − 31 = 53 → 26 top; 84 − 29 → 27; 72 − 27 → 22; 64 − 25 → 19 to 20; Figma uses 19).
No borders, no radii, no shadows. The logo block is flush left/top; the tomato fill shows to its right.

---

## 2. 01 Hero: 1440 (`9490:7399`), frame 1440 × 900, bg Paper

### Left column (x 40 to 710, width 670)
| Element | Text | Style / color | x / y / w / h |
|---|---|---|---|
| Kicker | `Issue 14 · November 2026` | Label, Ink | 40 / 144 / 215 / 21 |
| Title | `Out` / `loud` (2 lines) | Display 144/128, Ink, left | **37** / 174 / 277 / 256 (x is 37, optical −3px) |
| Link | `Read the issue →` | Title L 28/31, Ink | instance 40 / 468 / 216 / 47 |
| Link underline | n/a | Ink fill, h **4**, full width of the link (216) | column: text 31, **gap 12**, underline 4 (31+12+4 = 47) |
| Table label | `In this issue` | Label, **Muted** | 40 / 649 / 116 / 21 |

"In this issue" table: 4 rules, 3 rows, row pitch 58.
| Element | x / y / w / h |
|---|---|
| Rule 1 (Ink, 1px solid fill, no radius) | 40 / 686 / 670 / 1 |
| Row 1: `01` (Label, Ink) | 40 / 704 / 18 / 21 |
| Row 1: `Karaoke on a Tuesday` (Body M Medium 17/26, Ink) | 155 / 702 / 176 / 26 |
| Row 1: `12 min` (Label, Ink, right-aligned to x 710) | 656 / 704 / 54 / 21 |
| Rule 2 | 40 / 744 / 670 / 1 |
| Row 2: `02` | 40 / 762 / 18 / 21 |
| Row 2: `Bread for twelve` | 155 / 760 / 132 / 26 |
| Row 2: `9 min` (right edge 710) | 665 / 762 / 45 / 21 |
| Rule 3 | 40 / 802 / 670 / 1 |
| Row 3: `03` | 40 / 820 / 18 / 21 |
| Row 3: `The choir that can’t sing` (curly apostrophe U+2019) | 155 / 818 / 192 / 26 |
| Row 3: `14 min` (right edge 710) | 656 / 820 / 54 / 21 |
| Rule 4 | 40 / 860 / 670 / 1 |

Row anatomy: rule (1) → 15 → title line (26) → 16 → next rule = 58 pitch. Number/time labels sit 2px lower than the title (y + 18 from rule top vs + 16), so baselines align visually. Columns: number at 40, title at **155** (115 from left), time right-aligned to 710. Bottom: last rule at 860, block ends 900 (40 below).
Gap from label to first rule: label 649..670, rule 686 (16 gap).

### Right: Video · half
| Element | Value |
|---|---|
| Media box | 730 / 84 / **710 × 816** (to right and bottom edges of block; 20 gutter from left column end 710) |
| Fill | `hero-photo.png`, `object-fit: cover`, centered, overflow clip |
| Frame · pink (SVG overlay) | at **20 / 20** inside media box, **670 × 771** → leaves 20 right, **25 bottom** |
| Label TL | `Issue 14` / `November 2026` (2 lines), Label, Ink #111, left. Media box 60 / 60, i.e. frame 40 / 40 |
| Label BR | `Out loud` / `Read the issue ↓` (2 lines), Label, Ink, **right-aligned**. Right edge at media x 650 (frame x 630), top at media y 709 (frame 689) |
| G · sliced (SVG, white) | media box **232 / 190**, **247.903 × 430.001** |

Pink frame geometry at 1440 (`frame-pink-1440.svg`, a single path: outer rect minus the photo window, fill `#FFADE2`). Frame coords:
- Outer: 0..670 × 0..771, all 4 outer corners square.
- Window (photo shows through): x **26..645**, y **25..746** → stroke widths: left **26**, top 25, right 25, bottom 25.
- Top-left tab (pink, merged with stroke): window cut-out x 26..**196**, y 25..**122** → tab is 196 × 122 from the outer corner (170 × 97 inside the window). **All tab corners square** at 1440.
- Bottom-right tab: x **447**..645, y **649**..746 → 223 × 122 from the outer corner (198 × 97 inside the window). Square corners.
- Window radii: top-left square (tab), **top-right r 24**, bottom-right square (tab), **bottom-left r 24**.
- Label padding: TL label is at frame 40/40; tab ends 196/122, so text (≈116 × 42) has **40px** on all sides measured from the outer frame edge. BR label: 40 right (670 − 630), 40 above (689 − 649), 40 below (771 − 731).

---

## 3. 01 Hero: 1024 (`9602:8160`), frame 1024 × 768

Left column x 20..502 (width 482).
| Element | Text | Style | x / y / w / h |
|---|---|---|---|
| Kicker | `Issue 14 · November 2026` | Label, Ink | 20 / 140 / 215 / 21 |
| Title | `Out` / `loud` | Display 104/92, Ink | **16** / 176 / 201 / 184 (optical −4) |
| Link | `Read the issue →` + 4px Ink underline, gap 12 | Title L 26/29 | 20 / 408 / 200 / 45 |
| Table label | `In this issue` | Label, Muted | 20 / 536 / 116 / 21 |
| Rule 1 | n/a | Ink 1px | 20 / 573 / 482 / 1 |
| Row 1 | `01` 20/591/18/21 · `Karaoke on a Tuesday` 104/589/176/26 · `12 min` 448/591/54/21 | | |
| Rule 2 | n/a | | 20 / 631 / 482 / 1 |
| Row 2 | `02` 20/649 · `Bread for twelve` 104/647/132/26 · `9 min` 457/649/45/21 | | |
| Rule 3 | n/a | | 20 / 689 / 482 / 1 |
| Row 3 | `03` 20/707 · `The choir that can’t sing` 104/705/192/26 · `14 min` 448/707/54/21 | | |
| Rule 4 | n/a | | 20 / 747 / 482 / 1 (block ends 768, 20 below) |

Same row anatomy (pitch 58). Title column at **x 104** (84 from left). Times right-aligned to x 502.

Video · half: **522 / 84 / 502 × 684**, photo cover.
- Frame · pink: 20 / 20, **462 × 644** (20 inset on all 4 sides). `frame-pink-1024.svg`.
  - Window x **24..438**, y **24..620** → stroke **24** on all sides.
  - TL tab: x 0..**180**, y 0..**106** (156 × 82 inside window). The tab's **inner bottom-right corner is rounded r 24** (convex tab corner).
  - BR tab: x **255**..462, y **538**..644 (183 × 82 inside window). Its **inner top-left corner is rounded r 24**.
  - Window corners: TR r 24, BL r 24, TL/BR occupied by tabs.
  - The tab-to-window joins (where the tab meets the stroke) are square/sharp (no concave fillet).
- Label TL `Issue 14` / `November 2026`: media 52 / 52, frame **32 / 32** → 32 padding to tab edges (180 − 148 = 32, 106 − 74 = 32).
- Label BR `Out loud` / `Read the issue ↓`, right-aligned: right edge media x 450 (frame 430, 32 from right), top media 590 (frame 570; 32 below tab top 538; bottom 612, 32 above 644).
- G · sliced: media **148 / 163**, **206.163 × 357.602**.

---

## 4. 01 Hero: 768 (`9604:7800`), frame 768 × 1024 (stacked)

Header 72 (see §1): Logo 143 wide, Nav `Menu` + `Subscribe +` right-aligned.

| Element | Text | Style | x / y / w / h | Align |
|---|---|---|---|---|
| Kicker | `Issue 14 · November 2026` | Label, Ink | 277 / 120 / 215 / 21 | centered (center x 384.5) |
| Title | `Out` / `loud` | Display 88/80, Ink | 299 / 152 / 170 / 160 | `text-align:center`, center x 384 |
| Link | `Read the issue →` + 4px underline, gap 12 | Title L 24/27 | 292 / 352 / 185 / 43 | centered |
| Video · half | n/a | photo cover | **0 / 443 / 768 × 581** (full bleed, to the bottom of the block) | n/a |

No "In this issue" table at 768 or 390.

Inside Video (768 × 581):
- Frame · pink: 20 / 20, **728 × 541** (20 on all sides). `frame-pink-768.svg`.
  - Window x 24..704, y 24..517 → stroke **24**.
  - TL tab 0..180 × 0..106 (156 × 82 inside window), inner BR corner **r 24**.
  - BR tab x **521**..728, y **435**..541 (183 × 82 inside window), inner TL corner **r 24**.
  - Window TR r 24, BL r 24.
- Label TL: media 52 / 52 (frame 32 / 32).
- Label BR (right-aligned): right edge media 716 (frame 696 → 32), top media 487 (frame 467 → 32 below tab top 435).
- G · sliced: media **299 / 143**, **170.534 × 295.8**.

## 5. 01 Hero: 390 (`9605:7820`), frame 390 × 844

Header 64: Logo 135 wide, only `Menu` at x 312 (right inset 20).

| Element | Text | Style | x / y / w / h | Align |
|---|---|---|---|---|
| Kicker | `Issue 14 · November 2026` | Label | 88 / 104 / 215 / 21 | centered (center 195.5) |
| Title | `Out` / `loud` | Display 64/56 | 133 / 136 / 124 / 112 | center (center 195) |
| Link | `Read the issue →` + 4px underline, gap 12 | Title L 22/25 | 111 / 280 / 169 / 41 | centered |
| Video · half | n/a | photo cover | **0 / 361 / 390 × 483** | full bleed |

Inside Video (390 × 483):
- Frame · pink: **16 / 16, 358 × 451** (16 on all sides). `frame-pink-390.svg`.
  - Window x 16..342, y 16..435 → stroke **16**.
  - TL tab 0..164 × 0..90 (148 × 74 inside window), inner BR corner **r 16**.
  - BR tab x **167**..358, y **361**..451 (175 × 74 inside window), inner TL corner **r 16**.
  - Window TR r 16, BL r 16.
- Label TL: media 40 / 40 (frame **24 / 24** → 24 padding all round in the tab).
- Label BR right-aligned: right edge media 350 (frame 334, 24 from right), top media 401 (frame 385, 24 below tab top 361).
- G · sliced: media **135 / 137**, **120.78 × 209.501**.

### Pink frame summary
| BP | Frame offset in media | Frame size | Stroke | TL tab (from outer corner) | BR tab (from outer corner) | Tab inner corner radius | Window radii TR/BL | Label padding |
|---|---|---|---|---|---|---|---|---|
| 1440 | 20 / 20 (bottom 25) | 670 × 771 | L26 T25 R25 B25 | 196 × 122 | 223 × 122 | **0 (square)** | 24 | 40 |
| 1024 | 20 all | 462 × 644 | 24 | 180 × 106 | 207 × 106 | 24 | 24 | 32 |
| 768 | 20 all | 728 × 541 | 24 | 180 × 106 | 207 × 106 | 24 | 24 | 32 |
| 390 | 16 all | 358 × 451 | 16 | 164 × 90 | 191 × 90 | 16 | 16 | 24 |
| Menu 768 | 20 all | 728 × 912 | 24 | 180 × 106 | 216 × 106 | 24 | 24 | 32 |
| Menu 390 | 16 all | 358 × 748 | 16 | 164 × 90 | 200 × 90 | 16 | 16 | 24 |

Tab size = padding + text block + padding (text: 2 lines × 21 = 42 high). The frame is shipped as one SVG path per breakpoint. To build it in CSS instead: a pink box with the window as an inner rounded rect (TR/BL radius) and two pink tab rects with one rounded corner each. The SVGs are the exact reference.

---

## 6. G · sliced (letter G, white, made of 3 horizontal slices)

One SVG path, fill `white` (Paper), no stroke. It is a geometric "G" glyph repeated and clipped into 3 horizontal bands (a cut and stacked "echo" of the top arc). Geometry is **identical across breakpoints, uniformly scaled** (1024 = ×0.8316, 768 = ×0.6879, 390 = ×0.4872 of 1440).

Slice y-ranges at 1440 (box 247.903 × 430.001):
| Slice | y range | Height | x extent | Content |
|---|---|---|---|---|
| 1 (top) | 0 → 29.000 | 29.0 | 45.00 → 215.74 | top crown of the G (arc top), cut flat at y 29 |
| gap | 29 → 40.283 | 11.28 | | |
| 2 | 40.283 → 136.000 | 95.72 | 5.37 → 247.90 | G from its top down to the crossbar region, cut flat at y 136 (includes the terminal at right, x 197 to 248, y 123.5 to 135.7) |
| gap | 136 → 148.035 | 12.04 | | |
| 3 (full G) | 148.035 → 430.001 | 281.97 | 0 → 247.90 | the complete G glyph (bowl, spur, crossbar at y 280.1 to 320.4) |

So: one complete G at the bottom (≈282 tall), plus two copies of the G's top placed above it, each clipped. Slice 2's top starts 40.28 above slice 3's top, slice 1's top 40.28 above slice 2's. The gaps between bands are ≈11 to 12px.

Per breakpoint (all in the Video media box coords):
| BP | x / y | w × h | Slice 1 y | Slice 2 y | Slice 3 y | File |
|---|---|---|---|---|---|---|
| 1440 | 232 / 190 | 247.903 × 430.001 | 0–29.000 | 40.283–136.000 | 148.035–430.001 | g-sliced-1440.svg |
| 1024 | 148 / 163 | 206.163 × 357.602 | 0–24.117 | 33.502–113.103 | 123.111–357.602 | g-sliced-1024.svg |
| 768 | 299 / 143 | 170.534 × 295.800 | 0–19.949 | 27.711–93.555 | 101.834–295.800 | g-sliced-768.svg |
| 390 | 135 / 137 | 120.780 × 209.501 | 0–14.129 | 19.625–66.260 | 72.125–209.501 | g-sliced-390.svg |

The G is roughly centered in the media box (1440: G center x 356 vs box center 355). Render each SVG at its native width/height; do not stretch.

---

## 7. Menu · Open · 768 (`9615:7933`), frame 768 × 1024, bg Paper

Header (0/0/768/72, Tomato): Logo block as at 768 (Ink, 143 × 72, `Gutter 14` 20/22). Nav shows **`Close`** only: Title L 24/27, Paper, at **684 / 22**, right edge 748 (right inset 20). "Menu" and "Subscribe +" are gone.

Window: **0 / 72 / 768 × 952**, bg Paper (no photo). Inside the window (coords relative to the window):
| Element | Text | Style | x / y / w | Align |
|---|---|---|---|---|
| Frame · pink | n/a | `menu-frame-pink-768.svg` | 20 / 20, 728 × 912 | n/a |
| Label TL | `Issue 14` / `November 2026` | Label, Ink | 52 / 52 | left |
| Label BR | `Subscribe +` / `One issue a month` | Label, Ink | right edge 716, top 858 | right |
| Item 1 | `Stories` | H1 56/56, Ink | text box 20 / 301 / 728 | center |
| Sub 1 | `3 stories this issue` | Label, **Muted** | 20 / 365 / 728 | center |
| Item 2 | `Authors` | H1 | 20 / 434 / 728 | center |
| Sub 2 | `7 contributors` | Label, Muted | 20 / 498 / 728 | center |
| Item 3 | `Archive` | H1 | 20 / 567 / 728 | center |
| Sub 3 | `13 past issues` | Label, Muted | 20 / 631 / 728 | center |

Rhythm: H1 (56) → **8** → sub-label (21) → **48** → next H1. Pitch 133. Group spans 301..652, centered in the 952 window (center ≈ 476).
Pink frame (frame coords): window x 24..704, y 24..888, stroke 24; TL tab 180 × 106 with inner BR r 24; BR tab x **512**..728, y **806**..912 (192 × 82 inside window) with inner TL r 24; window TR/BL r 24. BR label: right 696 (32 from right), top 838 (32 below tab top 806), bottom 880 (32 above 912).

## 8. Menu · Open · 390 (`9614:8767`), frame 390 × 844

Header 0/0/390/64 Tomato; Logo 135 × 64; **`Close`** Title L 22/25 Paper at **311 / 19** (right edge 370).

Window: **0 / 64 / 390 × 780**, bg Paper.
| Element | Text | Style | x / y / w | Align |
|---|---|---|---|---|
| Frame · pink | n/a | `menu-frame-pink-390.svg` | 16 / 16, 358 × 748 | n/a |
| Label TL | `Issue 14` / `November 2026` | Label | 40 / 40 | left |
| Label BR | `Subscribe +` / `One issue a month` | Label | right edge 350, top 698 | right |
| Item 1 | `Stories` | H1 40/40 | 20 / 247 / 350 | center |
| Sub 1 | `3 stories this issue` | Label, Muted | 20 / 295 / 350 | center |
| Item 2 | `Authors` | H1 | 20 / 356 / 350 | center |
| Sub 2 | `7 contributors` | Label, Muted | 20 / 404 / 350 | center |
| Item 3 | `Archive` | H1 | 20 / 465 / 350 | center |
| Sub 3 | `13 past issues` | Label, Muted | 20 / 513 / 350 | center |

Rhythm: H1 (40) → **8** → sub (21) → **40** → next H1. Pitch 109. Group 247..534, centered in 780.
Pink frame: window 16..342 × 16..732, stroke 16; TL tab 164 × 90, inner BR r 16; BR tab x **158**..358, y **658**..748 (184 × 74 inside window), inner TL r 16; window TR/BL r 16. Labels 24 padding.

There are no 1440 or 1024 menu frames, because those breakpoints show the inline nav.

---

## 9. Preloader (`9650:7815` 1440, `9650:7824` 1024, `9650:7833` 768, `9650:7842` 390)

Full-viewport, bg Paper. **No tomato header bar**: only the Ink Logo block plus a right-aligned label. Bottom: a 64px progress band.

| Element | 1440 (1440×900) | 1024 (1024×768) | 768 (768×1024) | 390 (390×844) |
|---|---|---|---|---|
| Logo block (Ink, `Gutter 14` Title L Paper) | 0/0/250/84, pl40 pt26 | 0/0/167/84, pl20 pt27 | 0/0/143/72 (hug), pl20 pt22 | 0/0/135/64 (hug), pl20 pt19 |
| Label `Issue 14 · November 2026` (Label, Ink) | 1185 / 31 (right edge 1400) | 789 / 31 (right 1004) | 533 / 25 (right 748) | 155 / 21 (right 370) |
| Counter `64` (Display, Ink, left) | 40 / 668, 144/128 | 20 / 580, 104/92 | 20 / 848, 88/80 | 20 / 700, 64/56 |
| Gap counter line box → band | 40 | 32 | 32 | 24 |
| Band top y (h **64**, full width) | 836 | 704 | 960 | 780 |
| Track (Surface #F1F1EF) | 0 → 1440 | 0 → 1024 | 0 → 768 | 0 → 390 |
| Pink segment (#FFADE2) | 0 → **475** | 0 → **338** | 0 → **253** | 0 → **129** |
| Tomato segment (#FF5A36) | 475 → **922** (w 447) | 338 → **655** (w 317) | 253 → **492** (w 239) | 129 → **250** (w 121) |
| `Loading the issue` (Label, Ink) | 40 / band+21 (857) | 20 / 725 | 20 / 981 | 20 / 801 |

Ratios: pink = **33%** of width, pink + tomato = **64%** of width, which matches the counter "64". So the frame shows the state at 64%: the filled part is pink for the first third, then tomato. Label is vertically centered in the band (21 + 21 + 22). The label sits over the pink segment (Ink on Pink).
Label in top bar: vertically centered against the logo bar height (84 → 31; 72 → 25; 64 → 21).

---

## 10. Assets saved

`public/assets/hero/`
| File | Slot | Rendered size |
|---|---|---|
| `hero-photo.png` (1792 × 2400 PNG, 3:4, 8.7 MB) | Video · half fill at every breakpoint, `object-fit: cover`, centered | 1440: 710×816 · 1024: 502×684 · 768: 768×581 · 390: 390×483 |
| `frame-pink-1440.svg` | Pink frame over photo | 670 × 771 at media 20/20 |
| `frame-pink-1024.svg` | ″ | 462 × 644 at 20/20 |
| `frame-pink-768.svg` | ″ | 728 × 541 at 20/20 |
| `frame-pink-390.svg` | ″ | 358 × 451 at 16/16 |
| `menu-frame-pink-768.svg` | Menu window frame | 728 × 912 at window 20/20 |
| `menu-frame-pink-390.svg` | Menu window frame | 358 × 748 at window 16/16 |
| `g-sliced-1440.svg` | G over photo | 247.903 × 430.001 at media 232/190 |
| `g-sliced-1024.svg` | ″ | 206.163 × 357.602 at 148/163 |
| `g-sliced-768.svg` | ″ | 170.534 × 295.8 at 299/143 |
| `g-sliced-390.svg` | ″ | 120.78 × 209.501 at 135/137 |
| `gutter-hero.mp4` | **already present, not from this extraction** (likely the hero video) | n/a |

`public/assets/ui/`: empty. The arrows `→` (link) and `↓` (BR label) are **text glyphs** in the fonts, not icons.

---

## 11. Surprises / open questions

1. **1440 header bg is raw `#FF4800`**, not the Tomato token `#FF5A36` used at 1024/768/390 and in the preloader band. It is probably a stray override, so confirm before you match it.
2. **1440 pink frame is an older geometry**: square tab corners, a 26px left stroke (25 elsewhere), and a 25px bottom offset (frame 670 × 771 in an 816 box). 1024/768/390/menu all use rounded inner tab corners (r 24/16), equal strokes and equal outer offsets. You may want to normalise 1440 to: frame 670 × 776, stroke 24, rounded tab corners, padding 40.
3. Node `9648:7812` ("Video source · 01 Hero") **was not found** in the file (deleted or wrong ID). The hero photo was taken from the image fill of `Video · half`, which is the same 1792 × 2400 file at every breakpoint.
4. There is no Riso Blue and no Line color in these blocks. The table rules are **Ink**, not Line.
5. The Figma MCP plan rate limit hit mid-run, so the metadata for the menu frames was not fetched. Their positions above come from design context, which is complete.
