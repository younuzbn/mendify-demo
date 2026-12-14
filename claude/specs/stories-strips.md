# Spec — 02 Stories · 03 Strip · issue · 06 Strip · next issue

Source: Figma `WINXFW2nTM7zYwd5dGgm1T`. All coordinates are px, relative to the block's top-left (0,0).
Nodes: Stories 9520:7564 / 9602:8206 / 9604:7830 / 9605:7849 · Strip issue 9599:7885 / 9602:8245 / 9604:7867 / 9605:7885 · Strip next 9599:7887 / 9602:8447 / 9604:8069 / 9605:8087.

Reference renders (1:1): `claude/figma/stories-1440.png`, `stories-1024.png`, `stories-768.png`, `stories-390.png`.

---

## 0. Shared tokens

### Colors
| Token | Hex | Used for |
|---|---|---|
| Paper | #FFFFFF | Stories bg; text on Riso Blue tag |
| Ink | #111111 | all main text, rules, divider, "+" glyph, text on Tomato tag, strip text |
| Muted | #6B6B6B | editor byline, captions (credits), reading time ("9 min", "14 min") |
| Surface | #F1F1EF | photo placeholder fill |
| Tomato | #FF5A36 | tags Places/Food; 06 strip fill |
| Pink | #FFADE2 | 03 strip fill |
| Riso Blue | #3255FF | tag Music |
| Line #DCDCDA | — | **not used** in these blocks (all rules are Ink) |

### Text styles (letter-spacing in Figma is %; px value given)
| Style | Family / weight | 1440 | 1024 | 768 | 390 | Tracking | Case |
|---|---|---|---|---|---|---|---|
| Label | Red Hat Mono 500 | 14/21 | 14/21 | 14/21 | 14/21 | 4% = 0.56px | UPPERCASE (text-transform) |
| H2 | Schibsted Grotesk 500 | 60/62 | 48/49 | 40/41 | 32/33 | −3% (−1.8 / −1.44 / −1.2 / −0.96px) | as typed |
| H3 | Schibsted Grotesk 500 | 44/45 | 36/37 | 32/33 | 28/29 | −2% (−0.88 / −0.72 / −0.64 / −0.56px) | as typed |
| Title L | Schibsted Grotesk 500 | 28/31 | 26/29 | 24/27 | 22/25 | −1% (−0.28 / −0.26 / −0.24 / −0.22px) | as typed |
| Body M | Schibsted Grotesk 400 | 17/26 | 17/26 | 16/24 | 16/24 | 0 | as typed |
| Body S | Schibsted Grotesk 400 | 14/21 | 14/21 | 14/21 | 14/21 | 0 | as typed |

Text in Figma is typed in sentence case; Label nodes render uppercase via text-transform (e.g. typed "Issue 14" → "ISSUE 14"). Keep source strings as below and apply `text-transform: uppercase` to Label.

### Tag (component, same at all breakpoints)
- Auto-layout: padding 2px top/bottom, 8px left/right; radius 2px; text = Label style (Red Hat Mono 500 14/21, 0.56px, uppercase, nowrap).
- Height 25px (21 + 2 + 2). Widths as rendered: PLACES 70, FOOD 52, MUSIC 61.
- Variants: **Places** fill Tomato, text Ink · **Food** fill Tomato, text Ink · **Music** fill Riso Blue, text Paper.

### Photo placeholder
- Frame: fill Surface #F1F1EF, `overflow: hidden` (clip content).
- Child "Placeholder · photo": raster `public/assets/ui/placeholder-photo.png` (612×612 PNG; grey photo-stack icon on a near-white square), `object-fit: cover`, `mix-blend-mode: multiply`, centred in the frame. The PNG's own off-white background multiplies to a slightly darker square on Surface — that visible square IS the "icon box".
- Icon box size per slot (see per-breakpoint tables): 160 / 48 / 96 — it is **not** always 96.

### "+" glyph (feature story, 1440 and 1024 only)
Two Ink rectangles, no radius: horizontal 24×2, vertical 2×24, crossing at centre → 24×24 box. Bars are centred: h-bar at box y+11, v-bar at box x+11.

