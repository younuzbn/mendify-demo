# Gutter — 07 Archive + 08 Footer (spec from Figma)

File `WINXFW2nTM7zYwd5dGgm1T`. All numbers in px, frame-local (x/y from the section's top-left unless stated as card-/panel-local).
Tokens: Paper #FFF · Ink #111 · Muted #6B6B6B · Surface #F1F1EF · Line #DCDCDA · Tomato #FF5A36 · Pink #FFADE2 · Riso Blue #3255FF.

## Type styles used

| Style | Family / weight | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|---|
| Label | Red Hat Mono 500, UPPERCASE, tracking 0.56px (4%) | 14/21 | 14/21 | 14/21 | 14/21 |
| H2 | Schibsted Grotesk 500, tracking -3% | 60/62 (-1.8) | 48/49 (-1.44) | 40/41 (-1.2) | 32/33 (-0.96) |
| Title L | Schibsted Grotesk 500, tracking -1% | 28/31 (-0.28) | 26/29 (-0.26) | 24/27 (-0.24) | 22/25 (-0.22) |
| Display (footer tile 1440 only) | Schibsted Grotesk 600, tracking -6% | 144/128 (-8.64) | — | — | — |
| H1 (footer tile 1024/768/390) | Schibsted Grotesk 600, tracking -5% | — | 64/64 (-3.2) | 56/56 (-2.8) | 40/40 (-2) |

---

# 07 Archive

Node ids: 1440 `9498:7399` · 1024 `9602:8449` · 768 `9604:8071` · 390 `9605:8089`

## Block

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Frame size | 1440×900 | 1024×768 | 768×805 | 390×687 |
| Background | Surface #F1F1EF | same | same | same |
| Side padding | 40 | 20 | 20 | 20 |
| Top pad (to Label) | 128 | 112 | 96 | 80 |
| Bottom pad (card bottom → frame bottom) | 128 (772→900) | 112 (656→768) | 96 (709→805) | 80 (607→687) |
| Header alignment | left label/H2, link right-aligned | same as 1440 | **centered** column | **centered** column |

## Header

| Element | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Label "ARCHIVE" (Label, **Ink**) | x40 y128, 63×21 | x20 y112 | text-align center, box x20 w728, y96 | center, box x20 w350, y80 |
| H2 "Past issues" (Ink) | x40 y173, 299×62 | x20 y157, 239×49 | center, box x20 w728 h41, y137 | center, box x20 w350 h33, y117 |
| Label→H2 gap | 24 (128+21→173) | 24 | 20 | 16 |
| Link "All 13 issues →" | x1217 y188, 183×47 (right edge 1400) — bottom aligned with H2 bottom (235) | x834 y161, 170×45 (right edge 1004; bottom 206 = H2 bottom) | centered: x306 y194, 157×43 | centered: x123 y166, 144×41 |
| H2→link gap (stacked) | — | — | 16 (178→194) | 16 (150→166) |

Link component (`Link`, instance of 9599:…): vertical flex, gap 12. Text = Title L, Ink, nowrap. Underline below text: Ink, height **4px**, width 100% of text. Height = line-height + 12 + 4 (31+16=47 / 29+16=45 / 27+16=43 / 25+16=41).

Header → cards gap: 1440 64 (235→299) · 1024 56 (206→262) · 768 48 (237→285) · 390 40 (207→247).

## Cards row (horizontal rail; gap 20 at every breakpoint)

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Card size | 670×473 | 482×394 | 600×424 | 300×360 |
| Card y | 299 | 262 | 285 | 247 |
| Card 1 x (Nº 13) | 40 | 20 | 20 | 20 |
| Card 2 x (Nº 12) | 730 | 522 | 640 | 340 |
| Card 3 x (Nº 11) | 1420 | 1024 | 1260 | 660 |
| Past screen edge | Card 3: only 20px visible (1420–1440) | Card 3 entirely off-screen (starts exactly at 1024); cards 1–2 fill 20…1004 | Card 2 partly (128px visible, 640–768); card 3 fully off | Card 2 partly (50px visible, 340–390); card 3 fully off |

Card: fill Paper #FFF, radius 16, overflow clip, inner padding 16 (all content starts at x16 / y16; panels end 16 from bottom: 72+385+16=473, 72+306+16=394, 72+336+16=424, 72+272+16=360).
Two panels side by side, 8px gutter between them (letter panel x16, cover x16+w+8).

### Title row (card-local)

| Element | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| "Nº 13" / "Nº 12" / "Nº 11" (Title L, Ink) | x16 y16 | x16 y16 | x16 y16 | x16 y16 |
| Title "Second hand" / "Night shift" / "Weather" (Title L, Ink) | x339 y16 (aligned with cover panel), nowrap | x245 y16, nowrap | x304 y16, box w280 | x154 y16, box w130 (wraps: "Second hand" → 2 lines, h50) |
| Date (Label, **Muted**) "October 2026" / "September 2026" / "August 2026" | **right-aligned** to x654 (card right − 16), y23 (baseline-ish with title): x547 / 529 / 556 | under Nº: x16 y49 | under Nº: x16 y47 | **not present** |
| Panels top | y72 | y72 | y72 | y72 |

Measured widths (1440): Nº 13 66×31, Nº 11 60×31; titles 171 / 132 / 110 wide; dates 107 / 125 / 98 wide.

### Letter panel (left)

Panel = fill Surface #F1F1EF, radius 12, no stroke. **The exported SVG includes the panel rect itself** (`<rect rx="12" fill="#F1F1EF">`) + the Ink #111 sliced letter — so render the SVG at its native width/height as the whole panel.

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Panel size / pos (card-local) | 315×385 @ 16,72 | 221×306 @ 16,72 | 280×336 @ 16,72 | 130×272 @ 16,72 |

Sliced letter bounding box (panel-local):

| Letter | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| S (card 13) | x79 y40, 157.45×306 | x63 y61, 94.47×183.6 | x88 y67, 103.73×201.6 | x23 y54, 83.97×163.2 |
| N (card 12) | x71 y40, 172.08×306 | x59 y61, 103.25×183.6 | x83 y67, 113.37×201.6 | x20 y55, 91×161.82 |
| W (card 11) | x25 y40, 265.56×306 | x33 y64, 154.70×178.26 | x53 y67, 174.95×201.6 | x20 y84, 91×104.86 |

Slice construction at 1440 (each letter = full glyph + 2 horizontal strips cut from the same glyph shifted up):
- Main glyph: y146, h200 (bottom 346).
- Strip 2: y69, h68 (gap 9 above main).
- Strip 1: y40, h20 (gap 9 above strip 2).
- S strips are horizontally offset (strip2 x88.9 w146.4; strip1 x102.8 w114.9) — the cut follows the S's curves; N / W strips share the glyph x.
- 1024 (scale 0.6): main y124.6 h120, strip2 ≈y78.4 h40.8, strip1 y61 h12. 768: main ≈y136.8 h131.8, strip2 ≈y86 h44.8, strip1 y67 h13.2. 390: main ≈y111 h106, strip2 ≈y70 h36, strip1 ≈y55 h10.6 (N). Don't rebuild — use the SVGs.

### Cover panel (right)

Fill **Line #DCDCDA**, radius 12, overflow clip. Two "shifted bands" (no radius), both the panel's width, one pushed right, one pushed left (they get clipped):

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Panel size / pos (card-local) | 315×385 @ 339,72 | 221×306 @ 245,72 | 280×336 @ 304,72 | 130×272 @ 154,72 |
| Band A — Ink #111 | x24 y262, 315×57 | x16 y208, 221×37 | x16 y228, 280×40 | x12 y185, 130×33 |
| Band B — accent | x-16 y309, 315×38 | x-12 y245, 221×24 | x-12 y269, 280×27 | x-10 y218, 130×22 |
| Band B bottom → panel bottom | 38 | 37 | 40 | 32 |
| Photo placeholder | 142×142 @ x87 y122, `mix-blend-mode: multiply`, object-fit cover | **none** | **none** | **none** |

Band A bottom = Band B top (they touch, at 1440 there's a 10px overlap: A 262–319, B 309–347 → B sits on top of A). 1024: A 208–245, B 245–269 (touch). 768: A 228–268, B 269–296 (1px gap). 390: A 185–218, B 218–240 (touch).
Band B accent per card: Nº 13 **Tomato #FF5A36** · Nº 12 **Riso Blue #3255FF** · Nº 11 **Pink #FFADE2**. Layer order: Band A, Band B, placeholder (placeholder on top, multiply).

---

# 08 Footer

Node ids: 1440 `9506:7567` · 1024 `9602:8503` · 768 `9604:8125` · 390 `9605:8140`

All text = Label style (Red Hat Mono 500 14/21, uppercase, +0.56). Captions in **Muted**, everything else **Ink**.

## Block

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Frame | 1440×900 | 1024×768 | 768×607 | 390×772 |
| Background | Paper #FFF | same | same | same |
| Side padding | 40 | 20 | 20 | 20 |
| Top pad | 40 | 32 | 32 | 24 |
| Bottom pad (tiles → frame bottom) | 40 (860→900) | 24 (744→768) | 32 (575→607) | 24 (748→772) |
| Grid | 6 cols × 210, gap 20 (x 40/270/500/730/960/1190) | 3 groups at x20 / 355 / 689 | 2-col groups (x20, 207, 394) | 2 cols x20 / 205 (w165, gap 20) |

## Groups (caption + contents)

### 1440 (caption and contents sit in separate columns, same top y40)
| Group | Caption (Muted) | Contents (Ink) |
|---|---|---|
| Menu | "MENU" x40 y40 | x270: "Stories" y40, "Topics" y61, "Latest" y82, "Archive" y103, "About" y124 (21px rows, no gap) |
| Newsletter | "NEWSLETTER" x500 y40 | x730 y40, w210: "One issue a month. Nothing else." (wraps to 2 lines, h42); email field x730 y106 w210 h67 |
| Contact | "CONTACT" x960 y40 | x1190 w210: "hello@gutter.mag" y40, "Write for us" y61, "Advertise" y82 |

### 1024 (caption stacked over contents; caption→content 12px: 32+21→65)
| Group | Caption | Contents |
|---|---|---|
| Menu | x20 y32 | x20: Stories 65, Topics 86, Latest 107, Archive 128, About 149 |
| Newsletter | x355 y32 | text x355 y65 w231 (2 lines, h42); field x355 y131 w231 h67 |
| Contact | x689 y32 | x689 w231: hello@ 65, Write for us 86, Advertise 107 |

### 768 (note column order: Menu, **Contact**, Newsletter)
| Group | Caption | Contents |
|---|---|---|
| Menu | x20 y32 | x20: 65 / 86 / 107 / 128 / 149 |
| Contact | x207 y32 | x207 w167: 65 / 86 / 107 |
| Newsletter | x394 y32 | text x394 y65 w354 (1 line); field x394 y110 w354 h67 |

### 390
| Group | Caption | Contents |
|---|---|---|
| Menu | x20 y24 | x20: 57 / 78 / 99 / 120 / 141 |
| Contact | x205 y24 | x205 w165: 57 / 78 / 99 |
| Newsletter (full width, below) | x20 y202 | text x20 y235 w350 (1 line); field x20 y280 w350 h67 |

## Email field (component "Field · email", h67, width per breakpoint: 210 / 231 / 354 / 350)
- "YOUR EMAIL" — Label, **Muted**, x0 y0 (placeholder text).
- Underline — Ink #111, **1px**, full field width, y29.
- "SUBSCRIBE →" — Label, Ink, x0 y46.
- Gap text→field: 1440 24 (40+42→106); 1024 24 (65+42→131); 768 24 (65+21→110); 390 24 (235+21→280).

## Bottom row

| Element | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| "Gutter®" / "2026 All rights reserved." (Muted, 2 lines) | x40 y560, 224×42 | x20 y486 | x20 y273 | x20 y427, box w165 → wraps to 3 lines (h63) |
| "Privacy policy →" (Ink) | x500 y560 | x355 y486 | x394 y273 | x205 y427, w165 |
| Socials "Instagram  Threads  RSS" (Ink) | row x960 y560, flex gap 24: Instagram x0 (w81), Threads x105 (w63), RSS x192 (w27) | **stacked** 3 lines at x689 y486 (h63) | one line x20 y339 (3 spaces between words, text node w224) | x20 y514 w165, wraps to 2 lines (h42) |
| "Back to top ↑" (Ink) | x1284 y560 (right edge 1400) | x888 y486 (right edge 1004) | x632 y339 (right edge 748) | x205 y514, w165 |

Vertical: 1440 bottom row 560 → tiles 650 (gap 90 from row top; 48 below 2-line copyright). 1024: 486 → 597 (48 below 3-line socials, 549). 768: copyright row 273, socials row 339 (24 below copyright 315), tiles 408 (48 below). 390: 427 row, 514 row (24 below 490), tiles 583 (48 below 556 socials).
Big empty space between groups and bottom row is intentional (1440: 173→560; 1024: 198→486).

## Social tiles row

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Count | 6 | 6 | 4 | 2 |
| Size | 210×210 | 147×147 | 167×167 | 165×165 |
| y | 650 | 597 | 408 | 583 |
| x positions | 40, 270, 500, 730, 960, 1190 | 20, 187, 355, 522, 689, 857 (gaps 20/21 alternating) | 20, 207, 394, 581 | 20, 205 |
| Tile 2 = issue tile | x270 | x187 | x207 | x205 |

Photo tiles: fill Surface #F1F1EF, no radius, overflow clip. Placeholder icon (`/assets/ui/placeholder-photo.png`, multiply): 1440 = 94×94 at 58,58 (centered); 1024/768/390 = "Photo" component, 96×96 centered (left/top 50% translate −50%).

Pink issue tile "14": fill Pink #FFADE2, no radius, clip.
- 1440: "14" Display (Schibsted 600, 144/128, -8.64) Ink, x8 y-3 (box 135×128, top bleeds 3px above tile). Tag: Ink #111 bg, padding 4/8, x12 y169, 114×29, text "@GUTTER.MAG" Label in **Paper** #FFF (x8 y4, 98×21). Tag bottom = 198 → 12 from tile bottom.
- 1024: "14" H1 64/64 -3.2, x12 y12 (61×64). **No tag.**
- 768: "14" H1 56/56 -2.8, x12 y12 (53×56). **No tag.**
- 390: "14" H1 40/40 -2, x12 y12 (38×40). **No tag.**

---

## Assets

| File | Slot | Native size |
|---|---|---|
| `/public/assets/archive/archive-letter-s-1440.svg` | Card Nº 13 letter panel (incl. panel bg rx12) | 315×385 |
| `/public/assets/archive/archive-letter-n-1440.svg` | Card Nº 12 letter panel | 315×385 |
| `/public/assets/archive/archive-letter-w-1440.svg` | Card Nº 11 letter panel | 315×385 |
| `archive-letter-{s,n,w}-1024.svg` | same slots @1024 | 221×306 |
| `archive-letter-{s,n,w}-768.svg` | same slots @768 | 280×336 |
| `archive-letter-{s,n,w}-390.svg` | same slots @390 | 130×272 |
| `/public/assets/ui/placeholder-photo.png` (already present, byte-identical to Figma's) | Archive cover icon 142×142 (1440 only); footer photo tiles 94 (1440) / 96 (others) | 612×612 PNG |

Geometry differs per breakpoint (not a uniform scale — e.g. 390 W is 91×104.9 and much smaller relative to the panel), so use the per-breakpoint SVG. SVGs are `preserveAspectRatio="none"`; keep root width/height.

## Screenshots (`/claude/figma/`)
- `archive-1440.png` (1024×640 render from design context), `footer-1440.png` (1440×900), `footer-1024.png` (1024×768).
- archive-1024/768/390 and footer-768/390 **not saved** — Figma MCP seat rate limit hit; re-run `get_screenshot` later for nodes 9602:8449, 9604:8071, 9605:8089, 9604:8125, 9605:8140.