### Rules / divider
- Horizontal rules: 1px Ink, full content width.
- Vertical divider (rows 02–03, 1440/1024/768 only): 1px Ink, from top of the rule above row 02 down to top of the rule under row 03 (it touches both rules).

### Block vertical padding (top of block → "Issue 14"; bottom rule bottom → block end)
1440: 128 · 1024: 112 · 768: 96 · 390: 80. Side margins: 1440 40, others 20.

---

## 1. 02 Stories — 1440 (block 1440 × 1512, bg Paper)

Grid: 12 cols, margin 40, gutter 20, col 95. Col starts: 1:40 2:155 3:270 4:385 5:500 6:615 7:730 8:845 9:960 10:1075 11:1190 12:1305 (col end = start+95).

### Header
| Element | Text | Style / color | x | y | w | h | Align / notes |
|---|---|---|---|---|---|---|---|
| Label | `Issue 14` | Label · Ink | 40 | 128 | 72 | 21 | left, nowrap |
| H2 | `Stories` | H2 60/62 · Ink | 40 | 173 | 188 | 62 | left, nowrap |
| Editor quote | `“Most of the good things this month happened out loud.”` (curly quotes) | Title L 28/31 · Ink | 40 | 255 | 785 (cols 1–7) | 31 | left, 1 line |
| Editor byline | `Jonas Wirth, editor` | Body S · Muted | 40 | 298 | 124 | 21 | left, nowrap |
| Stats | `3 stories · 35 min · 7 contributors · 86 photos` | Label · Ink (uppercase) | 979 | 298 | 421 | 21 | right edge = 1400; same baseline row as byline; nowrap |
| Rule | — | 1px Ink | 40 | 383 | 1360 | 1 | |

Gaps: label→H2 24, H2→quote 20, quote→byline 12, byline bottom (319)→rule 64.

### Feature story 01 (rule 383 → rule 903)
| Element | Text | Style / color | x | y | w | h | Grid / notes |
|---|---|---|---|---|---|---|---|
| Meta label | `01 · 12 min` | Label · Ink | 40 | 423 | 98 | 21 | col 1; nowrap |
| Tag | `Places` | Tag Tomato/Ink | 150 | 421 | 70 | 25 | 12px after label; tag top = label top − 2 (tag text aligns with label text) |
| Title | `Karaoke on` ⏎ `a Tuesday` (hard line break) | H2 60/62 · Ink | 40 | 468 | 555 | 124 | cols 1–5 |
| Dek | `De Kroon in Rotterdam opens for karaoke one night a week. Most of the regulars came once for a birthday and never stopped.` | Body M 17/26 · Ink | 40 | 612 | 440 | 78 | cols 1–4; renders 3 lines: "…one night a / week. Most of the regulars came once for a birthday / and never stopped." |
| "+" | — | Ink 24×24 | 40 | 794 | 24 | 24 | h-bar (40,805) 24×2; v-bar (51,794) 2×24 |
| Credit | `Words by Mara Lindqvist · Photos by Tomás Ibarra` | Body S · Muted | 40 | 842 | 324 | 21 | nowrap; bottom 863 = photo bottom |
| Photo | — | Surface | 615 | 423 | 785 | 440 | cols 6–12; top = meta label top |
| ↳ icon box | placeholder-photo.png | multiply | +313 | +140 | 160 | 160 | centred (x rounded from 312.5) |
| Rule | — | 1px Ink | 40 | 903 | 1360 | 1 | |

Gaps: rule→content 40 (383→423), meta→title 24, title→dek 20, "+" bottom→credit 24, photo bottom→rule 40.

### Rows 02 / 03 (each 240 tall rule-to-rule: 903→1143→1383)
Column structure: **[thumb col 1] [number+time right-aligned to col 2 end = 250] | divider at 365 (= col 3 end) | [title + tag cols 4–7, x 385, w 440] [cols 8 empty] [dek + credit cols 9–12, x 960, w 440]**.

Row 02 (top rule y 903; content top 935 = rule + 32):
| Element | Text | Style / color | x | y | w | h | Notes |
|---|---|---|---|---|---|---|---|
| Thumb | — | Surface | 40 | 935 | 96 | 96 | |
| ↳ icon box | placeholder-photo.png | multiply | +24 | +24 | 48 | 48 | centred |
| Number | `02` | Title L 28/31 · Ink | 216 | 935 | 34 | 31 | right-aligned, right edge 250 |
| Time | `9 min` | Title L 28/31 · Muted | 179 | 966 | 71 | 31 | right-aligned, right edge 250 |
| Title | `Bread for twelve` | H3 44/45 · Ink | 385 | 935 | 440 | 45 | 1 line |
| Tag | `Food` | Tag Tomato/Ink | 385 | 1084 | 52 | 25 | bottom 1109 |
| Dek | `Daniel Osei bakes every Sunday at six and leaves the loaves on the stairs of his building in Leeds. Twelve flats, twelve bags, no names on them.` | Body M 17/26 · Ink | 960 | 935 | 440 | 78 | 3 lines: "…six and leaves the / loaves on the stairs of his building in Leeds. Twelve / flats, twelve bags, no names on them." |
| Credit | `Words and photos by Daniel Osei` | Body S · Muted | 960 | 1090 | 440 | 21 | bottom 1111 |
| Rule | — | 1px Ink | 40 | 1143 | 1360 | 1 | credit bottom→rule 32 |

Row 03 (top rule 1143; content 1175): identical structure, +240 on y.
| Element | Text | x | y | w | h | Notes |
|---|---|---|---|---|---|---|
| Thumb (+icon 48 @24,24) | — | 40 | 1175 | 96 | 96 | |
| Number | `03` | 216 | 1175 | 34 | 31 | right edge 250 |
| Time | `14 min` (Muted) | 169 | 1206 | 81 | 31 | right edge 250 |
| Title | `The choir that can’t sing` (curly ’) | 385 | 1175 | 440 | 90 | 2 lines: "The choir that can’t / sing" |
| Tag | `Music` Riso Blue/Paper | 385 | 1324 | 61 | 25 | |
| Dek | `Ines Carvalho joined a Lisbon choir for adults who were told at school to just move their lips. Nobody auditions. Rehearsal starts with tea.` | 960 | 1175 | 440 | 78 | 3 lines: "…adults who were / told at school to just move their lips. Nobody auditions. / Rehearsal starts with tea." |
| Credit | `Words by Ines Carvalho · Photos by Lea Brandt` | 960 | 1330 | 440 | 21 | |
| Rule | — | 40 | 1383 | 1360 | 1 | |

Vertical divider: x 365, y 903, 1×480 (903→1383).
Bottom: rule bottom 1384 → block end 1512 = 128.

Note: in rows the tag (bottom 1109/1349) and credit (bottom 1111/1351) are NOT bottom-aligned (2px off) at 1440; both sit "at the bottom" of the row. Recommend: row content box = rule+32 … next rule−32, credit pinned to bottom (32 above rule), tag top = credit top − 6.

---

## 2. 02 Stories — 1024 (block 1024 × 1376, bg Paper)

Grid: 12 cols, margin 20, gutter 20, col 63.667 (fractional). Col starts: 1:20 2:103.67 3:187.33 4:271 5:354.67 6:438.33 7:522 8:605.67 9:689.33 10:773 11:856.67 12:940.33.

### Header
| Element | Text | Style / color | x | y | w | h | Notes |
|---|---|---|---|---|---|---|---|
| Label | `Issue 14` | Label · Ink | 20 | 112 | 72 | 21 | |
| H2 | `Stories` | H2 48/49 · Ink | 20 | 157 | 151 | 49 | |
| Quote | `“Most of the good things this month happened out loud.”` | Title L 26/29 · Ink | 20 | 226 | 482 (cols 1–6) | 58 | 2 lines: "“Most of the good things this month / happened out loud.”" |
| Byline | `Jonas Wirth, editor` | Body S · Muted | 20 | 296 | 124 | 21 | |
| Stats | `3 stories · 35 min · 7 contributors · 86 photos` | Label · Ink | 583 | 296 | 421 | 21 | right edge 1004 |
| Rule | — | 1px Ink | 20 | 373 | 984 | 1 | |

Gaps: label→H2 24, H2→quote 20, quote→byline 12, byline bottom 317→rule 56.

### Feature 01 (rule 373 → 853)
| Element | Text | Style | x | y | w | h | Notes |
|---|---|---|---|---|---|---|---|
| Meta | `01 · 12 min` | Label · Ink | 20 | 413 | 98 | 21 | |
| Tag | `Places` | Tomato/Ink | 130 | 411 | 70 | 25 | |
| Title | `Karaoke on a Tuesday` (no hard break; wraps) | H2 48/49 · Ink | 20 | 458 | 398 (cols 1–5) | 98 | 2 lines "Karaoke on / a Tuesday" |
| Dek | (same text) | Body M 17/26 · Ink | 20 | 576 | 315 (cols 1–4) | 104 | 4 lines: "De Kroon in Rotterdam opens for / karaoke one night a week. Most of the / regulars came once for a birthday and / never stopped." |
| "+" | — | Ink | 20 | 744 | 24 | 24 | h-bar (20,755) 24×2; v-bar (31,744) 2×24 |
| Credit | `Words by Mara Lindqvist · Photos by Tomás Ibarra` | Body S · Muted | 20 | 792 | 398 | 21 | bottom 813 = photo bottom |
| Photo | — | Surface | 438 | 413 | 566 | 400 | cols 6–12 |
| ↳ icon box | png, multiply | | +235 | +152 | 96 | 96 | centred |
| Rule | — | | 20 | 853 | 984 | 1 | |

Gaps: rule→content 40, meta→title 24, title→dek 20, "+"→credit 24, photo→rule 40.

### Rows (rule-to-rule 205: 853→1058→1263)
Column structure: **[thumb 60 @ col 1] [number/time right-aligned to 167 = col 2 end] | divider 251 (col 3 end) | [title + tag cols 4–8, x 271] [dek + credit cols 9–12, x 689, w 315]**.

Row 02 (content top 885):
| Element | Text | Style | x | y | w | h | Notes |
|---|---|---|---|---|---|---|---|
| Thumb | — | Surface | 20 | 885 | 60 | 60 | clip |
| ↳ icon box | png | multiply | −18 | −18 | 96 | 96 | **96 box overflowing a 60 thumb, clipped** — only centre 60×60 of the icon shows (see render) |
| Number | `02` | Title L 26/29 · Ink | 136 | 885 | 31 | 29 | text-align right, right edge 167 |
| Time | `9 min` | Title L 26/29 · Muted | 101 | 914 | 66 | 29 | right edge 167 |
| Title | `Bread for twelve` | H3 36/37 · Ink | 271 | 885 | 398 (cols 4–8) | 37 | 1 line |
| Tag | `Food` | Tomato/Ink | 271 | 1001 | 52 | 25 | bottom 1026 |
| Dek | (as 1440) | Body M 17/26 · Ink | 689 | 885 | 315 | 104 | 4 lines: "…Sunday at six / and leaves the loaves on the stairs of / his building in Leeds. Twelve flats, / twelve bags, no names on them." |
| Credit | `Words and photos by Daniel Osei` | Body S · Muted | 689 | 1005 | 315 | 21 | bottom 1026 (= tag bottom) |
| Rule | — | | 20 | 1058 | 984 | 1 | 32 below |

Row 03 (content 1090): thumb (20,1090) 60×60 same clip; `03` x135 y1090 w32 h29 (right 167); `14 min` x92 y1119 w75 h29 (right 167); Title `The choir that can’t sing` x271 y1090 **w315** (cols 4–7, differs from row 02's 398) h74, 2 lines "The choir that can’t / sing"; Tag `Music` Blue/Paper x271 y1206 61×25; Dek x689 y1090 w315 h104, 4 lines "Ines Carvalho joined a Lisbon choir for / adults who were told at school to just / move their lips. Nobody auditions. / Rehearsal starts with tea."; Credit `Words by Ines Carvalho · Photos by Lea Brandt` x689 y1210 w315 h21; Rule y 1263.

Vertical divider: x 251, y 853, 1×410. Bottom: 1264→1376 = 112.

---

## 3. 02 Stories — 768 (block 768 × 1625, bg Paper)

Grid: 12 cols, margin 20, gutter 20, col 42.333. Col 4 start 207; col 3 end 187.

### Header — centred stack (all text-align center, box x 20 w 728, centre x 384)
| Element | Text | Style | y | h | Notes |
|---|---|---|---|---|---|
| Label | `Issue 14` | Label · Ink | 96 | 21 | |
| H2 | `Stories` | H2 40/41 · Ink | 137 | 41 | |
| Quote | `“Most of the good things this month happened out loud.”` | Title L 24/27 · Ink | 194 | 27 | 1 line |
| Byline | `Jonas Wirth, editor` | Body S · Muted | 233 | 21 | |
| Stats | `3 stories · 35 min · 7 contributors · 86 photos` | Label · Ink | 270 | 21 | 1 line, centred |
| Rule | — | 1px Ink, x 20 w 728 | 339 | 1 | |

Gaps: 20, 16, 12, 16; stats bottom 291→rule 48.

### Feature 01 (stacked; rule 339 → 1050)
| Element | Text | Style | x | y | w | h | Notes |
|---|---|---|---|---|---|---|---|
| Photo | — | Surface | 20 | 371 | 728 | 440 | full width, first |
| ↳ icon box | png multiply | | +316 | +172 | 96 | 96 | centred |
| Meta | `01 · 12 min` | Label | 20 | 835 | 98 | 21 | photo→meta 24 |
| Tag | `Places` | Tomato/Ink | 130 | 833 | 70 | 25 | |
| Title | `Karaoke on a Tuesday` | H2 40/41 · Ink | 20 | 876 | 728 | 41 | 1 line; meta→title 20 |
| Dek | (same) | Body M 16/24 · Ink | 20 | 933 | 541 (cols 1–9) | 48 | 2 lines: "…one night a week. Most of the / regulars came once for a birthday and never stopped." gap 16 |
| Credit | `Words by Mara Lindqvist · Photos by Tomás Ibarra` | Body S · Muted | 20 | 997 | 728 | 21 | gap 16 |
| Rule | — | | 20 | 1050 | 728 | 1 | credit→rule 32 |

No "+" glyph at 768. rule→photo 32.

### Rows (rule-to-rule 239: 1050→1289→1528)
Column structure: **[thumb 96 + number/time stacked under it, cols 1–3, left-aligned x 20] | divider 187 | [title / dek / credit / tag stacked, cols 4–12, x 207, w 541]**.

Row 02 (content 1082):
| Element | Text | Style | x | y | w | h |
|---|---|---|---|---|---|---|
| Thumb | — | Surface | 20 | 1082 | 96 | 96 |
| ↳ icon box | png multiply | | 0 | 0 | 96 | 96 (fills thumb) |
| Number | `02` | Title L 24/27 · Ink, left | 20 | 1190 | 29 | 27 |
| Time | `9 min` | Title L 24/27 · Muted, left | 20 | 1217 | 61 | 27 |
| Title | `Bread for twelve` | H3 32/33 · Ink | 207 | 1082 | 541 | 33 |
| Dek | (same) | Body M 16/24 · Ink | 207 | 1131 | 541 | 48 — 2 lines "…leaves the loaves on the stairs / of his building in Leeds. Twelve flats, twelve bags, no names on them." |
| Credit | `Words and photos by Daniel Osei` | Body S · Muted | 207 | 1195 | 541 | 21 |
| Tag | `Food` | Tomato/Ink | 207 | 1232 | 52 | 25 |
| Rule | — | | 20 | 1289 | 728 | 1 |

Gaps: thumb→number 12; title→dek 16; dek→credit 16; credit→tag 16; tag bottom 1257→rule 32. Note order change: tag is BELOW credit at 768/390.

Row 03 (content 1321): thumb (20,1321) 96; `03` (20,1429) 29×27; `14 min` (20,1456) 70×27; title `The choir that can’t sing` (207,1321) 541×33 1 line; dek (207,1370) 541×48 "…told at school to / just move their lips. Nobody auditions. Rehearsal starts with tea."; credit `Words by Ines Carvalho · Photos by Lea Brandt` (207,1434); tag Music (207,1471) 61×25; rule y 1528.

Vertical divider: x 187, y 1050, 1×478. Bottom: 1529→1625 = 96.

---

## 4. 02 Stories — 390 (block 390 × 1733, bg Paper)

Single column x 20, w 350. No vertical divider, no "+".

### Header — centred (box x 20 w 350, centre 195)
| Element | Text | Style | y | h | Notes |
|---|---|---|---|---|---|
| Label | `Issue 14` | Label · Ink | 80 | 21 | |
| H2 | `Stories` | H2 32/33 · Ink | 117 | 33 | gap 16 |
| Quote | `“Most of the good things this month happened out loud.”` | Title L 22/25 · Ink | 166 | 50 | 2 lines "“Most of the good things this / month happened out loud.”" gap 16 |
| Byline | `Jonas Wirth, editor` | Body S · Muted | 228 | 21 | gap 12 |
| Stats | `3 stories · 35 min · 7 contributors · 86 photos` | Label · Ink | 265 | 42 | 2 lines "3 STORIES · 35 MIN · 7 CONTRIBUTORS · / 86 PHOTOS" gap 16 |
| Rule | — | x 20 w 350 | 347 | 1 | stats bottom 307→rule 40 |

### Feature 01 (rule 347 → 870)
| Element | Text | Style | x | y | w | h |
|---|---|---|---|---|---|---|
| Photo | — | Surface | 20 | 379 | 350 | 240 |
| ↳ icon box | png multiply | | +127 | +72 | 96 | 96 |
| Meta | `01 · 12 min` | Label | 20 | 643 | 98 | 21 |
| Tag | `Places` | Tomato/Ink | 130 | 641 | 70 | 25 |
| Title | `Karaoke on a Tuesday` | H2 32/33 · Ink | 20 | 680 | 350 | 33 (1 line) |
| Dek | (same) | Body M 16/24 · Ink | 20 | 729 | 350 | 72 — 3 lines "De Kroon in Rotterdam opens for karaoke one / night a week. Most of the regulars came once / for a birthday and never stopped." |
| Credit | `Words by Mara Lindqvist · Photos by Tomás Ibarra` | Body S · Muted | 20 | 817 | 350 | 21 |
| Rule | — | | 20 | 870 | 350 | 1 |

Gaps: rule→photo 32, photo→meta 24, meta→title 16, title→dek 16, dek→credit 16, credit→rule 32.

### Rows (stacked; rule-to-rule 403: 870→1273→1652... row 02 = 403, row 03 = 379)
Column structure: top line = **[thumb 96 left] … [number/time right-aligned to 370]**, then full-width stack title / dek / credit / tag.

Row 02 (content 902):
| Element | Text | Style | x | y | w | h |
|---|---|---|---|---|---|---|
| Thumb | — | Surface | 20 | 902 | 96 | 96 (icon 96 fills) |
| Number | `02` | Title L 22/25 · Ink, right | 343 | 902 | 27 | 25 (right edge 370) |
| Time | `9 min` | Title L 22/25 · Muted, right | 314 | 927 | 56 | 25 |
| Title | `Bread for twelve` | H3 28/29 · Ink | 20 | 1022 | 350 | 29 (thumb→title 24) |
| Dek | (same) | Body M 16/24 · Ink | 20 | 1067 | 350 | 96 — 4 lines "Daniel Osei bakes every Sunday at six and / leaves the loaves on the stairs of his building in / Leeds. Twelve flats, twelve bags, no names on / them." |
| Credit | `Words and photos by Daniel Osei` | Body S · Muted | 20 | 1179 | 350 | 21 |
| Tag | `Food` | Tomato/Ink | 20 | 1216 | 52 | 25 |
| Rule | — | | 20 | 1273 | 350 | 1 |

Row 03 (content 1305): thumb (20,1305); `03` (343,1305) 27×25; `14 min` (306,1330) 64×25; title `The choir that can’t sing` (20,1425) 350×29 1 line; dek (20,1470) 350×72 "Ines Carvalho joined a Lisbon choir for adults / who were told at school to just move their lips. / Nobody auditions. Rehearsal starts with tea."; credit `Words by Ines Carvalho · Photos by Lea Brandt` (20,1558); tag Music (20,1595) 61×25; rule y 1652.

Gaps: 16 between title/dek/credit/tag; tag→rule 32. Bottom: 1653→1733 = 80.

---

## 5. 03 Strip · issue

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Block | 1440×64 | 1024×64 | 768×64 | 390×64 |
| Fill | Pink #FFADE2 | same | same | same |
| Text x / y | 40 / 22 | 40 / 22 | 40 / 22 | 40 / 22 |
| Text box w (nowrap, overflows right; clip) | 2033 | 1353 | 1012 | 672 |
| Repeats of unit | 6 | 4 | 3 | 2 (inferred from width; get_design_context for 390 was rate-limited) |

- Text style: Label — Red Hat Mono 500, 14/21, tracking 0.56px, UPPERCASE, Ink #111, `white-space: nowrap`. Vertically: top = 50% − 10px (= 22 in a 64 strip; text box 21 tall → 22 above / 21 below).
- Repeated unit (exact, incl. trailing space): `Out loud · Issue 14 · November 2026 · ` — separator is ` · ` (space, U+00B7 middle dot, space). Full string ends with `· ` after the last unit. Renders "OUT LOUD · ISSUE 14 · NOVEMBER 2026 · OUT LOUD · …".
- Left padding is **40 at every breakpoint** (not the 20 margin used elsewhere at 1024/768/390). No right padding — text runs off the right edge (block should `overflow: hidden`). No border/rules.
- Static in Figma (no motion data); if implemented as a marquee, repeat the unit seamlessly.

## 6. 06 Strip · next issue

| | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| Block | 1440×64 | 1024×64 | 768×64 | 390×64 |
| Fill | Tomato #FF5A36 | same | same | same |
| Text x / y | 40 / 22 | 40 / 22 | 40 / 22 | 40 / 22 |
| Text box w | 2642 | 1979 | 1317 | 959 |
| Unit | A | A | A | **B (shorter)** |
| Repeats | 4 | 3 | 2 | 2 |

- Unit A (1440/1024/768): `Next issue · Sunday, 6 December · One issue a month · Subscribe below ↓ · `
- Unit B (390): `Next issue · Sunday, 6 December · Subscribe below ↓ · ` — drops "One issue a month".
- Arrow is the text glyph `↓` (U+2193) in Red Hat Mono, not a vector.
- Same text style / position / clipping rules as 03 strip (Label, Ink, uppercase, nowrap, x 40, y 22).

---

## 7. Assets

| File | Slot | Rendered size |
|---|---|---|
| `public/assets/ui/placeholder-photo.png` (612×612 PNG, raster — Figma provides no SVG for this icon) | "Placeholder · photo" inside every Photo frame, `mix-blend-mode: multiply`, object-fit cover, centred | 1440: feature 160×160, rows 48×48 · 1024: feature 96×96, rows 96×96 clipped inside 60×60 thumb (offset −18,−18) · 768: feature 96×96, rows 96×96 (= thumb) · 390: feature 96×96, rows 96×96 (= thumb) |

No other vectors: "+", rules and divider are plain rectangles (build in CSS); strip arrow is a text glyph.

## 8. Surprises / decisions for dev
1. Placeholder icon is a raster PNG with its own light background, multiplied over Surface — not an SVG.
2. Icon box size isn't constant: 160 / 48 at 1440, 96 elsewhere; at 1024 the 96 icon is clipped inside a 60 thumb.
3. Strips keep 40px left padding at all breakpoints; the 390 next-issue strip uses a shorter string.
4. 1024 row titles have different widths (Bread 398 = cols 4–8, Choir 315 = cols 4–7); both still wrap/fit the same as rendered.
5. Tag/credit order flips: 1440/1024 tag is in the title column, credit in the dek column; 768/390 tag sits under the credit.
6. 1440 row tag bottom (1109) and credit bottom (1111) differ by 2px; at 1024 they're bottom-aligned (1026).
7. Only the 1440 feature title has a hard line break ("Karaoke on⏎a Tuesday"); 1024 wraps naturally to the same two lines; 768/390 one line.
8. Line #DCDCDA is not used; all rules are Ink.
